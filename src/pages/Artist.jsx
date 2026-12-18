import { useParams } from 'react-router-dom'
import Status from '../components/Status'
import TrackGrid from '../components/TrackGrid'
import { getArtist, getArtistTop } from '../api'
import { useAsync } from '../hooks/useAsync'

function Artist() {
  const { id } = useParams()
  const { data, loading, error } = useAsync(
    async () => {
      const [artist, top] = await Promise.all([getArtist(id), getArtistTop(id)])
      return { artist, top }
    },
    [id],
  )

  return (
    <Status loading={loading} error={error}>
      {data && (
        <>
          <div className="hero">
            <img src={data.artist.picture_big} alt={data.artist.name} />
            <div>
              <p className="eyebrow">Artista</p>
              <h1>{data.artist.name}</h1>
              <p>{data.artist.nb_fan?.toLocaleString('it-IT')} fan</p>
            </div>
          </div>
          <h2>Brani popolari</h2>
          <TrackGrid tracks={data.top} />
        </>
      )}
    </Status>
  )
}

export default Artist
