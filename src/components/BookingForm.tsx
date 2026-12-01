import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useQuery } from '@tanstack/react-query'
import { addBooking } from '../bookingSlice'
import { bookingSchema } from '../bookingSchema'
import { formatRupiah, getHariIni, getHtm, getNamaHari } from '../helpers'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { MIN_SEARCH_LENGTH } from '../lib/constants'
import { searchMovies } from '../lib/omdb'
import { useAppDispatch } from '../store'
import { useDraftStore } from '../store/useDraftStore'
import type { Movie } from '../types'
import Poster from './Poster'

function BookingForm() {
  const dispatch = useAppDispatch()
  const search = useDraftStore((state) => state.search)
  const setSearch = useDraftStore((state) => state.setSearch)
  const selectedMovie = useDraftStore((state) => state.selectedMovie)
  const selectMovie = useDraftStore((state) => state.selectMovie)
  const resetDraft = useDraftStore((state) => state.resetDraft)

  const searchTerm = useDebouncedValue(search.trim(), 500)
  const canSearch = searchTerm.length >= MIN_SEARCH_LENGTH
  const {
    data: movies = [],
    isFetching,
    error: searchError,
  } = useQuery({
    queryKey: ['movies', searchTerm],
    queryFn: ({ signal }) => searchMovies(searchTerm, signal),
    enabled: canSearch,
    staleTime: 5 * 60 * 1000,
  })

  const [date, setDate] = useState(getHariIni())
  const [htm, setHtm] = useState(() => getHtm(getHariIni()))
  const [jml, setJml] = useState(1)
  const [error, setError] = useState('')
  const total = jml * htm
  const visibleMovies = search.trim() === searchTerm ? movies : []

  function handleDateChange(tanggalBaru: string) {
    setDate(tanggalBaru)
    if (tanggalBaru) setHtm(getHtm(tanggalBaru))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const result = bookingSchema.safeParse({ selectedMovie, date, jml, htm })
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? 'Data pemesanan belum valid')
      return
    }

    const { selectedMovie: movie, date: bookingDate, jml: quantity, htm: price } = result.data
    dispatch(
      addBooking({
        id: `${bookingDate}_${movie.imdbID}`,
        date: bookingDate,
        imdbID: movie.imdbID,
        title: movie.Title,
        year: movie.Year,
        poster: movie.Poster,
        jml: quantity,
        htm: price,
        total: quantity * price,
      }),
    )

    resetDraft()
    setDate(getHariIni())
    setHtm(getHtm(getHariIni()))
    setJml(1)
    setError('')
  }

  function selectFilm(movie: Movie) {
    selectMovie(movie)
    setError('')
  }

  return (
    <Card
      variant="outlined"
      sx={{
        borderRadius: 0,
        color: 'text.primary',
        bgcolor: 'rgba(15, 15, 15, 0.94)',
        borderColor: 'rgba(255, 255, 255, 0.16)',
        boxShadow: '0 20px 55px rgba(0, 0, 0, 0.32)',
      }}
    >
      <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
        <Typography
          component="p"
          variant="overline"
          color="primary"
          sx={{ letterSpacing: '0.16em', fontWeight: 700 }}
        >
        </Typography>
        <Typography component="h2" variant="h5" gutterBottom sx={{ fontWeight: 800 }}>
          Pesan Tiket
        </Typography>

        <Stack spacing={2} component="section" aria-label="Pencarian film">
          <TextField
            id="search"
            type="search"
            label="Cari film"
            placeholder="Cari film..."
            size="medium"
            fullWidth
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            slotProps={{
              htmlInput: { autoComplete: 'off' },
              inputLabel: { shrink: true },
            }}
          />

          <div aria-live="polite" className="min-h-6 text-sm text-stone-300">
            {search.trim().length < MIN_SEARCH_LENGTH &&
              `Cari film yang akan dipesan.`}
            {search.trim().length >= MIN_SEARCH_LENGTH && search.trim() !== searchTerm && (
              <span></span>
            )}
            {canSearch && isFetching && (
              <span className="flex items-center gap-2">
                <CircularProgress size={16} aria-label="Mencari film" />
                Mencari film...
              </span>
            )}
            {canSearch && !isFetching && searchError && (
              <Alert severity="error">{searchError.message}</Alert>
            )}
            {canSearch && !isFetching && !searchError && visibleMovies.length === 0 && (
              <span>Film tidak ditemukan.</span>
            )}
          </div>

          {visibleMovies.length > 0 && (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {visibleMovies.map((movie) => (
                <button
                  type="button"
                  key={movie.imdbID}
                  aria-pressed={selectedMovie?.imdbID === movie.imdbID}
                  onClick={() => selectFilm(movie)}
                  className={`border p-1 text-left text-xs text-white ${
                    selectedMovie?.imdbID === movie.imdbID
                      ? 'border-orange-500 bg-orange-500/15'
                      : 'border-white/20 bg-white/5 hover:border-orange-400'
                  }`}
                >
                  <Poster
                    src={movie.Poster}
                    title={movie.Title}
                    className="h-32 w-full object-cover"
                  />
                  <span className="mt-1 block font-bold">{movie.Title}</span>
                  <span>{movie.Year}</span>
                </button>
              ))}
            </div>
          )}

          {selectedMovie && (
            <Typography variant="body2">
              Film dipilih: <strong>{selectedMovie.Title}</strong>
            </Typography>
          )}
        </Stack>

        <Stack component="form" onSubmit={handleSubmit} spacing={2.25} sx={{ mt: 3 }}>
          <Box>
            <TextField
              id="date"
              label="Tanggal"
              type="date"
              size="medium"
              fullWidth
              value={date}
              onChange={(event) => handleDateChange(event.target.value)}
              slotProps={{ inputLabel: { shrink: true } }}
            />
            {date && (
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: 'block', mt: 0.75, ml: 1.75 }}
              >
                Hari: {getNamaHari(date)}
              </Typography>
            )}
          </Box>
          <TextField
            id="htm"
            label="HTM"
            type="number"
            size="medium"
            fullWidth
            value={htm}
            onChange={(event) => setHtm(Number(event.target.value))}
            slotProps={{
              htmlInput: { min: 1 },
              inputLabel: { shrink: true },
            }}
          />

          <TextField
            id="jml"
            label="Jumlah tiket"
            type="number"
            size="medium"
            fullWidth
            value={jml}
            onChange={(event) => setJml(Number(event.target.value))}
            slotProps={{
              htmlInput: { min: 1, step: 1 },
              inputLabel: { shrink: true },
            }}
          />

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              bgcolor: 'rgba(255, 255, 255, 0.05)',
              px: 1.5,
              py: 1,
            }}
          >
            <Typography variant="body2" color="text.secondary">
              Total pembayaran
            </Typography>
            <Typography variant="h6" color="primary" sx={{ fontWeight: 800 }}>
              {formatRupiah(total)}
            </Typography>
          </Box>

          {error && <Alert severity="error">{error}</Alert>}

          <Button type="submit" variant="contained" fullWidth size="large">
            Pesan Tiket
          </Button>
        </Stack>
      </CardContent>
    </Card>
  )
}

export default BookingForm
