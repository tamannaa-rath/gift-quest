import { useState } from 'react'
import type { QuestResult, Recipient, Screen, Stocking } from './types'
import { askElves } from './lib/askElves'
import TitleScreen from './screens/TitleScreen'
import QuestScreen from './screens/QuestScreen'
import CouncilScreen from './screens/CouncilScreen'
import VerdictScreen from './screens/VerdictScreen'
import StockingsScreen from './screens/StockingsScreen'
import LoadingScreen from './screens/LoadingScreen'

const EMPTY_RECIPIENT: Recipient = {
  name: '',
  relationship: 'Grandparent',
  likes: [],
  budget: 1500,
  vibe: 'nice',
}

function App() {
  const [screen, setScreen] = useState<Screen>('title')
  const [recipient, setRecipient] = useState<Recipient>(EMPTY_RECIPIENT)
  const [result, setResult] = useState<QuestResult | null>(null)
  const [stockings, setStockings] = useState<Stocking[]>([])
  const [sfx, setSfx] = useState(false)
  const [music, setMusic] = useState(false)
  const [usedBackup, setUsedBackup] = useState(false)
  const [seenGifts, setSeenGifts] = useState<string[]>([])

  const sound = { sfx, toggleSfx: () => setSfx(!sfx) }

  // Ask the AI elves. If anything fails, askElves returns the backup answer instead.
  // avoid = gift names already shown, so a reroll brings new ideas.
  async function runQuest(avoid: string[]) {
    setScreen('thinking')
    const { result, fromBackup } = await askElves(recipient, avoid)
    setResult(result)
    setUsedBackup(fromBackup)
    setSeenGifts([...avoid, ...result.gifts.map((g) => g.name)])
    setScreen('council')
  }

  function startQuest() {
    void runQuest([])
  }

  function reroll() {
    void runQuest(seenGifts)
  }

  function saveStocking() {
    if (!result) return
    const picked = result.gifts.find((g) => g.name === result.santa.pick)
    const stocking: Stocking = {
      name: recipient.name || 'Someone',
      gift: result.santa.pick,
      price: picked ? picked.price : 0,
      budget: recipient.budget,
      status: 'To buy',
    }
    setStockings([...stockings, stocking])
    setScreen('list')
  }

  function newQuest() {
    setRecipient(EMPTY_RECIPIENT)
    setResult(null)
    setScreen('quest')
  }

  return (
    <div className="bg-room min-h-svh text-[#F6E7C8]">
      {screen === 'title' && (
        <TitleScreen
          {...sound}
          music={music}
          toggleMusic={() => setMusic(!music)}
          onStart={() => setScreen('quest')}
          onList={() => setScreen('list')}
        />
      )}
      {screen === 'quest' && (
        <QuestScreen
          {...sound}
          recipient={recipient}
          setRecipient={setRecipient}
          onStart={startQuest}
          onBack={() => setScreen('title')}
        />
      )}
      {screen === 'thinking' && <LoadingScreen name={recipient.name} />}
      {screen === 'council' && result && (
        <CouncilScreen
          {...sound}
          recipient={recipient}
          result={result}
          onAskSanta={() => setScreen('verdict')}
          onReroll={reroll}
        />
      )}
      {screen === 'verdict' && result && (
        <VerdictScreen
          {...sound}
          recipient={recipient}
          result={result}
          onSave={saveStocking}
          onAgain={() => setScreen('council')}
          onNew={newQuest}
        />
      )}
      {screen === 'list' && (
        <StockingsScreen {...sound} stockings={stockings} onNew={newQuest} onHome={() => setScreen('title')} />
      )}
      {usedBackup && screen === 'council' && (
        <p className="fixed bottom-2 left-2 bg-[#2B1B17]/80 px-2 py-1 text-sm text-[#D9CDEB]">
          Offline elves: showing a saved debate
        </p>
      )}
    </div>
  )
}

export default App
