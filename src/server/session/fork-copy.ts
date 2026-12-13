import type { Context } from '@deepseek-ai/cordis'
import type {
  SessionDataCreateOptions,
  SessionDataService,
  SessionSettingsStore,
} from '../../types.ts'
import { resolveWorkspaceForSession } from './resolution.ts'
import {
  normalizeSessionSettings,
  resolveEffectiveGeneralForSession,
} from './storage.ts'

const MAX_PENDING_FORK_SOURCES = 256
const PENDING_FORK_SOURCE_TTL_MS = 5 * 60 * 1000

interface PendingForkSource {
  sourceId: string
  createdAt: number
}

export interface RegisterForkConfigCopyOptions {
  getSessionSettingsStore: () => SessionSettingsStore
  persistSessionSettings: () => Promise<void>
  invalidatePolicies?: () => void
}

function extractChildId(firstArg: unknown): string | undefined {
  if (typeof firstArg === 'string') return firstArg || undefined
  if (
    firstArg &&
    typeof firstArg === 'object' &&
    'id' in firstArg &&
    typeof (firstArg as { id?: unknown }).id === 'string'
  ) {
    return (firstArg as { id: string }).id || undefined
  }
  return undefined
}

function extractCreateOptions(
  firstArg: unknown,
  secondArg: unknown,
  thirdArg: unknown,
): SessionDataCreateOptions | undefined {
  const candidate = typeof firstArg === 'string' ? thirdArg : secondArg
  if (!candidate || typeof candidate !== 'object') return undefined
  return candidate as SessionDataCreateOptions
}

/**
 * Automatically copy explicit session settings when a session is forked.
 *
 * Ordinary UI forks leave `SessionHeader.parentSession` undefined, and the
 * host does not emit a dedicated fork lifecycle event yet. We therefore
 * observe `ctx.sessionData.create` in read-only passthrough mode to record
 * `childId -> parentSource.sessionId`, then perform the copy once on the
 * child's `agent/created` startup event before policy interceptors run.
 */
export function registerForkConfigCopy(
  ctx: Context,
  options: RegisterForkConfigCopyOptions,
): void {
  const pendingForkSources = new Map<string, PendingForkSource>()

  const pruneExpired = (now: number): void => {
    for (const [id, entry] of pendingForkSources.entries()) {
      if (now - entry.createdAt >= PENDING_FORK_SOURCE_TTL_MS) {
        pendingForkSources.delete(id)
      }
    }
  }

  const recordPendingForkSource = (childId: string, sourceId: string): void => {
    const now = Date.now()
    pruneExpired(now)
    pendingForkSources.delete(childId)
    while (pendingForkSources.size >= MAX_PENDING_FORK_SOURCES) {
      const oldestKey = pendingForkSources.keys().next().value
      if (oldestKey === undefined) break
      pendingForkSources.delete(oldestKey)
    }
    pendingForkSources.set(childId, { sourceId, createdAt: now })
  }

  const deletePendingForkSource = (
    childId: string,
    expectedSourceId: string,
  ): void => {
    const existing = pendingForkSources.get(childId)
    if (existing?.sourceId === expectedSourceId) {
      pendingForkSources.delete(childId)
    }
  }

  const consumePendingForkSource = (childId: string): string | undefined => {
    const entry = pendingForkSources.get(childId)
    pendingForkSources.delete(childId)
    if (!entry) return undefined
    if (Date.now() - entry.createdAt >= PENDING_FORK_SOURCE_TTL_MS) {
      return undefined
    }
    return entry.sourceId
  }

  ctx.inject(['sessionData'], (innerCtx) => {
    innerCtx.effect(() => {
      const sessionData = innerCtx.sessionData
      if (!sessionData) {
        return () => {}
      }

      const hadOwnCreate = Object.prototype.hasOwnProperty.call(
        sessionData,
        'create',
      )
      const originalCreate = sessionData.create

      const wrappedCreate = function (
        this: SessionDataService,
        ...args: unknown[]
      ): Promise<unknown> {
        const childId = extractChildId(args[0])
        const createOptions = extractCreateOptions(args[0], args[1], args[2])
        const parentSessionId = createOptions?.parentSource?.sessionId

        const shouldTrack = Boolean(
          childId && parentSessionId && parentSessionId !== childId,
        )
        if (shouldTrack && childId && parentSessionId) {
          recordPendingForkSource(childId, parentSessionId)
        }

        try {
          const result = Reflect.apply(
            originalCreate as (...callArgs: unknown[]) => Promise<unknown>,
            this,
            args,
          )
          if (
            shouldTrack &&
            childId &&
            parentSessionId &&
            result &&
            typeof (result as PromiseLike<unknown>).then === 'function'
          ) {
            return result.then(
              (value) => value,
              (err: unknown) => {
                deletePendingForkSource(childId, parentSessionId)
                throw err
              },
            )
          }
          return result
        } catch (err: unknown) {
          if (shouldTrack && childId && parentSessionId) {
            deletePendingForkSource(childId, parentSessionId)
          }
          throw err
        }
      }

      try {
        ;(sessionData as { create: unknown }).create = wrappedCreate
      } catch (err: unknown) {
        innerCtx.logger.warn(
          `fork-config-copy: unable to observe sessionData.create: ${
            err instanceof Error ? err.message : String(err)
          }`,
        )
        return () => {}
      }

      return () => {
        pendingForkSources.clear()
        try {
          if ((sessionData as { create?: unknown }).create === wrappedCreate) {
            if (hadOwnCreate) {
              ;(sessionData as { create: unknown }).create = originalCreate
            } else {
              delete (sessionData as { create?: unknown }).create
            }
          }
        } catch {
          // Best-effort restore on disposal.
        }
      }
    }, 'session-settings: fork-source-observer')
  })

  ctx.on('agent/created', async (payload) => {
    try {
      const childId = payload?.agent?.session?.id ?? payload?.agent?.id
      const header = payload?.agent?.session?.header
      const pendingSourceId = childId
        ? consumePendingForkSource(childId)
        : undefined

      if (
        !childId ||
        !header ||
        payload.source !== 'startup' ||
        header.isSeeded !== true ||
        header.origin === 'subagent'
      ) {
        return
      }

      const sourceId = header.parentSession ?? pendingSourceId
      if (!sourceId || sourceId === childId) return

      const store = options.getSessionSettingsStore()
      const sourceWorkspaceId = await resolveWorkspaceForSession(ctx, sourceId)
      const effectiveGeneral = resolveEffectiveGeneralForSession(
        store,
        sourceId,
        sourceWorkspaceId,
      )
      if (!effectiveGeneral.copyConfigOnFork) return

      const sourceConfig = store.sessions?.[sourceId]
      if (!sourceConfig) return

      store.sessions[childId] = normalizeSessionSettings(
        structuredClone(sourceConfig),
        'session',
      )
      await options.persistSessionSettings()
      options.invalidatePolicies?.()
    } catch (err: unknown) {
      ctx.logger.warn(
        `fork-config-copy: failed for session "${
          payload?.agent?.session?.id ?? payload?.agent?.id ?? 'unknown'
        }": ${err instanceof Error ? err.message : String(err)}`,
      )
    }
  })
}
