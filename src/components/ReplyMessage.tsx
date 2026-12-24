import { useEffect, useState } from 'react'
import { ReplyForm } from './ReplyForm'

type ReplyMessageProps = {
  onBack: () => void
  onNext: () => void
  onTyping?: () => void
  onSentOk?: () => void
  onSentError?: () => void
}

export function ReplyMessage({ onBack, onNext, onTyping, onSentOk, onSentError }: ReplyMessageProps) {
  const [isSent, setIsSent] = useState(false)

  const handleSent = () => {
    setIsSent(true)
    onSentOk?.()
  }

  useEffect(() => {
    if (!isSent) return
    const timer = window.setTimeout(onNext, 1200)
    return () => window.clearTimeout(timer)
  }, [isSent, onNext])

  return (
    <section className="page page--reply" aria-labelledby="reply-title">
      <div className="page-kicker">A little Christmas reply</div>
      <h1 id="reply-title">A Little Message For Me?</h1>
      <p className="reply-intro">
        Tớ đã viết cho cậu rất nhiều điều. Giờ đến lượt tớ được nghe cậu nhé...
      </p>
      <p className="reply-subintro">
        Đừng ngại viết nhé, tớ muốn biết những điều cậu đang nghĩ.
      </p>

      <div className={`reply-card ${isSent ? 'is-sent' : ''}`}>
        <span className="reply-decoration reply-decoration--star" aria-hidden="true">✦</span>
        <span className="reply-decoration reply-decoration--heart" aria-hidden="true">♥</span>
        <span className="reply-floating-hearts" aria-hidden="true">
          <span>♡</span><span>♥</span><span>♡</span>
        </span>

        {isSent ? (
          <div className="reply-success" role="status">
            <span className="sent-envelope" aria-hidden="true">
              <span className="sent-envelope-flap" />
              <span className="sent-envelope-heart">♥</span>
            </span>
            <h2>Cảm ơn cậu vì đã hồi âm ❤️</h2>
            <p>Lời nhắn của cậu đã được gửi đến mình rồi.</p>
          </div>
        ) : (
          <ReplyForm
            onSent={handleSent}
            onTyping={onTyping}
            onError={onSentError}
          />
        )}
      </div>

      <div className="page-actions">
        <button className="secondary-button" type="button" onClick={onBack}>
          ← Cây thông
        </button>
        <button
          className="primary-button"
          type="button"
          onClick={onNext}
          disabled={!isSent}
        >
          Tiếp theo <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  )
}
