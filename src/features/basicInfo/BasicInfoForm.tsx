import styled from 'styled-components'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { Button, Card, Input, Select } from '../../design-system'
import {
  basicInfoSchema,
  type BasicInfoInput,
} from '../../schemas/basicInfo.schema'
import type { Resource, BasicInfo } from '../../types/resource'
import { usePatchBasicInfo } from '../../hooks/usePatchBasicInfo'
import { useCompletedEditsBuffer } from '../../contexts/CompletedEditsBuffer/useCompletedEditsBuffer'
import { useToast } from '../../contexts/ToastContext/useToast'
import {
  isApiError,
  getFieldErrorFromMessage,
  type FieldError,
} from '../../lib/errors'

interface Props {
  resource: Resource
}

function toDefaults(basicInfo: BasicInfo): BasicInfoInput {
  return {
    resourceName: basicInfo.resourceName,
    owner: basicInfo.owner,
    email: basicInfo.email,
    description: basicInfo.description,
    priority: (basicInfo.priority || 'low') as BasicInfoInput['priority'],
  }
}

export function BasicInfoForm({ resource }: Props) {
  const buffer = useCompletedEditsBuffer()
  const patchMutation = usePatchBasicInfo(resource._id)
  const navigate = useNavigate()
  const { pushToast } = useToast()
  const isCompleted = resource.status === 'completed'

  const bufferedEntry = buffer.get(resource._id)
  const initialDefaults: BasicInfoInput =
    isCompleted && bufferedEntry?.basicInfo
      ? bufferedEntry.basicInfo
      : toDefaults(resource.basicInfo)

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<BasicInfoInput>({
    resolver: zodResolver(basicInfoSchema),
    defaultValues: initialDefaults,
    mode: 'onSubmit',
  })

  useEffect(() => {
    const bufferedNow = buffer.get(resource._id)
    const seed: BasicInfoInput =
      resource.status === 'completed' && bufferedNow?.basicInfo
        ? bufferedNow.basicInfo
        : toDefaults(resource.basicInfo)
    reset(seed)
    // We intentionally re-seed when the underlying resource changes (different
    // _id, status flips, or persisted basicInfo changes).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resource._id, resource.status, resource.basicInfo, reset])

  const applyFieldError = (err: unknown): FieldError | null => {
    if (!isApiError(err)) return null
    const fieldErr = getFieldErrorFromMessage(err.message)
    if (!fieldErr) return null
    setError(fieldErr.field as keyof BasicInfoInput, { message: fieldErr.message })

    return fieldErr
  }

  const onSubmit = handleSubmit(async (data) => {
    if (isCompleted) {
      buffer.setBasicInfo(resource._id, data)
      pushToast('Saved to pending changes — submit from the overview', 'success')
      navigate(`/resources/${resource.resourceId}`)

      return
    }
    try {
      await patchMutation.mutateAsync(data)
      pushToast('Basic Info saved', 'success')
    } catch (err) {
      const handled = applyFieldError(err)
      if (!handled) {
        pushToast(
          isApiError(err) ? err.message : 'Failed to save Basic Info',
          'error',
        )
      }
    }
  })

  const fieldsDisabled = isSubmitting || patchMutation.isPending
  const fieldState = fieldsDisabled ? 'disabled' : 'normal'

  return (
    <FormCard>
      <Form onSubmit={onSubmit} noValidate>
        {isCompleted && (
          <CompletedBanner>
            This resource is completed. Saving here stages your edit locally —
            submit from the overview to persist via <code>PUT</code>.
          </CompletedBanner>
        )}

        <Input
          label="Resource name"
          {...register('resourceName')}
          state="locked"
          readOnly
          helperText="Locked after creation. Cannot be changed."
          error={errors.resourceName?.message}
        />

        <Input
          label="Owner"
          placeholder="Jane Doe"
          {...register('owner')}
          state={fieldState}
          error={errors.owner?.message}
        />

        <Input
          label="Email"
          type="email"
          placeholder="jane@example.com"
          {...register('email')}
          state={fieldState}
          error={errors.email?.message}
        />

        <Input
          label="Description"
          multiline
          rows={4}
          placeholder="A short description (max 1000 characters)"
          {...register('description')}
          state={fieldState}
          error={errors.description?.message}
        />

        <Select
          label="Priority"
          {...register('priority')}
          state={fieldState}
          error={errors.priority?.message}
          options={[
            { value: 'low', label: 'Low' },
            { value: 'medium', label: 'Medium' },
            { value: 'high', label: 'High' },
          ]}
        />

        <Actions>
          <Button
            type="submit"
            variant="primary"
            disabled={fieldsDisabled || (!isDirty && !isCompleted)}
            state={
              fieldsDisabled || (!isDirty && !isCompleted) ? 'disabled' : 'normal'
            }
          >
            {fieldsDisabled
              ? 'Saving…'
              : isCompleted
                ? 'Stage changes'
                : 'Save Basic Info'}
          </Button>
        </Actions>
      </Form>
    </FormCard>
  )
}

const FormCard = styled(Card)`
  padding: ${({ theme }) => theme.spacing.xl};
`

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`

const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
`

const CompletedBanner = styled.div`
  background: ${({ theme }) => theme.colors.accentSoft};
  color: ${({ theme }) => theme.colors.inkStrong};
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.radii.sm};
  font-size: 0.92rem;
  code {
    background: rgba(255, 255, 255, 0.55);
    padding: 0 4px;
    border-radius: 4px;
    font-size: 0.85em;
  }
`
