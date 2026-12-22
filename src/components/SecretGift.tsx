import { useState } from 'react'
import { siteConfig, type MemoryPhoto } from '../config/siteConfig'
import { ImageLightbox } from './ImageLightbox'

export function SecretGift() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedPhoto, setSelectedPhoto] = useState<MemoryPhoto | null>(null)
  const { image, imageAlt, letter } = siteConfig.finalGift

  const photo = image
    ? { src: image, alt: imageAlt || 'Ảnh món quà bí mật' }
    : null

  return (
    <section className="secret-gift-section" aria-labelledby="secret-gift-title">
      <h2 id="secret-gift-title">
        Và đây là món quà cuối cùng dành cho em...
      </h2>
      <p className="secret-gift-intro">
        Chạm vào nhé, có một điều anh muốn dành riêng cho em.
      </p>

      <div className={`secret-gift ${isOpen ? 'is-open' : ''}`}>
        <button
          className="secret-gift-button"
          type="button"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Món quà bí mật đã mở' : 'Mở món quà bí mật'}
          onClick={() => setIsOpen(true)}
          disabled={isOpen}
        >
          <span className="secret-gift-glow" aria-hidden="true" />
          <span className="secret-gift-box" aria-hidden="true">
            <span className="secret-gift-ribbon" />
          </span>
          <span className="secret-gift-lid" aria-hidden="true">
            <span className="secret-gift-bow" />
          </span>
          <span className="secret-gift-sparkles" aria-hidden="true">
            {Array.from({ length: 12 }, (_, index) => (
              <span key={index} />
            ))}
          </span>
          <span className="secret-gift-hearts" aria-hidden="true">
            <span>♥</span><span>♡</span><span>♥</span>
          </span>
        </button>

        {isOpen && (
          <div className="secret-gift-reveal">
            <div className="secret-gift-content">
              {photo && (
                <button
                  className="secret-gift-photo"
                  type="button"
                  onClick={() => setSelectedPhoto(photo)}
                  aria-label="Phóng to ảnh món quà bí mật"
                >
                  <img src={photo.src} alt={photo.alt} />
                  <span>Nhấn để xem lớn</span>
                </button>
              )}

              {letter && (
                <div className="secret-gift-letter">
                  <span className="secret-gift-letter-star" aria-hidden="true">✦</span>
                  <div className="secret-gift-letter-copy">
                    {letter.split('').map((character, index) => (
                      <span
                        key={`${character}-${index}`}
                        style={{
                          animationDelay: `${Math.min(index * 18, 1200)}ms`,
                        }}
                      >
                        {character}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              className="secondary-button secret-gift-close"
              type="button"
              onClick={() => setIsOpen(false)}
            >
              Đóng món quà
            </button>
          </div>
        )}
      </div>

      <ImageLightbox
        photo={selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
      />
    </section>
  )
}
