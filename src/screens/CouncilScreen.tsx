import { useState } from 'react'
import type { Elf, QuestResult, Recipient, Sound, SpriteKind } from '../types'
import SoundToggle from '../components/SoundToggle'
import Sprite from '../components/Sprite'
import { CoinIcon, GiftIcon } from '../components/Icons'

const ELVES: Elf[] = ['Practical', 'Sentimental', 'Chaotic']
const ELF_COLOR: Record<Elf, string> = { Practical: '#3E7D4F', Sentimental: '#C8475A', Chaotic: '#7E4FB3' }
const GIFT_COLORS = ['#2F6B4F', '#C8323A', '#C8475A', '#7E4FB3']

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

  const command = 'cursor-pointer py-1 text-left text-[22px] text-[#FFF8E7]'

  return (
    <div className="flex min-h-svh flex-col">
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

      <div className="flex flex-1 flex-wrap items-end justify-between gap-6 px-7 pb-5 pt-2">
        <section className="win flex w-[330px] flex-col gap-2.5 px-5 py-4" aria-label="Items found">
          <h2 className="font-pixel mb-1 text-[11px] text-[#FFD24A]">ITEMS FOUND</h2>
          {result.gifts.map((g, i) => (
            <div key={g.name} className="flex items-center gap-2.5 text-lg">
              <GiftIcon box={GIFT_COLORS[i % GIFT_COLORS.length]} />
              <span className="flex-1">{g.name}</span>
              <span className="text-[#FFD24A]">₹{g.price.toLocaleString('en-IN')}</span>
            </div>
          ))}
        </section>

        <div className="mr-[6%] flex items-end gap-10">
          {ELVES.map((elf) => {
            const speaking = elf === line.elf
            const value = conviction(elf)
            return (
              <div key={elf} className={`flex flex-col items-center gap-1.5 ${speaking ? '' : 'opacity-60'}`}>
                <div className="flex gap-0.5 bg-[#2B1B17] p-[3px]" role="img" aria-label={`${elf} conviction ${value} of 10`}>
                  {Array.from({ length: 10 }, (_, n) => (
                    <span
                      key={n}
                      className="h-2 w-1.5"
                      style={{ background: n < value ? ELF_COLOR[elf] : '#4A4170' }}
                    />
                  ))}
                </div>
                <span className="font-pixel bg-[#2B1B17] px-1.5 py-1 text-[8px] text-[#FFF8E7]">
                  {elf.toUpperCase()}
                </span>
                <Sprite kind={kindOf(elf)} scale={7} className={speaking ? 'bob-fast' : ''} />
              </div>
            )
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-stretch gap-6 px-7 pb-7">
        <div className="win flex min-w-0 flex-[999_1_560px] items-center gap-5 px-6 py-5">
          <div className="flex h-[108px] w-[92px] flex-none items-center justify-center bg-[#3A2E52] shadow-[inset_0_0_0_3px_#C9963A]">
            <Sprite kind={kindOf(line.elf)} scale={5} />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <span
              className="font-pixel self-start px-2 py-1.5 text-[11px] text-[#FFF8E7]"
              style={{ background: ELF_COLOR[line.elf] }}
            >
              {line.elf.toUpperCase()} ELF
            </span>
            <p className="min-h-16 text-[23px] leading-snug" aria-live="polite">
              {line.line}
              <span className="blink text-[#FFD24A]" aria-hidden="true"> ▼</span>
            </p>
            <span className="text-base text-[#B9AED3]">
              {index + 1} / {result.debate.length}
            </span>
          </div>
        </div>

        <nav className="win flex flex-[1_1_220px] flex-col gap-1.5 px-5 py-4" aria-label="Commands">
          <button className={command} onClick={() => setIndex(isLast ? 0 : index + 1)}>
            <span className="text-[#FFD24A]">▶</span> {isLast ? 'Replay' : 'Next'}
          </button>
          <button className={`${command} pl-6`} onClick={() => setIndex(result.debate.length - 1)}>
            Skip
          </button>
          <button className={`${command} pl-6 text-[#FFD24A]`} onClick={onAskSanta}>
            Ask Santa ★
          </button>
          <button
            className={`${command} pl-6`}
            onClick={() => {
              setIndex(0)
              onReroll()
            }}
          >
            Reroll ideas
          </button>
        </nav>
      </div>
    </div>
  )
}

export default CouncilScreen
