import { describe, expect, it } from 'vitest'
import { basicInfoSchema } from './basicInfo.schema'

const valid = {
  resourceName: 'Sample-Resource 1',
  owner: 'Jane Doe',
  email: 'jane@example.com',
  description: 'A short description.',
  priority: 'medium' as const,
}

describe('basicInfoSchema', () => {
  it('accepts a valid payload', () => {
    expect(() => basicInfoSchema.parse(valid)).not.toThrow()
  })

  it('rejects empty owner', () => {
    expect(() => basicInfoSchema.parse({ ...valid, owner: '' })).toThrow()
  })

  it('rejects owner containing digits', () => {
    expect(() => basicInfoSchema.parse({ ...valid, owner: 'Jane 2' })).toThrow()
  })

  it('rejects invalid email', () => {
    expect(() => basicInfoSchema.parse({ ...valid, email: 'not-an-email' })).toThrow()
  })

  it('rejects unsupported priority', () => {
    expect(() => basicInfoSchema.parse({ ...valid, priority: 'urgent' })).toThrow()
  })

  it('accepts resource name with hyphens', () => {
    const parsed = basicInfoSchema.parse({
      ...valid,
      resourceName: 'A-1-Name',
    })
    expect(parsed.resourceName).toBe('A-1-Name')
  })

  it('rejects resource name with punctuation', () => {
    expect(() =>
      basicInfoSchema.parse({ ...valid, resourceName: 'Bad!Name' }),
    ).toThrow()
  })
})
