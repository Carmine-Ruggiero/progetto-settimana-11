import { createContext, useContext, useEffect, useState } from 'react'

const FavoritesContext = createContext(null)
export const useFavorites = () => useContext(FavoritesContext)

function load() {
  try {
    return JSON.parse(localStorage.getItem('favorites')) || []
  } catch {
    return []
  }
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(load)

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  const isFavorite = (id) => favorites.some((t) => t.id === id)

  const toggleFavorite = (track) =>
    setFavorites((list) =>
      list.some((t) => t.id === track.id) ? list.filter((t) => t.id !== track.id) : [...list, track],
    )

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}
