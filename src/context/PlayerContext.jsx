import { createContext, useContext, useEffect, useRef, useState } from 'react'

const PlayerContext = createContext(null)
export const usePlayer = () => useContext(PlayerContext)

export function PlayerProvider({ children }) {
  const audioRef = useRef(null)
  const [queue, setQueue] = useState([])
  const [index, setIndex] = useState(-1)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState(false)

  const current = queue[index] ?? null
  const preview = current?.preview

  // Quando cambia il brano, carica e fai partire l'anteprima
  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !preview) return
    audio.src = preview
    audio.play().catch(() => setIsPlaying(false))
  }, [preview])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume])

  // Riproduce un brano all'interno di una lista (la "coda")
  const playTrack = (track, list = [track]) => {
    const playable = list.filter((t) => t.preview)
    const i = playable.findIndex((t) => t.id === track.id)
    if (i === -1) return
    if (current?.id === track.id) return togglePlay()
    setQueue(playable)
    setIndex(i)
  }

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio || !current) return
    if (audio.paused) audio.play().catch(() => {})
    else audio.pause()
  }

  const next = () => {
    if (!queue.length) return
    if (shuffle && queue.length > 1) {
      let i
      do {
        i = Math.floor(Math.random() * queue.length)
      } while (i === index)
      setIndex(i)
    } else {
      setIndex((index + 1) % queue.length)
    }
  }

  const prev = () => {
    if (!queue.length) return
    if (audioRef.current.currentTime > 3) audioRef.current.currentTime = 0
    else setIndex((index - 1 + queue.length) % queue.length)
  }

  const seek = (t) => {
    if (audioRef.current) audioRef.current.currentTime = t
  }

  const handleEnded = () => {
    if (repeat && audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play()
    } else if (index < queue.length - 1 || shuffle) {
      next()
    } else {
      setIsPlaying(false)
    }
  }

  const value = {
    current,
    isPlaying,
    currentTime,
    duration,
    volume,
    shuffle,
    repeat,
    playTrack,
    togglePlay,
    next,
    prev,
    seek,
    setVolume,
    toggleShuffle: () => setShuffle((s) => !s),
    toggleRepeat: () => setRepeat((r) => !r),
  }

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <audio
        ref={audioRef}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(e) => setCurrentTime(e.target.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.target.duration)}
        onEnded={handleEnded}
      />
    </PlayerContext.Provider>
  )
}
