import { Link, useParams } from 'react-router-dom'
import Status from '../components/Status'
import TrackGrid from '../components/TrackGrid'
import { getAlbum } from '../api'
import { useAsync } from '../hooks/useAsync'

function Album() {
  const { id } = useParams()
  const { data, loading, error } = useAsync(() => getAlbum(id), [id])

  return (
    <Status loading={loading} error={error}>
      {data && (
        <>
          <div className="hero">
            <img src={data.cover_big} alt={data.title} />
            <div>
              <p className="eyebrow">Album</p>
              <h1>{data.title}</h1>
              <p>
                <Link to={`/artist/${data.artist.id}`}>{data.artist.name}</Link> · {data.release_date?.slice(0, 4)} ·{' '}
                {data.nb_tracks} brani
              </p>
            </div>
          </div>
          <h2>Tracklist</h2>
          <TrackGrid tracks={data.tracks} />
        </>
      )}
    </Status>
  )
}

export default Album
