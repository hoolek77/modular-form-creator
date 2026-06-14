import styled from 'styled-components'
import { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Card, CheckboxGroup, Input, Select } from '../../design-system'
import {
  projectDetailsSchema,
  type ProjectDetailsInput,
} from '../../schemas/projectDetails.schema'
import { TEAM_OPTIONS } from '../../schemas/primitives'
import type { ProjectDetails, Resource } from '../../types/resource'
import { usePatchProjectDetails } from '../../hooks/usePatchProjectDetails'
import { useCompletedEditsBuffer } from '../../contexts/CompletedEditsBuffer/useCompletedEditsBuffer'
import { useToast } from '../../contexts/ToastContext/useToast'
import {
  isApiError,
  getFieldErrorFromMessage,
  type FieldError,
} from '../../lib/errors'
import { isBasicInfoComplete } from '../basicInfo/isBasicInfoComplete'

interface Props {
  resource: Resource
}

function toDefaults(details: ProjectDetails): ProjectDetailsInput {
  return {
    projectName: details.projectName,
    budget: details.budget,
    category: (details.category || 'internal') as ProjectDetailsInput['category'],
    options: details.options.filter((o): o is ProjectDetailsInput['options'][number] =>
      (TEAM_OPTIONS as readonly string[]).includes(o),
    ),
  }
}

export function ProjectDetailsForm({ resource }: Props) {
  const buffer = useCompletedEditsBuffer()
  const patchMutation = usePatchProjectDetails(resource._id)
  const navigate = useNavigate()
  const { pushToast } = useToast()

  const isCompleted = resource.status === 'completed'
  const basicComplete = isBasicInfoComplete(resource.basicInfo)
  const blockedByBasic = !isCompleted && !basicComplete

  const bufferedEntry = buffer.get(resource._id)
  const initialDefaults: ProjectDetailsInput =
    isCompleted && bufferedEntry?.projectDetails
      ? bufferedEntry.projectDetails
      : toDefaults(resource.projectDetails)

  const {
    register,
    handleSubmit,
    reset,
    setError,
    control,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProjectDetailsInput>({
    resolver: zodResolver(projectDetailsSchema),
    defaultValues: initialDefaults,
    mode: 'onSubmit',
  })

  useEffect(() => {
    const bufferedNow = buffer.get(resource._id)
    const seed: ProjectDetailsInput =
      resource.status === 'completed' && bufferedNow?.projectDetails
        ? bufferedNow.projectDetails
        : toDefaults(resource.projectDetails)
    reset(seed)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resource._id, resource.status, resource.projectDetails, reset])

  const applyFieldError = (err: unknown): FieldError | null => {
    if (!isApiError(err)) return null
    const fieldErr = getFieldErrorFromMessage(err.message)
    if (!fieldErr) return null
    setError(fieldErr.field as keyof ProjectDetailsInput, {
      message: fieldErr.message,
    })

    return fieldErr
  }

  const onSubmit = handleSubmit(async (data) => {
    if (isCompleted) {
      buffer.setProjectDetails(resource._id, data)
      pushToast('Saved to pending changes — submit from the overview', 'success')
      navigate(`/resources/${resource.resourceId}`)

      return
    }
    try {
      await patchMutation.mutateAsync(data)
      pushToast('Project Details saved', 'success')
    } catch (err) {
      const handled = applyFieldError(err)
      if (!handled) {
        pushToast(
          isApiError(err) ? err.message : 'Failed to save Project Details',
          'error',
        )
      }
    }
  })

  const fieldsDisabled = isSubmitting || patchMutation.isPending
  const fieldState = blockedByBasic
    ? 'locked'
    : fieldsDisabled
      ? 'disabled'
      : 'normal'

  return (
    <FormCard>
      {blockedByBasic && (
        <LockBanner>
          <span>Project Details unlock once Basic Info is complete.</span>
          <Link to={`/resources/${resource.resourceId}/basic-info`}>
            <Button variant="primary" size="small">
              Go to Basic Info
            </Button>
          </Link>
        </LockBanner>
      )}

      {isCompleted && (
        <CompletedBanner>
          This resource is completed. Saving here stages your edit locally —
          submit from the overview to persist via <code>PUT</code>.
        </CompletedBanner>
      )}

      <Form onSubmit={onSubmit} noValidate>
        <Input
          label="Project name"
          placeholder="Project Alpha"
          {...register('projectName')}
          state={fieldState}
          readOnly={blockedByBasic}
          error={errors.projectName?.message}
        />

        <Input
          label="Budget"
          placeholder="e.g. 50000"
          inputMode="numeric"
          {...register('budget')}
          state={fieldState}
          readOnly={blockedByBasic}
          helperText="Integers only."
          error={errors.budget?.message}
        />

        <Select
          label="Category"
          {...register('category')}
          state={fieldState}
          disabled={blockedByBasic}
          error={errors.category?.message}
          options={[
            { value: 'internal', label: 'Internal' },
            { value: 'external', label: 'External' },
            { value: 'vendor', label: 'Vendor' },
          ]}
        />

        <Controller
          control={control}
          name="options"
          render={({ field, fieldState: f }) => (
            <CheckboxGroup
              label="Team members"
              options={[...TEAM_OPTIONS]}
              value={field.value ?? []}
              onChange={(next) =>
                field.onChange(
                  next.filter((o): o is ProjectDetailsInput['options'][number] =>
                    (TEAM_OPTIONS as readonly string[]).includes(o),
                  ),
                )
              }
              helper="Select at least one."
              error={f.error?.message}
              disabled={blockedByBasic || fieldsDisabled}
            />
          )}
        />

        <Actions>
          <Button
            type="submit"
            variant="primary"
            state={
              blockedByBasic || fieldsDisabled || (!isDirty && !isCompleted)
                ? blockedByBasic
                  ? 'locked'
                  : 'disabled'
                : 'normal'
            }
            disabled={
              blockedByBasic || fieldsDisabled || (!isDirty && !isCompleted)
            }
          >
            {fieldsDisabled
              ? 'Saving…'
              : isCompleted
                ? 'Stage changes'
                : 'Save Project Details'}
          </Button>
        </Actions>
      </Form>
    </FormCard>
  )
}

const FormCard = styled(Card)`
  padding: ${({ theme }) => theme.spacing.xl};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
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

const LockBanner = styled.div`
  background: ${({ theme }) => theme.colors.surfaceAlt};
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.radii.sm};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  color: ${({ theme }) => theme.colors.inkStrong};
  border: 1px dashed ${({ theme }) => theme.colors.border};

  a {
    text-decoration: none;
  }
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
