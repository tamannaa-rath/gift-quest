// Background music: an original 8-bit "Jingle Bells" loop (public/music).
// Uses the Web Audio API so the loop has no gap, and so we can fade the volume.

const SRC = '/music/jingle-bells-loop.wav'

// How loud the music is on each kind of screen
const LEVELS = { full: 0.3, low: 0.12, duck: 0.03 }
export type MusicLevel = 'full' | 'low'

let ctx: AudioContext | null = null
let gain: GainNode | null = null
let source: AudioBufferSourceNode | null = null
let buffer: AudioBuffer | null = null
let enabled = false
let level: MusicLevel = 'full'
let ducked = false

function target() {
  if (!enabled) return 0
  return ducked ? LEVELS.duck : LEVELS[level]
}

// Smoothly move the volume to where it should be
function applyVolume(seconds = 0.6) {
  if (!ctx || !gain) return
  const now = ctx.currentTime
  gain.gain.cancelScheduledValues(now)
  gain.gain.setValueAtTime(gain.gain.value, now)
  gain.gain.linearRampToValueAtTime(target(), now + seconds)
}

async function start() {
  if (!ctx) {
    ctx = new AudioContext()
    gain = ctx.createGain()
    gain.gain.value = 0
    gain.connect(ctx.destination)
  }
  // Browsers only allow sound after a click; resume as soon as one happens
  if (ctx.state === 'suspended') {
    await ctx.resume().catch(() => {})
    if (ctx.state === 'suspended') {
      window.addEventListener('pointerdown', () => void start(), { once: true })
      return
    }
  }
  if (!buffer) {
    const res = await fetch(SRC)
    buffer = await ctx.decodeAudioData(await res.arrayBuffer())
  }
  if (!source && enabled) {
    source = ctx.createBufferSource()
    source.buffer = buffer
    source.loop = true
    source.connect(gain!)
    source.start()
  }
  applyVolume()
}

export function setMusicEnabled(on: boolean) {
  enabled = on
  if (on) {
    start().catch((err) => console.warn('Music could not start:', err))
  } else {
    applyVolume(0.4)
    // stop the loop after the fade-out so it doesn't use the CPU
    const playing = source
    source = null
    setTimeout(() => playing?.stop(), 450)
  }
}

export function setMusicLevel(next: MusicLevel) {
  level = next
  applyVolume()
}

// Turn the music right down while Santa is talking
export function duckMusic(on: boolean) {
  ducked = on
  applyVolume(on ? 0.3 : 0.8)
}
