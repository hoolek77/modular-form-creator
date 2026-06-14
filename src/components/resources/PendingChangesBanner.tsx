import styled from 'styled-components'
import { Button, Card } from '../../design-system'
import type { BufferEntry } from '../../contexts/CompletedEditsBuffer/types'
import type { Resource } from '../../types/resource'
import { composeResourcePayload } from '../../features/resources/mergeResource'
import { usePutResource } from '../../hooks/usePutResource'
import { useCompletedEditsBuffer } from '../../contexts/CompletedEditsBuffer/useCompletedEditsBuffer'
import { useToast } from '../../contexts/ToastContext/useToast'
import { isApiError } from '../../lib/errors'

interface Props {
  resource: Resource
  entry: BufferEntry
}

export function PendingChangesBanner({ resource, entry }: Props) {
  const putMutation = usePutResource(resource._id)
  const buffer = useCompletedEditsBuffer()
  const { pushToast } = useToast()

  const moduleCount =
    (entry.basicInfo ? 1 : 0) + (entry.projectDetails ? 1 : 0)

  const handleSubmit = async () => {
    try {
      await putMutation.mutateAsync(composeResourcePayload(resource, entry))
      buffer.discard(resource._id)
      pushToast('Pending changes submitted', 'success')
    } catch (err) {
      pushToast(
        isApiError(err) ? err.message : 'Failed to submit changes',
        'error',
      )
    }
  }

  const handleDiscard = () => {
    buffer.discard(resource._id)
    pushToast('Pending changes discarded', 'info')
  }

  return (
    <StyledCard variant="elevated">
      <Text>
        <Strong>Pending changes</Strong>
        <span>
          {moduleCount} module{moduleCount === 1 ? '' : 's'} edited locally — not yet
          persisted to the server. Changes are lost on refresh.
        </span>
      </Text>
      <Actions>
        <Button
          variant="ghost"
          onClick={handleDiscard}
          disabled={putMutation.isPending}
          state={putMutation.isPending ? 'disabled' : 'normal'}
        >
          Discard
        </Button>
        <Button
          variant="primary"
          onClick={handleSubmit}
          disabled={putMutation.isPending}
          state={putMutation.isPending ? 'disabled' : 'normal'}
        >
          {putMutation.isPending ? 'Submitting…' : 'Submit changes'}
        </Button>
      </Actions>
    </StyledCard>
  )
}

const StyledCard = styled(Card)`
  padding: ${({ theme }) => theme.spacing.lg};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  background: ${({ theme }) => theme.colors.accentSoft};
  border-color: ${({ theme }) => theme.colors.accent};

  @media (max-width: 720px) {
    flex-direction: column;
    align-items: stretch;
  }
`

const Text = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.colors.inkStrong};
`

const Strong = styled.strong`
  font-family: ${({ theme }) => theme.typography.heading};
  font-size: 1rem;
`

const Actions = styled.div`
  display: inline-flex;
  gap: ${({ theme }) => theme.spacing.sm};
`
