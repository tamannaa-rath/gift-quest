import type { QuestResult, Recipient } from '../types'

type Props = {
  recipient: Recipient
  result: QuestResult
  onSave: () => void
  onAgain: () => void
  onNew: () => void
}

function VerdictScreen({ recipient, result, onSave, onAgain, onNew }: Props) {
  const picked = result.gifts.find((g) => g.name === result.santa.pick)
  const price = picked ? picked.price : 0
  const left = recipient.budget - price

  return (
    <section className="mx-auto flex max-w-2xl flex-col gap-6">
      <h1 className="font-pixel text-2xl">QUEST COMPLETE!</h1>
      <div className="border-2 p-4">
        <p>YOU GOT:</p>
        <h2 className="font-pixel text-lg">{result.santa.pick}</h2>
        <p>
          Cost ₹{price.toLocaleString('en-IN')} · ₹{left.toLocaleString('en-IN')} gold left
        </p>
      </div>
      <p>
        <strong>Santa:</strong> {result.santa.reason}
      </p>
      <div className="flex flex-wrap gap-2">
        <button className="btn" onClick={onSave}>Put in stocking</button>
        <button className="btn" onClick={onAgain}>Ask the council again</button>
        <button className="btn" onClick={onNew}>New quest</button>
      </div>
    </section>
  )
}

export default VerdictScreen