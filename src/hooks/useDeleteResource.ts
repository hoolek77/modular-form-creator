import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteResource } from '../api/resources'
import { resourceKeys } from '../api/queryKeys'
import type { Resource } from '../types/resource'

export function useDeleteResource() {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (id: string | number) => deleteResource(id),
    onSuccess: (resource: Resource) => {
      qc.removeQueries({ queryKey: resourceKeys.detail(resource._id) })
      qc.removeQueries({ queryKey: resourceKeys.detail(resource.resourceId) })
      qc.invalidateQueries({ queryKey: resourceKeys.lists() })
    },
  })
}
