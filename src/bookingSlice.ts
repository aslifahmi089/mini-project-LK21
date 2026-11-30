import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Booking } from './types'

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
