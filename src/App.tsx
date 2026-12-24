import { useCallback, useRef, useState } from 'react'
import { ChristmasBoy } from './components/ChristmasBoy'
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
  const [outgoingSnapshot, setOutgoingSnapshot] = useState<string | null>(null)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const turnInProgressRef = useRef(false)
  const mainRef = useRef<HTMLElement | null>(null)

  const handleLetterStageChange = useCallback(
    (stage: 'opening' | 'letter') => setLetterStage(stage),
    [],
  )

  const navigateTo = useCallback((nextPage: Page) => {
    if (turnInProgressRef.current) return
    turnInProgressRef.current = true

    const currentPage = mainRef.current
    if (currentPage) {
      const clone = currentPage.cloneNode(true) as HTMLElement
      clone.querySelectorAll('[id]').forEach((element) => {
        element.removeAttribute('id')
      })
      setOutgoingSnapshot(clone.innerHTML)
    } else {
      setOutgoingSnapshot(null)
    }

    setIsTransitioning(true)
    setPage(nextPage)
    if (nextPage === 'letter') setLetterStage('opening')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const completeTransition = useCallback(() => {
    setOutgoingSnapshot(null)
    setIsTransitioning(false)
    turnInProgressRef.current = false
  }, [])

  const renderPage = (pageToRender: Page) => {
    switch (pageToRender) {
      case 'letter':
        return (
          <ChristmasLetter
            onNext={() => navigateTo('tree')}
            onStageChange={handleLetterStageChange}
          />
        )
      case 'tree':
        return (
          <ChristmasTree
            onBack={() => navigateTo('letter')}
            onNext={() => navigateTo('reply')}
          />
        )
      case 'reply':
        return (
          <ReplyMessage
            onBack={() => navigateTo('tree')}
            onNext={() => navigateTo('thanks')}
          />
        )
      case 'thanks':
        return (
          <ThankYouPage
            onBack={() => navigateTo('reply')}
            onRestart={() => navigateTo('letter')}
          />
        )
    }
  }

  return (
    <div className="christmas-app">
      <div className="ambient-glow" aria-hidden="true" />
      <SnowEffect />
      <main key={page} ref={mainRef} className="page-transition">
        {renderPage(page)}
      </main>
      {isTransitioning && outgoingSnapshot && (
        <div
          className="page-outgoing"
          aria-hidden="true"
          onAnimationEnd={(event) => {
            if (
              event.target === event.currentTarget &&
              event.animationName === 'page-fade-out'
            ) {
              completeTransition()
            }
          }}
        >
          <div dangerouslySetInnerHTML={{ __html: outgoingSnapshot }} />
        </div>
      )}
      <ChristmasBoy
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
