export class ApiError extends Error {
  status: number
  details?: unknown

  constructor(status: number, message: string, details?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.details = details
  }
}

export function isApiError(value: unknown): value is ApiError {
  return value instanceof ApiError
}

export interface FieldError {
  field: string
  message: string
}

const FIELD_ERROR_PATTERNS: Array<{ regex: RegExp; field: string }> = [
  { regex: /^resourceName /i, field: 'resourceName' },
  { regex: /^owner /i, field: 'owner' },
  { regex: /^email /i, field: 'email' },
  { regex: /^description /i, field: 'description' },
  { regex: /^priority /i, field: 'priority' },
  { regex: /^projectName /i, field: 'projectName' },
  { regex: /^budget /i, field: 'budget' },
  { regex: /^category /i, field: 'category' },
  { regex: /team member/i, field: 'options' },
]

export function getFieldErrorFromMessage(message: string): FieldError | null {
  for (const { regex, field } of FIELD_ERROR_PATTERNS) {
    if (regex.test(message)) return { field, message }
  }

  return null
}
