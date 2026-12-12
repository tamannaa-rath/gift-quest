// Tiny sound-effect player. Uses the files in public/sounds and the browser's
// built-in Audio, so there is nothing extra to install.

const FILES = {
  click: '/sounds/click.mp3',
  select: '/sounds/select.mp3',
  blip: '/sounds/blip.mp3',
  complete: '/sounds/quest-complete.mp3',
}

export type SfxName = keyof typeof FILES

let enabled = false
const lastPlayed: Partial<Record<SfxName, number>> = {}

// Load every file once up front so the first play has no delay
const preloaded = Object.values(FILES).map((src) => {
  const audio = new Audio(src)
  audio.preload = 'auto'
  return audio
})
void preloaded

export function setSfxEnabled(on: boolean) {
  enabled = on
}

// rate changes the pitch: 1 = normal, 1.3 = higher, 0.8 = lower
export function playSfx(name: SfxName, { rate = 1, volume = 0.5 } = {}) {
  if (!enabled) return
  // Ignore the same sound twice within 120 ms (stops double plays)
  const now = performance.now()
  if (now - (lastPlayed[name] ?? 0) < 120) return
  lastPlayed[name] = now

  const audio = new Audio(FILES[name])
  audio.volume = volume
  audio.preservesPitch = false
  audio.playbackRate = rate
  audio.play().catch(() => {
    // The browser blocked it (no click yet) or the file is missing: stay silent
  })
}
