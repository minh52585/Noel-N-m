import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { siteConfig, type MemoryPhoto } from '../config/siteConfig'
import { ImageLightbox } from './ImageLightbox'

// Opening unfolds in 6 visual sub-steps before writing starts
// 'closed'  → box sits idle, bouncing
// 'click'   → lock star flares (600ms)
// 'bow'     → bow shakes then lifts (700ms)
// 'lock'    → lock dissolves into sparks (600ms)
// 'lid'     → lid rises (900ms)
// 'rays'    → golden light floods out + stars fly (800ms)
// 'writing' → photo + letter appear, typewriter runs
// 'complete'→ ending text fades in

export function SecretGift({ onGiftOpen, onGiftRevealed }: {
  onGiftOpen?: () => void
  onGiftRevealed?: () => void
}) {
  type GiftPhase =
    | 'closed' | 'click' | 'bow' | 'lock'
    | 'lid' | 'rays' | 'writing' | 'complete'

  const [phase, setPhase]             = useState<GiftPhase>('closed')
  const [revealedChars, setRevealedChars] = useState(0)
  const [selectedPhoto, setSelectedPhoto] = useState<MemoryPhoto | null>(null)
  const { image, imageAlt, letter, signature } = siteConfig.finalGift

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const photo = image ? { src: image, alt: imageAlt || 'Ảnh món quà bí mật' } : null
  const isOpen    = phase !== 'closed'
  const isRevealed = phase === 'writing' || phase === 'complete'
  const visibleText = letter.slice(0, revealedChars)

  // ── Sequential opening animation ────────────────────────────────────────
  useEffect(() => {
    if (phase !== 'click') return
    const t = window.setTimeout(() => setPhase('bow'),  600)
    return () => window.clearTimeout(t)
  }, [phase])

  useEffect(() => {
    if (phase !== 'bow') return
    const t = window.setTimeout(() => setPhase('lock'), 700)
    return () => window.clearTimeout(t)
  }, [phase])

  useEffect(() => {
    if (phase !== 'lock') return
    const t = window.setTimeout(() => setPhase('lid'),  600)
    return () => window.clearTimeout(t)
  }, [phase])

  useEffect(() => {
    if (phase !== 'lid') return
    const t = window.setTimeout(() => setPhase('rays'), 900)
    return () => window.clearTimeout(t)
  }, [phase])

  useEffect(() => {
    if (phase !== 'rays') return
    const t = window.setTimeout(() => setPhase('writing'), 800)
    return () => window.clearTimeout(t)
  }, [phase])

  // ── Typewriter ───────────────────────────────────────────────────────────
  useEffect(() => {
    if (phase !== 'writing') return
    const ch = letter[revealedChars]
    const delay = ch === '.' || ch === '!' || ch === '?' ? 340
                : ch === '\n' ? 240
                : ch === ' '  ? 28
                : 48
    const t = window.setTimeout(() => {
      setRevealedChars(c => c + 1)
      if (revealedChars + 1 >= letter.length) {
        setPhase('complete')
        onGiftRevealed?.()
      }
    }, delay)
    return () => window.clearTimeout(t)
  }, [phase, revealedChars, letter, onGiftRevealed])

  // ── Handlers ─────────────────────────────────────────────────────────────
  const openGift = () => {
    if (phase !== 'closed') return
    onGiftOpen?.()
    if (prefersReducedMotion) {
      setRevealedChars(letter.length)
      setPhase('complete')
      return
    }
    setPhase('click')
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

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <section className="secret-gift-section" aria-labelledby="secret-gift-title">
      {/* ── Scene backdrop (forest + ground snow) ── */}
      <div className="sg-scene" aria-hidden="true">
        <div className="sg-trees">
          {/* left trio */}
          <span className="sg-tree sg-tree--l1" />
          <span className="sg-tree sg-tree--l2" />
          <span className="sg-tree sg-tree--l3" />
          {/* right trio */}
          <span className="sg-tree sg-tree--r1" />
          <span className="sg-tree sg-tree--r2" />
          <span className="sg-tree sg-tree--r3" />
        </div>
        <div className="sg-ground" />
        {/* firefly particles */}
        <div className="sg-fireflies">
          {Array.from({ length: 10 }, (_, i) => <span key={i} />)}
        </div>
        {/* stars */}
        <div className="sg-stars">
          {Array.from({ length: 8 }, (_, i) => <span key={i} />)}
        </div>
      </div>

      <h2 id="secret-gift-title" className="sg-title">
        Và đây là món quà cuối cùng dành cho em...
      </h2>
      <p className="sg-invite">
        <em>A little surprise is waiting for you...</em>
      </p>

      {/* ── Gift box ── */}
      <div className={`sg-gift-wrap ${isOpen ? 'is-open' : ''} sg-phase--${phase}`}>

        {/* Ambient glow on ground */}
        <span className="sg-ground-glow" aria-hidden="true" />

        <button
          className="sg-box-btn"
          type="button"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Món quà đang mở' : 'Nhấn để mở món quà'}
          onClick={openGift}
          disabled={isOpen}
        >
          {/* SVG gift box */}
          <svg
            className="sg-box-svg"
            viewBox="0 0 200 220"
            role="img"
            aria-label="Hộp quà Giáng Sinh màu đỏ"
          >
            <defs>
              <linearGradient id="sg-box-g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0"   stopColor="#c24050" />
                <stop offset=".45" stopColor="#8c1f31" />
                <stop offset="1"   stopColor="#5e1121" />
              </linearGradient>
              <linearGradient id="sg-lid-g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0"   stopColor="#d05060" />
                <stop offset="1"   stopColor="#9a2535" />
              </linearGradient>
              <linearGradient id="sg-ribbon-g" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0"   stopColor="#b8882a" />
                <stop offset=".35" stopColor="#f2d882" />
                <stop offset=".65" stopColor="#f2d882" />
                <stop offset="1"   stopColor="#b8882a" />
              </linearGradient>
              <radialGradient id="sg-inner-g" cx=".5" cy=".2" r=".8">
                <stop offset="0"   stopColor="#ffe8a0" stopOpacity=".9" />
                <stop offset="1"   stopColor="#ffb830" stopOpacity="0" />
              </radialGradient>
              <filter id="sg-soft-shadow">
                <feDropShadow dx="0" dy="12" stdDeviation="10" floodOpacity=".45" />
              </filter>
            </defs>

            {/* Shadow on ground */}
            <ellipse className="sg-shadow" cx="100" cy="213" rx="62" ry="8" />

            {/* Box body */}
            <rect
              className="sg-body"
              x="22" y="104" width="156" height="104" rx="6"
              fill="url(#sg-box-g)"
              filter="url(#sg-soft-shadow)"
            />
            {/* Box body highlight */}
            <rect x="22" y="104" width="156" height="30" rx="6"
              fill="rgba(255,255,255,.07)" />
            {/* Box body shadow edge */}
            <rect x="140" y="104" width="38" height="104" rx="0 6 6 0"
              fill="rgba(0,0,0,.18)" />

            {/* Vertical ribbon on box */}
            <rect x="88" y="104" width="24" height="104"
              fill="url(#sg-ribbon-g)" opacity=".9" />
            {/* Horizontal ribbon on box */}
            <rect x="22" y="148" width="156" height="18"
              fill="url(#sg-ribbon-g)" opacity=".9" />

            {/* Inner light (visible when open) */}
            <rect className="sg-inner-light"
              x="22" y="104" width="156" height="104" rx="6"
              fill="url(#sg-inner-g)" opacity="0" />

            {/* Lid */}
            <g className="sg-lid-group">
              <rect
                className="sg-lid"
                x="14" y="84" width="172" height="30" rx="6"
                fill="url(#sg-lid-g)"
                filter="url(#sg-soft-shadow)"
              />
              {/* Lid highlight */}
              <rect x="14" y="84" width="172" height="10" rx="6"
                fill="rgba(255,255,255,.10)" />
              {/* Lid ribbon strip */}
              <rect x="88" y="84" width="24" height="30"
                fill="url(#sg-ribbon-g)" opacity=".9" />

              {/* Bow */}
              <g className="sg-bow-group">
                {/* left loop */}
                <ellipse cx="80" cy="74" rx="22" ry="14"
                  fill="none" stroke="url(#sg-ribbon-g)" strokeWidth="8"
                  strokeLinecap="round" transform="rotate(-20 80 74)" />
                {/* right loop */}
                <ellipse cx="120" cy="74" rx="22" ry="14"
                  fill="none" stroke="url(#sg-ribbon-g)" strokeWidth="8"
                  strokeLinecap="round" transform="rotate(20 120 74)" />
                {/* centre knot */}
                <circle cx="100" cy="76" r="10"
                  fill="#d4a030" stroke="#f2d882" strokeWidth="2" />
                <circle cx="100" cy="76" r="5"
                  fill="#f2e090" />
              </g>
            </g>

            {/* Lock star */}
            <g className="sg-lock-group">
              <circle className="sg-lock-bg" cx="100" cy="158" r="13"
                fill="#1a0810" stroke="#d4a030" strokeWidth="1.5" />
              <text className="sg-lock-star"
                x="100" y="163"
                textAnchor="middle"
                fontSize="14"
                fill="#f2d882"
              >★</text>
              <circle className="sg-lock-glow" cx="100" cy="158" r="20"
                fill="rgba(242,216,130,.0)" />
            </g>

            {/* Tag */}
            <g className="sg-tag" transform="translate(146,105)">
              <rect x="0" y="0" width="42" height="26" rx="4"
                fill="#fffaf0" stroke="#c8a855" strokeWidth="1" />
              <line x1="21" y1="0" x2="21" y2="-12"
                stroke="#c8a855" strokeWidth="1" strokeDasharray="2 2" />
              <circle cx="21" cy="-14" r="3"
                fill="none" stroke="#c8a855" strokeWidth="1" />
              <text x="21" y="10"
                textAnchor="middle" fontSize="4.2"
                fill="#8c6020" fontFamily="Georgia, serif"
              >A Little Gift</text>
              <text x="21" y="17"
                textAnchor="middle" fontSize="4.2"
                fill="#8c6020" fontFamily="Georgia, serif"
              >For You</text>
            </g>

            {/* Sparkle particles (12, hidden by default, animate on open) */}
            <g className="sg-sparks">
              {Array.from({ length: 12 }, (_, i) => (
                <circle key={i} className={`sg-spark sg-spark--${i + 1}`}
                  cx="100" cy="130" r="3"
                  fill="#f9e070" />
              ))}
            </g>
          </svg>

          {/* Light rays from inside (visible when lid rises) */}
          <span className="sg-rays" aria-hidden="true">
            {Array.from({ length: 8 }, (_, i) => <span key={i} />)}
          </span>
        </button>
      </div>

      {/* ── Reveal overlay (portal to body) ── */}
      {isRevealed && createPortal(
        <div className={`sg-reveal ${phase === 'complete' ? 'is-complete' : ''}`}>
          {/* Forest backdrop inside reveal */}
          <div className="sg-reveal-bg" aria-hidden="true">
            <div className="sg-reveal-fireflies">
              {Array.from({ length: 8 }, (_, i) => <span key={i} />)}
            </div>
          </div>

          <div className={`sg-reveal-content ${photo ? 'has-photo' : ''}`}>
            {/* Photo — appears first */}
            {photo && (
              <button
                className={`sg-photo-frame ${phase === 'complete' ? 'is-visible' : ''}`}
                type="button"
                onClick={() => setSelectedPhoto(photo)}
                aria-label="Phóng to ảnh"
              >
                <span className="sg-photo-tape sg-photo-tape--l" aria-hidden="true" />
                <span className="sg-photo-tape sg-photo-tape--r" aria-hidden="true" />
                <img src={photo.src} alt={photo.alt} />
                <span className="sg-photo-hint">Nhấn để xem lớn</span>
              </button>
            )}

            {/* Letter — appears after photo */}
            <div className="sg-letter">
              <span className="sg-letter-ornament" aria-hidden="true">✦</span>
              <div className="sg-letter-copy" aria-hidden="true">
                {visibleText.split('').map((ch, i) => (
                  <span key={i}>{ch}</span>
                ))}
                {phase === 'writing' && (
                  <span className="sg-letter-cursor" aria-hidden="true" />
                )}
              </div>
              <p className="sr-only">{letter}</p>

              {phase === 'complete' && signature && (
                <div className="sg-letter-signature">
                  {signature.split('').map((ch, i) => (
                    <span key={i} style={{ animationDelay: `${i * 65}ms` }}>{ch}</span>
                  ))}
                  <span aria-hidden="true"> ♡</span>
                </div>
              )}
            </div>
          </div>

          {/* Ending text */}
          {phase === 'complete' && (
            <div className="sg-ending">
              <p className="sg-ending-line1">And this is just for you...</p>
              <p className="sg-ending-line2">Merry Christmas, My Love ❤️</p>
            </div>
          )}

          {/* Controls */}
          {(phase === 'writing') && (
            <button className="sg-skip" type="button" onClick={skipWriting}>
              Bỏ qua hiệu ứng
            </button>
          )}
          <button className="secondary-button sg-close" type="button" onClick={closeGift}>
            Đóng món quà
          </button>
        </div>,
        document.body,
      )}

      <ImageLightbox photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </section>
  )
}
