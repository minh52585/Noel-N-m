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
      {/* Gold wire hanging from the tree branch */}
      <span className="photo-wire" aria-hidden="true">
        <span className="photo-wire-hook" />
      </span>

      {/* Polaroid frame */}
      <span className="polaroid-frame" aria-hidden="true">
        <span className="polaroid-shine" />
      </span>

      {/* Photo image */}
      <img src={photo.src} alt={photo.alt} />

      {/* Caption strip at the bottom */}
      <span className="photo-caption">Memory {index + 1}</span>
    </button>
  )
}
