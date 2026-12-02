import { createSelector, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Booking, BookingDay } from '../../shared/types'

type BookingState = {
  list: Booking[]
}

const initialState: BookingState = {
  list: [],
}

const bookingSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    addBooking: (state, action: PayloadAction<Booking>) => {
      const baru = action.payload
      const sudahAda = state.list.find((item) => item.id === baru.id)

      if (sudahAda) {
        sudahAda.jml += baru.jml
        sudahAda.htm = baru.htm
        sudahAda.total = sudahAda.jml * sudahAda.htm
      } else {
        state.list.push(baru)
      }
    },
  },
})

export const { addBooking } = bookingSlice.actions
export default bookingSlice.reducer

const selectBookings = (state: { bookings: BookingState }) => state.bookings.list

export const selectBookingsByDay = createSelector([selectBookings], (bookings): BookingDay[] => {
  const byDate = new Map<string, Booking[]>()

  for (const booking of bookings) {
    const dailyBookings = byDate.get(booking.date) ?? []
    dailyBookings.push(booking)
    byDate.set(booking.date, dailyBookings)
  }

  return [...byDate.entries()]
    .sort(([dateA], [dateB]) => dateB.localeCompare(dateA))
    .map(([date, dailyBookings]) => ({
      date,
      bookings: dailyBookings,
      totalTiket: dailyBookings.reduce((total, booking) => total + booking.jml, 0),
      totalPendapatan: dailyBookings.reduce((total, booking) => total + booking.total, 0),
    }))
})
