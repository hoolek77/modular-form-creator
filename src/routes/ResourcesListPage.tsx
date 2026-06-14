import styled from 'styled-components'
import { useState } from 'react'
import { Button } from '../design-system'
import { useResourceList } from '../hooks/useResourceList'
import { useResourceListFilters } from '../hooks/useResourceListFilters'
import { ResourceFilters } from '../components/resources/ResourceFilters'
import { ResourceTable } from '../components/resources/ResourceTable'
import { PaginationBar } from '../components/resources/PaginationBar'
import { CreateResourceDrawer } from '../components/resources/CreateResourceDrawer'
import { LoadingState } from '../components/feedback/LoadingState'
import { EmptyState } from '../components/feedback/EmptyState'
import { ResourceErrorState } from '../components/feedback/ResourceErrorState'

export function ResourcesListPage() {
  const [filters, setFilters] = useResourceListFilters()
  const [createOpen, setCreateOpen] = useState(false)
  const { data, isLoading, isError, isFetching, error, refetch } =
    useResourceList(filters)

  return (
    <Wrap>
      <TopBar>
        <Title>Resources</Title>
        <Button variant="primary" onClick={() => setCreateOpen(true)}>
          + New resource
        </Button>
      </TopBar>

      <ResourceFilters filters={filters} onChange={setFilters} />

      {isLoading ? (
        <LoadingState />
      ) : isError ? (
        <ResourceErrorState error={error} onRetry={refetch} />
      ) : !data || data.items.length === 0 ? (
        <EmptyState
          title="No resources yet"
          description={
            filters.name || filters.status
              ? 'No results match the current filters.'
              : 'Create your first resource to get started.'
          }
          action={
            <Button variant="primary" onClick={() => setCreateOpen(true)}>
              + New resource
            </Button>
          }
        />
      ) : (
        <>
          <FetchingHint $visible={isFetching}>Updating…</FetchingHint>
          <ResourceTable resources={data.items} />
          <PaginationBar
            pagination={data.pagination}
            onPageChange={(page) => setFilters({ page })}
          />
        </>
      )}

      <CreateResourceDrawer
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
      />
    </Wrap>
  )
}

const Wrap = styled.section`
  display: flex;
  flex-direction: column;
`

const TopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`

const Title = styled.h1`
  margin: 0;
  font-family: ${({ theme }) => theme.typography.heading};
  color: ${({ theme }) => theme.colors.inkStrong};
`

const FetchingHint = styled.div<{ $visible: boolean }>`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.inkMuted};
  height: 1.2em;
  visibility: ${({ $visible }) => ($visible ? 'visible' : 'hidden')};
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`
