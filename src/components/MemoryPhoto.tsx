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
      <span className="photo-string" aria-hidden="true">
        <span className="photo-hook" />
      </span>
      <span className="photo-tape" aria-hidden="true" />
      <img src={photo.src} alt={photo.alt} />
      <span className="photo-caption">Memory {index + 1}</span>
    </button>
  )
}
