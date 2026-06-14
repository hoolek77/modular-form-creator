import { z } from 'zod'
import {
  INTEGER_REGEX,
  NAME_REGEX,
  PROJECT_CATEGORY_VALUES,
  TEAM_OPTIONS,
} from './primitives'

export const projectDetailsSchema = z.object({
  projectName: z
    .string()
    .trim()
    .min(1, 'Project name is required')
    .max(255, 'Project name must be at most 255 characters')
    .regex(NAME_REGEX, 'Only letters, numbers, spaces, and hyphens are allowed'),
  budget: z
    .string()
    .trim()
    .min(1, 'Budget is required')
    .regex(INTEGER_REGEX, 'Budget must be a positive integer'),
  category: z.enum(PROJECT_CATEGORY_VALUES, {
    message: 'Select a category',
  }),
  options: z
    .array(z.enum(TEAM_OPTIONS))
    .min(1, 'Select at least one team member'),
})

export type ProjectDetailsInput = z.infer<typeof projectDetailsSchema>
