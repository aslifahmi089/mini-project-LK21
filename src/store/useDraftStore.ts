import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import type { Movie } from '../types'

interface DraftState {
  search: string
  selectedMovie: Movie | null
  setSearch: (value: string) => void
  selectMovie: (movie: Movie | null) => void
  resetDraft: () => void
}

export const useDraftStore = create<DraftState>()(
  devtools(
    (set) => ({
      search: '',
      selectedMovie: null,
      setSearch: (search) => set({ search }, false, 'setSearch'),
      selectMovie: (selectedMovie) => set({ selectedMovie }, false, 'selectMovie'),
      resetDraft: () => set({ search: '', selectedMovie: null }, false, 'resetDraft'),
    }),
    { name: 'draft-store' },
  ),
)
