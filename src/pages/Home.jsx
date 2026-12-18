import Status from '../components/Status'
import TrackGrid from '../components/TrackGrid'
import { searchTracks } from '../api'
import { useAsync } from '../hooks/useAsync'

const SECTIONS = [
  { title: 'Rock Classics', query: 'queen' },
  { title: 'Pop Culture', query: 'katyperry' },
  { title: '#HipHop', query: 'eminem' },
]

function Section({ title, query }) {
  const { data, loading, error } = useAsync(() => searchTracks(query), [query])

  return (
    <section>
      <h2>{title}</h2>
      <Status loading={loading} error={error}>
        <TrackGrid tracks={(data || []).slice(0, 4)} />
      </Status>
    </section>
  )
}

function Home() {
  return (
    <>
      {SECTIONS.map((s) => (
        <Section key={s.query} {...s} />
      ))}
    </>
  )
}

export default Home
