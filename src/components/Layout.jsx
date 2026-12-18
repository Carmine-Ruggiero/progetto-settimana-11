import { Outlet } from 'react-router-dom'
import Player from './Player'
import Sidebar from './Sidebar'
import TopBar from './TopBar'

function Layout() {
  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        <TopBar />
        <div className="content">
          <Outlet />
        </div>
      </main>
      <Player />
    </div>
  )
}

export default Layout
