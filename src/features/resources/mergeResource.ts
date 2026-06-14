import type { Resource } from '../../types/resource'
import type { BasicInfoInput } from '../../schemas/basicInfo.schema'
import type { ProjectDetailsInput } from '../../schemas/projectDetails.schema'
import type { BufferEntry } from '../../contexts/CompletedEditsBuffer/types'
import type { PutResourcePayload } from '../../api/resources'

export function composeResourcePayload(
  resource: Resource,
  buffer?: BufferEntry,
): PutResourcePayload {
  const basicInfo: BasicInfoInput =
    buffer?.basicInfo ?? (resource.basicInfo as BasicInfoInput)
  const projectDetails: ProjectDetailsInput =
    buffer?.projectDetails ?? (resource.projectDetails as ProjectDetailsInput)

  return {
    name: basicInfo.resourceName,
    basicInfo,
    projectDetails,
  }
}
