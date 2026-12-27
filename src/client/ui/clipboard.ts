import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Writes text to the clipboard using the async Clipboard API when available,
 * falling back to a transient off-screen textarea for restricted contexts.
 */
export async function copyText(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall through to legacy selection copy when Clipboard API is denied.
    }
  }
  if (typeof document === 'undefined') return false
  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.top = '-9999px'
    textarea.style.left = '-9999px'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const ok =
      typeof document.execCommand === 'function' && document.execCommand('copy')
    document.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}

export interface UseCopyFeedbackResult {
  copiedKey: string | undefined
  copy: (text: string, key?: string) => Promise<boolean>
  reset: () => void
}

/**
 * Clipboard copy helper with a timed `copiedKey` indicator.
 * Clears its timer on unmount so closed panels never update dead state.
 */
export function useCopyFeedback(timeoutMs = 2000): UseCopyFeedbackResult {
  const [copiedKey, setCopiedKey] = useState<string | undefined>()
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(
    () => () => {
      if (timerRef.current !== undefined) clearTimeout(timerRef.current)
    },
    [],
  )

  const reset = useCallback(() => {
    if (timerRef.current !== undefined) {
      clearTimeout(timerRef.current)
      timerRef.current = undefined
    }
    setCopiedKey(undefined)
  }, [])

  const copy = useCallback(
    async (text: string, key = 'default'): Promise<boolean> => {
      const ok = await copyText(text)
      if (!ok) return false
      setCopiedKey(key)
      if (timerRef.current !== undefined) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => {
        timerRef.current = undefined
        setCopiedKey(undefined)
      }, timeoutMs)
      return true
    },
    [timeoutMs],
  )

  return { copiedKey, copy, reset }
}
