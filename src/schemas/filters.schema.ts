import { z } from 'zod'

export const listFiltersSchema = z.object({
  page: z.coerce.number().int().min(1).catch(1),
  pageSize: z.coerce.number().int().min(1).max(100).catch(10),
  status: z.enum(['draft', 'completed']).optional().catch(undefined),
  name: z.string().catch(''),
  sortOrder: z.enum(['asc', 'desc']).catch('desc'),
})

export type ListFilters = z.infer<typeof listFiltersSchema>

export const defaultListFilters: ListFilters = {
  page: 1,
  pageSize: 10,
  name: '',
  sortOrder: 'desc',
  status: undefined,
}
