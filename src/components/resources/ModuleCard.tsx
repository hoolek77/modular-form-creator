import styled from 'styled-components'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { Badge, Button, Card } from '../../design-system'

interface Props {
  title: string
  to: string
  isComplete: boolean
  isLocked?: boolean
  lockedReason?: string
  summary?: ReactNode
}

export function ModuleCard({
  title,
  to,
  isComplete,
  isLocked,
  lockedReason,
  summary,
}: Props) {
  const buttonState = isLocked ? 'locked' : 'normal'

  return (
    <StyledCard>
      <Top>
        <Title>{title}</Title>
        <Badge variant={isComplete ? 'success' : 'neutral'}>
          {isComplete ? 'Complete' : 'Incomplete'}
        </Badge>
      </Top>
      <Summary>{summary}</Summary>
      {isLocked && lockedReason && <Note>{lockedReason}</Note>}
      <ButtonRow>
        {isLocked ? (
          <Button variant="secondary" state={buttonState} disabled>
            Open
          </Button>
        ) : (
          <Link to={to} style={{ textDecoration: 'none' }}>
            <Button variant="secondary">{isComplete ? 'View / edit' : 'Open'}</Button>
          </Link>
        )}
      </ButtonRow>
    </StyledCard>
  )
}

const StyledCard = styled(Card)`
  padding: ${({ theme }) => theme.spacing.lg};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
`

const Top = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm};
`

const Title = styled.h3`
  margin: 0;
  font-family: ${({ theme }) => theme.typography.heading};
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.inkStrong};
`

const Summary = styled.div`
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: 0.9rem;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  min-height: 60px;
`

const Note = styled.p`
  margin: 0;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.warning};
`

const ButtonRow = styled.div`
  margin-top: auto;
`
