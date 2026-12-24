import { useCallback, useEffect, useRef, useState } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

export type BoyPage = 'opening' | 'letter' | 'tree' | 'reply' | 'gift'

export type BoyEvent =
  | 'letter-open'
  | 'photo-open'
  | 'photo-close'
  | 'form-typing'
  | 'form-sent'
  | 'form-error'
  | 'gift-open'
  | 'gift-revealed'

type Pose = 'idle' | 'wave' | 'point' | 'happy' | 'shy' | 'waiting' | 'thankyou' | 'jump'

type DialogueEntry = { text: string; pose: Pose; duration?: number }

type FloatingEmoji = { id: number; emoji: string; x: number }

// ─── Dialogue scripts ─────────────────────────────────────────────────────────

const pageDialogues: Record<BoyPage, DialogueEntry> = {
  opening: {
    text: 'Ho ho ho! Cuối cùng cậu cũng đến rồi! Mình có một món quà dành cho cậu đây! 🎄',
    pose: 'wave',
    duration: 9000,
  },
  letter: {
    text: 'Đọc thật chậm nhé, những lời này là dành riêng cho cậu đó! ❤️',
    pose: 'point',
    duration: 7000,
  },
  tree: {
    text: 'Đây là những khoảnh khắc rất đặc biệt! Hãy thử nhấn vào từng bức ảnh để khám phá nhé!',
    pose: 'point',
    duration: 9000,
  },
  reply: {
    text: 'Đến lượt cậu rồi! Mình đang hồi hộp lắm... Cậu có thể viết lại vài dòng cho mình không? 🤍',
    pose: 'shy',
    duration: 10000,
  },
  gift: {
    text: 'Khoan đã... Mình vẫn còn một món quà bí mật dành riêng cho cậu đấy. Hãy thử mở nó nhé! ✨',
    pose: 'point',
    duration: 8000,
  },
}

const eventDialogues: Partial<Record<BoyEvent, DialogueEntry>> = {
  'letter-open':   { text: 'Ồ, cậu đã mở thiệp rồi! Đọc kỹ nhé, từng chữ đều có ý nghĩa đó! 😊',                                                                              pose: 'happy',    duration: 6000 },
  'photo-open':    { text: 'Bức ảnh này dễ thương nhỉ! 📸',                                                                                                                      pose: 'happy',    duration: 4500 },
  'photo-close':   { text: 'Còn nhiều bức ảnh khác nữa, hãy khám phá tiếp nhé!',                                                                                                pose: 'point',    duration: 5000 },
  'form-typing':   { text: 'Mình đang chờ đây... hồi hộp lắm! 🤍',                                                                                                              pose: 'waiting',  duration: 6000 },
  'form-sent':     { text: 'Yay! Mình nhận được lời nhắn rồi! Cảm ơn cậu nhiều lắm nhé! ❤️',                                                                                   pose: 'jump',     duration: 7000 },
  'form-error':    { text: 'Hình như lời nhắn chưa được gửi đi rồi. Cậu thử lại giúp mình nhé!',                                                                               pose: 'shy',      duration: 7000 },
  'gift-open':     { text: 'Mở ra đi nào! Bên trong có điều bí mật đó! ✨',                                                                                                      pose: 'jump',     duration: 5500 },
  'gift-revealed': { text: 'Cảm ơn cậu đã dành thời gian khám phá món quà này cùng mình. Chúc cậu một mùa Giáng Sinh thật ấm áp và hạnh phúc. Merry Christmas! ❤️',           pose: 'thankyou', duration: 10000 },
}

// Pool câu thoại khi nhấn — không hiển thị câu vừa dùng
const tapLines: DialogueEntry[] = [
  { text: 'Hihi, cậu nhấn vào mình à? 😄',                                               pose: 'wave',  duration: 4000 },
  { text: 'Ồ! Mình bị cù kìa! 🙈',                                                        pose: 'shy',   duration: 3500 },
  { text: 'Cậu có muốn mình kể thêm điều gì không?',                                      pose: 'point', duration: 4000 },
  { text: 'Mình đang theo dõi cậu đấy! 👀',                                               pose: 'idle',  duration: 3500 },
  { text: 'Hãy tiếp tục khám phá nhé, còn nhiều điều hay lắm!',                           pose: 'point', duration: 4500 },
  { text: 'Mình nghĩ cậu sẽ thích những gì ở phía trước đó! ✨',                           pose: 'happy', duration: 4000 },
  { text: 'Nhấn vào mình nhiều quá rồi kìa! Hihi 🎄',                                     pose: 'wave',  duration: 3500 },
]

