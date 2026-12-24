import { useEffect, useState } from 'react'
import { siteConfig } from '../config/siteConfig'

type ChristmasLetterProps = {
  onNext: () => void
  onStageChange?: (stage: 'opening' | 'letter') => void
  onLetterOpen?: () => void
}

export function ChristmasLetter({ onNext, onStageChange, onLetterOpen }: ChristmasLetterProps) {
  type LetterPhase = 'closed' | 'opening' | 'writing' | 'complete'

  const [phase, setPhase] = useState<LetterPhase>('closed')
  const [revealedChars, setRevealedChars] = useState(0)
  const { content, placeholder } = siteConfig.letter
  const sourceText = content.length > 0 ? content.join('\n\n') : placeholder
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (phase !== 'opening') return
    // Switch to writing immediately so card-paper appears as the cover flips.
    // The CSS cover-flip animation is 900ms; paper fades in concurrently.
    setPhase('writing')
  }, [phase])

  useEffect(() => {
    if (phase !== 'writing') return

    const nextCharacter = sourceText[revealedChars]
    const delay =
      nextCharacter === '.' || nextCharacter === '!' || nextCharacter === '?'
        ? 330
        : nextCharacter === '\n'
          ? 220
          : nextCharacter === ' '
            ? 28
            : 52

    const timer = window.setTimeout(() => {
      setRevealedChars((current) => current + 1)
      if (revealedChars + 1 >= sourceText.length) {
        setPhase('complete')
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [phase, revealedChars, sourceText])

  const openLetter = () => {
    if (phase !== 'closed') return
    onLetterOpen?.()
    if (prefersReducedMotion) {
      setRevealedChars(sourceText.length)
      setPhase('complete')
      return
    }
    setPhase('opening')
  }

  const skipWriting = () => {
    setRevealedChars(sourceText.length)
    setPhase('complete')
  }

  const isOpen = phase !== 'closed'
  const isWriting = phase === 'writing' || phase === 'complete'
  const visibleText = sourceText.slice(0, revealedChars)

  useEffect(() => {
    onStageChange?.(phase === 'closed' ? 'opening' : 'letter')
  }, [onStageChange, phase])

  return (
    <section className="page page--letter" aria-labelledby="letter-title">
      <h1 id="letter-title">Đôi lời đầu tiên</h1>
      <p className="letter-intro">
        Một lá thư nhỏ dành riêng cho cậu<span aria-hidden="true">...</span>
      </p>

      <div
        className={`card-wrap ${isOpen ? 'is-open' : ''} ${
          isWriting ? 'is-writing' : ''
        } ${phase === 'complete' ? 'is-complete' : ''}`}
      >
        <div className="card-spine" aria-hidden="true" />
        <button
          className="christmas-card-cover"
          type="button"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Thiệp đã mở' : 'Mở thiệp Giáng Sinh'}
          onClick={openLetter}
          disabled={isOpen}
        >
          <span className="card-cover-front">
            <span className="card-border" aria-hidden="true" />
            <span className="card-sprig" aria-hidden="true">✦</span>
            <span className="card-cover-kicker">A Christmas Wish</span>
            <span className="card-cover-title">Merry<br />Christmas</span>
            <span className="card-cover-stars" aria-hidden="true">★ · ❄ · ★</span>
            <span className="card-ribbon" aria-hidden="true">
              <i /> <b>♥</b> <i />
            </span>
          </span>
          <span className="card-cover-back" aria-hidden="true">
            <span>✦</span>
          </span>
        </button>

        <div className="card-paper">
          <span className="letter-star">✦</span>
          <p className="letter-date">Christmas</p>
          <h2>Dear Nấm,</h2>
          <div className="letter-copy" aria-hidden="true">
            {visibleText.split('').map((character, index) => (
              <span className="handwritten-char" key={index}>
                {character}
              </span>
            ))}
            {phase === 'writing' && (
              <span className="pen-cursor" aria-hidden="true" />
            )}
          </div>
          <p className="sr-only">{sourceText}</p>
          {phase === 'complete' && (
            <div className="letter-ending">
              <p className="letter-signature">
                With all my heart <span aria-hidden="true">♡</span>
              </p>
              <button className="primary-button" type="button" onClick={onNext}>
                Mở món quà Giáng Sinh <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {phase === 'closed' && (
        <p className="click-hint">
          <span aria-hidden="true">✦</span> Chạm để mở thiệp ♡
        </p>
      )}
      {(phase === 'opening' || phase === 'writing') && (
        <button className="skip-writing" type="button" onClick={skipWriting}>
          Bỏ qua hiệu ứng
        </button>
      )}
    </section>
  )
}
