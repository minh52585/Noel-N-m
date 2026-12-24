import { useCallback, useEffect, useRef, useState } from 'react'
import { ChristmasBoy, type BoyEvent } from './components/ChristmasBoy'
import { ChristmasLetter } from './components/ChristmasLetter'
import { ChristmasTree } from './components/ChristmasTree'
import { MusicPlayer } from './components/MusicPlayer'
import { ReplyMessage } from './components/ReplyMessage'
import { Snowman } from './components/Snowman'
import { SnowEffect } from './components/SnowEffect'
import { ThankYouPage } from './components/ThankYouPage'
import './App.css'

type Page = 'letter' | 'tree' | 'reply' | 'thanks'

function App() {
  const [page, setPage]                       = useState<Page>('letter')
  const [letterStage, setLetterStage]         = useState<'opening' | 'letter'>('opening')
  const [outgoingSnapshot, setOutgoingSnapshot] = useState<string | null>(null)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [boyEvent, setBoyEvent]               = useState<BoyEvent | null>(null)
  // Snowman: appears 25 s after first load, stays for the whole session
  const [snowmanPhase, setSnowmanPhase]       = useState<'hidden' | 'building' | 'built'>('hidden')

  const turnInProgressRef = useRef(false)
  const mainRef           = useRef<HTMLElement | null>(null)

  // trigger snowman once after 25 s
  useEffect(() => {
    const t = window.setTimeout(() => {
      setSnowmanPhase('building')
      // after the 4 s build sequence finishes, switch to static
      window.setTimeout(() => setSnowmanPhase('built'), 4200)
    }, 25000)
    return () => window.clearTimeout(t)
  }, [])

  // ── fire a boy event (auto-clears so the same event can fire again) ────────
  const fireBoyEvent = useCallback((ev: BoyEvent) => {
    setBoyEvent(null)                             // reset first so same event re-triggers
    requestAnimationFrame(() => setBoyEvent(ev))  // then set in next frame
  }, [])

  // ── page navigation ────────────────────────────────────────────────────────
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
      clone.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'))
      setOutgoingSnapshot(clone.innerHTML)
    } else {
      setOutgoingSnapshot(null)
    }

    setIsTransitioning(true)
    setBoyEvent(null)
    setPage(nextPage)
    if (nextPage === 'letter') setLetterStage('opening')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const completeTransition = useCallback(() => {
    setOutgoingSnapshot(null)
    setIsTransitioning(false)
    turnInProgressRef.current = false
  }, [])

  // ── derive the boy's current page slot ────────────────────────────────────
  const boyPage =
    page === 'letter'
      ? letterStage   // 'opening' | 'letter'
      : page === 'tree'
        ? 'tree'
        : page === 'reply'
          ? 'reply'
          : 'gift'

  // ── render pages ──────────────────────────────────────────────────────────
  const renderPage = (p: Page) => {
    switch (p) {
      case 'letter':
        return (
          <ChristmasLetter
            onNext={() => navigateTo('tree')}
            onStageChange={handleLetterStageChange}
            onLetterOpen={() => fireBoyEvent('letter-open')}
          />
        )
      case 'tree':
        return (
          <ChristmasTree
            onBack={() => navigateTo('letter')}
            onNext={() => navigateTo('reply')}
            onPhotoOpen={() => fireBoyEvent('photo-open')}
            onPhotoClose={() => fireBoyEvent('photo-close')}
          />
        )
      case 'reply':
        return (
          <ReplyMessage
            onBack={() => navigateTo('tree')}
            onNext={() => navigateTo('thanks')}
            onTyping={() => fireBoyEvent('form-typing')}
            onSentOk={() => fireBoyEvent('form-sent')}
            onSentError={() => fireBoyEvent('form-error')}
          />
        )
      case 'thanks':
        return (
          <ThankYouPage
            onBack={() => navigateTo('reply')}
            onRestart={() => navigateTo('letter')}
            onGiftOpen={() => fireBoyEvent('gift-open')}
            onGiftRevealed={() => fireBoyEvent('gift-revealed')}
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
          onAnimationEnd={(e) => {
            if (e.target === e.currentTarget && e.animationName === 'page-fade-out') {
              completeTransition()
            }
          }}
        >
          <div dangerouslySetInnerHTML={{ __html: outgoingSnapshot }} />
        </div>
      )}

      <ChristmasBoy page={boyPage} event={boyEvent} />
      {snowmanPhase !== 'hidden' && (
        <Snowman isBuilding={snowmanPhase === 'building'} />
      )}
      <MusicPlayer />
    </div>
  )
}

export default App
