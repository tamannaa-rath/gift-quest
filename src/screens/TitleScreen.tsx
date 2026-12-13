import { useEffect, useState } from 'react'
import type { Sound } from '../types'
import SoundToggle from '../components/SoundToggle'

type Props = Sound & {
  music: boolean
  toggleMusic: () => void
  onStart: () => void
  onList: () => void
}

function TitleScreen({ sfx, toggleSfx, music, toggleMusic, onStart, onList }: Props) {
  const [selected, setSelected] = useState(0)

  // Arrow keys move the ▶ cursor, Enter picks the option, like a real game menu
  useEffect(() => {
    const actions = [onStart, onList]
    function onKey(e: KeyboardEvent) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') setSelected((s) => 1 - s)
      if (e.key === 'Enter' && !(e.target instanceof HTMLButtonElement)) actions[selected]()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected, onStart, onList])

  const item = 'flex gap-3 text-left text-[26px] text-[#FFF8E7] cursor-pointer'
  const arrow = (i: number) => (selected === i ? 'text-[#FFD24A]' : 'invisible')

  return (
    <div className="flex h-full flex-col">
      <header className="flex flex-wrap justify-end gap-4 px-7 py-6">
        <SoundToggle on={sfx} onToggle={toggleSfx} />
        <SoundToggle label="♫ Music" on={music} onToggle={toggleMusic} />
      </header>

      <div className="flex flex-1 flex-col items-center justify-between gap-8 px-6 pb-8 text-center">
        <div className="mt-6 flex flex-col items-center gap-4">
          <h1 className="font-pixel title-shadow text-5xl leading-tight text-[#FFD24A] md:text-6xl">
            GIFT
            <br />
            QUEST
          </h1>
          <span className="font-pixel bg-[#2B1B17] px-3.5 py-2.5 text-xs">A SANTA'S WORKSHOP ADVENTURE</span>
        </div>

        <div className="flex flex-col items-center gap-5">
          <button
            className="font-pixel blink small-shadow cursor-pointer px-3 py-2 text-base text-[#FFF8E7] hover:text-[#FFD24A]"
            onClick={onStart}
          >
            PRESS START
          </button>
          <nav className="win flex min-w-80 flex-col gap-3.5 px-9 py-6 text-left" aria-label="Main menu">
            <button className={item} onMouseEnter={() => setSelected(0)} onClick={onStart}>
              <span className={arrow(0)}>▶</span>New quest
            </button>
            <button className={item} onMouseEnter={() => setSelected(1)} onClick={onList}>
              <span className={arrow(1)}>▶</span>Stockings (Nice List)
            </button>
          </nav>
          <span className="bg-[#2B1B17]/75 px-3 py-1.5 text-[17px]">
            ↑ ↓ choose · ENTER select · made by TEAM EUNOVA
          </span>
        </div>
      </div>
    </div>
  )
}

export default TitleScreen
