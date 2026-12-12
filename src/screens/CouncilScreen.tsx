import { useState } from 'react'
import type { QuestResult } from '../types'

type Props = {
  result: QuestResult
  onAskSanta: () => void
  onReroll: () => void
}

function CouncilScreen({ result, onAskSanta, onReroll }: Props) {
  const [index, setIndex] = useState(0)
  const line = result.debate[index]
  const isLast = index === result.debate.length - 1

  return (
    <section className="mx-auto flex max-w-2xl flex-col gap-6">
      <h1 className="font-pixel text-xl">ELF COUNCIL</h1>

      <div>
        <h2 className="font-pixel text-sm">ITEMS FOUND</h2>
        <ul>
          {result.gifts.map((g) => (
            <li key={g.name}>
              {g.name} · ₹{g.price.toLocaleString('en-IN')} · {g.why}
            </li>
          ))}
        </ul>
      </div>

      <div className="border-2 p-4">
        <strong>{line.elf} Elf</strong>
        <p>{line.line}</p>
        <small>{index + 1} / {result.debate.length}</small>
      </div>

      <div className="flex flex-wrap gap-2">
        <button className="btn" onClick={() => setIndex(isLast ? 0 : index + 1)}>
          {isLast ? 'Replay' : 'Next'}
        </button>
        <button className="btn" onClick={() => setIndex(result.debate.length - 1)}>Skip</button>
        <button className="btn" onClick={onAskSanta}>Ask Santa</button>
        <button
          className="btn"
          onClick={() => {
            setIndex(0)
            onReroll()
          }}
        >
          Reroll ideas
        </button>
      </div>
    </section>
  )
}

export default CouncilScreen