import type { MemoryPhoto as MemoryPhotoConfig } from '../config/siteConfig'

type MemoryPhotoProps = {
  photo: MemoryPhotoConfig
  index: number
  onOpen: (photo: MemoryPhotoConfig) => void
}

export function MemoryPhoto({ photo, index, onOpen }: MemoryPhotoProps) {
  return (
    <button
      className={`memory-photo memory-photo--${index + 1}`}
      type="button"
      onClick={() => onOpen(photo)}
      aria-label={`Xem ảnh kỷ niệm ${index + 1}`}
    >
      {/* Gold wire: from tree branch down to top of Polaroid */}
      <span className="photo-wire" aria-hidden="true">
        <span className="photo-wire-hook" />
      </span>

      {/* Polaroid frame wraps BOTH the image AND the caption */}
      <span className="polaroid-frame">
        <span className="polaroid-shine" aria-hidden="true" />
        <img src={photo.src} alt={photo.alt} />
        <span className="photo-caption">Memory {index + 1}</span>
      </span>
    </button>
  )
}
