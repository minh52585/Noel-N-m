import { useState } from 'react'

const SNOWMAN_LINES = [
  'Chào cậu! Tớ là người tuyết mới ở đây! ⛄',
  'Cậu thấy tớ có đáng yêu không? 🥕',
  'Lạnh một chút nhưng vui lắm! ❄️',
  'Cậu bé Minh đắp tớ đấy, tài không? ✨',
  'Tớ sẽ ở đây mãi mãi nhé! 🎄',
]

type Phase = 'idle' | 'building' | 'built'

type SnowmanProps = {
  /** Whether the build button should be shown (boy is in snow zone) */
  showBuildBtn: boolean
}

export function Snowman({ showBuildBtn }: SnowmanProps) {
  const [phase, setPhase]             = useState<Phase>('idle')
  const [wobbling, setWobbling]       = useState(false)
  const [dialogue, setDialogue]       = useState<string | null>(null)
  const [lastLineIdx, setLastLineIdx] = useState(-1)
  const [sparkles, setSparkles]       = useState(false)

  const startBuild = () => {
    if (phase !== 'idle') return
    setPhase('building')
    // After stagger animation finishes (~3.2 s), mark as built
    window.setTimeout(() => setPhase('built'), 3400)
  }

  const handleClick = () => {
    if (phase !== 'built') return
    setWobbling(true)
    window.setTimeout(() => setWobbling(false), 900)
    setSparkles(true)
    window.setTimeout(() => setSparkles(false), 1200)

    let idx: number
    do { idx = Math.floor(Math.random() * SNOWMAN_LINES.length) }
    while (idx === lastLineIdx && SNOWMAN_LINES.length > 1)
    setLastLineIdx(idx)
    setDialogue(SNOWMAN_LINES[idx])
    window.setTimeout(() => setDialogue(null), 4500)
  }

  return (
    <>
      {/* ── Build button — only shown when boy is in snow zone & snowman not yet built ── */}
      {showBuildBtn && phase === 'idle' && (
        <button
          className="snowman-build-btn"
          type="button"
          aria-label="Xây người tuyết"
          onClick={startBuild}
        >
          ⛄ Xây người tuyết
        </button>
      )}

      {/* ── Snowman itself ── */}
      {phase !== 'idle' && (
        <div className={`snowman-wrap ${phase === 'building' ? 'is-building' : 'is-built'} ${wobbling ? 'is-wobbling' : ''}`}>

          {dialogue && (
            <div className="snowman-dialogue" role="status" aria-live="polite">
              <button
                className="boy-dialogue-close"
                type="button"
                aria-label="Đóng"
                onClick={(e) => { e.stopPropagation(); setDialogue(null) }}
              >×</button>
              <span className="boy-dialogue-name">Người tuyết</span>
              <p>{dialogue}</p>
            </div>
          )}

          {sparkles && (
            <div className="snowman-sparkles" aria-hidden="true">
              {['✨','❄️','⭐','✨','❄️'].map((s, i) => (
                <span key={i} style={{ '--sp-i': i } as React.CSSProperties}>{s}</span>
              ))}
            </div>
          )}

          <button
            className="snowman-btn"
            type="button"
            aria-label={phase === 'built' ? 'Nhấn vào người tuyết để nói chuyện' : 'Đang xây người tuyết...'}
            disabled={phase !== 'built'}
            onClick={handleClick}
          >
            <svg viewBox="0 0 110 160" role="img" aria-label="Người tuyết hoạt hình dễ thương" className="snowman-svg">
              <defs>
                <radialGradient id="sm-body-g" cx=".38" cy=".3" r=".75">
                  <stop offset="0"  stopColor="#ffffff" />
                  <stop offset=".6" stopColor="#e8f4fc" />
                  <stop offset="1"  stopColor="#c8dff0" />
                </radialGradient>
                <radialGradient id="sm-head-g" cx=".38" cy=".3" r=".75">
                  <stop offset="0"  stopColor="#ffffff" />
                  <stop offset=".6" stopColor="#eef6fd" />
                  <stop offset="1"  stopColor="#d0e8f4" />
                </radialGradient>
              </defs>

              <ellipse className="snowman-part snowman-shadow" cx="55" cy="156" rx="30" ry="6" />

              {/* Body */}
              <circle className="snowman-part snowman-body" cx="55" cy="118" r="34" />
              <ellipse className="snowman-part snowman-sheen" cx="45" cy="108" rx="10" ry="7" style={{ '--sm-delay': '0.1s' } as React.CSSProperties} />

              {/* Buttons */}
              <circle className="snowman-part snowman-button" cx="55" cy="107" r="3" style={{ '--sm-delay': '1.9s' } as React.CSSProperties} />
              <circle className="snowman-part snowman-button" cx="55" cy="118" r="3" style={{ '--sm-delay': '2.0s' } as React.CSSProperties} />
              <circle className="snowman-part snowman-button" cx="55" cy="129" r="3" style={{ '--sm-delay': '2.1s' } as React.CSSProperties} />

              {/* Arms */}
              <g className="snowman-part snowman-arm" style={{ '--sm-delay': '2.3s' } as React.CSSProperties}>
                <line x1="22" y1="110" x2="8"   y2="98"  stroke="#6b4226" strokeWidth="3" strokeLinecap="round"/>
                <line x1="8"  y1="98"  x2="4"   y2="90"  stroke="#6b4226" strokeWidth="2" strokeLinecap="round"/>
                <line x1="8"  y1="98"  x2="2"   y2="102" stroke="#6b4226" strokeWidth="2" strokeLinecap="round"/>
              </g>
              <g className="snowman-part snowman-arm" style={{ '--sm-delay': '2.4s' } as React.CSSProperties}>
                <line x1="88"  y1="110" x2="102" y2="98"  stroke="#6b4226" strokeWidth="3" strokeLinecap="round"/>
                <line x1="102" y1="98"  x2="106" y2="90"  stroke="#6b4226" strokeWidth="2" strokeLinecap="round"/>
                <line x1="102" y1="98"  x2="108" y2="102" stroke="#6b4226" strokeWidth="2" strokeLinecap="round"/>
              </g>

              {/* Scarf */}
              <g className="snowman-part snowman-scarf" style={{ '--sm-delay': '2.6s' } as React.CSSProperties}>
                <path d="M24 90 Q55 82 86 90 Q86 98 55 98 Q24 98 24 90Z" fill="#c0392b" stroke="#8c1c13" strokeWidth="1.2" />
                <path d="M68 96 L72 110 L65 112 L60 98Z"                  fill="#c0392b" stroke="#8c1c13" strokeWidth="1" />
                <path d="M24 93 Q55 85 86 93" fill="none" stroke="rgba(255,200,200,.5)" strokeWidth="1.5"/>
              </g>

              {/* Head */}
              <circle className="snowman-part snowman-head" cx="55" cy="62" r="26" style={{ '--sm-delay': '0.6s' } as React.CSSProperties} />
              <ellipse className="snowman-part snowman-sheen" cx="47" cy="54" rx="7" ry="5" style={{ '--sm-delay': '0.7s' } as React.CSSProperties} />

              {/* Eyes */}
              <circle className="snowman-part snowman-eye"       cx="47" cy="57" r="3.5" style={{ '--sm-delay': '1.2s' } as React.CSSProperties}/>
              <circle className="snowman-part snowman-eye"       cx="63" cy="57" r="3.5" style={{ '--sm-delay': '1.3s' } as React.CSSProperties}/>
              <circle className="snowman-part snowman-eye-shine" cx="45.5" cy="55.5" r="1.2" style={{ '--sm-delay': '1.3s' } as React.CSSProperties}/>
              <circle className="snowman-part snowman-eye-shine" cx="61.5" cy="55.5" r="1.2" style={{ '--sm-delay': '1.4s' } as React.CSSProperties}/>

              {/* Nose */}
              <g className="snowman-part snowman-nose" style={{ '--sm-delay': '1.5s' } as React.CSSProperties}>
                <path d="M55 65 L67 68 L55 71Z" fill="#e67e22" stroke="#c0631a" strokeWidth=".8"/>
                <path d="M55 66 L64 68" fill="none" stroke="rgba(255,200,100,.6)" strokeWidth="1" strokeLinecap="round"/>
              </g>

              {/* Smile */}
              <path className="snowman-part snowman-smile" d="M44 74 Q55 82 66 74" fill="none" stroke="#2c1810" strokeWidth="2.2" strokeLinecap="round" style={{ '--sm-delay': '1.7s' } as React.CSSProperties} />
              <circle className="snowman-part snowman-smile-dot" cx="46" cy="77" r="1.8" style={{ '--sm-delay': '1.75s' } as React.CSSProperties}/>
              <circle className="snowman-part snowman-smile-dot" cx="64" cy="77" r="1.8" style={{ '--sm-delay': '1.8s'  } as React.CSSProperties}/>

              {/* Hat */}
              <g className="snowman-part snowman-hat" style={{ '--sm-delay': '2.8s' } as React.CSSProperties}>
                <rect x="36" y="37" width="38" height="7" rx="3" fill="#f7ead8" stroke="#552329" strokeWidth="1.5"/>
                <path d="M42 37 L48 10 L62 10 L68 37Z" fill="#9f2938" stroke="#552329" strokeWidth="1.5"/>
                <circle cx="55" cy="10" r="6" fill="#f7ead8" stroke="#552329" strokeWidth="1.2"/>
                <path d="M49 15 Q52 12 56 13" fill="none" stroke="rgba(255,255,255,.4)" strokeWidth="1.5" strokeLinecap="round"/>
              </g>

              {/* Cheeks */}
              <circle className="snowman-part snowman-cheek" cx="40" cy="68" r="5" style={{ '--sm-delay': '1.6s' } as React.CSSProperties}/>
              <circle className="snowman-part snowman-cheek" cx="70" cy="68" r="5" style={{ '--sm-delay': '1.6s' } as React.CSSProperties}/>
            </svg>
          </button>
        </div>
      )}
    </>
  )
}
