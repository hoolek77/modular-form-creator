import { useQuery } from '@tanstack/react-query'
import { getResource } from '../api/resources'
import { resourceKeys } from '../api/queryKeys'

export function useResource(id: string | undefined) {
  return useQuery({
    queryKey: resourceKeys.detail(id ?? ''),
    queryFn: () => getResource(id!),
    enabled: Boolean(id),
  })
}
