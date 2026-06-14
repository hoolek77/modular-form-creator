import styled from 'styled-components'
import { Button } from '../../design-system'
import type { Resource } from '../../types/resource'
import { isBasicInfoComplete } from '../../features/basicInfo/isBasicInfoComplete'
import { isProjectDetailsComplete } from '../../features/projectDetails/isProjectDetailsComplete'
import { useProvisionResource } from '../../hooks/useProvisionResource'
import { useToast } from '../../contexts/ToastContext/useToast'
import { isApiError } from '../../lib/errors'

interface Props {
  resource: Resource
}

export function ProvisionButton({ resource }: Props) {
  const mutation = useProvisionResource(resource._id)
  const { pushToast } = useToast()
  if (resource.status === 'completed') return null

  const basicComplete = isBasicInfoComplete(resource.basicInfo)
  const projectComplete = isProjectDetailsComplete(resource.projectDetails)
  const canProvision = basicComplete && projectComplete

  const handleClick = async () => {
    try {
      await mutation.mutateAsync()
      pushToast('Resource provisioned', 'success')
    } catch (err) {
      pushToast(
        isApiError(err) ? err.message : 'Failed to provision resource',
        'error',
      )
    }
  }

  let helper: string | null = null
  if (!basicComplete) helper = 'Complete Basic Info first.'
  else if (!projectComplete) helper = 'Complete Project Details first.'

  return (
    <Wrap>
      <Button
        variant="primary"
        size="large"
        onClick={handleClick}
        state={canProvision ? 'normal' : 'locked'}
        disabled={!canProvision || mutation.isPending}
      >
        {mutation.isPending ? 'Provisioning…' : 'Provision resource'}
      </Button>
      {helper && <Helper>{helper}</Helper>}
    </Wrap>
  )
}

const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.xs};
`

const Helper = styled.span`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.inkMuted};
`
