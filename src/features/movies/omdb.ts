import { OMDB_API_KEY, OMDB_BASE_URL } from './constants'
import type { Movie, OmdbSearchResponse } from '../../shared/types'

export async function searchMovies(search: string, signal?: AbortSignal): Promise<Movie[]> {
  const res = await fetch(
    `${OMDB_BASE_URL}?s=${encodeURIComponent(search)}&apikey=${OMDB_API_KEY}`,
    { signal },
  )
  if (!res.ok) throw new Error(`Gagal menghubungi OMDb (${res.status})`)

  const data = (await res.json()) as OmdbSearchResponse
  if (data.Response === 'False') {
    if (data.Error === 'Movie not found!') return []
    throw new Error(data.Error ?? 'Terjadi kesalahan saat mencari film')
  }
  return data.Search ?? []
}
