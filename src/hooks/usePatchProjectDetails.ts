import { useMutation, useQueryClient } from '@tanstack/react-query'
import { patchProjectDetails } from '../api/resources'
import { resourceKeys } from '../api/queryKeys'
import type { Resource } from '../types/resource'
import type { ProjectDetailsInput } from '../schemas/projectDetails.schema'

export function usePatchProjectDetails(id: string | number) {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (data: ProjectDetailsInput) => patchProjectDetails(id, data),
    onSuccess: (resource: Resource) => {
      qc.setQueryData(resourceKeys.detail(resource._id), resource)
      qc.setQueryData(resourceKeys.detail(resource.resourceId), resource)
    },
  })
}
