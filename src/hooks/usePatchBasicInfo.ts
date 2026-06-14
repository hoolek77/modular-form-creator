import { useMutation, useQueryClient } from '@tanstack/react-query'
import { patchBasicInfo } from '../api/resources'
import { resourceKeys } from '../api/queryKeys'
import type { Resource } from '../types/resource'
import type { BasicInfoInput } from '../schemas/basicInfo.schema'

export function usePatchBasicInfo(id: string | number) {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (data: BasicInfoInput) => patchBasicInfo(id, data),
    onSuccess: (resource: Resource) => {
      qc.setQueryData(resourceKeys.detail(resource._id), resource)
      qc.setQueryData(resourceKeys.detail(resource.resourceId), resource)
      qc.invalidateQueries({ queryKey: resourceKeys.lists() })
    },
  })
}
