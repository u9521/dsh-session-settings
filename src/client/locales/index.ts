import * as React from 'react'
import type {
  LocaleService,
  LocaleSnapshot,
  TranslateFn,
} from '../types/index.ts'
import { LOCALE_NS } from '../types/index.ts'
import { en } from './en.ts'
import { zh } from './zh.ts'

export * from './zh.ts'
export * from './en.ts'

export function flattenDictionary(
  record: Record<string, unknown>,
  prefix = '',
): Record<string, string> {
  const result: Record<string, string> = {}
  for (const [key, value] of Object.entries(record)) {
    const nextKey = prefix ? `${prefix}.${key}` : key
    if (typeof value === 'string') {
      result[nextKey] = value
    } else if (value && typeof value === 'object' && !Array.isArray(value)) {
      Object.assign(
        result,
        flattenDictionary(value as Record<string, unknown>, nextKey),
      )
    }
  }
  return result
}

const FLAT_EN = flattenDictionary(en as unknown as Record<string, unknown>)
const FLAT_ZH = flattenDictionary(zh as unknown as Record<string, unknown>)

function interpolate(
  template: string,
  vars?: Record<string, string | number>,
): string {
  if (!vars) return template
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  )
}

/**
 * Translator used when no host `LocaleService` is available (tests, isolated
 * renders). Resolves `en` for `en*` locale ids and `zh` otherwise, with
 * cross-dictionary fallback and finally the key itself.
 */
export function fallbackTranslate(
  localeId: string,
  key: string,
  vars?: Record<string, string | number>,
): string {
  const primary = localeId.toLowerCase().startsWith('en') ? FLAT_EN : FLAT_ZH
  const secondary = primary === FLAT_EN ? FLAT_ZH : FLAT_EN
  const template = primary[key] ?? secondary[key] ?? key
  return interpolate(template, vars)
}

/**
 * Default `active` locale when no host `LocaleService` is supplied. Module-level
 * constant so `useSyncExternalStore` always reads a stable snapshot reference.
 */
export const DEFAULT_LOCALE_SNAPSHOT: LocaleSnapshot = {
  active: 'zh',
  locales: [
    { id: 'zh', label: '中文' },
    { id: 'en', label: 'English' },
  ],
  revision: 0,
}

export interface LocaleRuntimeState {
  /** The host locale service (undefined only in detached/test renders). */
  locale?: LocaleService
  /** Current active locale id, e.g. `'zh'`, `'en'`, `'en-US'`, `'ja'`. */
  localeId: string
  /** Monotonic revision from `LocaleSnapshot`, bumped on every locale change. */
  revision: number
  /** Namespace-bound translator whose identity changes on every locale switch. */
  t: TranslateFn
}

/**
 * Subscribe a component tree to `locale.subscribe` + `locale.getSnapshot()` so
 * switching the language immediately re-renders consumers and exposes the
 * concrete `localeId` (no `t('...') === 'Add'` string probing).
 */
export function useLocaleRuntime(locale?: LocaleService): LocaleRuntimeState {
  const subscribe = React.useCallback(
    (onStoreChange: () => void) =>
      locale ? locale.subscribe(onStoreChange) : () => {},
    [locale],
  )
  const getSnapshot = React.useCallback(
    (): LocaleSnapshot =>
      locale ? locale.getSnapshot() : DEFAULT_LOCALE_SNAPSHOT,
    [locale],
  )
  const snapshot = React.useSyncExternalStore(
    subscribe,
    getSnapshot,
    getSnapshot,
  )
  const localeId = snapshot.active
  const t = React.useMemo<TranslateFn>(() => {
    if (locale) {
      const bound = locale.bind(LOCALE_NS)
      // Wrap per `localeId` change so hook dependency arrays keyed on `t` also
      // recompute when the host switches dictionaries.
      return (key, vars) => bound(key, vars)
    }
    return (key, vars) => fallbackTranslate(localeId, key, vars)
  }, [locale, localeId])
  return { locale, localeId, revision: snapshot.revision, t }
}

export interface LocaleContextValue {
  t: TranslateFn
  localeId: string
  locale?: LocaleService
}

const LocaleContext = React.createContext<LocaleContextValue | null>(null)

export interface LocaleProviderProps {
  locale?: LocaleService
  /** Optional pre-bound translator used only when `locale` is not supplied. */
  t?: TranslateFn
  children?: React.ReactNode
}

/**
 * Context provider backed by `useLocaleRuntime`: wrap a page root once in
 * `<LocaleProvider locale={locale}>` and every descendant calling `useLocale()`
 * hot-re-renders on language switches with fresh `t` and `localeId`.
 */
export function LocaleProvider({
  locale,
  t,
  children,
}: LocaleProviderProps): React.ReactElement {
  const runtime = useLocaleRuntime(locale)
  const effectiveT = locale ? runtime.t : (t ?? runtime.t)
  const value = React.useMemo<LocaleContextValue>(
    () => ({ t: effectiveT, localeId: runtime.localeId, locale }),
    [effectiveT, runtime.localeId, locale],
  )
  return React.createElement(LocaleContext.Provider, { value }, children)
}

const DETACHED_CONTEXT: LocaleContextValue = {
  t: (key, vars) =>
    fallbackTranslate(DEFAULT_LOCALE_SNAPSHOT.active, key, vars),
  localeId: DEFAULT_LOCALE_SNAPSHOT.active,
}

/**
 * Read `{ t, localeId, locale }` from `LocaleProvider` (or a detached fallback
 * when no provider is mounted).
 */
export function useLocale(): LocaleContextValue {
  return React.useContext(LocaleContext) ?? DETACHED_CONTEXT
}
