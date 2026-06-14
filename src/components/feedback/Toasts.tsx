import styled from 'styled-components'
import { useToast } from '../../contexts/ToastContext/useToast'
import type { ToastVariant } from '../../contexts/ToastContext/types'

const accentByVariant: Record<ToastVariant, string> = {
  info: 'info',
  success: 'success',
  error: 'warning',
}

export function Toasts() {
  const { toasts, dismissToast } = useToast()
  if (toasts.length === 0) return null

  return (
    <Stack>
      {toasts.map((toast) => (
        <ToastCard
          key={toast.id}
          $variant={toast.variant}
          role="status"
          onClick={() => dismissToast(toast.id)}
        >
          <span>{toast.message}</span>
        </ToastCard>
      ))}
    </Stack>
  )
}

const Stack = styled.div`
  position: fixed;
  bottom: ${({ theme }) => theme.spacing.lg};
  right: ${({ theme }) => theme.spacing.lg};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
  z-index: 100;
`

const ToastCard = styled.div<{ $variant: ToastVariant }>`
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.inkStrong};
  padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.md}`};
  border-radius: ${({ theme }) => theme.radii.md};
  border-left: 4px solid
    ${({ theme, $variant }) =>
      theme.colors[accentByVariant[$variant] as keyof typeof theme.colors]};
  box-shadow: ${({ theme }) => theme.shadows.raised};
  min-width: 260px;
  max-width: 400px;
  font-size: 0.92rem;
  cursor: pointer;
`
