import { useCallback, useEffect, useRef, useState } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

export type BoyPage = 'opening' | 'letter' | 'tree' | 'reply' | 'gift'

/** Fine-grained events components can fire into the boy companion. */
export type BoyEvent =
  | 'letter-open'    // user tapped the envelope to open the card
  | 'photo-open'     // user opened a memory photo
  | 'photo-close'    // user closed the lightbox
  | 'form-typing'    // user started typing in the reply form
  | 'form-sent'      // Formspree confirmed delivery
  | 'form-error'     // Formspree returned an error
  | 'gift-open'      // user tapped the secret gift box
  | 'gift-revealed'  // secret gift fully revealed

type Pose = 'idle' | 'wave' | 'point' | 'happy' | 'shy' | 'waiting' | 'thankyou'

type DialogueEntry = { text: string; pose: Pose; duration?: number }

// ─── Dialogue scripts ─────────────────────────────────────────────────────────

const pageDialogues: Record<BoyPage, DialogueEntry[]> = {
  opening: [
    {
      text: 'Ho ho ho! Xin chào! Mình là bản sao nhỏ của Minh đây! 🎄 Mình sẽ đồng hành cùng bạn trong món quà Giáng Sinh đặc biệt này. Hãy nhấn vào tấm thiệp để mở nó nhé!',
      pose: 'wave',
      duration: 9000,
    },
  ],
  letter: [
    { text: 'Đọc thật chậm nhé, những lời này là dành riêng cho bạn đó! ❤️', pose: 'point', duration: 7000 },
  ],
  tree: [
    {
      text: 'Đi theo mình nào! Đây là những khoảnh khắc rất đặc biệt mà Minh đã muốn lưu giữ cùng bạn. Hãy thử nhấn vào từng bức ảnh để khám phá nhé!',
      pose: 'point',
      duration: 9000,
    },
  ],
  reply: [
    {
      text: 'Đến lượt bạn rồi! Minh đã chuẩn bị món quà này bằng rất nhiều tình cảm. Bạn có thể dành một chút thời gian để viết lại vài dòng cho Minh được không? Mình rất mong chờ câu trả lời của bạn!',
      pose: 'shy',
      duration: 10000,
    },
  ],
  gift: [
    {
      text: 'Chúng ta đã đi đến cuối hành trình rồi! Nhưng khoan đã... Minh vẫn còn một món quà bí mật dành riêng cho bạn đấy. Hãy thử mở nó nhé!',
      pose: 'point',
      duration: 8000,
    },
  ],
}

const eventDialogues: Partial<Record<BoyEvent, DialogueEntry>> = {
  'letter-open':  { text: 'Ồ, bạn đã mở thiệp rồi! Đọc kỹ nhé, từng chữ đều có ý nghĩa đó! 😊', pose: 'happy',   duration: 6000 },
  'photo-open':   { text: 'Bức ảnh này dễ thương nhỉ! 📸', pose: 'happy',   duration: 4500 },
  'photo-close':  { text: 'Còn nhiều bức ảnh khác nữa, hãy khám phá tiếp nhé!', pose: 'point', duration: 5000 },
  'form-typing':  { text: 'Mình đang chờ đây... hồi hộp lắm! 🤍',           pose: 'waiting', duration: 6000 },
  'form-sent':    { text: 'Yay! Mình nhận được lời nhắn rồi! Cảm ơn bạn nhiều lắm nhé! ❤️', pose: 'happy', duration: 7000 },
  'form-error':   { text: 'Hình như lời nhắn chưa được gửi đi rồi. Bạn thử lại giúp mình nhé!', pose: 'shy',  duration: 7000 },
  'gift-open':    { text: 'Mở ra đi nào! Bên trong có điều bí mật đó! ✨',   pose: 'happy',   duration: 5500 },
  'gift-revealed':{ text: 'Cảm ơn bạn đã dành thời gian khám phá món quà này cùng mình. Hy vọng bạn sẽ có một mùa Giáng Sinh thật ấm áp và hạnh phúc. Merry Christmas! ❤️', pose: 'thankyou', duration: 10000 },
}

// ─── Component ────────────────────────────────────────────────────────────────

type ChristmasBoyProps = {
  page: BoyPage
  event?: BoyEvent | null
}

