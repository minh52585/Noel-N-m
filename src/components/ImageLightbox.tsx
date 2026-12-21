import { useEffect } from 'react'
import type { MemoryPhoto } from '../config/siteConfig'

type ImageLightboxProps = {
  photo: MemoryPhoto | null
  onClose: () => void
}

export function ImageLightbox({ photo, onClose }: ImageLightboxProps) {
  useEffect(() => {
    if (!photo) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [photo, onClose])

  if (!photo) return null

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Ảnh kỷ niệm phóng to"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="lightbox-content">
        <button
          className="lightbox-close"
          type="button"
          aria-label="Đóng ảnh"
          onClick={onClose}
        >
          ×
        </button>
        <img src={photo.src} alt={photo.alt} />
        <p>{photo.alt}</p>
      </div>
    </div>
  )
}
