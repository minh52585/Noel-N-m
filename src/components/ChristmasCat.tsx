import { useRef, useState } from 'react'

export function ChristmasCat() {
  const [isMeowing, setIsMeowing] = useState(false)
  const meowTimeoutRef = useRef<number | undefined>(undefined)

  const playMeow = (context: AudioContext, startTime: number) => {
    const oscillator = context.createOscillator()
    const filter = context.createBiquadFilter()
    const gain = context.createGain()

    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(760, startTime)
    oscillator.frequency.exponentialRampToValueAtTime(430, startTime + 0.22)
    oscillator.frequency.exponentialRampToValueAtTime(590, startTime + 0.34)
    oscillator.frequency.exponentialRampToValueAtTime(380, startTime + 0.48)

    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(1500, startTime)
    filter.Q.value = 3

    gain.gain.setValueAtTime(0.0001, startTime)
    gain.gain.exponentialRampToValueAtTime(0.18, startTime + 0.035)
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.48)

    oscillator.connect(filter)
    filter.connect(gain)
    gain.connect(context.destination)

    oscillator.start(startTime)
    oscillator.stop(startTime + 0.5)
  }

  const handleMeow = () => {
    const context = new AudioContext()
    const now = context.currentTime

    playMeow(context, now)
    playMeow(context, now + 0.58)

    window.clearTimeout(meowTimeoutRef.current)
    setIsMeowing(true)
    meowTimeoutRef.current = window.setTimeout(() => setIsMeowing(false), 1100)

    window.setTimeout(() => void context.close(), 1250)
  }

  return (
    <button
      className={`christmas-cat ${isMeowing ? 'is-meowing' : ''}`}
      type="button"
      aria-label="Chạm vào mèo để nghe meo meo"
      onClick={handleMeow}
    >
      <svg viewBox="0 0 160 150">
        <path className="cat-tail" d="M119 119c45 5 31-49 10-37" />
        <ellipse className="cat-body" cx="82" cy="105" rx="38" ry="32" />
        <circle className="cat-head" cx="82" cy="65" r="40" />
        <path className="cat-ear" d="M50 43 54 10 76 34Z" />
        <path className="cat-ear" d="M89 34 111 10 115 45Z" />
        <path className="cat-belly" d="M66 100c10 14 28 14 37 0" />
        <ellipse className="cat-eye" cx="67" cy="64" rx="5" ry="7" />
        <ellipse className="cat-eye" cx="97" cy="64" rx="5" ry="7" />
        <path className="cat-nose" d="M78 78 86 78 82 83Z" />
        <path className="cat-mouth" d="M82 83c-3 6-8 6-11 3M82 83c3 6 8 6 11 3" />
        <path className="cat-whisker" d="M48 82 25 77M49 88 24 91M116 82l23-5M115 88l25 3" />
        <path className="cat-hat" d="M52 34c7-25 35-24 49-5l-7 12Z" />
        <circle className="cat-hat-pom" cx="104" cy="26" r="8" />
        <path className="cat-scarf" d="M50 91c17 10 48 10 66-1l-4 15c-16 8-43 8-58 0Z" />
        <path className="cat-scarf-tail" d="M103 102l18 24-17 5-10-26Z" />
      </svg>
    </button>
  )
}
