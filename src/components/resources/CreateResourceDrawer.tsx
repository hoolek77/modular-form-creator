import styled from 'styled-components'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { Button, Drawer, Input } from '../../design-system'
import {
  createResourceSchema,
  type CreateResourceInput,
} from '../../schemas/createResource.schema'
import { useCreateResource } from '../../hooks/useCreateResource'
import { useToast } from '../../contexts/ToastContext/useToast'
import { isApiError, getFieldErrorFromMessage } from '../../lib/errors'

interface Props {
  isOpen: boolean
  onClose: () => void
}

export function CreateResourceDrawer({ isOpen, onClose }: Props) {
  const navigate = useNavigate()
  const { pushToast } = useToast()
  const createMutation = useCreateResource()
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<CreateResourceInput>({
    resolver: zodResolver(createResourceSchema),
    defaultValues: { resourceName: '' },
  })

  useEffect(() => {
    if (!isOpen) reset({ resourceName: '' })
  }, [isOpen, reset])

  const onSubmit = handleSubmit(async (data) => {
    try {
      const created = await createMutation.mutateAsync(data)
      pushToast(`Resource "${created.name}" created`, 'success')
      onClose()
      navigate(`/resources/${created.resourceId}/basic-info`)
    } catch (err) {
      if (isApiError(err)) {
        const field = getFieldErrorFromMessage(err.message)
        if (field && field.field === 'resourceName') {
          setError('resourceName', { message: field.message })

          return
        }

        pushToast(err.message, 'error')
      } else {
        pushToast('Failed to create resource', 'error')
      }
    }
  })

  return (
    <Drawer title="New resource" isOpen={isOpen} onClose={onClose}>
      <Form onSubmit={onSubmit} noValidate>
        <Input
          label="Resource name"
          helperText="Letters, numbers, spaces, and hyphens only. Cannot be changed after creation."
          {...register('resourceName')}
          error={errors.resourceName?.message}
          autoFocus
        />
        <Actions>
          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
            disabled={createMutation.isPending}
            state={createMutation.isPending ? 'disabled' : 'normal'}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            disabled={createMutation.isPending}
            state={createMutation.isPending ? 'disabled' : 'normal'}
          >
            {createMutation.isPending ? 'Creating…' : 'Create resource'}
          </Button>
        </Actions>
      </Form>
    </Drawer>
  )
}

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`

const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.spacing.sm};
`
