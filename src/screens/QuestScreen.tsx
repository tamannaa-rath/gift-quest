import type { Recipient } from '../types'
import { PRESETS } from '../data/backup'

const CLASSES = ['Grandparent', 'Parent', 'Sibling', 'Friend', 'Teacher', 'Partner']
const LIKES = ['Gardening', 'Tea', 'Crosswords', 'Books', 'Gaming', 'Cricket', 'Music', 'Cooking', 'Art', 'Tech']

type Props = {
  recipient: Recipient
  setRecipient: (r: Recipient) => void
  onStart: () => void
  onBack: () => void
}

function QuestScreen({ recipient, setRecipient, onStart, onBack }: Props) {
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

  return (
    <section className="mx-auto flex max-w-2xl flex-col gap-6">
      <button className="btn self-start" onClick={onBack}>Back</button>
      <h1 className="font-pixel text-xl">NEW QUEST</h1>

      <div className="flex flex-wrap gap-2">
        <span>Quick load:</span>
        {PRESETS.map((p) => (
          <button key={p.name} className="btn" onClick={() => setRecipient(p)}>{p.name}</button>
        ))}
      </div>

      <label className="flex flex-col gap-1">
        Name
        <input
          className="border-2 px-3 py-2 text-black"
          value={recipient.name}
          onChange={(e) => update({ name: e.target.value })}
          placeholder="e.g. Grandma"
        />
      </label>

      <div className="flex flex-col gap-2">
        <span>Class</span>
        <div className="flex flex-wrap gap-2">
          {CLASSES.map((c) => (
            <button
              key={c}
              className={recipient.relationship === c ? 'btn bg-green-800' : 'btn'}
              onClick={() => update({ relationship: c })}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span>Likes (pick 3+)</span>
        <div className="flex flex-wrap gap-2">
          {LIKES.map((l) => (
            <button
              key={l}
              className={recipient.likes.includes(l) ? 'btn bg-red-800' : 'btn'}
              onClick={() => toggleLike(l)}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <label className="flex flex-col gap-1">
        Gold budget: ₹{recipient.budget.toLocaleString('en-IN')}
        <input
          type="range"
          min={200}
          max={10000}
          step={100}
          value={recipient.budget}
          onChange={(e) => update({ budget: Number(e.target.value) })}
        />
      </label>

      <div className="flex gap-2">
        <span>Difficulty:</span>
        <button className={recipient.vibe === 'nice' ? 'btn bg-green-800' : 'btn'} onClick={() => update({ vibe: 'nice' })}>
          Nice
        </button>
        <button className={recipient.vibe === 'naughty' ? 'btn bg-purple-800' : 'btn'} onClick={() => update({ vibe: 'naughty' })}>
          Naughty
        </button>
      </div>

      <button className="btn self-end" onClick={onStart} disabled={!canStart}>
        Start quest
      </button>
    </section>
  )
}

export default QuestScreen