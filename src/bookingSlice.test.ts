import { describe, expect, it } from '@jest/globals'
import bookingReducer, { addBooking } from './bookingSlice'
import type { Booking } from './types'

describe('bookingReducer', () => {
  it('menggabungkan jumlah tiket untuk film dan tanggal yang sama', () => {
    const firstBooking: Booking = {
      id: '2026-06-05_tt0133093',
      date: '2026-06-05',
      imdbID: 'tt0133093',
      title: 'The Matrix',
      year: '1999',
      poster: 'N/A',
      jml: 1,
      htm: 45000,
      total: 45000,
    }

    const stateAfterFirst = bookingReducer(undefined, addBooking(firstBooking))
    const stateAfterSecond = bookingReducer(
      stateAfterFirst,
      addBooking({ ...firstBooking, jml: 2 }),
    )

    expect(stateAfterSecond.list).toHaveLength(1)
    expect(stateAfterSecond.list[0]).toMatchObject({
      jml: 3,
      htm: 45000,
      total: 135000,
    })
  })
})
