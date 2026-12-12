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
  const [showOptions, setShowOptions] = useState(false)

  // Arrow keys move the ▶ cursor, Enter picks the option, like a real game menu
  useEffect(() => {
    const actions = [onStart, onList, () => setShowOptions((o) => !o)]
    function onKey(e: KeyboardEvent) {
      if (e.key === 'ArrowDown') setSelected((s) => (s + 1) % 3)
      if (e.key === 'ArrowUp') setSelected((s) => (s + 2) % 3)
      if (e.key === 'Enter' && !(e.target instanceof HTMLButtonElement)) actions[selected]()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected, onStart, onList])

  const item = 'flex gap-3 text-left text-[26px] text-[#FFF8E7] cursor-pointer'
  const arrow = (i: number) => (selected === i ? 'text-[#FFD24A]' : 'invisible')

  return (
    <div className="flex min-h-svh flex-col">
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
          <span className="font-pixel blink small-shadow text-base text-[#FFF8E7]">PRESS START</span>
          <nav className="win flex min-w-80 flex-col gap-3.5 px-9 py-6 text-left" aria-label="Main menu">
            <button className={item} onMouseEnter={() => setSelected(0)} onClick={onStart}>
              <span className={arrow(0)}>▶</span>New quest
            </button>
            <button className={item} onMouseEnter={() => setSelected(1)} onClick={onList}>
              <span className={arrow(1)}>▶</span>Stockings (Nice List)
            </button>
            <button
              className={item}
              onMouseEnter={() => setSelected(2)}
              onClick={() => setShowOptions(!showOptions)}
              aria-expanded={showOptions}
            >
              <span className={arrow(2)}>▶</span>Options
            </button>
            {showOptions && (
              <div className="flex flex-col gap-2 border-t-4 border-dotted border-[#C9963A] pt-3.5 text-xl text-[#D9CDEB]">
                <button className="cursor-pointer text-left" onClick={toggleSfx}>
                  Keyboard sounds · {sfx ? 'ON' : 'OFF'}
                </button>
                <button className="cursor-pointer text-left" onClick={toggleMusic}>
                  Cozy music · {music ? 'ON' : 'OFF'}
                </button>
              </div>
            )}
          </nav>
          <span className="bg-[#2B1B17]/75 px-3 py-1.5 text-[17px]">
            ↑ ↓ choose · ENTER select · made by [TEAM NAME]
          </span>
        </div>
      </div>
    </div>
  )
}

export default TitleScreen
