import { useEffect, useState } from 'react'

type SnowGroundProps = {
  /** ms after mount before snow starts accumulating (default 45 000) */
  delay?: number
}

export function SnowGround({ delay = 45_000 }: SnowGroundProps) {
  const [phase, setPhase] = useState<'hidden' | 'toast' | 'growing' | 'full'>('hidden')

  useEffect(() => {
    const t1 = window.setTimeout(() => {
      setPhase('toast')                        // show toast
      const t2 = window.setTimeout(() => {
        setPhase('growing')                    // start ground growing
        const t3 = window.setTimeout(() => {
          setPhase('full')                     // fully settled
        }, 6000)
        return () => window.clearTimeout(t3)
      }, 2800)
      return () => window.clearTimeout(t2)
    }, delay)
    return () => window.clearTimeout(t1)
  }, [delay])

  if (phase === 'hidden') return null

  return (
    <>
      {/* Toast notification */}
      {phase === 'toast' && (
        <div className="snow-toast" role="status" aria-live="polite">
          ❄️ Look! It&apos;s snowing!
        </div>
      )}

      {/* Ground snow layer */}
      <div
        className={`snow-ground ${phase === 'growing' ? 'is-growing' : ''} ${phase === 'full' ? 'is-full' : ''}`}
        aria-hidden="true"
      />
    </>
  )
}
