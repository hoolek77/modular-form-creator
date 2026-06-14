import { useContext } from 'react'
import { CompletedEditsBufferContext } from './context'

export function useCompletedEditsBuffer() {
  const value = useContext(CompletedEditsBufferContext)
  if (!value) {
    throw new Error(
      'useCompletedEditsBuffer must be used inside <CompletedEditsBufferProvider>',
    )
  }

  return value
}
