import { siteConfig } from '../config/siteConfig'
import { SecretGift } from './SecretGift'

type ThankYouPageProps = {
  onBack: () => void
  onRestart: () => void
  onGiftOpen?: () => void
  onGiftRevealed?: () => void
}

export function ThankYouPage({ onBack, onRestart, onGiftOpen, onGiftRevealed }: ThankYouPageProps) {
  const { content, placeholder } = siteConfig.thankYou

  return (
    <section className="page page--thanks" aria-labelledby="thanks-title">
      <div className="thank-you-gift" aria-hidden="true">
        <span className="gift-lid" />
        <span className="gift-box" />
        <span className="gift-ribbon" />
      </div>
      {/* <div className="page-kicker">With a heart full of gratitude</div> */}
      <h1 id="thanks-title">Cảm ơn cậu vì đã đến</h1>

      <div className="thank-you-card">
        <span className="card-heart" aria-hidden="true">♥</span>
        <div className="thank-you-copy">
          {content.length > 0 ? (
            content.map((line, index) => (
              <p key={line} style={{ animationDelay: `${index * 180}ms` }}>
                {line}
              </p>
            ))
          ) : (
            <p className="letter-placeholder">{placeholder}</p>
          )}
        </div>
      </div>

      <p className="merry-christmas">Merry Christmas <span aria-hidden="true">❤️</span></p>
      <SecretGift onGiftOpen={onGiftOpen} onGiftRevealed={onGiftRevealed} />
      <div className="page-actions">
        <button className="secondary-button" type="button" onClick={onBack}>
          ← Góc hồi đáp
        </button>
        <button className="primary-button" type="button" onClick={onRestart}>
          Quay lại từ đầu <span aria-hidden="true">↺</span>
        </button>
      </div>
    </section>
  )
}
