import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import type { MovieSearchItem } from '../types/movie'

interface DraftState {
  search: string
  selectedMovie: MovieSearchItem | null
  lastAddedId: string | null
  setSearch: (value: string) => void
  selectMovie: (movie: MovieSearchItem | null) => void
  setLastAddedId: (id: string | null) => void
  resetDraft: () => void
}

export const useDraftStore = create<DraftState>()(
  devtools(
    (set) => ({
      search: '',
      selectedMovie: null,
      lastAddedId: null,
      setSearch: (search) => set({ search }, false, 'setSearch'),
      selectMovie: (selectedMovie) => set({ selectedMovie }, false, 'selectMovie'),
      setLastAddedId: (lastAddedId) => set({ lastAddedId }, false, 'setLastAddedId'),
      resetDraft: () => set({ search: '', selectedMovie: null }, false, 'resetDraft'),
    }),
    { name: 'draft-store' },
  ),
)
