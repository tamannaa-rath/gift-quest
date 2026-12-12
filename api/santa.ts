// Vercel runs this file on the server as /api/santa.
// It turns Santa's line into speech with Gemini's text-to-speech and returns a WAV file.

const STYLE =
  'Warm, booming and jolly, like a kind old storyteller by the fire. Slow, cheerful and full of chuckles.'

function clean(value: unknown, max: number): string {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max)
}

// Find the first base64 audio string anywhere in the reply
function findAudio(node: unknown): { data: string; mime: string } | null {
  if (!node || typeof node !== 'object') return null
  const obj = node as Record<string, unknown>
  const mime = String(obj.mime_type ?? obj.mimeType ?? '')
  if (typeof obj.data === 'string' && obj.data.length > 1000 && (obj.type === 'audio' || mime.startsWith('audio'))) {
    return { data: obj.data, mime }
  }
  for (const value of Object.values(obj)) {
    const found = findAudio(value)
    if (found) return found
  }
  return null
}

// Raw 16-bit PCM needs a WAV header before a browser can play it
function wrapPcmAsWav(pcm: Uint8Array, sampleRate = 24000): Uint8Array<ArrayBuffer> {
  const header = new DataView(new ArrayBuffer(44))
  const write = (offset: number, text: string) => [...text].forEach((c, i) => header.setUint8(offset + i, c.charCodeAt(0)))
  write(0, 'RIFF')
  header.setUint32(4, 36 + pcm.length, true)
  write(8, 'WAVE')
  write(12, 'fmt ')
  header.setUint32(16, 16, true)
  header.setUint16(20, 1, true) // PCM
  header.setUint16(22, 1, true) // mono
  header.setUint32(24, sampleRate, true)
  header.setUint32(28, sampleRate * 2, true)
  header.setUint16(32, 2, true)
  header.setUint16(34, 16, true)
  write(36, 'data')
  header.setUint32(40, pcm.length, true)
  const wav = new Uint8Array(44 + pcm.length)
  wav.set(new Uint8Array(header.buffer), 0)
  wav.set(pcm, 44)
  return wav
}

export async function POST(request: Request) {
  const key = process.env.GEMINI_API_KEY
  if (!key) return Response.json({ error: 'GEMINI_API_KEY is not set' }, { status: 500 })

  let text: string
  try {
    text = clean((await request.json()).text, 600)
  } catch {
    return Response.json({ error: 'Bad request' }, { status: 400 })
  }
  if (!text) return Response.json({ error: 'Nothing to say' }, { status: 400 })

  const res = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      model: process.env.SANTA_TTS_MODEL || 'gemini-3.8-flash-tts',
      input: [
        {
          type: 'user_input',
          content: [{ type: 'text', text, annotations: [{ type: 'speech_metadata', style: STYLE }] }],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: { speech_config: [{ voice: process.env.SANTA_VOICE || 'Gacrux' }] },
    }),
  })
  if (!res.ok) {
    const detail = (await res.text()).slice(0, 300)
    console.error(`Santa TTS ${res.status}: ${detail}`)
    return Response.json({ error: `TTS ${res.status}` }, { status: 502 })
  }

  const audio = findAudio(await res.json())
  if (!audio) {
    console.error('Santa TTS: no audio in the reply')
    return Response.json({ error: 'No audio' }, { status: 502 })
  }

  let bytes: Uint8Array<ArrayBuffer> = new Uint8Array(Buffer.from(audio.data, 'base64'))
  const isWav = bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 // "RIFF"
  if (!isWav) bytes = wrapPcmAsWav(bytes)

  return new Response(bytes, { headers: { 'Content-Type': 'audio/wav', 'Cache-Control': 'no-store' } })
}
