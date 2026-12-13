import type { QuestResult, Recipient } from '../types'
import { BACKUP_RESULT } from '../data/backup'
import { recommend } from './recommender'

const ELVES = ['Practical', 'Sentimental', 'Chaotic']

// Double-check the server's answer before the screens use it
function isQuestResult(x: unknown): x is QuestResult {
  if (!x || typeof x !== 'object') return false
  const r = x as QuestResult
  return (
    Array.isArray(r.gifts) &&
    r.gifts.length > 0 &&
    r.gifts.every((g) => typeof g.name === 'string' && typeof g.price === 'number') &&
    Array.isArray(r.debate) &&
    r.debate.length > 0 &&
    r.debate.every((d) => ELVES.includes(d.elf) && typeof d.line === 'string') &&
    typeof r.santa?.pick === 'string' &&
    typeof r.santa?.reason === 'string'
  )
}

// Asks the server for gifts + debate. Never throws: if the AI fails, the offline
// recommender picks gifts from the workshop catalogue using the interview answers.
// avoid = gift names already shown, so a reroll brings new ideas.
export async function askElves(
  recipient: Recipient,
  avoid: string[] = [],
): Promise<{ result: QuestResult; fromBackup: boolean }> {
  // No internet at all? Go straight to the offline recommender, no waiting.
  if (!navigator.onLine) {
    console.warn('Offline: using the offline recommender')
    return offlineAnswer(recipient, avoid)
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 20000) // give up after 20 seconds
  // If the Wi-Fi drops while we're waiting, stop waiting straight away
  const onOffline = () => controller.abort()
  window.addEventListener('offline', onOffline)

  try {
    const res = await fetch('/api/elves', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...recipient, avoid }),
      signal: controller.signal,
    })
    if (!res.ok) throw new Error(`Server replied ${res.status}`)
    const data: unknown = await res.json()
    if (!isQuestResult(data)) throw new Error('Reply had the wrong shape')
    return { result: data, fromBackup: false }
  } catch (err) {
    console.warn('The AI elves failed, using the offline recommender:', err)
    return offlineAnswer(recipient, avoid)
  } finally {
    clearTimeout(timer)
    window.removeEventListener('offline', onOffline)
  }
}

function offlineAnswer(recipient: Recipient, avoid: string[]) {
  try {
    return { result: recommend(recipient, avoid), fromBackup: true }
  } catch {
    return { result: BACKUP_RESULT, fromBackup: true }
  }
}