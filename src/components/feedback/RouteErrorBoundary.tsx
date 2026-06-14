import styled from 'styled-components'
import { Link, useRouteError, isRouteErrorResponse } from 'react-router-dom'
import { Button, Card } from '../../design-system'
import { Header } from '../layout/Header'

export function RouteErrorBoundary() {
  const error = useRouteError()
  let title = 'Something went wrong'
  let message = 'An unexpected error occurred.'

  if (isRouteErrorResponse(error)) {
    title = error.status === 404 ? 'Page not found' : `Error ${error.status}`
    message = error.statusText || message
  } else if (error instanceof Error) {
    message = error.message
  }

  return (
    <>
      <Header />
      <Main>
        <StyledCard>
          <Title>{title}</Title>
          <Message>{message}</Message>
          <Link to="/resources">
            <Button variant="primary">Back to resources</Button>
          </Link>
        </StyledCard>
      </Main>
    </>
  )
}

const Main = styled.main`
  max-width: 720px;
  margin: 0 auto;
  padding: ${({ theme }) => `${theme.spacing.xl} ${theme.spacing.lg}`};
`

const StyledCard = styled(Card)`
  padding: ${({ theme }) => theme.spacing.xl};
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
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
