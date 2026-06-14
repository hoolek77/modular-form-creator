import styled from 'styled-components'
import { useParams } from 'react-router-dom'
import { useResource } from '../hooks/useResource'
import { useCompletedEditsBuffer } from '../contexts/CompletedEditsBuffer/useCompletedEditsBuffer'
import { LoadingState } from '../components/feedback/LoadingState'
import { ResourceErrorState } from '../components/feedback/ResourceErrorState'
import { StatusBadge } from '../components/resources/StatusBadge'
import { ModuleCard } from '../components/resources/ModuleCard'
import { PendingChangesBanner } from '../components/resources/PendingChangesBanner'
import { ProvisionButton } from '../components/resources/ProvisionButton'
import { DeleteResourceButton } from '../components/resources/DeleteResourceButton'
import { isBasicInfoComplete } from '../features/basicInfo/isBasicInfoComplete'
import { isProjectDetailsComplete } from '../features/projectDetails/isProjectDetailsComplete'

export function ResourceOverviewPage() {
  const { resourceId } = useParams<{ resourceId: string }>()
  const { data: resource, isLoading, isError, error, refetch } =
    useResource(resourceId)
  const buffer = useCompletedEditsBuffer()

  if (isLoading) return <LoadingState />
  if (isError || !resource) {
    return <ResourceErrorState error={error} onRetry={refetch} />
  }

  const basicComplete = isBasicInfoComplete(resource.basicInfo)
  const projectComplete = isProjectDetailsComplete(resource.projectDetails)
  const projectLocked = resource.status === 'draft' && !basicComplete
  const bufferedEntry = buffer.get(resource._id)
  const hasPending =
    resource.status === 'completed' && Boolean(bufferedEntry?.basicInfo || bufferedEntry?.projectDetails)

  return (
    <Wrap>
      <Hero>
        <HeroLeft>
          <NameRow>
            <Name>{resource.name}</Name>
            <StatusBadge status={resource.status} />
          </NameRow>
          <Sub>Resource #{resource.resourceId}</Sub>
        </HeroLeft>
      </Hero>

      {hasPending && bufferedEntry && (
        <PendingChangesBanner resource={resource} entry={bufferedEntry} />
      )}

      <Modules>
        <ModuleCard
          title="Basic Info"
          to={`/resources/${resource.resourceId}/basic-info`}
          isComplete={basicComplete}
          summary={
            basicComplete ? (
              <>
                <span>Owner: {resource.basicInfo.owner}</span>
                <span>Email: {resource.basicInfo.email}</span>
                <span>Priority: {resource.basicInfo.priority}</span>
              </>
            ) : (
              <span>Fill in owner, email, description, and priority to proceed.</span>
            )
          }
        />
        <ModuleCard
          title="Project Details"
          to={`/resources/${resource.resourceId}/project-details`}
          isComplete={projectComplete}
          isLocked={projectLocked}
          lockedReason={
            projectLocked ? 'Complete Basic Info to unlock this module.' : undefined
          }
          summary={
            projectComplete ? (
              <>
                <span>Project: {resource.projectDetails.projectName}</span>
                <span>Budget: {resource.projectDetails.budget}</span>
                <span>Category: {resource.projectDetails.category}</span>
                <span>Team: {resource.projectDetails.options.join(', ')}</span>
              </>
            ) : (
              <span>Project name, budget, category, and team members required.</span>
            )
          }
        />
      </Modules>

      <Footer>
        <ProvisionButton resource={resource} />
        <DeleteResourceButton resource={resource} />
      </Footer>
    </Wrap>
  )
}

const Wrap = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`

const Hero = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: ${({ theme }) => theme.spacing.md};
`

const HeroLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`

const NameRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`

const Name = styled.h1`
  margin: 0;
  font-family: ${({ theme }) => theme.typography.heading};
  color: ${({ theme }) => theme.colors.inkStrong};
`

const Sub = styled.span`
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: 0.9rem;
`

const Modules = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.lg};

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`

const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  margin-top: ${({ theme }) => theme.spacing.md};

  @media (max-width: 720px) {
    flex-direction: column;
    align-items: stretch;
  }
`
