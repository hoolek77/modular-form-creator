import { describe, expect, it } from 'vitest'
import { composeResourcePayload } from './mergeResource'
import type { Resource } from '../../types/resource'

const baseResource: Resource = {
  _id: 'abc',
  resourceId: 1,
  name: 'Original',
  status: 'completed',
  basicInfo: {
    resourceName: 'Original',
    owner: 'Jane Doe',
    email: 'jane@example.com',
    description: 'Original description',
    priority: 'low',
  },
  projectDetails: {
    projectName: 'Original Project',
    budget: '1000',
    category: 'internal',
    options: ['FE devs'],
  },
  createdAt: '2024-01-01',
  updatedAt: '2024-01-01',
}

describe('composeResourcePayload', () => {
  it('returns server values when no buffer is provided', () => {
    const payload = composeResourcePayload(baseResource)
    expect(payload.name).toBe('Original')
    expect(payload.basicInfo.owner).toBe('Jane Doe')
    expect(payload.projectDetails.projectName).toBe('Original Project')
  })

  it('prefers buffered basicInfo when present', () => {
    const payload = composeResourcePayload(baseResource, {
      basicInfo: {
        resourceName: 'Original',
        owner: 'Other Person',
        email: 'other@example.com',
        description: 'Edited',
        priority: 'high',
      },
      updatedAt: Date.now(),
    })
    expect(payload.basicInfo.owner).toBe('Other Person')
    expect(payload.basicInfo.priority).toBe('high')
    expect(payload.projectDetails.projectName).toBe('Original Project')
  })

  it('prefers buffered projectDetails when present', () => {
    const payload = composeResourcePayload(baseResource, {
      projectDetails: {
        projectName: 'Edited Project',
        budget: '2000',
        category: 'external',
        options: ['Designer'],
      },
      updatedAt: Date.now(),
    })
    expect(payload.projectDetails.projectName).toBe('Edited Project')
    expect(payload.projectDetails.budget).toBe('2000')
    expect(payload.basicInfo.owner).toBe('Jane Doe')
  })

  it('derives name from basicInfo.resourceName', () => {
    const payload = composeResourcePayload(baseResource)
    expect(payload.name).toBe(payload.basicInfo.resourceName)
  })
})
