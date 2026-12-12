import type { Recipient, Sound } from '../types'
import { PRESETS } from '../data/backup'
import SoundToggle from '../components/SoundToggle'
import Sprite from '../components/Sprite'
import { CoinIcon } from '../components/Icons'

const CLASSES = ['Grandparent', 'Parent', 'Sibling', 'Friend', 'Teacher', 'Partner']
const LIKES = ['Gardening', 'Tea', 'Crosswords', 'Books', 'Gaming', 'Cricket', 'Music', 'Cooking', 'Art', 'Tech']

type Props = Sound & {
  recipient: Recipient
  setRecipient: (r: Recipient) => void
  onStart: () => void
  onBack: () => void
}

function QuestScreen({ sfx, toggleSfx, recipient, setRecipient, onStart, onBack }: Props) {
  function update(changes: Partial<Recipient>) {
    setRecipient({ ...recipient, ...changes })
  }

  function toggleLike(like: string) {
    const likes = recipient.likes.includes(like)
      ? recipient.likes.filter((l) => l !== like)
      : [...recipient.likes, like]
    update({ likes })
  }

  const canStart = recipient.name.trim() !== '' && recipient.likes.length > 0
  const nice = recipient.vibe === 'nice'
  const chip = (on: boolean, onColor: string) =>
    `gbtn chip ${on ? `${onColor} text-[#FFF8E7]` : 'bg-[#F6E7C8] text-[#2B1B17]'}`

  return (
    <div className="relative flex min-h-svh flex-col">
      <div className="absolute inset-0 bg-[#1A1426]/60" aria-hidden="true" />

      <header className="relative flex flex-wrap items-center justify-between gap-4 px-7 py-5">
        <button className="win font-pixel cursor-pointer px-4 py-3 text-xs text-[#FFD24A]" onClick={onBack}>
          ◀ GIFT QUEST
        </button>
        <div className="flex flex-wrap items-center gap-4">
          <span className="win flex items-center gap-2 px-4 py-2.5 text-xl">
            <CoinIcon /> Gold ₹{recipient.budget.toLocaleString('en-IN')}
          </span>
          <SoundToggle on={sfx} onToggle={toggleSfx} />
        </div>
      </header>

      <main className="win relative mx-auto mb-8 mt-1 flex w-[calc(100%-56px)] max-w-[1080px] flex-col gap-5 px-8 py-7">
        <h1 className="font-pixel text-lg text-[#FFD24A]">NEW QUEST · WHO IS THE GIFT FOR?</h1>

        <div className="flex flex-wrap gap-8">
          <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-4">
            <label className="flex flex-col gap-2 text-xl">
              Name
              <input
                className="bg-[#F6E7C8] px-3.5 py-2.5 text-[22px] text-[#2B1B17] shadow-[inset_0_0_0_3px_#2B1B17]"
                value={recipient.name}
                onChange={(e) => update({ name: e.target.value })}
                placeholder="e.g. Grandma"
              />
            </label>

            <fieldset>
              <legend className="mb-2.5 text-xl">Class</legend>
              <div className="grid grid-cols-3 gap-3">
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
            </fieldset>

            <div className="mt-1.5 flex items-end gap-4">
              <Sprite kind="practical" scale={5} className="bob flex-none" />
              <p className="bubble bg-[#F6E7C8] px-3.5 py-3 text-[19px] leading-snug text-[#2B1B17]">
                {nice
                  ? 'Pick at least 3 likes. "Loves masala chai" beats "likes drinks".'
                  : 'Naughty mode! Chaotic Elf is already cackling.'}
              </p>
            </div>
          </div>

          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
            <fieldset>
              <legend className="mb-2.5 text-xl">
                Likes <span className="text-[#B9AED3]">· pick 3+ perks</span>
              </legend>
              <div className="flex flex-wrap gap-3">
                {LIKES.map((l) => {
                  const on = recipient.likes.includes(l)
                  return (
                    <button key={l} className={chip(on, 'bg-[#C8323A]')} aria-pressed={on} onClick={() => toggleLike(l)}>
                      {on ? `★ ${l}` : l}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <label className="flex flex-col gap-2 text-xl">
              <span>
                Gold budget · <strong className="text-[#FFD24A]">₹{recipient.budget.toLocaleString('en-IN')}</strong>
              </span>
              <input
                type="range"
                min={200}
                max={10000}
                step={100}
                value={recipient.budget}
                onChange={(e) => update({ budget: Number(e.target.value) })}
              />
            </label>

            <fieldset>
              <legend className="mb-2.5 text-xl">Difficulty</legend>
              <div className="flex gap-4">
                <button
                  className={`${chip(nice, 'bg-[#2F6B4F]')} flex flex-1 items-center gap-2.5`}
                  aria-pressed={nice}
                  onClick={() => update({ vibe: 'nice' })}
                >
                  <span className="font-pixel text-[11px]">NICE</span> thoughtful
                </button>
                <button
                  className={`${chip(!nice, 'bg-[#7E4FB3]')} flex flex-1 items-center gap-2.5`}
                  aria-pressed={!nice}
                  onClick={() => update({ vibe: 'naughty' })}
                >
                  <span className="font-pixel text-[11px]">NAUGHTY</span> chaotic
                </button>
              </div>
            </fieldset>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-4 border-t-4 border-dotted border-[#C9963A] pt-4">
          <span className="text-lg text-[#B9AED3]">Quick load:</span>
          {PRESETS.map((p) => (
            <button key={p.name} className="gbtn chip bg-[#F6E7C8] text-[#2B1B17]" onClick={() => setRecipient(p)}>
              {p.name}
            </button>
          ))}
          <button
            className="gbtn font-pixel bg-[#C8323A] px-5 py-3.5 text-[13px] text-[#FFF8E7]"
            onClick={onStart}
            disabled={!canStart}
          >
            START QUEST ▶
          </button>
        </div>
      </main>
    </div>
  )
}

export default QuestScreen
