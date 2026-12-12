import Sprite from '../components/Sprite'

function LoadingScreen({ name }: { name: string }) {
  return (
    <div className="relative flex min-h-svh items-center justify-center px-6">
      <div className="absolute inset-0 bg-[#1A1426]/60" aria-hidden="true" />
      <div className="win relative flex flex-col items-center gap-6 px-10 py-8 text-center" role="status">
        <div className="flex items-end gap-6">
          <Sprite kind="practical" scale={6} className="bob-fast" />
          <Sprite kind="sentimental" scale={6} className="bob-fast [animation-delay:.15s]" />
          <Sprite kind="chaotic" scale={6} className="bob-fast [animation-delay:.3s]" />
        </div>
        <h1 className="font-pixel text-base leading-relaxed text-[#FFD24A]">
          THE ELVES ARE THINKING<span className="blink">...</span>
        </h1>
        <p className="text-xl">Searching the workshop for {name || 'your'} perfect gift</p>
      </div>
    </div>
  )
}

export default LoadingScreen
