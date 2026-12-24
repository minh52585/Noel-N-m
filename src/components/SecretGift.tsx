import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { siteConfig, type MemoryPhoto } from '../config/siteConfig'
import { ImageLightbox } from './ImageLightbox'

export function SecretGift({ onGiftOpen, onGiftRevealed }: {
  onGiftOpen?: () => void
  onGiftRevealed?: () => void
}) {
  type GiftPhase = 'closed' | 'opening' | 'writing' | 'complete'

  const [phase, setPhase] = useState<GiftPhase>('closed')
  const [revealedChars, setRevealedChars] = useState(0)
  const [selectedPhoto, setSelectedPhoto] = useState<MemoryPhoto | null>(null)
  const { image, imageAlt, letter, signature } = siteConfig.finalGift
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const photo = image
    ? { src: image, alt: imageAlt || 'Ảnh món quà bí mật' }
    : null
  const isOpen = phase !== 'closed'
  const visibleText = letter.slice(0, revealedChars)

  useEffect(() => {
    if (phase !== 'opening') return

    const timer = window.setTimeout(() => setPhase('writing'), 1050)
    return () => window.clearTimeout(timer)
  }, [phase])

  useEffect(() => {
    if (phase !== 'writing') return

    const nextCharacter = letter[revealedChars]
    const delay =
      nextCharacter === '.' || nextCharacter === '!' || nextCharacter === '?'
        ? 340
        : nextCharacter === '\n'
          ? 240
          : nextCharacter === ' '
            ? 28
            : 48

    const timer = window.setTimeout(() => {
      setRevealedChars((current) => current + 1)
      if (revealedChars + 1 >= letter.length) {
        setPhase('complete')
        onGiftRevealed?.()
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [phase, revealedChars, letter])

  const openGift = () => {
    if (phase !== 'closed') return
    onGiftOpen?.()
    if (prefersReducedMotion) {
      setRevealedChars(letter.length)
      setPhase('complete')
      return
    }

    setPhase('opening')
  }

  const closeGift = () => {
    setPhase('closed')
    setRevealedChars(0)
    setSelectedPhoto(null)
  }

  const skipWriting = () => {
    setRevealedChars(letter.length)
    setPhase('complete')
  }

  return (
    <section className="secret-gift-section" aria-labelledby="secret-gift-title">
      <h2 id="secret-gift-title">
        Và đây là món quà cuối cùng dành cho em...
      </h2>
      <p className="secret-gift-intro">
        Chạm vào nhé, có một điều anh muốn dành riêng cho em.
      </p>

      <div className={`secret-gift ${isOpen ? 'is-open' : ''}`}>
        <button
          className="secret-gift-button"
          type="button"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Món quà bí mật đã mở' : 'Mở món quà bí mật'}
          onClick={openGift}
          disabled={isOpen}
        >
          <span className="secret-gift-glow" aria-hidden="true" />
          <span className="secret-gift-box" aria-hidden="true">
            <span className="secret-gift-ribbon" />
          </span>
          <span className="secret-gift-lid" aria-hidden="true">
            <span className="secret-gift-bow" />
          </span>
          <span className="secret-gift-sparkles" aria-hidden="true">
            {Array.from({ length: 12 }, (_, index) => (
              <span key={index} />
            ))}
          </span>
          <span className="secret-gift-hearts" aria-hidden="true">
            <span>♥</span><span>♡</span><span>♥</span>
          </span>
        </button>

        {isOpen && createPortal(
          <div className="secret-gift-reveal">
            <div
              className={`secret-gift-content ${
                photo ? 'has-photo' : ''
              }`}
            >
              {phase === 'complete' && photo && (
                <button
                  className="secret-gift-photo"
                  type="button"
                  onClick={() => setSelectedPhoto(photo)}
                  aria-label="Phóng to ảnh món quà bí mật"
                >
                  <img src={photo.src} alt={photo.alt} />
                  <span>Nhấn để xem lớn</span>
                </button>
              )}

              <div className="secret-gift-letter">
                <span className="secret-gift-letter-star" aria-hidden="true">✦</span>
                <div className="secret-gift-letter-copy" aria-hidden="true">
                  {visibleText.split('').map((character, index) => (
                    <span key={index}>{character}</span>
                  ))}
                  {phase === 'writing' && (
                    <span className="secret-gift-pen" aria-hidden="true" />
                  )}
                </div>
                <p className="sr-only">{letter}</p>

                {phase === 'complete' && signature && (
                  <div className="secret-gift-signature">
                    {signature.split('').map((character, index) => (
                      <span
                        key={`${character}-${index}`}
                        style={{ animationDelay: `${index * 65}ms` }}
                      >
                        {character}
                      </span>
                    ))}
                    <span aria-hidden="true"> ♡</span>
                  </div>
                )}
              </div>
            </div>

            {(phase === 'opening' || phase === 'writing') && (
              <button
                className="secret-gift-skip"
                type="button"
                onClick={skipWriting}
              >
                Bỏ qua hiệu ứng
              </button>
            )}

            <button
              className="secondary-button secret-gift-close"
              type="button"
              onClick={closeGift}
            >
              Đóng món quà
            </button>
          </div>,
          document.body,
        )}
      </div>

      <ImageLightbox
        photo={selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
      />
    </section>
  )
}
