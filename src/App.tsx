import { useState } from 'react'
import type { QuestResult, Recipient, Screen, Stocking } from './types'
import { BACKUP_RESULT } from './data/backup'
import TitleScreen from './screens/TitleScreen'
import QuestScreen from './screens/QuestScreen'
import CouncilScreen from './screens/CouncilScreen'
import VerdictScreen from './screens/VerdictScreen'
import StockingsScreen from './screens/StockingsScreen'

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

  // Phase 3 replaces this with the real AI call
  function startQuest() {
    setResult(BACKUP_RESULT)
    setScreen('council')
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
    <main className="min-h-svh p-6">
      {screen === 'title' && (
        <TitleScreen onStart={() => setScreen('quest')} onList={() => setScreen('list')} />
      )}
      {screen === 'quest' && (
        <QuestScreen
          recipient={recipient}
          setRecipient={setRecipient}
          onStart={startQuest}
          onBack={() => setScreen('title')}
        />
      )}
      {screen === 'council' && result && (
        <CouncilScreen result={result} onAskSanta={() => setScreen('verdict')} onReroll={startQuest} />
      )}
      {screen === 'verdict' && result && (
        <VerdictScreen
          recipient={recipient}
          result={result}
          onSave={saveStocking}
          onAgain={() => setScreen('council')}
          onNew={newQuest}
        />
      )}
      {screen === 'list' && (
        <StockingsScreen stockings={stockings} onNew={newQuest} onHome={() => setScreen('title')} />
      )}
    </main>
  )
}

export default App