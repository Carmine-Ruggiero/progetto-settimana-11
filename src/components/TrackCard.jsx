import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'
import { usePlayer } from '../context/PlayerContext'
import { HeartIcon, PauseIcon, PlayIcon } from './Icons'

function TrackCard({ track, queue }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const { current, isPlaying, playTrack } = usePlayer()
  const fav = isFavorite(track.id)
  const active = current?.id === track.id

  return (
    <article className={`card ${active ? 'active' : ''}`}>
      <button
        className="cover"
        onClick={() => playTrack(track, queue)}
        disabled={!track.preview}
        aria-label={`Riproduci ${track.title}`}
      >
        <img src={track.album.cover} alt={track.album.title} loading="lazy" />
        <span className="cover-overlay">{active && isPlaying ? <PauseIcon size={28} /> : <PlayIcon size={28} />}</span>
      </button>
      <p>Track: “{track.title}”</p>
      <p>
        Artist: <Link to={`/artist/${track.artist.id}`}>{track.artist.name}</Link>
      </p>
      <p>
        Album: <Link to={`/album/${track.album.id}`}>{track.album.title}</Link>
      </p>
      <button
        className={`heart ${fav ? 'on' : ''}`}
        onClick={() => toggleFavorite(track)}
        aria-label={fav ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
      >
        <HeartIcon filled={fav} size={16} />
      </button>
    </article>
  )
}

export default TrackCard
