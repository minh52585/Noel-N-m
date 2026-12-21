import { useState } from 'react'
import { siteConfig } from '../config/siteConfig'

type ChristmasLetterProps = {
  onNext: () => void
}

export function ChristmasLetter({ onNext }: ChristmasLetterProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { content, placeholder } = siteConfig.letter

  return (
    <section className="page page--letter" aria-labelledby="letter-title">
      {/* <div className="page-kicker">A little Christmas note</div> */}
      <h1 id="letter-title">Đôi lời đầu tiên</h1>

      <div className={`envelope-wrap ${isOpen ? 'is-open' : ''}`}>
        <button
          className="envelope"
          type="button"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Phong thư đã mở' : 'Mở phong thư Giáng Sinh'}
          onClick={() => setIsOpen(true)}
        >
          <span className="envelope-shadow" />
          <span className="envelope-back" />
          <span className="envelope-flap" />
          <span className="envelope-front" />
          <span className="wax-seal" aria-hidden="true">
            <span>♥</span>
          </span>
        </button>

        <div className="letter-paper" aria-hidden={!isOpen}>
          <span className="letter-star">✦</span>
          <p className="letter-date">Christmas</p>
          <h2>Dear Nấm,</h2>
          <div className="letter-copy">
            {content.length > 0 ? (
              content.map((line) => <p key={line}>{line}</p>)
            ) : (
              <p className="letter-placeholder">{placeholder}</p>
            )}
          </div>
          <p className="letter-signature">With all my heart</p>
          <button
            className="primary-button"
            type="button"
            onClick={onNext}
            tabIndex={isOpen ? 0 : -1}
          >
            Tiếp theo <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      {!isOpen && (
        <p className="click-hint">
          <span aria-hidden="true">✦</span> Nhấn vào phong thư để mở
        </p>
      )}
    </section>
  )
}
