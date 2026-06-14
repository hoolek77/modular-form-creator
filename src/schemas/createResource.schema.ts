import { z } from 'zod'
import { NAME_REGEX } from './primitives'

export const createResourceSchema = z.object({
  resourceName: z
    .string()
    .trim()
    .min(1, 'Resource name is required')
    .max(255, 'Resource name must be at most 255 characters')
    .regex(NAME_REGEX, 'Only letters, numbers, spaces, and hyphens are allowed'),
})

export type CreateResourceInput = z.infer<typeof createResourceSchema>
