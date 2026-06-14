import { describe, expect, it } from 'vitest'
import { projectDetailsSchema } from './projectDetails.schema'

const valid = {
  projectName: 'Project Alpha',
  budget: '50000',
  category: 'internal' as const,
  options: ['FE devs', 'Designer'] as const,
}

describe('projectDetailsSchema', () => {
  it('accepts a valid payload', () => {
    expect(() => projectDetailsSchema.parse(valid)).not.toThrow()
  })

  it('rejects non-integer budget', () => {
    expect(() => projectDetailsSchema.parse({ ...valid, budget: '50.5' })).toThrow()
    expect(() => projectDetailsSchema.parse({ ...valid, budget: 'abc' })).toThrow()
  })

  it('rejects empty options', () => {
    expect(() => projectDetailsSchema.parse({ ...valid, options: [] })).toThrow()
  })

  it('rejects unknown category', () => {
    expect(() =>
      projectDetailsSchema.parse({ ...valid, category: 'mystery' }),
    ).toThrow()
  })

  it('rejects unknown team option', () => {
    expect(() =>
      projectDetailsSchema.parse({ ...valid, options: ['Marketing'] }),
    ).toThrow()
  })
})
