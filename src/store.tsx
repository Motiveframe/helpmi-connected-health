import { useEffect, useReducer, type ReactNode } from 'react'
import { demoReducer, seedState } from './domain'
import { DemoContext } from './demoContext'
import { restoreState, STORAGE_KEY } from './persistence'

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(demoReducer, seedState, () => restoreState(localStorage))
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)) }, [state])
  return <DemoContext.Provider value={{ state, dispatch }}>{children}</DemoContext.Provider>
}
