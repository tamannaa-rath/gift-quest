import { Button } from "@/components/ui/8bit/button"

function App() {
  return (
    <div
      className="min-h-svh flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url(/bg/living-room.png)" }}
    >
      <div className="win p-8 flex flex-col items-center gap-6">
        <h1 className="font-pixel text-4xl text-[#FFD24A]">GIFT QUEST</h1>
        <p className="text-xl">Setup works!</p>
        <Button>PRESS START</Button>
      </div>
    </div>
  )
}

export default App