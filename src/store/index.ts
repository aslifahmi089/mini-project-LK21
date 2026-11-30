import { configureStore } from '@reduxjs/toolkit'
import bookingReducer, { STORAGE_KEY } from './bookingSlice'

export const store = configureStore({
  reducer: { booking: bookingReducer },
})

let prev = store.getState().booking.entries
store.subscribe(() => {
  const next = store.getState().booking.entries
  if (next === prev) return
  prev = next
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // ignore
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
