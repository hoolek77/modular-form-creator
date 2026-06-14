export type ToastVariant = 'info' | 'success' | 'error'

export interface Toast {
  id: string
  message: string
  variant: ToastVariant
}

export interface ToastContextValue {
  toasts: Toast[]
  pushToast: (message: string, variant?: ToastVariant) => void
  dismissToast: (id: string) => void
}
