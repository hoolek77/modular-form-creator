import type { BasicInfoInput } from '../../schemas/basicInfo.schema'
import type { ProjectDetailsInput } from '../../schemas/projectDetails.schema'

export interface BufferEntry {
  basicInfo?: BasicInfoInput
  projectDetails?: ProjectDetailsInput
  updatedAt: number
}

export interface CompletedEditsBufferValue {
  get: (id: string) => BufferEntry | undefined
  setBasicInfo: (id: string, data: BasicInfoInput) => void
  setProjectDetails: (id: string, data: ProjectDetailsInput) => void
  discard: (id: string) => void
  hasPending: (id: string) => boolean
}
