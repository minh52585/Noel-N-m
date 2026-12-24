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
      {/* <div className="page-kicker">A season of little moments</div> */}
      <h1 id="tree-title">{siteConfig.memories.heading}</h1>

      <div className="tree-layout">
        <div className="tree-stage" aria-label="Cây thông kỷ niệm">
          <span className="tree-star" aria-hidden="true">★</span>
          <div className="tree-tier tree-tier--top" />
          <div className="tree-tier tree-tier--upper" />
          <div className="tree-tier tree-tier--middle" />
          <div className="tree-tier tree-tier--lower" />
          <div className="tree-tier tree-tier--bottom" />
          <div className="tree-trunk" />
          <div className="tree-garland" aria-hidden="true">
            <span /><span /><span /><span />
          </div>
          <div className="tree-lights" aria-hidden="true">
            {Array.from({ length: 18 }, (_, index) => (
              <span key={index} />
            ))}
          </div>
          <div className="tree-ornaments" aria-hidden="true">
            <span>●</span><span>◆</span><span>●</span><span>◆</span>
            <span>●</span><span>◆</span><span>●</span><span>◆</span>
            <span>●</span><span>◆</span>
          </div>
          <div className="tree-snow" aria-hidden="true">
            <span>❄</span><span>❄</span><span>❄</span>
            <span>❄</span><span>❄</span><span>❄</span>
          </div>
          <div className="tree-gifts" aria-hidden="true">
            <span className="gift gift--one" />
            <span className="gift gift--two" />
            <span className="gift gift--three" />
          </div>
          {siteConfig.memories.photos.map((photo, index) => (
            <MemoryPhotoCard
              key={photo.src}
              photo={photo}
              index={index}
              onOpen={handlePhotoOpen}
            />
          ))}
        </div>
      </div>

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
