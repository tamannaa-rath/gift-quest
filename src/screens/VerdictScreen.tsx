import { useEffect, useState } from 'react'
import type { QuestResult, Recipient, Sound } from '../types'
import SoundToggle from '../components/SoundToggle'
import { playSfx } from '../lib/sfx'
import { canSpeak, speakAsSanta, stopSanta } from '../lib/santaVoice'
import Sprite from '../components/Sprite'
import { GiftIcon } from '../components/Icons'

type Props = Sound & {
  recipient: Recipient
  result: QuestResult
  onSave: () => void
  onAgain: () => void
  onNew: () => void
}

function VerdictScreen({ sfx, toggleSfx, recipient, result, onSave, onAgain, onNew }: Props) {
  const [reading, setReading] = useState(false)

  // Stop Santa talking if we leave this screen
  useEffect(() => stopSanta, [])

  function toggleVoice() {
    if (reading) {
      stopSanta()
      setReading(false)
    } else {
      setReading(true)
      speakAsSanta(result.santa.reason, () => setReading(false))
    }
  }

  // Victory jingle when the screen opens
  useEffect(() => {
    playSfx('complete', { volume: 0.45 })
  }, [])
  const picked = result.gifts.find((g) => g.name === result.santa.pick)
  const price = picked ? picked.price : 0
  const left = recipient.budget - price

  const command = 'gbtn min-h-12 w-full px-4 py-2.5 text-center text-xl'

  return (
    <div className="relative flex h-full flex-col">
      <span className="spk left-[22%] top-[18%]" aria-hidden="true" />
      <span className="spk left-[74%] top-[14%] [animation-delay:.3s]" aria-hidden="true" />
      <span className="spk left-[64%] top-[44%] [animation-delay:.6s]" aria-hidden="true" />
      <span className="spk left-[30%] top-[50%] [animation-delay:.8s]" aria-hidden="true" />

      <header className="relative flex flex-wrap items-center justify-between gap-4 px-7 py-5">
        <span className="win font-pixel px-4 py-3 text-xs text-[#FFD24A]">
          GIFT QUEST · {recipient.name.toUpperCase() || 'MYSTERY GUEST'}
        </span>
        <SoundToggle on={sfx} onToggle={toggleSfx} />
      </header>

      <div className="relative flex flex-1 flex-col items-center gap-7 px-7">
        <h1 className="font-pixel title-shadow text-center text-4xl text-[#FFD24A]">QUEST COMPLETE!</h1>
        <div className="flex flex-wrap items-end justify-center gap-12">
          <Sprite kind="santa" scale={11} className="bob" />
          <section className="win flex max-w-[560px] items-center gap-5 px-6 py-5">
            <GiftIcon box="#2F6B4F" lid="#3E7D4F" size={88} />
            <div className="flex flex-col gap-2">
              <span className="font-pixel text-[10px] text-[#FFD24A]">YOU GOT:</span>
              <h2 className="font-pixel text-base leading-normal text-[#FFF8E7]">{result.santa.pick.toUpperCase()}</h2>
              <span className="text-xl">
                Cost ₹{price.toLocaleString('en-IN')} ·{' '}
                <span className={left >= 0 ? 'text-[#8FD18A]' : 'text-[#F4A9B6]'}>
                  ₹{Math.abs(left).toLocaleString('en-IN')} {left >= 0 ? 'gold left' : 'over budget'}
                </span>
              </span>
              <span className="text-xl">
                Elf approval <span className="text-[#E0464F]">♥♥♥</span>
                <span className="text-[#5A5078]">♥</span>
              </span>
            </div>
          </section>
        </div>
      </div>

      <div className="relative flex flex-wrap items-stretch gap-6 px-7 pb-7 pt-6">
        <div className="win flex min-w-0 flex-[999_1_560px] flex-col gap-2.5 px-6 py-5">
          <span className="font-pixel self-start bg-[#C8323A] px-2 py-1.5 text-[11px] text-[#FFF8E7]">SANTA</span>
          <p className="text-[22px] leading-snug">{result.santa.reason}</p>
          <button
            className="gbtn min-h-11 self-start bg-[#FFD24A] px-3.5 py-2 text-lg font-bold text-[#2B1B17]"
            aria-pressed={reading}
            onClick={toggleVoice}
            disabled={!canSpeak}
            title={canSpeak ? undefined : 'This browser cannot read text aloud'}
          >
            {reading ? '■ Stop' : '♪ Hear Santa'}
          </button>
        </div>
        <nav className="win flex flex-[1_1_240px] flex-col justify-center gap-4 px-5 py-5" aria-label="Commands">
          <button className={`${command} bg-[#C8323A] text-[#FFF8E7]`} onClick={onSave}>
            Put in stocking ▶
          </button>
          <button className={`${command} bg-[#F6E7C8] text-[#2B1B17]`} onClick={onAgain} title="The elves find brand-new gift ideas">
            Rematch!
          </button>
          <button className={`${command} bg-[#F6E7C8] text-[#2B1B17]`} onClick={onNew}>
            New quest
          </button>
        </nav>
      </div>
    </div>
  )
}

export default VerdictScreen