export function ChristmasBoy({ page, event }: ChristmasBoyProps) {
  const [dialogue, setDialogue]     = useState<DialogueEntry | null>(null)
  const [typedText, setTypedText]   = useState('')
  const [isEntering, setIsEntering] = useState(true)
  const [isReacting, setIsReacting] = useState(false)

  const hideTimerRef    = useRef<number>(undefined)
  const typeTimerRef    = useRef<number>(undefined)
  const enterTimerRef   = useRef<number>(undefined)
  const lastEventRef    = useRef<BoyEvent | null>(null)
  const prevPageRef     = useRef<BoyPage>(page)

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // ── helpers ────────────────────────────────────────────────────────────────

  const clearTimers = useCallback(() => {
    window.clearTimeout(hideTimerRef.current)
    window.clearTimeout(typeTimerRef.current)
    window.clearTimeout(enterTimerRef.current)
  }, [])

  const showDialogue = useCallback(
    (entry: DialogueEntry) => {
      clearTimers()
      setDialogue(entry)
      setIsReacting(true)
      window.clearTimeout(undefined) // just flush
      window.setTimeout(() => setIsReacting(false), 650)

      if (prefersReduced) {
        setTypedText(entry.text)
      } else {
        setTypedText('')
        let i = 0
        const step = () => {
          i++
          setTypedText(entry.text.slice(0, i))
          if (i < entry.text.length) {
            const ch  = entry.text[i - 1]
            const ms  = ch === '.' || ch === '!' || ch === '?' ? 280
                       : ch === ',' ? 120
                       : ch === ' ' ? 32
                       : 28
            typeTimerRef.current = window.setTimeout(step, ms)
          }
        }
        typeTimerRef.current = window.setTimeout(step, 60)
      }

      hideTimerRef.current = window.setTimeout(
        () => { setDialogue(null); setTypedText('') },
        (entry.duration ?? 7000) + (prefersReduced ? 0 : entry.text.length * 28),
      )
    },
    [clearTimers, prefersReduced],
  )

  const closeDialogue = useCallback(() => {
    clearTimers()
    setDialogue(null)
    setTypedText('')
  }, [clearTimers])

  const reopenPageDialogue = useCallback(() => {
    const entries = pageDialogues[page]
    if (entries.length) {
      setIsReacting(true)
      setTimeout(() => setIsReacting(false), 650)
      showDialogue(entries[0])
    }
  }, [page, showDialogue])

  // ── page change → enter animation + first dialogue ─────────────────────────

  useEffect(() => {
    if (prevPageRef.current === page) return
    prevPageRef.current = page

    clearTimers()
    setDialogue(null)
    setTypedText('')
    setIsEntering(true)

    enterTimerRef.current = window.setTimeout(() => {
      setIsEntering(false)
      const entries = pageDialogues[page]
      if (entries.length) showDialogue(entries[0])
    }, prefersReduced ? 0 : 820)
  }, [page, clearTimers, showDialogue, prefersReduced])

  // first mount
  useEffect(() => {
    enterTimerRef.current = window.setTimeout(() => {
      setIsEntering(false)
      const entries = pageDialogues[page]
      if (entries.length) showDialogue(entries[0])
    }, prefersReduced ? 0 : 900)
    return clearTimers
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // ── external events (letter-open, form-sent, …) ────────────────────────────

  useEffect(() => {
    if (!event || event === lastEventRef.current) return
    lastEventRef.current = event
    const entry = eventDialogues[event]
    if (entry) showDialogue(entry)
  }, [event, showDialogue])

  // ── derived pose ───────────────────────────────────────────────────────────

  const pose: Pose = dialogue?.pose ?? 'idle'

  // ─── Render ────────────────────────────────────────────────────────────────

  return (
    <div
      className={[
        'boy-companion',
        `boy-companion--${page}`,
        isEntering  ? 'is-entering' : '',
        isReacting  ? 'is-reacting' : '',
        `boy-pose--${pose}`,
      ].filter(Boolean).join(' ')}
    >
      {/* ── SVG character ── */}
      <button
        className="christmas-boy"
        type="button"
        aria-label="Chạm vào bản sao nhỏ của Minh để trò chuyện"
        aria-expanded={dialogue !== null}
        aria-controls="boy-dialogue"
        onClick={reopenPageDialogue}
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

          {/* shadow */}
          <ellipse className="boy-shadow" cx="86" cy="169" rx="50" ry="8" />

          {/* legs */}
          <g className="boy-legs">
            <path className="boy-leg boy-leg--left"  d="M68 151c-2 18-3 29-2 38h19l5-39Z" />
            <path className="boy-leg boy-leg--right" d="M104 150l4 39h19c1-12-2-24-5-39Z" />
            <path className="boy-shoe" d="M61 184c8-3 18-2 24 3l-2 10H57c-3-5-1-10 4-13Z" />
            <path className="boy-shoe" d="M108 187c8-5 18-6 25-2 5 3 7 8 4 12h-27Z" />
          </g>

          {/* body */}
          <g className="boy-body">
            <path className="boy-coat" d="M47 112c9-24 27-35 48-35 23 0 41 13 49 36l-10 54H58Z" />
            <path className="boy-fur"   d="M55 112c17 8 52 8 72 0l6 15c-23 10-57 10-84 0Z" />
            <path className="boy-scarf" d="M64 89c16 11 43 11 59-1l-6 19c-15 9-34 9-49 0Z" />
            <path className="boy-scarf-tail" d="M111 101l22 38-18 8-16-38Z" />

            {/* left arm — wave / idle */}
            <g className="boy-arm-group boy-arm-group--left">
              <path className="boy-arm" d="M50 117c-14-7-23-20-29-34l16-7c8 14 16 22 28 27Z" />
              <path className="boy-wrist" d="M21 83c5-3 11-2 16 2l-2 10c-6 2-11 0-16-4Z" />
              <path className="boy-hand" d="M19 83c-5-6-5-13-1-16 4-3 9-1 11 4 3-3 8-2 10 2 3-2 8 0 9 4 2 5-2 10-7 12-7 3-16 1-22-6Z" />
              <path className="boy-finger" d="M20 72c-4-8-3-14 1-15 4-1 6 4 6 11Z" />
              <path className="boy-finger" d="M28 70c-1-8 1-13 5-13 4 0 5 5 4 12Z" />
              <path className="boy-finger" d="M36 72c1-7 4-11 8-10 4 1 4 6 2 12Z" />
              <path className="boy-finger" d="M43 77c3-5 7-7 10-5 3 2 2 6-1 9Z" />
            </g>

            {/* right arm — point / idle */}
            <g className="boy-arm-group boy-arm-group--right">
              <path className="boy-arm" d="M139 119c17-11 27-26 35-43l-15-8c-8 16-18 27-32 34Z" />
              <path className="boy-wrist" d="M160 76c5-4 11-5 16-2l2 11c-6 3-12 3-17 0Z" />
              <path className="boy-hand" d="M165 76c4-8 10-11 15-8 3-3 8-1 9 4 5-1 9 3 7 8 5 2 5 7 1 10-6 5-15 5-22 1Z" />
              <path className="boy-finger" d="M170 70c1-8 4-12 8-12 4 0 5 5 3 12Z" />
              <path className="boy-finger" d="M179 70c3-7 7-10 11-8 4 2 3 7 0 12Z" />
              <path className="boy-finger" d="M187 76c4-6 8-8 12-6 3 2 2 7-2 10Z" />
              <path className="boy-finger" d="M192 84c4-4 8-5 11-2 3 3 1 7-3 9Z" />
            </g>
          </g>

          {/* head */}
          <g className="boy-head">
            <ellipse className="boy-ear" cx="49"  cy="70" rx="11" ry="14" />
            <ellipse className="boy-ear" cx="134" cy="70" rx="11" ry="14" />
            <circle  className="boy-face" cx="92" cy="70" r="43" />
            <path className="boy-hair" d="M49 65c2-36 26-49 50-44 25 5 36 26 33 49-9-17-23-22-31-33-13 16-33 19-52 28Z" />
            <path className="boy-hair-tuft" d="M63 43c8-13 22-19 35-14-8 9-15 17-25 22ZM91 32c13-8 27-3 34 10-11-2-21 1-29 8Z" />

            {/* eyes */}
            <g className="boy-eye-group">
              <ellipse className="boy-eye-white" cx="76"  cy="72" rx="10" ry="12" />
              <ellipse className="boy-eye"       cx="76"  cy="73" rx="5"  ry="7"  />
              <circle  className="boy-eye-shine" cx="74"  cy="70" r="2" />
              <ellipse className="boy-eye-white" cx="108" cy="72" rx="10" ry="12" />
              <ellipse className="boy-eye"       cx="108" cy="73" rx="5"  ry="7"  />
              <circle  className="boy-eye-shine" cx="106" cy="70" r="2" />
            </g>

            <path className="boy-brow"  d="M66 57c7-5 13-5 19-1M99 56c7-4 14-3 20 2" />
            <ellipse className="boy-nose"  cx="92" cy="84" rx="7" ry="5" />
            <path className="boy-smile" d="M79 94c9 10 22 10 30-1" />
            <circle className="boy-cheek" cx="61"  cy="88" r="7" />
            <circle className="boy-cheek" cx="123" cy="88" r="7" />
          </g>

          {/* hat */}
          <g className="boy-hat">
            <path className="boy-hat-base" d="M58 43c6-33 55-48 72-15l-6 18Z" />
            <path className="boy-hat-fur"  d="M58 40c19 11 55 12 74-2l3 15c-23 13-58 11-78-1Z" />
            <circle className="boy-hat-pom" cx="130" cy="28" r="12" />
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