const SECRET_LINE: DialogueEntry = {
  text: 'Thật ra, người tạo ra mình đã dành rất nhiều thời gian để chuẩn bị món quà này cho cậu đấy. Hãy trân trọng nhé! ❤️',
  pose: 'thankyou',
  duration: 10000,
}

const SECRET_TAP_COUNT = 5

// Snow-zone: bottom 15% of viewport height
const SNOW_ZONE_THRESHOLD = 0.85  // bottom 15 %

// ─── Component ────────────────────────────────────────────────────────────────

type ChristmasBoyProps = {
  page: BoyPage
  event?: BoyEvent | null
  onEnterSnow?: () => void
  onLeaveSnow?: () => void
}

export function ChristmasBoy({ page, event, onEnterSnow, onLeaveSnow }: ChristmasBoyProps) {
  const [dialogue, setDialogue]         = useState<DialogueEntry | null>(null)
  const [typedText, setTypedText]       = useState('')
  const [isEntering, setIsEntering]     = useState(true)
  const [isReacting, setIsReacting]     = useState(false)
  const [floatingEmojis, setFloating]   = useState<FloatingEmoji[]>([])

  // Drag state — null means not dragging / using CSS position vars
  const [dragPos, setDragPos]           = useState<{ x: number; y: number } | null>(null)
  const [inSnowZone, setInSnowZone]     = useState(false)
  const isDraggingRef                   = useRef(false)
  const dragStartRef                    = useRef<{ px: number; py: number; bx: number; by: number } | null>(null)
  const wrapRef                         = useRef<HTMLDivElement | null>(null)

  const hideTimerRef      = useRef<number>(undefined)
  const typeTimerRef      = useRef<number>(undefined)
  const enterTimerRef     = useRef<number>(undefined)
  const reactTimerRef     = useRef<number>(undefined)
  const lastEventRef      = useRef<BoyEvent | null>(null)
  const prevPageRef       = useRef<BoyPage>(page)
  const tapCountRef       = useRef(0)
  const secretUnlockedRef = useRef(false)
  const lastTapIndexRef   = useRef(-1)
  const emojiIdRef        = useRef(0)

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // ── floating emoji helper ─────────────────────────────────────────────────

  const spawnEmojis = useCallback((emojis: string[]) => {
    if (prefersReduced) return
    const newItems: FloatingEmoji[] = emojis.map((emoji, i) => ({
      id: ++emojiIdRef.current + i,
      emoji,
      x: 30 + Math.random() * 40,
    }))
    setFloating(prev => [...prev, ...newItems])
    window.setTimeout(() => {
      setFloating(prev => prev.filter(e => !newItems.some(n => n.id === e.id)))
    }, 1400)
  }, [prefersReduced])

  // ── typewriter ────────────────────────────────────────────────────────────

  const clearTimers = useCallback(() => {
    window.clearTimeout(hideTimerRef.current)
    window.clearTimeout(typeTimerRef.current)
    window.clearTimeout(enterTimerRef.current)
    window.clearTimeout(reactTimerRef.current)
  }, [])

  const showDialogue = useCallback(
    (entry: DialogueEntry) => {
      clearTimers()
      setDialogue(entry)
      setIsReacting(true)
      reactTimerRef.current = window.setTimeout(() => setIsReacting(false), 650)

      if (prefersReduced) {
        setTypedText(entry.text)
      } else {
        setTypedText('')
        let i = 0
        const step = () => {
          i++
          setTypedText(entry.text.slice(0, i))
          if (i < entry.text.length) {
            const ch = entry.text[i - 1]
            const ms = ch === '.' || ch === '!' || ch === '?' ? 260
                     : ch === ',' ? 110
                     : ch === ' ' ? 30
                     : 26
            typeTimerRef.current = window.setTimeout(step, ms)
          }
        }
        typeTimerRef.current = window.setTimeout(step, 60)
      }

      hideTimerRef.current = window.setTimeout(
        () => { setDialogue(null); setTypedText('') },
        (entry.duration ?? 7000) + (prefersReduced ? 0 : entry.text.length * 26),
      )
    },
    [clearTimers, prefersReduced],
  )

  const closeDialogue = useCallback(() => {
    clearTimers()
    setDialogue(null)
    setTypedText('')
  }, [clearTimers])

  // ── drag & drop ───────────────────────────────────────────────────────────

  const checkSnowZone = useCallback((y: number) => {
    const inZone = y / window.innerHeight > SNOW_ZONE_THRESHOLD
    setInSnowZone(prev => {
      if (inZone !== prev) {
        if (inZone) onEnterSnow?.()
        else onLeaveSnow?.()
      }
      return inZone
    })
  }, [onEnterSnow, onLeaveSnow])

  const onPointerDown = useCallback((e: React.PointerEvent<HTMLButtonElement>) => {
    // Only primary button / single touch; ignore if on close button
    if (e.button !== 0 && e.pointerType === 'mouse') return
    e.currentTarget.setPointerCapture(e.pointerId)
    isDraggingRef.current = false

    const rect = wrapRef.current?.getBoundingClientRect()
    dragStartRef.current = {
      px: e.clientX,
      py: e.clientY,
      bx: rect ? rect.left : e.clientX,
      by: rect ? rect.top  : e.clientY,
    }
  }, [])

  const onPointerMove = useCallback((e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragStartRef.current) return
    const dx = e.clientX - dragStartRef.current.px
    const dy = e.clientY - dragStartRef.current.py
    // Activate drag only after 6px movement to protect click
    if (!isDraggingRef.current && Math.hypot(dx, dy) < 6) return
    isDraggingRef.current = true

    const W = window.innerWidth
    const H = window.innerHeight
    const boyW = wrapRef.current?.offsetWidth ?? 130
    const boyH = wrapRef.current?.offsetHeight ?? 180

    // Clamp so boy stays on screen with 10px margin
    const x = Math.max(10, Math.min(W - boyW - 10, dragStartRef.current.bx + dx))
    const y = Math.max(10, Math.min(H - boyH - 4,  dragStartRef.current.by + dy))

    setDragPos({ x, y })
    checkSnowZone(y + boyH)
  }, [checkSnowZone])

  const onPointerUp = useCallback(() => {
    if (!isDraggingRef.current) {
      // Was a click — tap handler will fire via onClick
    }
    dragStartRef.current = null
    isDraggingRef.current = false
    // Keep dragPos so boy stays where dropped; don't reset to CSS vars
  }, [])

  // ── tap handler ───────────────────────────────────────────────────────────

  const handleTap = useCallback(() => {
    tapCountRef.current += 1

    // Secret unlock at 5 taps, only once
    if (tapCountRef.current >= SECRET_TAP_COUNT && !secretUnlockedRef.current) {
      secretUnlockedRef.current = true
      spawnEmojis(['❤️', '✨', '🎄'])
      showDialogue(SECRET_LINE)
      return
    }

    // Pick a tap line, avoid repeating the last one
    let idx: number
    do {
      idx = Math.floor(Math.random() * tapLines.length)
    } while (idx === lastTapIndexRef.current && tapLines.length > 1)
    lastTapIndexRef.current = idx
    spawnEmojis(['✨'])
    showDialogue(tapLines[idx])
  }, [showDialogue, spawnEmojis])

  // ── page change ───────────────────────────────────────────────────────────

  useEffect(() => {
    if (prevPageRef.current === page) return
    prevPageRef.current = page

    clearTimers()
    setDialogue(null)
    setTypedText('')
    setIsEntering(true)
    setFloating([])

    enterTimerRef.current = window.setTimeout(() => {
      setIsEntering(false)
      showDialogue(pageDialogues[page])
    }, prefersReduced ? 0 : 820)
  }, [page, clearTimers, showDialogue, prefersReduced])

  // first mount
  useEffect(() => {
    enterTimerRef.current = window.setTimeout(() => {
      setIsEntering(false)
      showDialogue(pageDialogues[page])
    }, prefersReduced ? 0 : 900)
    return clearTimers
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // ── external events ───────────────────────────────────────────────────────

  useEffect(() => {
    if (!event || event === lastEventRef.current) return
    lastEventRef.current = event
    const entry = eventDialogues[event]
    if (!entry) return

    // Special flourish for celebratory events
    if (event === 'form-sent') spawnEmojis(['❤️', '❤️', '✨'])
    if (event === 'gift-open' || event === 'gift-revealed') spawnEmojis(['✨', '⭐', '❤️'])

    showDialogue(entry)
  }, [event, showDialogue, spawnEmojis])

  // ── derived pose ──────────────────────────────────────────────────────────

  const pose: Pose = dialogue?.pose ?? 'idle'

  // ─── Render ───────────────────────────────────────────────────────────────

  return (
    <div
      ref={wrapRef}
      className={[
        'boy-companion',
        `boy-companion--${page}`,
        isEntering  ? 'is-entering'  : '',
        isReacting  ? 'is-reacting'  : '',
        `boy-pose--${pose}`,
        dragPos     ? 'is-dragging'  : '',
        inSnowZone  ? 'in-snow-zone' : '',
      ].filter(Boolean).join(' ')}
      style={dragPos ? {
        left:       dragPos.x,
        bottom:     'auto',
        top:        dragPos.y,
        transition: 'none',
      } : undefined}
    >
      {/* ── floating emojis ── */}
      {floatingEmojis.map(e => (
        <span
          key={e.id}
          className="boy-float-emoji"
          style={{ left: `${e.x}%` }}
          aria-hidden="true"
        >
          {e.emoji}
        </span>
      ))}

      {/* ── SVG character ── */}
      <button
        className="christmas-boy"
        type="button"
        aria-label="Giữ để kéo, nhấn để trò chuyện"
        aria-expanded={dialogue !== null}
        aria-controls="boy-dialogue"
        onClick={() => { if (!isDraggingRef.current) handleTap() }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        style={{ touchAction: 'none' }}
      >
        <svg viewBox="0 0 190 210" role="img" aria-label="Nhân vật hoạt hình cậu bé Noel">
          <defs>
            <linearGradient id="boy-coat-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0"   stopColor="#c84b55" />
              <stop offset=".55" stopColor="#9f2938" />
              <stop offset="1"   stopColor="#741827" />
            </linearGradient>
            <radialGradient id="boy-skin-gradient" cx=".35" cy=".28" r=".85">
              <stop offset="0"   stopColor="#ffd9bd" />
              <stop offset=".72" stopColor="#efb98f" />
              <stop offset="1"   stopColor="#d98f72" />
            </radialGradient>
          </defs>

          <ellipse className="boy-shadow" cx="86" cy="169" rx="50" ry="8" />

          <g className="boy-legs">
            <path className="boy-leg boy-leg--left"  d="M68 151c-2 18-3 29-2 38h19l5-39Z" />
            <path className="boy-leg boy-leg--right" d="M104 150l4 39h19c1-12-2-24-5-39Z" />
            <path className="boy-shoe" d="M61 184c8-3 18-2 24 3l-2 10H57c-3-5-1-10 4-13Z" />
            <path className="boy-shoe" d="M108 187c8-5 18-6 25-2 5 3 7 8 4 12h-27Z" />
          </g>

          <g className="boy-body">
            <path className="boy-coat" d="M47 112c9-24 27-35 48-35 23 0 41 13 49 36l-10 54H58Z" />
            <path className="boy-fur"  d="M55 112c17 8 52 8 72 0l6 15c-23 10-57 10-84 0Z" />
            <path className="boy-scarf"      d="M64 89c16 11 43 11 59-1l-6 19c-15 9-34 9-49 0Z" />
            <path className="boy-scarf-tail" d="M111 101l22 38-18 8-16-38Z" />

            <g className="boy-arm-group boy-arm-group--left">
              <path className="boy-arm"   d="M50 117c-14-7-23-20-29-34l16-7c8 14 16 22 28 27Z" />
              <path className="boy-wrist" d="M21 83c5-3 11-2 16 2l-2 10c-6 2-11 0-16-4Z" />
              <path className="boy-hand"  d="M19 83c-5-6-5-13-1-16 4-3 9-1 11 4 3-3 8-2 10 2 3-2 8 0 9 4 2 5-2 10-7 12-7 3-16 1-22-6Z" />
              <path className="boy-finger" d="M20 72c-4-8-3-14 1-15 4-1 6 4 6 11Z" />
              <path className="boy-finger" d="M28 70c-1-8 1-13 5-13 4 0 5 5 4 12Z" />
              <path className="boy-finger" d="M36 72c1-7 4-11 8-10 4 1 4 6 2 12Z" />
              <path className="boy-finger" d="M43 77c3-5 7-7 10-5 3 2 2 6-1 9Z" />
            </g>

            <g className="boy-arm-group boy-arm-group--right">
              <path className="boy-arm"   d="M139 119c17-11 27-26 35-43l-15-8c-8 16-18 27-32 34Z" />
              <path className="boy-wrist" d="M160 76c5-4 11-5 16-2l2 11c-6 3-12 3-17 0Z" />
              <path className="boy-hand"  d="M165 76c4-8 10-11 15-8 3-3 8-1 9 4 5-1 9 3 7 8 5 2 5 7 1 10-6 5-15 5-22 1Z" />
              <path className="boy-finger" d="M170 70c1-8 4-12 8-12 4 0 5 5 3 12Z" />
              <path className="boy-finger" d="M179 70c3-7 7-10 11-8 4 2 3 7 0 12Z" />
              <path className="boy-finger" d="M187 76c4-6 8-8 12-6 3 2 2 7-2 10Z" />
              <path className="boy-finger" d="M192 84c4-4 8-5 11-2 3 3 1 7-3 9Z" />
            </g>
          </g>

          <g className="boy-head">
            <ellipse className="boy-ear" cx="49"  cy="70" rx="11" ry="14" />
            <ellipse className="boy-ear" cx="134" cy="70" rx="11" ry="14" />
            <circle  className="boy-face" cx="92" cy="70" r="43" />
            <path className="boy-hair"      d="M49 65c2-36 26-49 50-44 25 5 36 26 33 49-9-17-23-22-31-33-13 16-33 19-52 28Z" />
            <path className="boy-hair-tuft" d="M63 43c8-13 22-19 35-14-8 9-15 17-25 22ZM91 32c13-8 27-3 34 10-11-2-21 1-29 8Z" />
            <g className="boy-eye-group">
              <ellipse className="boy-eye-white" cx="76"  cy="72" rx="10" ry="12" />
              <ellipse className="boy-eye"       cx="76"  cy="73" rx="5"  ry="7"  />
              <circle  className="boy-eye-shine" cx="74"  cy="70" r="2" />
              <ellipse className="boy-eye-white" cx="108" cy="72" rx="10" ry="12" />
              <ellipse className="boy-eye"       cx="108" cy="73" rx="5"  ry="7"  />
              <circle  className="boy-eye-shine" cx="106" cy="70" r="2" />
            </g>
            <path    className="boy-brow"  d="M66 57c7-5 13-5 19-1M99 56c7-4 14-3 20 2" />
            <ellipse className="boy-nose"  cx="92" cy="84" rx="7" ry="5" />
            <path    className="boy-smile" d="M79 94c9 10 22 10 30-1" />
            <circle  className="boy-cheek" cx="61"  cy="88" r="7" />
            <circle  className="boy-cheek" cx="123" cy="88" r="7" />
          </g>

          <g className="boy-hat">
            <path   className="boy-hat-base" d="M58 43c6-33 55-48 72-15l-6 18Z" />
            <path   className="boy-hat-fur"  d="M58 40c19 11 55 12 74-2l3 15c-23 13-58 11-78-1Z" />
            <circle className="boy-hat-pom"  cx="130" cy="28" r="12" />
          </g>
        </svg>
      </button>

      {/* ── Dialogue bubble ── */}
      {dialogue !== null && (
        <div
          id="boy-dialogue"
          className="boy-dialogue"
          role="status"
          aria-live="polite"
        >
          <button
            className="boy-dialogue-close"
            type="button"
            aria-label="Đóng hội thoại"
            onClick={closeDialogue}
          >
            ×
          </button>
          <span className="boy-dialogue-name">Bản sao nhỏ của Minh</span>
          <p>
            {prefersReduced ? dialogue.text : typedText}
            {!prefersReduced && typedText.length < dialogue.text.length && (
              <span className="boy-dialogue-cursor" aria-hidden="true" />
            )}
          </p>
        </div>
      )}
    </div>
  )
}
