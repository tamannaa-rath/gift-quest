import { useEffect, useState, type ReactNode } from 'react'

// Every screen is designed at this size, then scaled to fit the window.
// Like a real game: no scrollbars, same layout on every screen size.
export const STAGE_W = 1280
export const STAGE_H = 640

function fitScale() {
  return Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H)
}

function Stage({ children }: { children: ReactNode }) {
  const [scale, setScale] = useState(fitScale)

  useEffect(() => {
    const onResize = () => setScale(fitScale())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden">
      <div
        className="relative flex-none"
        style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  )
}

export default Stage
