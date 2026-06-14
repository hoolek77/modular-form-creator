import styled from 'styled-components'
import { useEffect, useState } from 'react'
import { Input, Select } from '../../design-system'
import type { ListFilters } from '../../schemas/filters.schema'
import { useDebouncedValue } from '../../hooks/useDebouncedValue'

interface Props {
  filters: ListFilters
  onChange: (next: Partial<ListFilters>) => void
}

export function ResourceFilters({ filters, onChange }: Props) {
  const [nameLocal, setNameLocal] = useState(filters.name)
  const [lastSyncedName, setLastSyncedName] = useState(filters.name)
  const debounced = useDebouncedValue(nameLocal, 300)

  // Sync local state when the URL-driven prop changes from outside (back/forward, etc.)
  if (filters.name !== lastSyncedName) {
    setLastSyncedName(filters.name)
    setNameLocal(filters.name)
  }

  useEffect(() => {
    if (debounced !== filters.name) {
      onChange({ name: debounced, page: 1 })
    }
  }, [debounced, filters.name, onChange])

  return (
    <Row>
      <Input
        label="Search by name"
        placeholder="Type to filter…"
        value={nameLocal}
        onChange={(e) => setNameLocal(e.target.value)}
      />
      <Select
        label="Status"
        value={filters.status ?? ''}
        onChange={(e) =>
          onChange({
            status: (e.target.value || undefined) as ListFilters['status'],
            page: 1,
          })
        }
        options={[
          { value: '', label: 'All' },
          { value: 'draft', label: 'Draft' },
          { value: 'completed', label: 'Completed' },
        ]}
      />
      <Select
        label="Sort"
        value={filters.sortOrder}
        onChange={(e) =>
          onChange({ sortOrder: e.target.value as ListFilters['sortOrder'], page: 1 })
        }
        options={[
          { value: 'desc', label: 'Newest first' },
          { value: 'asc', label: 'Oldest first' },
        ]}
      />
    </Row>
  )
}

const Row = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.md};
  align-items: end;
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`
