import { useState } from 'react'
import { siteConfig, type MemoryPhoto } from '../config/siteConfig'
import { ImageLightbox } from './ImageLightbox'
import { MemoryPhoto as MemoryPhotoCard } from './MemoryPhoto'

type ChristmasTreeProps = {
  onNext: () => void
  onBack: () => void
  onPhotoOpen?: () => void
  onPhotoClose?: () => void
}

export function ChristmasTree({ onNext, onBack, onPhotoOpen, onPhotoClose }: ChristmasTreeProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<MemoryPhoto | null>(null)

  const handlePhotoOpen = (photo: MemoryPhoto) => {
    setSelectedPhoto(photo)
    onPhotoOpen?.()
  }

  const handlePhotoClose = () => {
    setSelectedPhoto(null)
    onPhotoClose?.()
  }

  return (
    <section className="page page--tree" aria-labelledby="tree-title">
      <h1 id="tree-title">{siteConfig.memories.heading}</h1>

      <div className="tree-layout">
        <div className="tree-scene" aria-label="Cây thông kỷ niệm">

          {/* ── Atmospheric glow behind the tree ── */}
          <div className="tree-backdrop-glow" aria-hidden="true" />

          <div className="tree-stage">
            {/* ── Star ── */}
            <div className="tree-star-wrap" aria-hidden="true">
              <span className="tree-star">★</span>
              <span className="tree-star-rays" />
            </div>

            {/* ── Tree body: 5 tiers, each with needle-fringe layers ── */}
            <div className="tree-tier tree-tier--top">
              <div className="tree-needles tree-needles--a" />
              <div className="tree-needles tree-needles--b" />
            </div>
            <div className="tree-tier tree-tier--upper">
              <div className="tree-needles tree-needles--a" />
              <div className="tree-needles tree-needles--b" />
              <div className="tree-needles tree-needles--c" />
            </div>
            <div className="tree-tier tree-tier--middle">
              <div className="tree-needles tree-needles--a" />
              <div className="tree-needles tree-needles--b" />
              <div className="tree-needles tree-needles--c" />
            </div>
            <div className="tree-tier tree-tier--lower">
              <div className="tree-needles tree-needles--a" />
              <div className="tree-needles tree-needles--b" />
              <div className="tree-needles tree-needles--c" />
            </div>
            <div className="tree-tier tree-tier--bottom">
              <div className="tree-needles tree-needles--a" />
              <div className="tree-needles tree-needles--b" />
              <div className="tree-needles tree-needles--c" />
            </div>

            {/* ── Snow caps on tier edges ── */}
            <div className="tree-snow-caps" aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => <span key={i} />)}
            </div>

            {/* ── Trunk ── */}
            <div className="tree-trunk">
              <div className="tree-trunk-grain" />
            </div>

            {/* ── Garland ribbons ── */}
            <div className="tree-garland" aria-hidden="true">
              <span /><span /><span /><span />
            </div>

            {/* ── Lights (28 bulbs, staggered delays & colours) ── */}
            <div className="tree-lights" aria-hidden="true">
              {Array.from({ length: 28 }, (_, i) => (
                <span key={i} className={`bulb-${(i % 4) + 1}`} />
              ))}
            </div>

            {/* ── Ornaments ── */}
            <div className="tree-ornaments" aria-hidden="true">
              {/* red-wine balls */}
              <span className="orb orb--red">●</span>
              <span className="orb orb--red">●</span>
              <span className="orb orb--red">●</span>
              <span className="orb orb--red">●</span>
              {/* champagne gold */}
              <span className="orb orb--gold">◆</span>
              <span className="orb orb--gold">◆</span>
              <span className="orb orb--gold">◆</span>
              {/* cream white */}
              <span className="orb orb--cream">●</span>
              <span className="orb orb--cream">●</span>
              <span className="orb orb--cream">●</span>
            </div>

            {/* ── Sparkle particles ── */}
            <div className="tree-sparkles" aria-hidden="true">
              {Array.from({ length: 12 }, (_, i) => <span key={i} />)}
            </div>

            {/* ── Gifts (4 boxes) ── */}
            <div className="tree-gifts" aria-hidden="true">
              <div className="gift gift--one">
                <div className="gift-ribbon-h" /><div className="gift-ribbon-v" />
                <div className="gift-bow"><span /><span /></div>
              </div>
              <div className="gift gift--two">
                <div className="gift-ribbon-h" /><div className="gift-ribbon-v" />
                <div className="gift-bow"><span /><span /></div>
              </div>
              <div className="gift gift--three">
                <div className="gift-ribbon-h" /><div className="gift-ribbon-v" />
                <div className="gift-bow"><span /><span /></div>
              </div>
              <div className="gift gift--four">
                <div className="gift-ribbon-h" /><div className="gift-ribbon-v" />
                <div className="gift-bow"><span /><span /></div>
              </div>
            </div>

            {/* ── Memory photos (5 Polaroid frames) ── */}
            {siteConfig.memories.photos.map((photo, index) => (
              <MemoryPhotoCard
                key={photo.src}
                photo={photo}
                index={index}
                onOpen={handlePhotoOpen}
              />
            ))}
          </div>{/* /tree-stage */}
        </div>{/* /tree-scene */}
      </div>{/* /tree-layout */}

      <div className="page-actions">
        <button className="secondary-button" type="button" onClick={onBack}>
          ← Quay lại
        </button>
        <button className="primary-button" type="button" onClick={onNext}>
          Tiếp theo <span aria-hidden="true">→</span>
        </button>
      </div>

      <ImageLightbox photo={selectedPhoto} onClose={handlePhotoClose} />
    </section>
  )
}
