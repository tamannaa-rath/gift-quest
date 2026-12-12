import type { Stocking } from '../types'

type Props = {
  stockings: Stocking[]
  onNew: () => void
  onHome: () => void
}

function StockingsScreen({ stockings, onNew, onHome }: Props) {
  const spent = stockings.reduce((sum, s) => sum + s.price, 0)
  const budget = stockings.reduce((sum, s) => sum + s.budget, 0)

  return (
    <section className="mx-auto flex max-w-2xl flex-col gap-6">
      <button className="btn self-start" onClick={onHome}>Home</button>
      <h1 className="font-pixel text-xl">THE STOCKINGS</h1>

      {stockings.length === 0 ? (
        <p>No stockings yet. Start a quest!</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {stockings.map((s, i) => (
            <li key={i} className="border-2 p-3">
              <strong>{s.name}</strong> · {s.gift} · ₹{s.price.toLocaleString('en-IN')} of ₹
              {s.budget.toLocaleString('en-IN')} · {s.status}
            </li>
          ))}
        </ul>
      )}

      <p>
        Spent ₹{spent.toLocaleString('en-IN')} of ₹{budget.toLocaleString('en-IN')}
      </p>
      <button className="btn self-start" onClick={onNew}>+ New quest</button>
    </section>
  )
}

export default StockingsScreen