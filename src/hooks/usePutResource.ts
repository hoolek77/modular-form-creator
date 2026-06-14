import { useMutation, useQueryClient } from '@tanstack/react-query'
import { putResource, type PutResourcePayload } from '../api/resources'
import { resourceKeys } from '../api/queryKeys'
import type { Resource } from '../types/resource'

export function usePutResource(id: string | number) {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (payload: PutResourcePayload) => putResource(id, payload),
    onSuccess: (resource: Resource) => {
      qc.setQueryData(resourceKeys.detail(resource._id), resource)
      qc.setQueryData(resourceKeys.detail(resource.resourceId), resource)
      qc.invalidateQueries({ queryKey: resourceKeys.lists() })
    },
  })
}
