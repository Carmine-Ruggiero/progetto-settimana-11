import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { HeartIcon, HomeIcon, SpotifyLogo } from './Icons'

function Sidebar() {
  const [query, setQuery] = useState('')
  const [error, setError] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    const q = query.trim()
    if (q.length < 3) return setError(true)
    setError(false)
    navigate(`/search/${encodeURIComponent(q)}`)
  }

  return (
    <aside className="sidebar">
      <NavLink to="/" className="logo" aria-label="Spotify">
        <SpotifyLogo />
        <span>Spotify</span>
      </NavLink>

      <nav className="side-nav">
        <NavLink to="/" end>
          <HomeIcon /> Home
        </NavLink>
        <NavLink to="/favorites">
          <HeartIcon filled size={20} /> Preferiti
        </NavLink>
      </nav>

      <form className="search" onSubmit={handleSubmit}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cerca (min. 3 caratteri)"
          aria-label="Cerca"
        />
        <button type="submit">GO</button>
      </form>
      {error && <p className="search-error">Scrivi almeno 3 caratteri</p>}

      <div className="side-bottom">
        <button className="btn-pill btn-white" type="button">Sign Up</button>
        <button className="btn-pill btn-outline" type="button">Login</button>
        <p className="legal">
          <a href="#cookie">Cookie Policy</a> | <a href="#privacy">Privacy</a>
        </p>
      </div>
    </aside>
  )
}

export default Sidebar
