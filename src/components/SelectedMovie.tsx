import useSWR from 'swr'
import { fetchMovieDetail } from '../lib/omdb'
import { useDraftStore } from '../store/useDraftStore'
import Poster from './Poster'

export default function SelectedMovie() {
  const movie = useDraftStore((s) => s.selectedMovie)
  const { data, isLoading } = useSWR(movie ? ['movie-detail', movie.imdbID] : null, () =>
    fetchMovieDetail(movie!.imdbID),
  )

  if (!movie) {
    return (
      <section aria-labelledby="film-dipilih">
        <h3 id="film-dipilih" className="text-sm font-semibold tracking-wide text-gold uppercase">
          2 · Film dipilih
        </h3>
        <p className="mt-2 rounded-2xl border border-dashed border-white/20 p-4 text-sm text-stone-400">
          Belum ada film dipilih. Klik salah satu poster di atas.
        </p>
      </section>
    )
  }

  return (
    <section aria-labelledby="film-dipilih">
      <h3 id="film-dipilih" className="text-sm font-semibold tracking-wide text-gold uppercase">
        2 · Film dipilih
      </h3>
      <div className="mt-2 flex gap-4 rounded-2xl border border-gold/40 bg-gold/10 p-3">
        <Poster src={movie.Poster} title={movie.Title} className="h-28 w-20 shrink-0 rounded-lg" />
        <div className="min-w-0">
          <p className="font-display text-2xl leading-tight">{movie.Title}</p>
          <p className="text-sm text-stone-300">
            {movie.Year}
            {data && ` · ${data.Runtime} · ⭐ ${data.imdbRating}`}
          </p>
          {isLoading && <p className="mt-1 text-xs text-stone-400">Memuat detail…</p>}
          {data && (
            <>
              <p className="mt-1 text-xs text-gold">{data.Genre}</p>
              <p className="mt-1 line-clamp-2 text-xs text-stone-300">{data.Plot}</p>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
