import { describe, expect, it } from '@jest/globals'
import bookingReducer, { addBooking } from './bookingSlice'
import type { Booking } from '../../shared/types'

describe('bookingReducer', () => {
  it('menggabungkan tiket dengan film, tanggal, dan HTM yang sama', () => {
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

  it('memisahkan pemesanan film dan tanggal yang sama jika HTM berbeda', () => {
    const firstBooking: Booking = {
      id: '2026-06-05_tt0133093_45000',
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
      addBooking({
        ...firstBooking,
        id: '2026-06-05_tt0133093_50000',
        htm: 50000,
        total: 50000,
      }),
    )

    expect(stateAfterSecond.list).toHaveLength(2)
    expect(stateAfterSecond.list.map(({ htm, jml, total }) => ({ htm, jml, total }))).toEqual([
      { htm: 45000, jml: 1, total: 45000 },
      { htm: 50000, jml: 1, total: 50000 },
    ])
  })
})
