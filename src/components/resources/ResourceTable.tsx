import { useState } from 'react'
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'
import { IconButton } from '../../design-system'
import type { Resource } from '../../types/resource'
import { StatusBadge } from './StatusBadge'
import { ConfirmDialog } from '../confirm/ConfirmDialog'
import { useDeleteResource } from '../../hooks/useDeleteResource'
import { useToast } from '../../contexts/ToastContext/useToast'
import { isApiError } from '../../lib/errors'

interface Props {
  resources: Resource[]
}

function formatDate(input: string): string {
  try {
    return new Date(input).toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return input
  }
}

export function ResourceTable({ resources }: Props) {
  const navigate = useNavigate()
  const { pushToast } = useToast()
  const deleteMutation = useDeleteResource()
  const [pendingDelete, setPendingDelete] = useState<Resource | null>(null)

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return
    try {
      await deleteMutation.mutateAsync(pendingDelete.resourceId)
      pushToast(`Resource "${pendingDelete.name}" deleted`, 'success')
      setPendingDelete(null)
    } catch (err) {
      pushToast(
        isApiError(err) ? err.message : 'Failed to delete resource',
        'error',
      )
    }
  }

  return (
    <>
      <Table>
        <thead>
          <tr>
            <Th>Name</Th>
            <Th>Status</Th>
            <Th>Created</Th>
            <Th>Updated</Th>
            <Th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {resources.map((r) => (
            <Row
              key={r._id}
              onClick={() => navigate(`/resources/${r.resourceId}`)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') navigate(`/resources/${r.resourceId}`)
              }}
            >
              <Td>
                <strong>{r.name}</strong>
                <ResourceIdLine>#{r.resourceId}</ResourceIdLine>
              </Td>
              <Td>
                <StatusBadge status={r.status} />
              </Td>
              <Td>{formatDate(r.createdAt)}</Td>
              <Td>{formatDate(r.updatedAt)}</Td>
              <Td onClick={(e) => e.stopPropagation()}>
                <Actions>
                  <IconButton
                    variant="ghost"
                    size="small"
                    aria-label={`Open ${r.name}`}
                    onClick={() => navigate(`/resources/${r.resourceId}`)}
                  >
                    →
                  </IconButton>
                  <IconButton
                    variant="ghost"
                    size="small"
                    aria-label={`Delete ${r.name}`}
                    onClick={() => setPendingDelete(r)}
                  >
                    ×
                  </IconButton>
                </Actions>
              </Td>
            </Row>
          ))}
        </tbody>
      </Table>

      <ConfirmDialog
        isOpen={pendingDelete !== null}
        onClose={() => (deleteMutation.isPending ? null : setPendingDelete(null))}
        onConfirm={handleConfirmDelete}
        title="Delete resource"
        description={`This will permanently remove "${pendingDelete?.name ?? ''}". This action cannot be undone.`}
        confirmLabel="Delete"
        isBusy={deleteMutation.isPending}
        destructive
      />
    </>
  )
}

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  overflow: hidden;
`

const Th = styled.th`
  text-align: left;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({ theme }) => theme.colors.inkMuted};
  font-weight: 600;
  padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.md}`};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surfaceAlt};
`

const Row = styled.tr`
  cursor: pointer;
  transition: background 0.15s ease;
  &:hover {
    background: ${({ theme }) => theme.colors.surfaceAlt};
  }
  &:focus {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: -2px;
  }
  &:not(:last-child) td {
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  }
`

const Td = styled.td`
  padding: ${({ theme }) => `${theme.spacing.md}`};
  color: ${({ theme }) => theme.colors.ink};
  font-size: 0.95rem;
`

const ResourceIdLine = styled.div`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.inkMuted};
`

const Actions = styled.div`
  display: inline-flex;
  gap: ${({ theme }) => theme.spacing.xs};
`
