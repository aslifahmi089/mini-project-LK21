import { createSelector, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { BookingEntry, DayGroup } from '../types/movie'

export const STORAGE_KEY = 'cinetix:bookings:v1'

function loadEntries(): BookingEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as BookingEntry[]) : []
  } catch {
    return []
  }
}

interface BookingState {
  entries: BookingEntry[]
}

const initialState: BookingState = { entries: loadEntries() }

interface AddBookingPayload {
  date: string
  imdbID: string
  title: string
  year: string
  poster: string
  jml: number
  htm: number
}

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    
    addBooking(state, action: PayloadAction<AddBookingPayload>) {
      const { date, imdbID, jml, htm, ...movie } = action.payload
      const id = `${date}_${imdbID}`
      const existing = state.entries.find((e) => e.id === id)

      if (existing) {
        existing.jml += jml
        existing.htm = htm
        existing.total = existing.jml * existing.htm
      } else {
        state.entries.push({ id, date, imdbID, jml, htm, total: jml * htm, ...movie })
      }
    },
    removeEntry(state, action: PayloadAction<string>) {
      state.entries = state.entries.filter((e) => e.id !== action.payload)
    },
    clearAll(state) {
      state.entries = []
    },
  },
})

export const { addBooking, removeEntry, clearAll } = bookingSlice.actions
export default bookingSlice.reducer

const selectEntries = (s: { booking: BookingState }) => s.booking.entries

export const selectDayGroups = createSelector([selectEntries], (entries): DayGroup[] => {
  const map = new Map<string, BookingEntry[]>()
  for (const e of entries) {
    const list = map.get(e.date) ?? []
    list.push(e)
    map.set(e.date, list)
  }
  return [...map.entries()]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([date, list]) => ({
      date,
      entries: list,
      totalTiket: list.reduce((sum, e) => sum + e.jml, 0),
      totalPendapatan: list.reduce((sum, e) => sum + e.total, 0),
    }))
})
