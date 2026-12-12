function LoadingScreen({ name }: { name: string }) {
  return (
    <section className="flex flex-col items-center gap-4 pt-24 text-center" role="status">
      <h1 className="font-pixel text-xl">THE ELVES ARE THINKING...</h1>
      <p>Searching the workshop for {name || 'your'} perfect gift</p>
    </section>
  )
}

export default LoadingScreen