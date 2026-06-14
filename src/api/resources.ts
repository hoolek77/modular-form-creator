import { api } from '../lib/api'
import type {
  ListParams,
  Resource,
  ResourceListResponse,
} from '../types/resource'
import type { BasicInfoInput } from '../schemas/basicInfo.schema'
import type { ProjectDetailsInput } from '../schemas/projectDetails.schema'

function buildQuery(params: ListParams): string {
  const search = new URLSearchParams()
  if (params.page !== undefined) search.set('page', String(params.page))
  if (params.pageSize !== undefined) search.set('pageSize', String(params.pageSize))
  if (params.status) search.set('status', params.status)
  if (params.name && params.name.trim()) search.set('name', params.name.trim())
  if (params.sortOrder) search.set('sortOrder', params.sortOrder)
  const qs = search.toString()

  return qs ? `?${qs}` : ''
}

export const listResources = (params: ListParams = {}) =>
  api<ResourceListResponse>(`api/resources${buildQuery(params)}`)

export const getResource = (id: string | number) =>
  api<Resource>(`api/resources/${id}`)

export const createResource = (payload: { resourceName: string }) =>
  api<Resource>('api/resources', { method: 'POST', json: payload })

export const patchBasicInfo = (id: string | number, data: BasicInfoInput) =>
  api<Resource>(`api/resources/${id}/basic-info`, { method: 'PATCH', json: data })

export const patchProjectDetails = (
  id: string | number,
  data: ProjectDetailsInput,
) =>
  api<Resource>(`api/resources/${id}/project-details`, {
    method: 'PATCH',
    json: data,
  })

export const provisionResource = (id: string | number) =>
  api<Resource>(`api/resources/${id}/provisioning`, { method: 'PATCH' })

export interface PutResourcePayload {
  name: string
  basicInfo: BasicInfoInput
  projectDetails: ProjectDetailsInput
}

export const putResource = (id: string | number, payload: PutResourcePayload) =>
  api<Resource>(`api/resources/${id}`, { method: 'PUT', json: payload })

export const deleteResource = (id: string | number) =>
  api<Resource>(`api/resources/${id}`, { method: 'DELETE' })
