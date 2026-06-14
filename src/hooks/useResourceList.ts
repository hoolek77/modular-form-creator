import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { listResources } from '../api/resources'
import { resourceKeys } from '../api/queryKeys'
import type { ListParams } from '../types/resource'

export function useResourceList(params: ListParams) {
  return useQuery({
    queryKey: resourceKeys.list(params),
    queryFn: () => listResources(params),
    placeholderData: keepPreviousData,
  })
}
