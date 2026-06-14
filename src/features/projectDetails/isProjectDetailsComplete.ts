import type { ProjectDetails } from '../../types/resource'

export function isProjectDetailsComplete(details: ProjectDetails): boolean {
  return Boolean(
    details.projectName &&
      details.budget &&
      details.category &&
      details.options.length > 0,
  )
}
