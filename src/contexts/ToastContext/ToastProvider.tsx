import { useCallback, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { Toast, ToastContextValue, ToastVariant } from './types'
import { ToastContext } from './context'

const TOAST_TIMEOUT_MS = 4_000

interface ProviderProps {
  children: ReactNode
}

export function ToastProvider({ children }: ProviderProps) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const counter = useRef(0)

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const pushToast = useCallback(
    (message: string, variant: ToastVariant = 'info') => {
      counter.current += 1
      const id = `${counter.current}`
      setToasts((prev) => [...prev, { id, message, variant }])
      setTimeout(() => dismissToast(id), TOAST_TIMEOUT_MS)
    },
    [dismissToast],
  )

  const value = useMemo<ToastContextValue>(
    () => ({ toasts, pushToast, dismissToast }),
    [toasts, pushToast, dismissToast],
  )

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
}
