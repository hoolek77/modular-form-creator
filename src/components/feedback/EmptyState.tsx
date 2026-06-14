import styled from 'styled-components'
import type { ReactNode } from 'react'
import { Card } from '../../design-system'

interface Props {
  title: string
  description?: string
  action?: ReactNode
}

export function EmptyState({ title, description, action }: Props) {
  return (
    <StyledCard>
      <Title>{title}</Title>
      {description && <Description>{description}</Description>}
      {action && <Actions>{action}</Actions>}
    </StyledCard>
  )
}

const StyledCard = styled(Card)`
  padding: ${({ theme }) => theme.spacing.xl};
  text-align: center;
`

const Title = styled.h3`
  margin: 0 0 ${({ theme }) => theme.spacing.sm};
  font-family: ${({ theme }) => theme.typography.heading};
  color: ${({ theme }) => theme.colors.inkStrong};
`

const Description = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.inkMuted};
`

const Actions = styled.div`
  margin-top: ${({ theme }) => theme.spacing.lg};
  display: inline-flex;
  gap: ${({ theme }) => theme.spacing.sm};
`
