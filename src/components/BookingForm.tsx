import { useState } from 'react'
import type { FormEvent } from 'react'
import { useDispatch } from 'react-redux'
import { addBooking } from '../bookingSlice'
import { formatRupiah, getHariIni, getHtm, getNamaHari } from '../helpers'
import type { Movie } from '../types'

function BookingForm() {
  const dispatch = useDispatch()

  const [search, setSearch] = useState('')
  const [movies, setMovies] = useState<Movie[]>([])
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null)
  const [message, setMessage] = useState('')

  const [date, setDate] = useState(getHariIni())
  const [htm, setHtm] = useState(getHtm(getHariIni()))
  const [jml, setJml] = useState(1)
  const [error, setError] = useState('')

  async function handleSearch(e: FormEvent) {
    e.preventDefault()
    if (search.trim() === '') return

    setMessage('Mencari film...')
    setMovies([])

    try {
      const response = await fetch(`http://www.omdbapi.com/?s=${search}&apikey=d592fe1a`)
      const data = await response.json()

      if (data.Response === 'True') {
        setMovies(data.Search)
        setMessage('')
      } else {
        setMessage(data.Error)
      }
    } catch {
      setMessage('Gagal mengambil data film')
    }
  }

  function handleDateChange(tanggalBaru: string) {
    setDate(tanggalBaru)
    if (tanggalBaru) setHtm(getHtm(tanggalBaru))
  }
  const total = jml * htm

  function handleSubmit(e: FormEvent) {
    e.preventDefault()

    if (!selectedMovie) {
      setError('Pilih film dulu')
      return
    }
    if (!date) {
      setError('Tanggal harus diisi')
      return
    }
    if (jml < 1) {
      setError('Jumlah tiket minimal 1')
      return
    }
    if (htm <= 0) {
      setError('HTM harus lebih dari 0')
      return
    }

    dispatch(
      addBooking({
        id: date + '_' + selectedMovie.imdbID,
        date: date,
        title: selectedMovie.Title,
        poster: selectedMovie.Poster,
        jml: jml,
        htm: htm,
        total: total,
      }),
    )

    setSearch('')
    setMovies([])
    setSelectedMovie(null)
    setMessage('')
    setDate(getHariIni())
    setHtm(getHtm(getHariIni()))
    setJml(1)
    setError('')
  }

  return (
    <div className="border border-gray-300 bg-white p-5 text-gray-800">
      <h2 className="mb-4 border-b border-gray-200 pb-3 text-xl font-bold">Pesan Tiket</h2>

      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari judul film..."
          className="w-full border border-gray-300 bg-white p-2 focus:border-gray-900 focus:outline-none"
        />
        <button type="submit" className="shrink-0 bg-red-700 px-4 text-white hover:bg-red-800">
          Cari
        </button>
      </form>

      {message && <p className="mt-2 text-sm text-gray-600">{message}</p>}

      <div className="mt-3 grid grid-cols-3 gap-2">
        {movies.map((movie) => (
          <button
            type="button"
            key={movie.imdbID}
            onClick={() => setSelectedMovie(movie)}
            className={
              'border p-1 text-left text-xs ' +
              (selectedMovie?.imdbID === movie.imdbID
                ? 'border-red-700 bg-red-50'
                : 'border-gray-300 hover:border-gray-700')
            }
          >
            {movie.Poster !== 'N/A' && (
              <img src={movie.Poster} alt={movie.Title} className="h-32 w-full object-cover" />
            )}
            <p className="mt-1 font-bold">{movie.Title}</p>
            <p>{movie.Year}</p>
          </button>
        ))}
      </div>

      {selectedMovie && (
        <p className="mt-3">
          Film dipilih: <b>{selectedMovie.Title}</b>
        </p>
      )}

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <div>
          <label htmlFor="date" className="block text-sm">
            Tanggal
          </label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => handleDateChange(e.target.value)}
            className="w-full border border-gray-300 bg-white p-2 focus:border-gray-900 focus:outline-none"
          />
          {date && <p className="text-xs text-gray-500">Hari: {getNamaHari(date)}</p>}
        </div>

        <div>
          <label htmlFor="htm" className="block text-sm">
            HTM
          </label>
          <input
            id="htm"
            type="number"
            value={htm}
            onChange={(e) => setHtm(Number(e.target.value))}
            className="w-full border border-gray-300 bg-white p-2 focus:border-gray-900 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="jml" className="block text-sm">
            Jumlah tiket 🎟️
          </label>
          <input
            id="jml"
            type="number"
            value={jml}
            onChange={(e) => setJml(Number(e.target.value))}
            className="w-full border border-gray-300 bg-white p-2 focus:border-gray-900 focus:outline-none"
          />
        </div>

        <p className="text-lg">
          Total: <b>{formatRupiah(total)}</b>
        </p>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          className="w-full bg-red-700 p-3 font-semibold text-white hover:bg-red-800"
        >
          🎫Pesan Tiket🎫🎟️
        </button>
      </form>
    </div>
  )
}

export default BookingForm
