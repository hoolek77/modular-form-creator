import { Badge } from '../../design-system'
import type { ResourceStatus } from '../../types/resource'

interface Props {
  status: ResourceStatus
}

export function StatusBadge({ status }: Props) {
  const variant = status === 'completed' ? 'success' : 'info'
  const label = status === 'completed' ? 'Completed' : 'Draft'

  return <Badge variant={variant}>{label}</Badge>
}
