import TrackGrid from '../components/TrackGrid'
import { useFavorites } from '../context/FavoritesContext'

function Favorites() {
  const { favorites } = useFavorites()

  return (
    <section>
      <h2>Preferiti</h2>
      {favorites.length ? (
        <TrackGrid tracks={favorites} />
      ) : (
        <p className="status">Non hai ancora brani preferiti. Premi il cuore su un brano per aggiungerlo.</p>
      )}
    </section>
  )
}

export default Favorites
