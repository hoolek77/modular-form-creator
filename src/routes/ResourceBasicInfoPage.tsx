import { useParams } from 'react-router-dom'
import { useResource } from '../hooks/useResource'
import { LoadingState } from '../components/feedback/LoadingState'
import { ResourceErrorState } from '../components/feedback/ResourceErrorState'
import { BasicInfoForm } from '../features/basicInfo/BasicInfoForm'

export function ResourceBasicInfoPage() {
  const { resourceId } = useParams<{ resourceId: string }>()
  const { data: resource, isLoading, isError, error, refetch } =
    useResource(resourceId)

  if (isLoading) return <LoadingState />
  if (isError || !resource) {
    return <ResourceErrorState error={error} onRetry={refetch} />
  }

  return <BasicInfoForm resource={resource} />
}
