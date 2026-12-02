import { z } from 'zod'
import type { Movie } from '../../shared/types'

function isMovie(value: unknown): value is Movie {
  return (
    typeof value === 'object' &&
    value !== null &&
    'Title' in value &&
    'Year' in value &&
    'imdbID' in value &&
    'Poster' in value
  )
}

export const bookingSchema = z.object({
  selectedMovie: z.custom<Movie>(isMovie, { message: 'Pilih film dulu' }),
  date: z.string().min(1, 'Tanggal harus diisi'),
  jml: z.number().int('Jumlah tiket harus berupa bilangan bulat').min(1, 'Jumlah tiket minimal 1'),
  htm: z.number().finite().positive('HTM harus lebih dari 0'),
})
