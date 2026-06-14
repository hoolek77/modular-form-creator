import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createResource } from '../api/resources'
import { resourceKeys } from '../api/queryKeys'
import type { Resource } from '../types/resource'

export function useCreateResource() {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (payload: { resourceName: string }) => createResource(payload),
    onSuccess: (resource: Resource) => {
      qc.setQueryData(resourceKeys.detail(resource._id), resource)
      qc.setQueryData(resourceKeys.detail(resource.resourceId), resource)
      qc.invalidateQueries({ queryKey: resourceKeys.lists() })
    },
  })
}
