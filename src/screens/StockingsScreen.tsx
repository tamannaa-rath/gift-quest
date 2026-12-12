import type { Sound, Stocking } from '../types'
import SoundToggle from '../components/SoundToggle'
import { CoinIcon, StockingIcon } from '../components/Icons'

const SOCK_COLORS = [
  { color: '#C8323A', stripe: '#E0464F' },
  { color: '#2F7A3A', stripe: '#3E9A4A' },
  { color: '#7E4FB3', stripe: '#9466C9' },
]
const STAMP_COLOR: Record<Stocking['status'], string> = {
  Bought: '#8FD18A',
  'To buy': '#FFD24A',
  Wrapped: '#F4A9B6',
}

type Props = Sound & {
  stockings: Stocking[]
  onNew: () => void
  onHome: () => void
}

function StockingsScreen({ sfx, toggleSfx, stockings, onNew, onHome }: Props) {
  const spent = stockings.reduce((sum, s) => sum + s.price, 0)
  const budget = stockings.reduce((sum, s) => sum + s.budget, 0)

  return (
    <div className="relative flex min-h-svh flex-col">
      <div className="absolute inset-0 bg-[#1A1426]/60" aria-hidden="true" />

      <header className="relative flex flex-wrap items-center justify-between gap-4 px-7 py-5">
        <button className="win font-pixel cursor-pointer px-4 py-3 text-xs text-[#FFD24A]" onClick={onHome}>
          ◀ GIFT QUEST
        </button>
        <div className="flex flex-wrap items-center gap-4">
          <span className="win flex items-center gap-2 px-4 py-2.5 text-xl">
            <CoinIcon /> Spent ₹{spent.toLocaleString('en-IN')} of ₹{budget.toLocaleString('en-IN')}
          </span>
          <SoundToggle on={sfx} onToggle={toggleSfx} />
        </div>
      </header>

      <main className="relative mx-auto flex w-full max-w-[1120px] flex-1 flex-col px-7 pb-8 pt-2">
        <h1 className="font-pixel small-shadow mb-7 text-center text-2xl text-[#FFD24A]">THE STOCKINGS</h1>
        <div className="mantel h-5 bg-[#7A4428]" aria-hidden="true" />
        <div className="mx-3 mt-1 h-2 bg-[#2F7A3A]" aria-hidden="true" />

        <ul className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-7 px-3">
          {stockings.map((s, i) => {
            const c = SOCK_COLORS[i % SOCK_COLORS.length]
            return (
              <li key={i} className="flex flex-col items-center gap-3.5">
                <div className="sway" style={{ animationDelay: `-${i * 0.7}s` }}>
                  <StockingIcon color={c.color} stripe={c.stripe} />
                </div>
                <div className="win flex w-full flex-col gap-2 px-4 py-4 text-center">
                  <h2 className="font-pixel text-[13px] text-[#FFD24A]">{s.name.toUpperCase()}</h2>
                  <span className="text-xl leading-tight">{s.gift}</span>
                  <span className="text-lg text-[#D9CDEB]">
                    ₹{s.price.toLocaleString('en-IN')} of ₹{s.budget.toLocaleString('en-IN')}
                  </span>
                  <span
                    className="font-pixel mt-1 self-center border-[3px] px-2 py-1.5 text-[9px]"
                    style={{ color: STAMP_COLOR[s.status], borderColor: STAMP_COLOR[s.status] }}
                  >
                    {s.status.toUpperCase()}
                  </span>
                </div>
              </li>
            )
          })}
          <li className="flex flex-col items-center gap-3.5">
            <div className="opacity-40">
              <StockingIcon color="#B9AED3" stripe="#B9AED3" />
            </div>
            <button
              className="gbtn font-pixel w-full bg-[#C8323A] px-4 py-4 text-xs text-[#FFF8E7]"
              onClick={onNew}
            >
              + NEW QUEST
            </button>
          </li>
        </ul>

        <p className="mt-8 self-center bg-[#2B1B17]/70 px-3 py-1.5 text-lg text-[#D9CDEB]">
          Saved on this device · no login
        </p>
      </main>
    </div>
  )
}

export default StockingsScreen
