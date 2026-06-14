import styled from 'styled-components'
import { Button } from '../../design-system'
import type { Pagination } from '../../types/resource'

interface Props {
  pagination: Pagination
  onPageChange: (page: number) => void
}

export function PaginationBar({ pagination, onPageChange }: Props) {
  const { page, totalPages, totalItems } = pagination
  if (totalPages <= 1 && totalItems <= 0) return null

  return (
    <Wrap>
      <Info>
        Page {page} of {totalPages} — {totalItems} resource
        {totalItems === 1 ? '' : 's'}
      </Info>
      <Buttons>
        <Button
          variant="ghost"
          size="small"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          state={page <= 1 ? 'disabled' : 'normal'}
        >
          Previous
        </Button>
        <Button
          variant="ghost"
          size="small"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          state={page >= totalPages ? 'disabled' : 'normal'}
        >
          Next
        </Button>
      </Buttons>
    </Wrap>
  )
}

const Wrap = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: ${({ theme }) => theme.spacing.md};
`

const Info = styled.span`
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: 0.9rem;
`

const Buttons = styled.div`
  display: inline-flex;
  gap: ${({ theme }) => theme.spacing.sm};
`
