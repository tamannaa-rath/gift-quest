import type { SpriteKind } from '../types'

type Props = {
  kind: SpriteKind
  scale?: number
  className?: string
}

// Sprites are 12x16 pixels (Santa is 14x16). scale = screen pixels per sprite pixel.
function Sprite({ kind, scale = 7, className = '' }: Props) {
  const file = kind === 'santa' ? 'santa' : `elf-${kind}`
  const width = (kind === 'santa' ? 14 : 12) * scale
  return (
    <img
      src={`/sprites/${file}@8x.png`}
      alt={kind === 'santa' ? 'Santa' : `${kind} elf`}
      width={width}
      height={16 * scale}
      className={`pixel-img ${className}`}
    />
  )
}

export default Sprite
