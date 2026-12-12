import { useEffect, useState } from 'react'
import type { Elf, QuestResult, Recipient, Sound, SpriteKind } from '../types'
import SoundToggle from '../components/SoundToggle'
import Sprite from '../components/Sprite'
import { CoinIcon, GiftIcon } from '../components/Icons'
import { playSfx } from '../lib/sfx'

const ELVES: Elf[] = ['Practical', 'Sentimental', 'Chaotic']
const ELF_COLOR: Record<Elf, string> = { Practical: '#3E7D4F', Sentimental: '#C8475A', Chaotic: '#7E4FB3' }
// Each elf's blip has its own pitch
const ELF_PITCH: Record<Elf, number> = { Practical: 1, Sentimental: 1.25, Chaotic: 1.6 }
const GIFT_COLORS = ['#2F6B4F', '#C8323A', '#C8475A', '#7E4FB3']

// Where each elf's bubble sits, so the side elves' bubbles lean toward the middle
const BUBBLE_POS: Record<Elf, string> = {
  Practical: 'left-0',
  Sentimental: 'left-1/2 -translate-x-1/2',
  Chaotic: 'right-0',
}
const TAIL_POS: Record<Elf, string> = {
  Practical: 'left-[42px]',
  Sentimental: 'left-1/2 -translate-x-1/2',
  Chaotic: 'right-[42px]',
}

const kindOf = (elf: Elf) => elf.toLowerCase() as SpriteKind

type Props = Sound & {
  recipient: Recipient
  result: QuestResult
  onAskSanta: () => void
  onReroll: () => void
}

function CouncilScreen({ sfx, toggleSfx, recipient, result, onAskSanta, onReroll }: Props) {
  const [index, setIndex] = useState(0)
  const line = result.debate[index]
  const isLast = index === result.debate.length - 1

  // Conviction grows each time an elf speaks (max 10 blocks)
  const spoken = result.debate.slice(0, index + 1)
  const conviction = (elf: Elf) => Math.min(10, 3 + 2 * spoken.filter((l) => l.elf === elf).length)

  // A blip each time a new elf line appears
  useEffect(() => {
    playSfx('blip', { rate: ELF_PITCH[line.elf], volume: 0.4 })
  }, [index, line.elf])

  // Enter, Space or → shows the next line, like a game
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLButtonElement) return
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
        e.preventDefault()
        setIndex((i) => (i >= result.debate.length - 1 ? i : i + 1))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [result.debate.length])

  const command = 'cursor-pointer px-2 py-1 text-[22px] text-[#FFF8E7]'

  return (
    <div className="flex h-full flex-col">
      <header className="flex flex-wrap items-center justify-between gap-4 px-7 py-5">
        <span className="win font-pixel px-4 py-3 text-xs text-[#FFD24A]">
          ELF COUNCIL · {recipient.name.toUpperCase() || 'MYSTERY GUEST'}
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <span className="win flex items-center gap-2 px-4 py-2.5 text-xl">
            <CoinIcon /> Gold ₹{recipient.budget.toLocaleString('en-IN')}
          </span>
          <SoundToggle on={sfx} onToggle={toggleSfx} />
        </div>
      </header>

      <div className="relative flex flex-1 flex-col px-7">
        <section
          className="win z-0 flex w-full max-w-[300px] flex-col gap-2 self-start px-4 py-3 lg:absolute lg:left-7 lg:top-0"
          aria-label="Items found"
        >
          <h2 className="font-pixel mb-1 text-[10px] text-[#FFD24A]">ITEMS FOUND</h2>
          {result.gifts.map((g, i) => (
            <div key={g.name} className="flex items-start gap-2 text-base leading-tight">
              <GiftIcon box={GIFT_COLORS[i % GIFT_COLORS.length]} size={20} />
              <span className="flex-1">{g.name}</span>
              <span className="text-[#FFD24A]">₹{g.price.toLocaleString('en-IN')}</span>
            </div>
          ))}
        </section>

        {/* The elves stand together in the middle; only the speaker has a bubble */}
        <div className="flex flex-1 items-end justify-center gap-[clamp(40px,9vw,140px)] pb-6 pt-56">
          {ELVES.map((elf) => {
            const speaking = elf === line.elf
            const value = conviction(elf)
            return (
              <div key={elf} className="relative flex flex-col items-center gap-1.5">
                {speaking && (
                  <div
                    key={index}
                    className={`pop absolute bottom-full z-10 mb-5 w-[min(380px,80vw)] ${BUBBLE_POS[elf]}`}
                    aria-live="polite"
                  >
                    <div className="bubble bg-[#FFF8E7] px-4 py-3 text-[#2B1B17]">
                      <span
                        className="font-pixel mb-1.5 inline-block px-1.5 py-1 text-[9px] text-[#FFF8E7]"
                        style={{ background: ELF_COLOR[elf] }}
                      >
                        {elf.toUpperCase()} ELF
                      </span>
                      <p className="text-[21px] leading-snug">
                        {line.line}
                        <span className="blink text-[#C8323A]" aria-hidden="true"> ▼</span>
                      </p>
                    </div>
                    {/* pixel tail pointing down at the speaker */}
                    <svg
                      className={`absolute top-full ${TAIL_POS[elf]}`}
                      width="24"
                      height="16"
                      viewBox="0 0 6 4"
                      shapeRendering="crispEdges"
                      aria-hidden="true"
                    >
                      <path d="M0 0h6v1h-1v1h-1v1h-1v1h-1v-3h-1v-1z" fill="#2B1B17" />
                      <path d="M1 0h4v1h-1v1h-1v1h-1v-2h-1z" fill="#FFF8E7" />
                    </svg>
                  </div>
                )}
                <div
                  className="flex gap-0.5 bg-[#2B1B17] p-[3px]"
                  role="img"
                  aria-label={`${elf} conviction ${value} of 10`}
                >
                  {Array.from({ length: 10 }, (_, n) => (
                    <span
                      key={n}
                      className="h-2 w-1.5"
                      style={{ background: n < value ? ELF_COLOR[elf] : '#4A4170' }}
                    />
                  ))}
                </div>
                <span
                  className="font-pixel px-1.5 py-1 text-[8px] text-[#FFF8E7]"
                  style={{ background: speaking ? ELF_COLOR[elf] : '#2B1B17' }}
                >
                  {elf.toUpperCase()}
                </span>
                <Sprite
                  kind={kindOf(elf)}
                  scale={9}
                  className={speaking ? 'bob-fast' : 'brightness-[0.65] saturate-[0.6]'}
                />
              </div>
            )
          })}
        </div>
      </div>

      <nav
        className="win mx-auto mb-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 py-3"
        aria-label="Commands"
      >
        <span className="text-base text-[#B9AED3]">
          {index + 1} / {result.debate.length}
        </span>
        <button className={command} onClick={() => setIndex(isLast ? 0 : index + 1)}>
          <span className="text-[#FFD24A]">▶</span> {isLast ? 'Replay' : 'Next'}
        </button>
        <button className={command} onClick={() => setIndex(result.debate.length - 1)}>
          Skip
        </button>
        <button className={`${command} text-[#FFD24A]`} onClick={onAskSanta}>
          Ask Santa ★
        </button>
        <button
          className={command}
          onClick={() => {
            setIndex(0)
            onReroll()
          }}
        >
          Reroll ideas
        </button>
      </nav>
    </div>
  )
}

export default CouncilScreen
