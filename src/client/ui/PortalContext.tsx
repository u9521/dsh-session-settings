import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ComponentType,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'

export interface DocumentPortalProps {
  readonly children?: ReactNode
  readonly onKeyDown?: (event: KeyboardEvent) => void
  readonly onKeyDownCapture?: (event: KeyboardEvent) => void
}

export type DocumentPortalComponent = ComponentType<DocumentPortalProps>
export type DocumentPortalFactory = () => DocumentPortalComponent

const DefaultDocumentPortal: DocumentPortalComponent = ({
  children,
  onKeyDown,
  onKeyDownCapture,
}) => {
  const [target, setTarget] = useState<HTMLElement | null>(() =>
    typeof document !== 'undefined' ? document.body : null,
  )

  useEffect(() => {
    setTarget(typeof document !== 'undefined' ? document.body : null)
  }, [])

  useEffect(() => {
    if (typeof document === 'undefined') return
    const handleKeyDown = (event: KeyboardEvent): void => {
      onKeyDown?.(event)
    }
    const handleKeyDownCapture = (event: KeyboardEvent): void => {
      onKeyDownCapture?.(event)
    }
    document.addEventListener('keydown', handleKeyDown)
    if (onKeyDownCapture !== undefined) {
      document.addEventListener('keydown', handleKeyDownCapture, true)
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      if (onKeyDownCapture !== undefined) {
        document.removeEventListener('keydown', handleKeyDownCapture, true)
      }
    }
  }, [onKeyDown, onKeyDownCapture])

  if (target === null) return null
  return createPortal(children, target)
}

interface PortalContextValue {
  readonly portalComponent: DocumentPortalComponent
  readonly hasHostPortal: boolean
}

const PortalContext = createContext<PortalContextValue>({
  portalComponent: DefaultDocumentPortal,
  hasHostPortal: false,
})

export interface PortalProviderProps {
  useDocumentPortal?: DocumentPortalFactory
  children: ReactNode
}

function HostPortalProvider({
  useDocumentPortal,
  children,
}: {
  useDocumentPortal: DocumentPortalFactory
  children: ReactNode
}) {
  const portalComponent = useDocumentPortal()
  return (
    <PortalContext.Provider value={{ portalComponent, hasHostPortal: true }}>
      {children}
    </PortalContext.Provider>
  )
}

/**
 * Provides the host `useDocumentPortal` component to descendant modals while
 * safely falling back to `document.body` when no host factory is supplied.
 */
export function PortalProvider({
  useDocumentPortal,
  children,
}: PortalProviderProps) {
  if (!useDocumentPortal) {
    return (
      <PortalContext.Provider
        value={{
          portalComponent: DefaultDocumentPortal,
          hasHostPortal: false,
        }}
      >
        {children}
      </PortalContext.Provider>
    )
  }
  return (
    <HostPortalProvider useDocumentPortal={useDocumentPortal}>
      {children}
    </HostPortalProvider>
  )
}

export function useDocumentPortalComponent(): DocumentPortalComponent {
  return useContext(PortalContext).portalComponent
}

/**
 * Returns the DOM container target for portal fallbacks (safe `document.body`
 * default when rendered outside a host document portal).
 */
export function usePortalTarget(): HTMLElement | null {
  const [target, setTarget] = useState<HTMLElement | null>(() =>
    typeof document !== 'undefined' ? document.body : null,
  )

  useEffect(() => {
    setTarget(typeof document !== 'undefined' ? document.body : null)
  }, [])

  return target
}
