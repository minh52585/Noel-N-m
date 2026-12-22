import { useEffect, useRef, useState } from 'react'
import { musicPlaylist } from '../config/musicConfig'

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const resumeOnTrackChangeRef = useRef(false)
  const [trackIndex, setTrackIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isExpanded, setIsExpanded] = useState(true)
  const [volume, setVolume] = useState(0.65)
  const track = musicPlaylist[trackIndex]

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !track) return

    const wasPlaying = !audio.paused || resumeOnTrackChangeRef.current
    resumeOnTrackChangeRef.current = false
    audio.src = track.src
    audio.load()

    if (wasPlaying) {
      void audio.play().catch(() => setIsPlaying(false))
    }
  }, [track])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  const togglePlayback = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      try {
        await audio.play()
      } catch {
        setIsPlaying(false)
      }
    } else {
      audio.pause()
    }
  }

  const changeTrack = (direction: number) => {
    resumeOnTrackChangeRef.current = isPlaying
    setTrackIndex((current) => {
      const next = (current + direction + musicPlaylist.length) % musicPlaylist.length
      return next
    })
  }

  if (!track) return null

  return (
    <aside
      className={`music-player ${isExpanded ? 'is-expanded' : 'is-minimized'}`}
      aria-label="Trình phát nhạc Giáng Sinh"
    >
      <audio
        ref={audioRef}
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          resumeOnTrackChangeRef.current = true
          changeTrack(1)
        }}
      />

      <button
        className="music-toggle"
        type="button"
        aria-label={isExpanded ? 'Thu nhỏ trình phát nhạc' : 'Mở trình phát nhạc'}
        onClick={() => setIsExpanded((expanded) => !expanded)}
      >
        {isExpanded ? '×' : '♪'}
      </button>

      {isExpanded ? (
        <div className="music-panel">
          <div className={`music-disc ${isPlaying ? 'is-playing' : ''}`} aria-hidden="true">
            <span />
          </div>
          <div className="music-info">
            <span className="music-label">Christmas playlist</span>
            <strong>{track.title}</strong>
            <span className="music-count">
              {trackIndex + 1} / {musicPlaylist.length}
            </span>
          </div>

          <div className="music-controls">
            <button type="button" aria-label="Bài trước" onClick={() => changeTrack(-1)}>
              ‹
            </button>
            <button
              className="music-play"
              type="button"
              aria-label={isPlaying ? 'Tạm dừng' : 'Phát nhạc'}
              onClick={togglePlayback}
            >
              {isPlaying ? 'Ⅱ' : '▶'}
            </button>
            <button type="button" aria-label="Bài tiếp theo" onClick={() => changeTrack(1)}>
              ›
            </button>
          </div>

          <label className="music-volume">
            <span aria-hidden="true">♪</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              aria-label="Âm lượng"
              onChange={(event) => setVolume(Number(event.target.value))}
            />
          </label>
        </div>
      ) : (
        <button
          className={`music-mini-disc ${isPlaying ? 'is-playing' : ''}`}
          type="button"
          aria-label={isPlaying ? 'Tạm dừng nhạc' : 'Phát nhạc'}
          onClick={togglePlayback}
        >
          <span>{isPlaying ? 'Ⅱ' : '▶'}</span>
        </button>
      )}
    </aside>
  )
}
