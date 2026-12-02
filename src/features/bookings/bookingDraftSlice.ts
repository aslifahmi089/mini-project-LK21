import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { getHariIni, getHtm } from '../../shared/helpers'
import type { Movie } from '../../shared/types'

type BookingDraftState = {
  search: string
  searchTerm: string
  selectedMovie: Movie | null
  date: string
  htm: number
  jml: number
  error: string
  failedPosterUrls: string[]
}

function createInitialState(): BookingDraftState {
  const date = getHariIni()

  return {
    search: '',
    searchTerm: '',
    selectedMovie: null,
    date,
    htm: getHtm(date),
    jml: 1,
    error: '',
    failedPosterUrls: [],
  }
}

const initialState = createInitialState()

const bookingDraftSlice = createSlice({
  name: 'bookingDraft',
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload
    },
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload
    },
    selectMovie: (state, action: PayloadAction<Movie | null>) => {
      state.selectedMovie = action.payload
      state.error = ''
    },
    setDate: (state, action: PayloadAction<string>) => {
      state.date = action.payload
      if (action.payload) state.htm = getHtm(action.payload)
    },
    setHtm: (state, action: PayloadAction<number>) => {
      state.htm = action.payload
    },
    setJml: (state, action: PayloadAction<number>) => {
      state.jml = action.payload
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload
    },
    posterLoadFailed: (state, action: PayloadAction<string>) => {
      if (!state.failedPosterUrls.includes(action.payload)) {
        state.failedPosterUrls.push(action.payload)
      }
    },
    resetDraft: (state) => {
      const initialDraft = createInitialState()
      state.search = initialDraft.search
      state.searchTerm = initialDraft.searchTerm
      state.selectedMovie = initialDraft.selectedMovie
      state.date = initialDraft.date
      state.htm = initialDraft.htm
      state.jml = initialDraft.jml
      state.error = initialDraft.error
    },
  },
})

export const {
  posterLoadFailed,
  resetDraft,
  selectMovie,
  setDate,
  setError,
  setHtm,
  setJml,
  setSearch,
  setSearchTerm,
} = bookingDraftSlice.actions
export default bookingDraftSlice.reducer
