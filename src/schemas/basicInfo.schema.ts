import { z } from 'zod'
import { NAME_REGEX, OWNER_REGEX, PRIORITY_VALUES } from './primitives'

export const basicInfoSchema = z.object({
  resourceName: z
    .string()
    .trim()
    .min(1, 'Resource name is required')
    .max(255, 'Resource name must be at most 255 characters')
    .regex(NAME_REGEX, 'Only letters, numbers, spaces, and hyphens are allowed'),
  owner: z
    .string()
    .trim()
    .min(1, 'Owner is required')
    .max(255, 'Owner must be at most 255 characters')
    .regex(OWNER_REGEX, 'Only letters and spaces are allowed'),
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .email('Must be a valid email address'),
  description: z
    .string()
    .trim()
    .min(1, 'Description is required')
    .max(1000, 'Description must be at most 1000 characters'),
  priority: z.enum(PRIORITY_VALUES, {
    message: 'Select a priority',
  }),
})

export type BasicInfoInput = z.infer<typeof basicInfoSchema>
