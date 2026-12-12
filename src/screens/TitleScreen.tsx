type Props = {
  onStart: () => void
  onList: () => void
}

function TitleScreen({ onStart, onList }: Props) {
  return (
    <section className="flex flex-col items-center gap-6 pt-24">
      <h1 className="font-pixel text-4xl">GIFT QUEST</h1>
      <button className="btn" onClick={onStart}>New quest</button>
      <button className="btn" onClick={onList}>Stockings (Nice List)</button>
    </section>
  )
}

export default TitleScreen