import styled from 'styled-components'
import { Button, Drawer } from '../../design-system'

interface Props {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  description: string
  confirmLabel?: string
  cancelLabel?: string
  isBusy?: boolean
  destructive?: boolean
}

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  isBusy,
  destructive,
}: Props) {
  return (
    <Drawer title={title} isOpen={isOpen} onClose={onClose}>
      <Body>
        <Description>{description}</Description>
        <Actions>
          <Button
            variant="ghost"
            onClick={onClose}
            state={isBusy ? 'disabled' : 'normal'}
            disabled={isBusy}
          >
            {cancelLabel}
          </Button>
          <Button
            variant={destructive ? 'primary' : 'primary'}
            onClick={onConfirm}
            state={isBusy ? 'disabled' : 'normal'}
            disabled={isBusy}
          >
            {isBusy ? 'Working…' : confirmLabel}
          </Button>
        </Actions>
      </Body>
    </Drawer>
  )
}

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`

const Description = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.ink};
`

const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.spacing.sm};
`
