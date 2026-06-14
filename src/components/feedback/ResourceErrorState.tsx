import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { Button, Card } from '../../design-system'
import { isApiError } from '../../lib/errors'

interface Props {
  error: unknown
  onRetry?: () => void
}

export function ResourceErrorState({ error, onRetry }: Props) {
  const message =
    isApiError(error) && error.message
      ? error.message
      : 'Unable to load resource'

  const notFound = isApiError(error) && error.status === 404

  return (
    <Wrap>
      <Title>{notFound ? 'Resource not found' : 'Something went wrong'}</Title>
      <Message>{message}</Message>
      <Actions>
        {!notFound && onRetry && (
          <Button variant="primary" onClick={onRetry}>
            Try again
          </Button>
        )}
        <Link to="/resources">
          <Button variant="ghost">Back to resources</Button>
        </Link>
      </Actions>
    </Wrap>
  )
}

const Wrap = styled(Card)`
  padding: ${({ theme }) => theme.spacing.xl};
  text-align: center;
`

const Title = styled.h2`
  margin: 0 0 ${({ theme }) => theme.spacing.sm};
  color: ${({ theme }) => theme.colors.inkStrong};
`

const Message = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.inkMuted};
`

const Actions = styled.div`
  margin-top: ${({ theme }) => theme.spacing.lg};
  display: inline-flex;
  gap: ${({ theme }) => theme.spacing.sm};
`
