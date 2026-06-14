import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  defaultListFilters,
  listFiltersSchema,
  type ListFilters,
} from '../schemas/filters.schema'

export function useResourceListFilters() {
  const [searchParams, setSearchParams] = useSearchParams()

  const filters = useMemo<ListFilters>(() => {
    const raw = {
      page: searchParams.get('page') ?? undefined,
      pageSize: searchParams.get('pageSize') ?? undefined,
      status: searchParams.get('status') ?? undefined,
      name: searchParams.get('name') ?? undefined,
      sortOrder: searchParams.get('sortOrder') ?? undefined,
    }

    return listFiltersSchema.parse(raw)
  }, [searchParams])

  const setFilters = useCallback(
    (next: Partial<ListFilters>) => {
      setSearchParams(
        (prev) => {
          const merged: ListFilters = { ...filters, ...next }
          const params = new URLSearchParams(prev)
          if (merged.page !== defaultListFilters.page) {
            params.set('page', String(merged.page))
          } else {
            params.delete('page')
          }
          if (merged.pageSize !== defaultListFilters.pageSize) {
            params.set('pageSize', String(merged.pageSize))
          } else {
            params.delete('pageSize')
          }
          if (merged.status) {
            params.set('status', merged.status)
          } else {
            params.delete('status')
          }
          if (merged.name && merged.name.length > 0) {
            params.set('name', merged.name)
          } else {
            params.delete('name')
          }
          if (merged.sortOrder !== defaultListFilters.sortOrder) {
            params.set('sortOrder', merged.sortOrder)
          } else {
            params.delete('sortOrder')
          }

          return params
        },
        { replace: false },
      )
    },
    [filters, setSearchParams],
  )

  return [filters, setFilters] as const
}
