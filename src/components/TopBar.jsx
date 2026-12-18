import { useTheme } from '../context/ThemeContext'
import { MoonIcon, SunIcon } from './Icons'

const LINKS = ['Trending', 'Podcast', 'Moods and Genres', 'New Releases', 'Discover']

function TopBar() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="topbar">
      <nav>
        {LINKS.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </nav>
      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={theme === 'dark' ? 'Passa al tema chiaro' : 'Passa al tema scuro'}
      >
        {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
      </button>
    </header>
  )
}

export default TopBar
