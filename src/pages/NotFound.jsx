import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section>
      <h2>Pagina non trovata</h2>
      <p className="status">
        Questa pagina non esiste. <Link to="/">Torna alla Home</Link>
      </p>
    </section>
  )
}

export default NotFound
