import { useCallback, useEffect, useRef, useState } from 'react'

export type BoyPage = 'opening' | 'letter' | 'tree' | 'reply' | 'gift'

type ChristmasBoyProps = {
  page: BoyPage
}

const dialogues: Record<BoyPage, string[]> = {
  opening: [
    'Ho ho! Chào mừng cậu đến với hành trình Giáng Sinh của tớ. Tớ sẽ thay Minh lớn dẫn cậu đi hết hành trình nhé! Hãy cùng nhau khám phá nhé!',
  ],
  letter: [
    'Đọc thật chậm nhé, những cái này là dành cho cậu!',
  ],
  tree: [
    'Lại đây nào! Đây là những kỷ niệm của chúng ta!',
  ],
  reply: [
    'Đến lượt cậu rồi! Hãy để lại một lời nhắn cho mình nhé!',
  ],
  gift: [
    'Cảm ơn cậu đã cùng tớ đi hết hành trình Giáng Sinh này!',
  ],
}

export function ChristmasBoy({ page }: ChristmasBoyProps) {
  const [openState, setOpenState] = useState({ page, value: true })
  const [typingState, setTypingState] = useState({ page, text: '' })
  const [isReacting, setIsReacting] = useState(false)
  const reactionTimeoutRef = useRef<number | undefined>(undefined)
  const dialogueTimeoutRef = useRef<number | undefined>(undefined)
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const currentLines = dialogues[page]
  const fullText = currentLines[0]
  const isOpen = openState.page === page ? openState.value : true
  const typingText = typingState.page === page ? typingState.text : ''
  const isTyping = !prefersReducedMotion && typingText.length < fullText.length
  const setIsOpen = useCallback(
    (value: boolean) => setOpenState({ page, value }),
    [page],
  )
  const setTypingText = useCallback(
    (text: string) => setTypingState({ page, text }),
    [page],
  )

  useEffect(() => {
    dialogueTimeoutRef.current = window.setTimeout(
      () => setIsOpen(false),
      7000,
    )
    return () => window.clearTimeout(dialogueTimeoutRef.current)
  }, [page, setIsOpen])

  useEffect(() => {
    if (!isOpen || prefersReducedMotion) return

    let characterIndex = 0
    const timer = window.setInterval(() => {
      characterIndex += 1
      setTypingText(fullText.slice(0, characterIndex))

      if (characterIndex >= fullText.length) {
        window.clearInterval(timer)
      }
    }, 34)

    return () => window.clearInterval(timer)
  }, [fullText, isOpen, prefersReducedMotion, setTypingText])

  const openDialogue = () => {
    window.clearTimeout(dialogueTimeoutRef.current)
    setIsOpen(true)
    setTypingText('')
    setIsReacting(true)
    dialogueTimeoutRef.current = window.setTimeout(
      () => setIsOpen(false),
      7000,
    )
    window.clearTimeout(reactionTimeoutRef.current)
    reactionTimeoutRef.current = window.setTimeout(
      () => setIsReacting(false),
      700,
    )
  }

  const closeDialogue = () => {
    window.clearTimeout(dialogueTimeoutRef.current)
    setIsOpen(false)
    setTypingText('')
  }

  return (
    <div
      className={`boy-companion boy-companion--${page} ${
        isReacting ? 'is-reacting' : ''
      }`}
    >
      <button
        className="christmas-boy"
        type="button"
        aria-label="Chạm vào cậu bé Noel để trò chuyện"
        aria-expanded={isOpen}
        aria-controls="boy-dialogue"
        onClick={openDialogue}
      >
        <svg viewBox="0 0 190 210" role="img" aria-label="Cậu bé Noel hoạt hình">
          <defs>
            <linearGradient id="boy-coat-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#c84b55" />
              <stop offset=".55" stopColor="#9f2938" />
              <stop offset="1" stopColor="#741827" />
            </linearGradient>
            <radialGradient id="boy-skin-gradient" cx=".35" cy=".28" r=".85">
              <stop offset="0" stopColor="#ffd9bd" />
              <stop offset=".72" stopColor="#efb98f" />
              <stop offset="1" stopColor="#d98f72" />
            </radialGradient>
          </defs>
          <ellipse className="boy-shadow" cx="86" cy="169" rx="50" ry="8" />
          <g className="boy-legs">
            <path className="boy-leg" d="M68 151c-2 18-3 29-2 38h19l5-39Z" />
            <path className="boy-leg" d="M104 150l4 39h19c1-12-2-24-5-39Z" />
            <path className="boy-shoe" d="M61 184c8-3 18-2 24 3l-2 10H57c-3-5-1-10 4-13Z" />
            <path className="boy-shoe" d="M108 187c8-5 18-6 25-2 5 3 7 8 4 12h-27Z" />
          </g>
          <g className="boy-body">
            <path className="boy-coat" d="M47 112c9-24 27-35 48-35 23 0 41 13 49 36l-10 54H58Z" />
            <path className="boy-fur" d="M55 112c17 8 52 8 72 0l6 15c-23 10-57 10-84 0Z" />
            <path className="boy-scarf" d="M64 89c16 11 43 11 59-1l-6 19c-15 9-34 9-49 0Z" />
            <path className="boy-scarf-tail" d="M111 101l22 38-18 8-16-38Z" />
            <g className="boy-arm-group boy-arm-group--wave">
              <path className="boy-arm boy-arm--wave" d="M50 117c-14-7-23-20-29-34l16-7c8 14 16 22 28 27Z" />
              <path className="boy-wrist boy-wrist--wave" d="M21 83c5-3 11-2 16 2l-2 10c-6 2-11 0-16-4Z" />
              <path className="boy-hand boy-hand--wave" d="M19 83c-5-6-5-13-1-16 4-3 9-1 11 4 3-3 8-2 10 2 3-2 8 0 9 4 2 5-2 10-7 12-7 3-16 1-22-6Z" />
              <path className="boy-finger boy-finger--wave" d="M20 72c-4-8-3-14 1-15 4-1 6 4 6 11Z" />
              <path className="boy-finger boy-finger--wave" d="M28 70c-1-8 1-13 5-13 4 0 5 5 4 12Z" />
              <path className="boy-finger boy-finger--wave" d="M36 72c1-7 4-11 8-10 4 1 4 6 2 12Z" />
              <path className="boy-finger boy-finger--wave" d="M43 77c3-5 7-7 10-5 3 2 2 6-1 9Z" />
            </g>
            <g className="boy-arm-group boy-arm-group--point">
              <path className="boy-arm boy-arm--point" d="M139 119c17-11 27-26 35-43l-15-8c-8 16-18 27-32 34Z" />
              <path className="boy-wrist boy-wrist--point" d="M160 76c5-4 11-5 16-2l2 11c-6 3-12 3-17 0Z" />
              <path className="boy-hand boy-hand--point" d="M165 76c4-8 10-11 15-8 3-3 8-1 9 4 5-1 9 3 7 8 5 2 5 7 1 10-6 5-15 5-22 1Z" />
              <path className="boy-finger boy-finger--point" d="M170 70c1-8 4-12 8-12 4 0 5 5 3 12Z" />
              <path className="boy-finger boy-finger--point" d="M179 70c3-7 7-10 11-8 4 2 3 7 0 12Z" />
              <path className="boy-finger boy-finger--point" d="M187 76c4-6 8-8 12-6 3 2 2 7-2 10Z" />
              <path className="boy-finger boy-finger--point" d="M192 84c4-4 8-5 11-2 3 3 1 7-3 9Z" />
            </g>
          </g>
          <g className="boy-head">
            <ellipse className="boy-ear" cx="49" cy="70" rx="11" ry="14" />
            <ellipse className="boy-ear" cx="134" cy="70" rx="11" ry="14" />
            <circle className="boy-face" cx="92" cy="70" r="43" />
            <path className="boy-hair" d="M49 65c2-36 26-49 50-44 25 5 36 26 33 49-9-17-23-22-31-33-13 16-33 19-52 28Z" />
            <path className="boy-hair-tuft" d="M63 43c8-13 22-19 35-14-8 9-15 17-25 22ZM91 32c13-8 27-3 34 10-11-2-21 1-29 8Z" />
            <g className="boy-eye-group">
              <ellipse className="boy-eye-white" cx="76" cy="72" rx="10" ry="12" />
              <ellipse className="boy-eye" cx="76" cy="73" rx="5" ry="7" />
              <circle className="boy-eye-shine" cx="74" cy="70" r="2" />
              <ellipse className="boy-eye-white" cx="108" cy="72" rx="10" ry="12" />
              <ellipse className="boy-eye" cx="108" cy="73" rx="5" ry="7" />
              <circle className="boy-eye-shine" cx="106" cy="70" r="2" />
            </g>
            <path className="boy-brow" d="M66 57c7-5 13-5 19-1M99 56c7-4 14-3 20 2" />
            <ellipse className="boy-nose" cx="92" cy="84" rx="7" ry="5" />
            <path className="boy-smile" d="M79 94c9 10 22 10 30-1" />
            <circle className="boy-cheek" cx="61" cy="88" r="7" />
            <circle className="boy-cheek" cx="123" cy="88" r="7" />
          </g>
          <g className="boy-hat">
            <path className="boy-hat-base" d="M58 43c6-33 55-48 72-15l-6 18Z" />
            <path className="boy-hat-fur" d="M58 40c19 11 55 12 74-2l3 15c-23 13-58 11-78-1Z" />
            <circle className="boy-hat-pom" cx="130" cy="28" r="12" />
          </g>
        </svg>
      </button>

      {isOpen && (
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
            {prefersReducedMotion ? fullText : typingText}
            {isTyping && <span className="boy-dialogue-cursor" aria-hidden="true" />}
          </p>
        </div>
      )}
    </div>
  )
}
