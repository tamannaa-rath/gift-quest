import Sprite from '../components/Sprite'

function LoadingScreen({ name }: { name: string }) {
  return (
    <div className="relative flex h-full items-center justify-center px-6">
      <div className="win relative flex flex-col items-center gap-6 px-10 py-8 text-center" role="status">
        <div className="flex items-end gap-6">
          <Sprite kind="practical" scale={6} className="bob-fast" />
          <Sprite kind="sentimental" scale={6} className="bob-fast [animation-delay:.15s]" />
          <Sprite kind="chaotic" scale={6} className="bob-fast [animation-delay:.3s]" />
        </div>
        <h1 className="font-pixel text-base leading-relaxed text-[#FFD24A]">
          THE ELVES ARE THINKING<span className="blink">...</span>
        </h1>
        <p className="text-xl">Searching the workshop for {name ? name + "'s" : "your"} perfect gift</p>
      </div>
    </div>
  )
}

export default LoadingScreen
