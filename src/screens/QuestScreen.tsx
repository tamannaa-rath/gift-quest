import { useState } from 'react'
import type { Recipient, Sound, Vibe } from '../types'
import { PRESETS } from '../data/backup'
import SoundToggle from '../components/SoundToggle'
import Sprite from '../components/Sprite'

const CLASSES = ['Grandparent', 'Parent', 'Sibling', 'Friend', 'Teacher', 'Partner']
const LIKES = ['Gardening', 'Tea', 'Crosswords', 'Books', 'Gaming', 'Cricket', 'Music', 'Cooking', 'Art', 'Tech']
const MAX_CUSTOM = 4
const POUCHES = [
  { amount: 500, label: 'Stocking stuffer' },
  { amount: 1000, label: 'Nice surprise' },
  { amount: 2000, label: 'Big present' },
  { amount: 5000, label: 'Sleigh-sized' },
]

type Props = Sound & {
  recipient: Recipient
  setRecipient: (r: Recipient) => void
  onStart: () => void
  onBack: () => void
}

// The Practical Elf asks one question at a time: who → likes → gold → nice or naughty
function QuestScreen({ sfx, toggleSfx, recipient, setRecipient, onStart, onBack }: Props) {
  const [step, setStep] = useState(1)
  const [adding, setAdding] = useState(false)
  const [draft, setDraft] = useState('')

  function update(changes: Partial<Recipient>) {
    setRecipient({ ...recipient, ...changes })
  }

  function toggleLike(like: string) {
    const likes = recipient.likes.includes(like)
      ? recipient.likes.filter((l) => l !== like)
      : [...recipient.likes, like]
    update({ likes })
  }

  function addLike() {
    const like = draft.trim().slice(0, 20)
    if (like && !recipient.likes.some((l) => l.toLowerCase() === like.toLowerCase())) {
      update({ likes: [...recipient.likes, like] })
    }
    setDraft('')
    setAdding(false)
  }

  // Quick load fills every answer and jumps to the last question (handy for demos)
  function quickLoad(preset: Recipient) {
    setRecipient(preset)
    setStep(4)
  }

  const name = recipient.name.trim()
  const customLikes = recipient.likes.filter((l) => !LIKES.includes(l))
  const canContinue = step === 1 ? name !== '' : step === 2 ? recipient.likes.length > 0 : true
  const isLast = step === 4

  function next() {
    if (!canContinue) return
    if (isLast) onStart()
    else setStep(step + 1)
  }

  function back() {
    if (step === 1) onBack()
    else setStep(step - 1)
  }

  const who = name || 'them'
  const questions = [
    'Ho there! Who are we finding a gift for today?',
    `What does ${who} love? Tap 3 or more. The more I know, the louder we argue!`,
    `How much gold is in your pouch for ${who}?`,
    'Last question: nice and thoughtful, or naughty and silly?',
  ]

  const chip = (on: boolean, onColor: string) =>
    `gbtn chip truncate px-1 text-[17px] ${on ? `${onColor} text-[#FFF8E7]` : 'bg-[#F6E7C8] text-[#2B1B17]'}`
  const vibeCard = (vibe: Vibe, onColor: string) =>
    `gbtn flex flex-col items-center justify-center gap-3 ${
      recipient.vibe === vibe ? `${onColor} text-[#FFF8E7]` : 'bg-[#F6E7C8] text-[#2B1B17]'
    }`

  return (
    <div className="relative h-full">
      <header className="flex items-center justify-between px-7 py-[18px]">
        <button className="win font-pixel cursor-pointer px-3.5 py-3 text-[11px] text-[#FFD24A]" onClick={onBack}>
          ◀ GIFT QUEST
        </button>
        <span className="win font-pixel px-3.5 py-3 text-[11px] text-[#FFD24A]">
          QUESTION {step} / 4{' '}
          <span className="font-body ml-1 text-lg tracking-[3px] text-[#F6E7C8]">{'◆'.repeat(step) + '◇'.repeat(4 - step)}</span>
        </span>
        <SoundToggle on={sfx} onToggle={toggleSfx} />
      </header>

      <div className="absolute left-[117px] top-[215px]">
        <Sprite kind="practical" scale={11} className="bob" />
      </div>

      {/* The answer panel changes with each question */}
      <section
        className="win absolute left-[340px] right-10 top-24 flex flex-col gap-3.5 px-6 py-5"
        aria-label="Your answer"
      >
        {step === 1 && (
          <>
            <label className="flex flex-col gap-2 text-xl">
              Their name
              <input
                autoFocus
                maxLength={30}
                className="bg-[#F6E7C8] px-3.5 py-2.5 text-2xl text-[#2B1B17] shadow-[inset_0_0_0_3px_#2B1B17]"
                value={recipient.name}
                onChange={(e) => update({ name: e.target.value })}
                onKeyDown={(e) => e.key === 'Enter' && next()}
                placeholder="e.g. Mama"
              />
            </label>
            <span className="text-xl">They are my…</span>
            <div className="grid grid-cols-6 gap-2.5">
              {CLASSES.map((c) => (
                <button
                  key={c}
                  className={chip(recipient.relationship === c, 'bg-[#2F6B4F]')}
                  aria-pressed={recipient.relationship === c}
                  onClick={() => update({ relationship: c })}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-3 text-lg text-[#B9AED3]">
              Quick load:
              {PRESETS.map((p) => (
                <button key={p.name} className="cursor-pointer text-[#F6E7C8] underline" onClick={() => quickLoad(p)}>
                  {p.name}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <div className="grid grid-cols-4 gap-2.5">
            {[...LIKES, ...customLikes].map((l) => {
              const on = recipient.likes.includes(l)
              return (
                <button
                  key={l}
                  className={`${chip(on, 'bg-[#C8323A]')} relative`}
                  aria-pressed={on}
                  title={l}
                  onClick={() => toggleLike(l)}
                >
                  {l}
                  {on && (
                    <span className="small-shadow absolute right-1 top-0 text-xs text-[#FFD24A]" aria-hidden="true">
                      ★
                    </span>
                  )}
                </button>
              )
            })}
            {customLikes.length < MAX_CUSTOM &&
              (adding ? (
                <input
                  autoFocus
                  maxLength={20}
                  value={draft}
                  placeholder="type…"
                  aria-label="Add your own like"
                  className="min-h-11 min-w-0 bg-[#FFF8E7] px-2 text-[17px] text-[#2B1B17] shadow-[inset_0_0_0_3px_#C8323A]"
                  onChange={(e) => setDraft(e.target.value)}
                  onBlur={addLike}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') addLike()
                    if (e.key === 'Escape') {
                      setDraft('')
                      setAdding(false)
                    }
                  }}
                />
              ) : (
                <button
                  className="min-h-11 cursor-pointer border-[3px] border-dashed border-[#B9AED3] text-[17px] text-[#F6E7C8]"
                  onClick={() => setAdding(true)}
                >
                  + Add
                </button>
              ))}
          </div>
        )}

        {step === 3 && (
          <>
            <div className="grid grid-cols-4 gap-4">
              {POUCHES.map((p) => {
                const on = recipient.budget === p.amount
                return (
                  <button
                    key={p.amount}
                    className={`gbtn flex h-[110px] flex-col items-center justify-center gap-2.5 ${
                      on ? 'bg-[#E8B64C] text-[#2B1B17]' : 'bg-[#3A2E52] text-[#F6E7C8]'
                    }`}
                    aria-pressed={on}
                    onClick={() => update({ budget: p.amount })}
                  >
                    <span className="font-pixel text-sm">₹{p.amount.toLocaleString('en-IN')}</span>
                    <span className="text-[17px]">{p.label}</span>
                  </button>
                )
              })}
            </div>
            <div className="flex items-center gap-3.5 text-xl">
              Fine-tune:
              <button
                className="gbtn h-10 w-10 bg-[#F6E7C8] text-[#2B1B17]"
                aria-label="Less gold"
                onClick={() => update({ budget: Math.max(200, recipient.budget - 100) })}
              >
                −
              </button>
              <strong className="font-pixel min-w-[110px] text-center text-base text-[#FFD24A]">
                ₹{recipient.budget.toLocaleString('en-IN')}
              </strong>
              <button
                className="gbtn h-10 w-10 bg-[#F6E7C8] text-[#2B1B17]"
                aria-label="More gold"
                onClick={() => update({ budget: Math.min(10000, recipient.budget + 100) })}
              >
                +
              </button>
            </div>
          </>
        )}

        {step === 4 && (
          <div className="grid h-[220px] grid-cols-2 gap-5">
            <button
              className={vibeCard('nice', 'bg-[#2F6B4F]')}
              aria-pressed={recipient.vibe === 'nice'}
              onClick={() => update({ vibe: 'nice' })}
            >
              <span className="font-pixel text-base">NICE</span>
              <span className="text-[19px]">Thoughtful, heartfelt gifts</span>
            </button>
            <button
              className={vibeCard('naughty', 'bg-[#7E4FB3]')}
              aria-pressed={recipient.vibe === 'naughty'}
              onClick={() => update({ vibe: 'naughty' })}
            >
              <span className="font-pixel text-base">NAUGHTY</span>
              <span className="text-[19px]">Silly gifts. Chaotic Elf cheers.</span>
            </button>
          </div>
        )}
      </section>

      {/* Practical Elf's question, RPG dialogue style */}
      <section className="win absolute bottom-[26px] left-10 right-10 flex h-[150px] items-center gap-5 px-6 py-[18px]">
        <div className="flex flex-1 flex-col gap-2">
          <span className="font-pixel self-start bg-[#3E7D4F] px-2 py-1.5 text-[10px] text-[#FFF8E7]">PRACTICAL ELF</span>
          <p className="text-2xl leading-snug" aria-live="polite">
            {questions[step - 1]}
            <span className="blink text-[#FFD24A]" aria-hidden="true"> ▼</span>
          </p>
        </div>
        <div className="flex w-[220px] flex-col gap-3">
          <button
            className={`gbtn px-3 py-3 ${
              isLast ? 'font-pixel whitespace-nowrap bg-[#C8323A] text-[13px] text-[#FFF8E7]' : 'bg-[#FFD24A] text-[22px] text-[#2B1B17]'
            }`}
            disabled={!canContinue}
            onClick={next}
          >
            {isLast ? 'START QUEST ▶' : 'Next ▶'}
          </button>
          <button className="cursor-pointer text-lg text-[#B9AED3]" onClick={back}>
            ◀ Back
          </button>
        </div>
      </section>
    </div>
  )
}

export default QuestScreen
