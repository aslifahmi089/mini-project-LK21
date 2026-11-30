import { OMDB_API_KEY, OMDB_BASE_URL } from './constants'
import type { MovieDetail, MovieSearchItem, OmdbSearchResponse } from '../types/movie'

export async function searchMovies(search: string): Promise<MovieSearchItem[]> {
  const res = await fetch(`${OMDB_BASE_URL}?s=${encodeURIComponent(search)}&apikey=${OMDB_API_KEY}`)
  if (!res.ok) throw new Error(`Gagal menghubungi OMDb (${res.status})`)

  const data = (await res.json()) as OmdbSearchResponse
  if (data.Response === 'False') {
    if (data.Error === 'Movie not found!') return []
    throw new Error(data.Error ?? 'Terjadi kesalahan saat mencari film')
  }
  return data.Search ?? []
}

export async function fetchMovieDetail(imdbID: string): Promise<MovieDetail> {
  const res = await fetch(`${OMDB_BASE_URL}?i=${encodeURIComponent(imdbID)}&apikey=${OMDB_API_KEY}`)
  if (!res.ok) throw new Error(`Gagal menghubungi OMDb (${res.status})`)
  const data = (await res.json()) as MovieDetail
  if (data.Response === 'False') throw new Error(data.Error ?? 'Detail film tidak ditemukan')
  return data
}
