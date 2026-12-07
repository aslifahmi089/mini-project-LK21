import type { FormEvent } from 'react'
import { skipToken } from '@reduxjs/toolkit/query'
import {
  Alert,
  Box,
  Button,
  ButtonBase,
  Card,
  CardContent,
  CircularProgress,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { addBooking } from './bookingSlice'
import { bookingSchema } from './bookingSchema'
import {
  resetDraft,
  selectMovie,
  setDate,
  setError,
  setHtm,
  setJml,
  setSearch,
} from './bookingDraftSlice'
import { formatRupiah, getNamaHari } from '../../shared/helpers'
import { MIN_SEARCH_LENGTH } from '../movies/constants'
import { useSearchMoviesQuery } from '../movies/movieApi'
import { useAppDispatch, useAppSelector } from '../../app/store'
import type { Movie } from '../../shared/types'
import Poster from '../../components/Poster'

function BookingForm() {
  const dispatch = useAppDispatch()
  const { search, searchTerm, selectedMovie, date, htm, jml, error } = useAppSelector(
    (state) => state.bookingDraft,
  )
  const normalizedSearch = search.trim()
  const canSearch = normalizedSearch.length >= MIN_SEARCH_LENGTH
  const isSearchSettled = normalizedSearch === searchTerm
  const {
    currentData: movies = [],
    isFetching,
    isSuccess,
    error: searchError,
  } = useSearchMoviesQuery(canSearch && isSearchSettled ? searchTerm : skipToken)
  const total = jml * htm
  const visibleMovies = isSearchSettled ? movies : []

  function handleDateChange(tanggalBaru: string) {
    dispatch(setDate(tanggalBaru))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const result = bookingSchema.safeParse({ selectedMovie, date, jml, htm })
    if (!result.success) {
      dispatch(setError(result.error.issues[0]?.message ?? 'Data pemesanan belum valid'))
      return
    }

    const { selectedMovie: movie, date: bookingDate, jml: quantity, htm: price } = result.data
    dispatch(
      addBooking({
        id: `${bookingDate}_${movie.imdbID}_${price}`,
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

    dispatch(resetDraft())
  }

  function selectFilm(movie: Movie) {
    dispatch(selectMovie(movie))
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
            onChange={(event) => dispatch(setSearch(event.target.value))}
            slotProps={{
              htmlInput: { autoComplete: 'off' },
              inputLabel: { shrink: true },
            }}
          />

          <Box aria-live="polite" sx={{ minHeight: 24, fontSize: '0.875rem', color: 'text.secondary' }}>
            {!canSearch && `Cari film yang akan dipesan.`}
            {canSearch && (!isSearchSettled || isFetching) && (
              <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <CircularProgress size={16} aria-label="Mencari film" />
                Mencari film...
              </Stack>
            )}
            {canSearch && isSearchSettled && !isFetching && searchError && (
              <Alert severity="error">
                {typeof searchError === 'string'
                  ? searchError
                  : 'Terjadi kesalahan saat mencari film'}
              </Alert>
            )}
            {canSearch &&
              isSearchSettled &&
              isSuccess &&
              !isFetching &&
              !searchError &&
              visibleMovies.length === 0 && <>Film tidak ditemukan.</>}
          </Box>

          {visibleMovies.length > 0 && (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: 1,
                '@media (min-width:600px)': {
                  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                },
              }}
            >
              {visibleMovies.map((movie) => (
                <ButtonBase
                  key={movie.imdbID}
                  component="button"
                  aria-pressed={selectedMovie?.imdbID === movie.imdbID}
                  onClick={() => selectFilm(movie)}
                  sx={{
                    display: 'block',
                    minWidth: 0,
                    p: 0.75,
                    border: '1px solid',
                    borderColor:
                      selectedMovie?.imdbID === movie.imdbID
                        ? 'primary.main'
                        : 'rgba(255,255,255,0.2)',
                    bgcolor:
                      selectedMovie?.imdbID === movie.imdbID
                        ? 'rgba(249,115,22,0.15)'
                        : 'rgba(255,255,255,0.05)',
                    color: 'common.white',
                    textAlign: 'left',
                    '&:hover': { borderColor: 'primary.light' },
                  }}
                >
                  <Poster
                    src={movie.Poster}
                    title={movie.Title}
                    sx={{ display: 'block', width: '100%', height: 128, objectFit: 'cover' }}
                  />
                  <Typography
                    component="span"
                    variant="caption"
                    sx={{
                      display: 'block',
                      mt: 0.5,
                      overflow: 'hidden',
                      fontWeight: 700,
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {movie.Title}
                  </Typography>
                  <Typography component="span" variant="caption" color="text.secondary">
                    {movie.Year}
                  </Typography>
                </ButtonBase>
              ))}
            </Box>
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
            onChange={(event) => dispatch(setHtm(Number(event.target.value)))}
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
            onChange={(event) => dispatch(setJml(Number(event.target.value)))}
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
