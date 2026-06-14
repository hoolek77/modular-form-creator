export const NAME_REGEX = /^[A-Za-z0-9 -]+$/
export const OWNER_REGEX = /^[A-Za-z ]+$/
export const INTEGER_REGEX = /^\d+$/

export const PRIORITY_VALUES = ['low', 'medium', 'high'] as const
export const PROJECT_CATEGORY_VALUES = ['internal', 'external', 'vendor'] as const
export const TEAM_OPTIONS = [
  'FE devs',
  'BE devs',
  'Designer',
  'Data Eng',
  'Product Owner',
] as const
