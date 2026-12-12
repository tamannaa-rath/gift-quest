import { duckMusic } from './music'

// Santa's voice. First tries the AI voice from /api/santa (deep and jolly).
// If that fails, it falls back to the browser's built-in voice, so the button always works.

export const canSpeak = typeof window !== 'undefined' && ('speechSynthesis' in window || 'Audio' in window)

const cache = new Map<string, string>() // line → audio URL, so replays are instant and free
let current: HTMLAudioElement | null = null
let cancelled = false

const PREFERRED = ['Google UK English Male', 'Daniel', 'Microsoft Guy', 'Microsoft David', 'Microsoft Ryan', 'Alex', 'Fred', 'Male']

function pickVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.startsWith('en'))
  for (const name of PREFERRED) {
    const match = voices.find((v) => v.name.includes(name))
    if (match) return match
  }
  return voices.find((v) => v.lang === 'en-GB') ?? voices[0]
}

function speakWithBrowser(text: string, onEnd: () => void) {
  if (!('speechSynthesis' in window)) return onEnd()
  window.speechSynthesis.cancel()
  const line = new SpeechSynthesisUtterance(text)
  const voice = pickVoice()
  if (voice) line.voice = voice
  line.pitch = 0.5
  line.rate = 0.85
  line.onend = onEnd
  line.onerror = onEnd
  window.speechSynthesis.speak(line)
}

async function fetchSantaAudio(text: string): Promise<string> {
  const saved = cache.get(text)
  if (saved) return saved
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 20000)
  try {
    const res = await fetch('/api/santa', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
      signal: controller.signal,
    })
    if (!res.ok) throw new Error(`Santa voice server replied ${res.status}`)
    const url = URL.createObjectURL(await res.blob())
    cache.set(text, url)
    return url
  } finally {
    clearTimeout(timer)
  }
}

export async function speakAsSanta(text: string, whenDone: () => void) {
  stopSanta()
  cancelled = false
  duckMusic(true)
  const onEnd = () => {
    duckMusic(false)
    whenDone()
  }
  try {
    const url = await fetchSantaAudio(text)
    if (cancelled) return
    current = new Audio(url)
    current.onended = onEnd
    current.onerror = onEnd
    await current.play()
  } catch (err) {
    if (cancelled) return
    console.warn('AI Santa voice failed, using the browser voice:', err)
    speakWithBrowser(text, onEnd)
  }
}

export function stopSanta() {
  cancelled = true
  duckMusic(false)
  if (current) {
    current.pause()
    current = null
  }
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
}
