import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { Button, Card } from '../design-system'

export function NotFoundPage() {
  return (
    <Wrap>
      <Title>Page not found</Title>
      <Message>The page you were looking for does not exist.</Message>
      <Link to="/resources" style={{ textDecoration: 'none' }}>
        <Button variant="primary">Back to resources</Button>
      </Link>
    </Wrap>
  )
}

const Wrap = styled(Card)`
  padding: ${({ theme }) => theme.spacing.xl};
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  align-items: center;
`

const Title = styled.h1`
  margin: 0;
  font-family: ${({ theme }) => theme.typography.heading};
  color: ${({ theme }) => theme.colors.inkStrong};
`

const Message = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.inkMuted};
`
