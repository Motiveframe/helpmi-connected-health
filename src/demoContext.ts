import { createContext, useContext, type Dispatch } from 'react'
import type { DemoAction, DemoState } from './domain'

export const DemoContext = createContext<{ state: DemoState; dispatch: Dispatch<DemoAction> } | null>(null)

export function useDemo() {
  const value = useContext(DemoContext)
  if (!value) throw new Error('useDemo must be used inside DemoProvider')
  return value
}
