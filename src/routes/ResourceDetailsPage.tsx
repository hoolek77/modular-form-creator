import styled from 'styled-components'
import { useParams } from 'react-router-dom'
import { Card } from '../design-system'
import { useResource } from '../hooks/useResource'
import { LoadingState } from '../components/feedback/LoadingState'
import { ResourceErrorState } from '../components/feedback/ResourceErrorState'
import { StatusBadge } from '../components/resources/StatusBadge'
import { isBasicInfoComplete } from '../features/basicInfo/isBasicInfoComplete'
import { isProjectDetailsComplete } from '../features/projectDetails/isProjectDetailsComplete'

function formatDate(d: string) {
  try {
    return new Date(d).toLocaleString()
  } catch {
    return d
  }
}

export function ResourceDetailsPage() {
  const { resourceId } = useParams<{ resourceId: string }>()
  const { data: resource, isLoading, isError, error, refetch } =
    useResource(resourceId)

  if (isLoading) return <LoadingState />
  if (isError || !resource) {
    return <ResourceErrorState error={error} onRetry={refetch} />
  }

  return (
    <Wrap>
      <Card>
        <SectionTitle>Resource summary</SectionTitle>
        <Grid>
          <Pair label="Name" value={resource.name} />
          <Pair label="Resource ID" value={`#${resource.resourceId}`} />
          <Pair label="Status" value={<StatusBadge status={resource.status} />} />
          <Pair label="Created" value={formatDate(resource.createdAt)} />
          <Pair label="Updated" value={formatDate(resource.updatedAt)} />
        </Grid>
      </Card>

      <Card>
        <SectionTitle>
          Basic Info{' '}
          <SubTag>
            {isBasicInfoComplete(resource.basicInfo) ? 'Complete' : 'Incomplete'}
          </SubTag>
        </SectionTitle>
        <Grid>
          <Pair label="Resource name" value={resource.basicInfo.resourceName} />
          <Pair label="Owner" value={resource.basicInfo.owner || '—'} />
          <Pair label="Email" value={resource.basicInfo.email || '—'} />
          <Pair label="Priority" value={resource.basicInfo.priority || '—'} />
          <Pair
            label="Description"
            wide
            value={resource.basicInfo.description || '—'}
          />
        </Grid>
      </Card>

      <Card>
        <SectionTitle>
          Project Details{' '}
          <SubTag>
            {isProjectDetailsComplete(resource.projectDetails)
              ? 'Complete'
              : 'Incomplete'}
          </SubTag>
        </SectionTitle>
        <Grid>
          <Pair label="Project name" value={resource.projectDetails.projectName || '—'} />
          <Pair label="Budget" value={resource.projectDetails.budget || '—'} />
          <Pair label="Category" value={resource.projectDetails.category || '—'} />
          <Pair
            label="Team members"
            wide
            value={
              resource.projectDetails.options.length > 0
                ? resource.projectDetails.options.join(', ')
                : '—'
            }
          />
        </Grid>
      </Card>
    </Wrap>
  )
}

function Pair({
  label,
  value,
  wide,
}: {
  label: string
  value: React.ReactNode
  wide?: boolean
}) {
  return (
    <PairWrap $wide={wide}>
      <Label>{label}</Label>
      <Value>{value}</Value>
    </PairWrap>
  )
}

const Wrap = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};

  > * {
    padding: ${({ theme }) => theme.spacing.lg};
  }
`

const SectionTitle = styled.h2`
  margin: 0 0 ${({ theme }) => theme.spacing.md};
  font-family: ${({ theme }) => theme.typography.heading};
  color: ${({ theme }) => theme.colors.inkStrong};
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`

const SubTag = styled.span`
  font-size: 0.75rem;
  font-weight: 500;
  background: ${({ theme }) => theme.colors.surfaceAlt};
  color: ${({ theme }) => theme.colors.inkMuted};
  padding: 2px 8px;
  border-radius: ${({ theme }) => theme.radii.pill};
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => `${theme.spacing.md} ${theme.spacing.lg}`};

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`

const PairWrap = styled.div<{ $wide?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  grid-column: ${({ $wide }) => ($wide ? 'span 2' : 'auto')};
`

const Label = styled.span`
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({ theme }) => theme.colors.inkMuted};
`

const Value = styled.span`
  color: ${({ theme }) => theme.colors.inkStrong};
  font-size: 0.95rem;
  word-break: break-word;
`
