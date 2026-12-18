import { useParams } from 'react-router-dom'
import Status from '../components/Status'
import TrackGrid from '../components/TrackGrid'
import { searchTracks } from '../api'
import { useAsync } from '../hooks/useAsync'

function Search() {
  const { query } = useParams()
  const { data, loading, error } = useAsync(() => searchTracks(query), [query])

  return (
    <section>
      <h2>Risultati per “{query}”</h2>
      <Status loading={loading} error={error}>
        {data?.length ? <TrackGrid tracks={data} /> : <p className="status">Nessun risultato.</p>}
      </Status>
    </section>
  )
}

export default Search
