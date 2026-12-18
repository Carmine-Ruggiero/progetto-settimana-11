const BASE = 'https://striveschool-api.herokuapp.com/api/deezer'

async function get(path) {
  const res = await fetch(`${BASE}${path}`)
  if (!res.ok) throw new Error(`Errore ${res.status}`)
  const json = await res.json()
  if (json.error) throw new Error(json.error.message || 'Errore API')
  return json
}

// Rende uniforme la forma del brano, così si può salvare nei preferiti
export function normalizeTrack(t, album) {
  return {
    id: t.id,
    title: t.title,
    preview: t.preview,
    artist: { id: t.artist?.id, name: t.artist?.name },
    album: {
      id: t.album?.id ?? album?.id,
      title: t.album?.title ?? album?.title,
      cover: t.album?.cover_medium ?? album?.cover_medium,
    },
  }
}

export async function searchTracks(query) {
  const json = await get(`/search?q=${encodeURIComponent(query)}`)
  const seen = new Set()
  return (json.data || [])
    .filter((t) => (seen.has(t.title) ? false : seen.add(t.title)))
    .map((t) => normalizeTrack(t))
}

export async function getAlbum(id) {
  const album = await get(`/album/${id}`)
  return {
    ...album,
    tracks: (album.tracks?.data || []).map((t) => normalizeTrack(t, album)),
  }
}

export const getArtist = (id) => get(`/artist/${id}`)

export async function getArtistTop(id) {
  const json = await get(`/artist/${id}/top?limit=20`)
  return (json.data || []).map((t) => normalizeTrack(t))
}
