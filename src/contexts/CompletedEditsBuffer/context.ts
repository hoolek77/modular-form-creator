import { createContext } from 'react'
import type { CompletedEditsBufferValue } from './types'

export const CompletedEditsBufferContext =
  createContext<CompletedEditsBufferValue | null>(null)
