type Props = {
  on: boolean
  onToggle: () => void
  label?: string
}

function SoundToggle({ on, onToggle, label = '♪ Keys' }: Props) {
  return (
    <button
      className="gbtn min-h-11 bg-[#F6E7C8] px-3.5 py-2 text-lg text-[#2B1B17]"
      aria-pressed={on}
      onClick={onToggle}
    >
      {label} {on ? 'ON' : 'OFF'}
    </button>
  )
}

export default SoundToggle
