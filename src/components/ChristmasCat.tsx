import { useEffect, useRef, useState } from 'react'

export type CatPage = 'opening' | 'letter' | 'tree' | 'reply' | 'gift'

type ChristmasCatProps = {
  page: CatPage
}

const dialogues: Record<CatPage, string[]> = {
  opening: [
    'Xin chào! Mình là mèo Noel. Hôm nay mình có một bí mật muốn bật mí cho cậu...',
    'Mình sẽ ở đây cùng cậu trong suốt hành trình này nhé.',
  ],
  letter: [
    'Đọc thật chậm nhé, có những điều được viết ra bằng cả sự chân thành.',
    'Mỗi câu chữ đều đang chờ cậu lắng nghe thật kỹ.',
  ],
  tree: [
    'Cậu thử khám phá từng bức ảnh nhé. Mỗi bức đều có một câu chuyện riêng.',
    'Những kỷ niệm đẹp nhất luôn xứng đáng được giữ lại.',
  ],
  reply: [
    'Đến lượt cậu viết rồi! Mình tò mò không biết cậu sẽ nhắn điều gì.',
    'Đừng ngại nhé, những lời chân thành luôn là điều đẹp nhất.',
  ],
  gift: [
    'Suỵt... món quà cuối cùng đang chờ cậu khám phá đấy!',
    'Mình cá là món quà này sẽ khiến cậu bất ngờ lắm.',
  ],
}

export function ChristmasCat({ page }: ChristmasCatProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [lineIndex, setLineIndex] = useState(0)
  const [typingText, setTypingText] = useState('')
  const [isReacting, setIsReacting] = useState(false)
  const reactionTimeoutRef = useRef<number | undefined>(undefined)
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const currentLines = dialogues[page]
  const fullText = currentLines[lineIndex]
  const isTyping = !prefersReducedMotion && typingText.length < fullText.length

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
  }, [fullText, isOpen, prefersReducedMotion])

  const openDialogue = () => {
    setIsOpen(true)
    setLineIndex(0)
    setTypingText('')
    setIsReacting(true)
    window.clearTimeout(reactionTimeoutRef.current)
    reactionTimeoutRef.current = window.setTimeout(
      () => setIsReacting(false),
      700,
    )
  }

  const continueDialogue = () => {
    if (lineIndex >= currentLines.length - 1) return
    setLineIndex((current) => current + 1)
    setTypingText('')
  }

  const closeDialogue = () => {
    setIsOpen(false)
    setTypingText('')
  }

  return (
    <div className={`cat-companion ${isReacting ? 'is-reacting' : ''}`}>
      <button
        className="christmas-cat"
        type="button"
        aria-label="Chạm vào mèo để trò chuyện"
        aria-expanded={isOpen}
        aria-controls="cat-dialogue"
        onClick={openDialogue}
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

      {isOpen && (
        <div
          id="cat-dialogue"
          className="cat-dialogue"
          role="status"
          aria-live="polite"
        >
          <button
            className="cat-dialogue-close"
            type="button"
            aria-label="Đóng hội thoại"
            onClick={closeDialogue}
          >
            ×
          </button>
          <span className="cat-dialogue-name">Mèo Noel</span>
          <p>
            {prefersReducedMotion ? fullText : typingText}
            {isTyping && <span className="cat-dialogue-cursor" aria-hidden="true" />}
          </p>
          {!isTyping && lineIndex < currentLines.length - 1 && (
            <button
              className="cat-dialogue-next"
              type="button"
              onClick={continueDialogue}
            >
              Tiếp tục <span aria-hidden="true">→</span>
            </button>
          )}
        </div>
      )}
    </div>
  )
}
