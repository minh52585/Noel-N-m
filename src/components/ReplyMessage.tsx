import { useState } from 'react'
import { ReplyForm } from './ReplyForm'

type ReplyMessageProps = {
  onBack: () => void
  onNext: () => void
}

export function ReplyMessage({ onBack, onNext }: ReplyMessageProps) {
  const [isSent, setIsSent] = useState(false)

  const handleSent = () => {
    setIsSent(true)
    onNext()
  }

  return (
    <section className="page page--reply" aria-labelledby="reply-title">
      <div className="page-kicker">A little Christmas reply</div>
      <h1 id="reply-title">A Little Message For Me?</h1>
      <p className="reply-intro">
        Sau khi đọc hết những điều mình muốn nói, cậu có điều gì muốn nhắn gửi lại không?
      </p>

      <div className={`reply-card ${isSent ? 'is-sent' : ''}`}>
        <span className="reply-decoration reply-decoration--star" aria-hidden="true">
          ✦
        </span>
        <span className="reply-decoration reply-decoration--heart" aria-hidden="true">
          ♥
        </span>

        {isSent ? (
          <div className="reply-success" role="status">
            <span className="sent-envelope" aria-hidden="true">
              <span className="sent-envelope-flap" />
              <span className="sent-envelope-heart">♥</span>
            </span>
            <h2>Mình đã nhận được lời nhắn của cậu rồi! ❤️</h2>
            <p>Cảm ơn cậu vì đã dành thời gian viết lại cho mình.</p>
          </div>
        ) : (
          <ReplyForm onSent={handleSent} />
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
