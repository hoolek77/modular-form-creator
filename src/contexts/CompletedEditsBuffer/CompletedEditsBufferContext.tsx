import { useCallback, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { BasicInfoInput } from '../../schemas/basicInfo.schema'
import type { ProjectDetailsInput } from '../../schemas/projectDetails.schema'
import type { BufferEntry, CompletedEditsBufferValue } from './types'
import { CompletedEditsBufferContext } from './context'

interface ProviderProps {
  children: ReactNode
}

export function CompletedEditsBufferProvider({ children }: ProviderProps) {
  const [entries, setEntries] = useState<Record<string, BufferEntry>>({})

  const get = useCallback(
    (id: string) => entries[id],
    [entries],
  )

  const setBasicInfo = useCallback((id: string, data: BasicInfoInput) => {
    setEntries((prev) => {
      const current = prev[id]

      return {
        ...prev,
        [id]: {
          ...current,
          basicInfo: data,
          updatedAt: Date.now(),
        },
      }
    })
  }, [])

  const setProjectDetails = useCallback(
    (id: string, data: ProjectDetailsInput) => {
      setEntries((prev) => {
        const current = prev[id]

        return {
          ...prev,
          [id]: {
            ...current,
            projectDetails: data,
            updatedAt: Date.now(),
          },
        }
      })
    },
    [],
  )

  const discard = useCallback((id: string) => {
    setEntries((prev) => {
      if (!(id in prev)) return prev
      const next = { ...prev }
      delete next[id]

      return next
    })
  }, [])

  const hasPending = useCallback(
    (id: string) => {
      const entry = entries[id]

      return Boolean(entry && (entry.basicInfo || entry.projectDetails))
    },
    [entries],
  )

  const value = useMemo<CompletedEditsBufferValue>(
    () => ({ get, setBasicInfo, setProjectDetails, discard, hasPending }),
    [get, setBasicInfo, setProjectDetails, discard, hasPending],
  )

  return (
    <CompletedEditsBufferContext.Provider value={value}>
      {children}
    </CompletedEditsBufferContext.Provider>
  )
}
