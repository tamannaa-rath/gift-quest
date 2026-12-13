import type { Stocking } from '../types'

// Saved gifts live in this browser's localStorage, so they survive a page refresh.
const KEY = 'gift-quest-stockings'
const STATUSES = ['To buy', 'Bought', 'Wrapped']

// Only keep entries that look like real stockings (protects against old or broken data)
function isStocking(x: unknown): x is Stocking {
  const s = x as Stocking
  return (
    typeof s === 'object' &&
    s !== null &&
    typeof s.name === 'string' &&
    typeof s.gift === 'string' &&
    typeof s.price === 'number' &&
    typeof s.budget === 'number' &&
    STATUSES.includes(s.status)
  )
}

export function loadStockings(): Stocking[] {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(saved) ? saved.filter(isStocking) : []
  } catch {
    return []
  }
}

export function saveStockings(stockings: Stocking[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(stockings))
  } catch {
    // storage blocked or full: the list just won't be remembered
  }
}