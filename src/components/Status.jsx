// Mostra caricamento o errore, altrimenti i figli
function Status({ loading, error, children }) {
  if (loading) return <p className="status">Caricamento…</p>
  if (error) return <p className="status error">Qualcosa è andato storto: {error.message}</p>
  return children
}

export default Status
