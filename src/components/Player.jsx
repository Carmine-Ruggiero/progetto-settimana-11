import { usePlayer } from '../context/PlayerContext'
import { NextIcon, PauseIcon, PlayIcon, PrevIcon, RepeatIcon, ShuffleIcon } from './Icons'

const fmt = (s) => {
  if (!Number.isFinite(s)) return '0:00'
  const m = Math.floor(s / 60)
  return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`
}

function Player() {
  const p = usePlayer()

  return (
    <footer className="player">
      <div className="now-playing">
        {p.current && (
          <>
            <img src={p.current.album.cover} alt="" />
            <div>
              <strong>{p.current.title}</strong>
              <span>{p.current.artist.name}</span>
            </div>
          </>
        )}
      </div>

      <div className="controls">
        <div className="buttons">
          <button className={p.shuffle ? 'on' : ''} onClick={p.toggleShuffle} aria-label="Casuale">
            <ShuffleIcon />
          </button>
          <button onClick={p.prev} aria-label="Precedente"><PrevIcon /></button>
          <button className="play" onClick={p.togglePlay} aria-label={p.isPlaying ? 'Pausa' : 'Play'}>
            {p.isPlaying ? <PauseIcon size={16} /> : <PlayIcon size={16} />}
          </button>
          <button onClick={p.next} aria-label="Successivo"><NextIcon /></button>
          <button className={p.repeat ? 'on' : ''} onClick={p.toggleRepeat} aria-label="Ripeti">
            <RepeatIcon />
          </button>
        </div>
        <div className="progress">
          <span>{fmt(p.currentTime)}</span>
          <input
            type="range"
            min="0"
            max={p.duration || 0}
            step="0.1"
            value={p.currentTime}
            onChange={(e) => p.seek(Number(e.target.value))}
            aria-label="Avanzamento"
          />
          <span>{fmt(p.duration)}</span>
        </div>
      </div>

      <div className="volume">
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={p.volume}
          onChange={(e) => p.setVolume(Number(e.target.value))}
          aria-label="Volume"
        />
      </div>
    </footer>
  )
}

export default Player
