import { describe, expect, it } from '@jest/globals'
import { bookingSchema } from './bookingSchema'

describe('bookingSchema', () => {
  it('menolak booking tanpa film, tanggal, atau jumlah tiket valid', () => {
    const result = bookingSchema.safeParse({
      selectedMovie: null,
      date: '',
      jml: 0,
      htm: 0,
    })

    expect(result.success).toBe(false)
  })

  it('menerima data booking yang valid', () => {
    const result = bookingSchema.safeParse({
      selectedMovie: {
        Title: 'The Matrix',
        Year: '1999',
        imdbID: 'tt0133093',
        Poster: 'N/A',
      },
      date: '2026-06-05',
      jml: 2,
      htm: 45000,
    })

    expect(result.success).toBe(true)
  })
})
