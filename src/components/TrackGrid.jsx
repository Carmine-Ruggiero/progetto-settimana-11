import TrackCard from './TrackCard'

function TrackGrid({ tracks }) {
  return (
    <div className="grid">
      {tracks.map((t) => (
        <TrackCard key={t.id} track={t} queue={tracks} />
      ))}
    </div>
  )
}

export default TrackGrid
