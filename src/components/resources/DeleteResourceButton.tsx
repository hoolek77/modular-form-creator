import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../design-system'
import { ConfirmDialog } from '../confirm/ConfirmDialog'
import { useDeleteResource } from '../../hooks/useDeleteResource'
import { useToast } from '../../contexts/ToastContext/useToast'
import { isApiError } from '../../lib/errors'
import type { Resource } from '../../types/resource'

interface Props {
  resource: Resource
}

export function DeleteResourceButton({ resource }: Props) {
  const [open, setOpen] = useState(false)
  const mutation = useDeleteResource()
  const navigate = useNavigate()
  const { pushToast } = useToast()

  const handleConfirm = async () => {
    try {
      await mutation.mutateAsync(resource.resourceId)
      pushToast(`Resource "${resource.name}" deleted`, 'success')
      navigate('/resources')
    } catch (err) {
      pushToast(
        isApiError(err) ? err.message : 'Failed to delete resource',
        'error',
      )
    }
  }

  return (
    <>
      <Button variant="ghost" onClick={() => setOpen(true)}>
        Delete resource
      </Button>
      <ConfirmDialog
        isOpen={open}
        onClose={() => (mutation.isPending ? null : setOpen(false))}
        onConfirm={handleConfirm}
        title="Delete resource"
        description={`Permanently delete "${resource.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
        isBusy={mutation.isPending}
        destructive
      />
    </>
  )
}
