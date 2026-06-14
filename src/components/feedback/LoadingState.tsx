import styled, { keyframes } from 'styled-components'

interface Props {
  label?: string
}

export function LoadingState({ label = 'Loading…' }: Props) {
  return (
    <Wrap role="status" aria-live="polite">
      <Spinner aria-hidden />
      <span>{label}</span>
    </Wrap>
  )
}

const spin = keyframes`
  to { transform: rotate(360deg); }
`

const Wrap = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => theme.spacing.xl};
  color: ${({ theme }) => theme.colors.inkMuted};
`

const Spinner = styled.span`
  width: 18px;
  height: 18px;
  border: 2px solid ${({ theme }) => theme.colors.border};
  border-top-color: ${({ theme }) => theme.colors.primary};
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`
