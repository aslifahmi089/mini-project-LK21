import { useQuery } from '@tanstack/react-query'
import { MIN_SEARCH_LENGTH } from '../lib/constants'
import { searchMovies } from '../lib/omdb'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { useDraftStore } from '../store/useDraftStore'
import Poster from './Poster'

export default function MovieSearch() {
  const search = useDraftStore((s) => s.search)
  const setSearch = useDraftStore((s) => s.setSearch)
  const selected = useDraftStore((s) => s.selectedMovie)
  const selectMovie = useDraftStore((s) => s.selectMovie)

  const term = useDebouncedValue(search.trim(), 500)
  const canSearch = term.length >= MIN_SEARCH_LENGTH

  const { data, isFetching, error } = useQuery({
    queryKey: ['movies', term],
    queryFn: () => searchMovies(term),
    enabled: canSearch,
    staleTime: 5 * 60 * 1000,
  })

  return (
    <section aria-labelledby="cari-film">
      <h3 id="cari-film" className="text-sm font-semibold tracking-wide text-gold uppercase">
        1 · Cari film
      </h3>
      <label htmlFor="search" className="sr-only">
        Judul film
      </label>
      <input
        id="search"
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Ketik judul film, mis. Batman, Avengers…"
        autoComplete="off"
        className="mt-2 w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-3 placeholder:text-stone-400 focus:border-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
      />

      <div aria-live="polite" className="mt-3 min-h-6 text-sm text-stone-300">
        {search.trim().length < MIN_SEARCH_LENGTH &&
          `Ketik minimal ${MIN_SEARCH_LENGTH} huruf untuk mencari.`}
        {canSearch && isFetching && 'Mencari film…'}
        {canSearch && !isFetching && error && (
          <span className="text-rose-300">{(error as Error).message}</span>
        )}
        {canSearch && !isFetching && !error && data?.length === 0 && 'Film tidak ditemukan.'}
      </div>

      {canSearch && data && data.length > 0 && (
        <ul className="mt-1 grid max-h-72 grid-cols-3 gap-3 overflow-y-auto pr-1 sm:grid-cols-4">
          {data.map((m) => {
            const active = selected?.imdbID === m.imdbID
            return (
              <li key={m.imdbID}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectMovie(m)}
                  className={`group w-full overflow-hidden rounded-xl border text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                    active
                      ? 'border-gold ring-2 ring-gold/70'
                      : 'border-white/10 hover:border-white/40'
                  }`}
                >
                  <Poster src={m.Poster} title={m.Title} className="aspect-2/3 w-full" />
                  <span className="block bg-black/70 px-2 py-1.5">
                    <span className="line-clamp-1 text-xs font-semibold">{m.Title}</span>
                    <span className="text-[11px] text-stone-400">{m.Year}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
