import { useCallback, useState } from 'react'
import { ChristmasCat } from './components/ChristmasCat'
import { ChristmasLetter } from './components/ChristmasLetter'
import { ChristmasTree } from './components/ChristmasTree'
import { MusicPlayer } from './components/MusicPlayer'
import { ReplyMessage } from './components/ReplyMessage'
import { SnowEffect } from './components/SnowEffect'
import { ThankYouPage } from './components/ThankYouPage'
import './App.css'

type Page = 'letter' | 'tree' | 'reply' | 'thanks'

function App() {
  const [page, setPage] = useState<Page>('letter')
  const [letterStage, setLetterStage] = useState<'opening' | 'letter'>('opening')

  const handleLetterStageChange = useCallback(
    (stage: 'opening' | 'letter') => setLetterStage(stage),
    [],
  )

  const navigateTo = (nextPage: Page) => {
    if (nextPage === 'letter') setLetterStage('opening')
    setPage(nextPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="christmas-app">
      <div className="ambient-glow" aria-hidden="true" />
      <SnowEffect />
      <main key={page} className="page-transition">
        {page === 'letter' && (
          <ChristmasLetter
            onNext={() => navigateTo('tree')}
            onStageChange={handleLetterStageChange}
          />
        )}
        {page === 'tree' && (
          <ChristmasTree
            onBack={() => navigateTo('letter')}
            onNext={() => navigateTo('reply')}
          />
        )}
        {page === 'reply' && (
          <ReplyMessage
            onBack={() => navigateTo('tree')}
            onNext={() => navigateTo('thanks')}
          />
        )}
        {page === 'thanks' && (
          <ThankYouPage
            onBack={() => navigateTo('reply')}
            onRestart={() => navigateTo('letter')}
          />
        )}
      </main>
      <ChristmasCat
        key={`cat-${page === 'letter' ? letterStage : page}`}
        page={
          page === 'letter'
            ? letterStage
            : page === 'tree'
              ? 'tree'
              : page === 'reply'
                ? 'reply'
                : 'gift'
        }
      />
      <MusicPlayer />
    </div>
  )
}

export default App
