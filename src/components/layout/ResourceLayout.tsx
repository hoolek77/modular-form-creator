import styled from 'styled-components'
import { NavLink, Outlet, useParams } from 'react-router-dom'
import { useResource } from '../../hooks/useResource'
import { LoadingState } from '../feedback/LoadingState'
import { ResourceErrorState } from '../feedback/ResourceErrorState'

export function ResourceLayout() {
  const { resourceId } = useParams<{ resourceId: string }>()
  const { data: resource, isLoading, isError, error, refetch } = useResource(resourceId)

  if (isLoading) return <LoadingState label="Loading resource…" />
  if (isError || !resource) {
    return <ResourceErrorState error={error} onRetry={refetch} />
  }

  return (
    <Container>
      <Tabs>
        <Tab to={`/resources/${resource.resourceId}`} end>
          Overview
        </Tab>
        <Tab to={`/resources/${resource.resourceId}/details`}>Details</Tab>
        <Tab to={`/resources/${resource.resourceId}/basic-info`}>Basic Info</Tab>
        <Tab to={`/resources/${resource.resourceId}/project-details`}>
          Project Details
        </Tab>
      </Tabs>
      <Outlet />
    </Container>
  )
}

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`

const Tabs = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.xs};
  background: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing.xs};
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  width: fit-content;
`

const Tab = styled(NavLink)`
  text-decoration: none;
  font-size: 0.92rem;
  color: ${({ theme }) => theme.colors.inkMuted};
  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.md}`};
  border-radius: ${({ theme }) => theme.radii.sm};

  &.active {
    background: ${({ theme }) => theme.colors.primary};
    color: white;
  }
`
