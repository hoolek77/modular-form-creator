import { describe, expect, it } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'
import { CompletedEditsBufferProvider } from './CompletedEditsBufferContext'
import { useCompletedEditsBuffer } from './useCompletedEditsBuffer'

const wrapper = ({ children }: { children: ReactNode }) => (
  <CompletedEditsBufferProvider>{children}</CompletedEditsBufferProvider>
)

const basicInfo = {
  resourceName: 'Resource',
  owner: 'Jane',
  email: 'jane@example.com',
  description: 'Sample',
  priority: 'low' as const,
}

const projectDetails = {
  projectName: 'P',
  budget: '100',
  category: 'internal' as const,
  options: ['FE devs'] as Array<'FE devs'>,
}

describe('CompletedEditsBuffer', () => {
  it('stores and retrieves a basicInfo buffer entry', () => {
    const { result } = renderHook(() => useCompletedEditsBuffer(), { wrapper })
    expect(result.current.hasPending('id-1')).toBe(false)
    act(() => result.current.setBasicInfo('id-1', basicInfo))
    expect(result.current.hasPending('id-1')).toBe(true)
    expect(result.current.get('id-1')?.basicInfo?.owner).toBe('Jane')
  })

  it('keeps two ids independent', () => {
    const { result } = renderHook(() => useCompletedEditsBuffer(), { wrapper })
    act(() => result.current.setBasicInfo('id-1', basicInfo))
    act(() => result.current.setProjectDetails('id-2', projectDetails))
    expect(result.current.hasPending('id-1')).toBe(true)
    expect(result.current.hasPending('id-2')).toBe(true)
    expect(result.current.get('id-1')?.projectDetails).toBeUndefined()
    expect(result.current.get('id-2')?.basicInfo).toBeUndefined()
  })

  it('discards entries', () => {
    const { result } = renderHook(() => useCompletedEditsBuffer(), { wrapper })
    act(() => result.current.setBasicInfo('id-1', basicInfo))
    act(() => result.current.discard('id-1'))
    expect(result.current.hasPending('id-1')).toBe(false)
    expect(result.current.get('id-1')).toBeUndefined()
  })

  it('does not survive a fresh mount (refresh simulation)', () => {
    const first = renderHook(() => useCompletedEditsBuffer(), { wrapper })
    act(() => first.result.current.setBasicInfo('id-1', basicInfo))
    first.unmount()
    const second = renderHook(() => useCompletedEditsBuffer(), { wrapper })
    expect(second.result.current.hasPending('id-1')).toBe(false)
  })
})
