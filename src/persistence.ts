import { seedState, type DemoState } from './domain'

export const STORAGE_KEY = 'helpmi-demo-state-v4'

export function restoreState(storage: Pick<Storage, 'getItem'>): DemoState {
  try {
    const stored = storage.getItem(STORAGE_KEY)
    return stored ? { ...structuredClone(seedState), ...JSON.parse(stored) as DemoState } : structuredClone(seedState)
  } catch { return structuredClone(seedState) }
}
