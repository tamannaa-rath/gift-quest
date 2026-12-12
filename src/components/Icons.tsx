type GiftProps = { box: string; lid?: string; size?: number }

export function GiftIcon({ box, lid = box, size = 24 }: GiftProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 9 9" shapeRendering="crispEdges" aria-hidden="true">
      <path d="M1 3h7v6h-7z" fill={box} />
      <path d="M0 2h9v2h-9z" fill={lid} />
      <path d="M4 2h1v7h-1zM2 0h2v2h-2zM5 0h2v2h-2z" fill="#FFD24A" />
    </svg>
  )
}

export function CoinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 8 8" shapeRendering="crispEdges" aria-hidden="true">
      <path d="M2 0h4v1h1v1h1v4h-1v1h-1v1h-4v-1h-1v-1h-1v-4h1v-1h1z" fill="#E8B64C" />
      <path d="M3 2h2v1h-2zM3 5h2v1h-2zM3 3h1v2h-1z" fill="#9A7020" />
    </svg>
  )
}

type StockingProps = { color: string; stripe: string; size?: number }

export function StockingIcon({ color, stripe, size = 96 }: StockingProps) {
  return (
    <svg width={size} height={size * (14 / 12)} viewBox="0 0 12 14" shapeRendering="crispEdges" aria-hidden="true">
      <path d="M3 3h6v7h-6zM0 8h7v5h-7z" fill={color} />
      <path d="M3 6h6v1h-6z" fill={stripe} />
      <path d="M2 0h8v3h-8zM0 11h2v2h-2z" fill="#FFF8E7" />
    </svg>
  )
}
