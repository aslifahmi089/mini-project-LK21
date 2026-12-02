import {
  combineReducers,
  configureStore,
  createListenerMiddleware,
  isAnyOf,
} from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
import bookingReducer from '../features/bookings/bookingSlice'
import bookingDraftReducer, {
  resetDraft,
  setSearch,
  setSearchTerm,
} from '../features/bookings/bookingDraftSlice'
import { movieApi } from '../features/movies/movieApi'

const rootReducer = combineReducers({
  bookings: bookingReducer,
  bookingDraft: bookingDraftReducer,
  [movieApi.reducerPath]: movieApi.reducer,
})

export type RootState = ReturnType<typeof rootReducer>

export function makeStore() {
  const listenerMiddleware = createListenerMiddleware<RootState>()

  listenerMiddleware.startListening({
    matcher: isAnyOf(setSearch, resetDraft),
    effect: async (action, listenerApi) => {
      listenerApi.cancelActiveListeners()
      if (resetDraft.match(action)) return

      await listenerApi.delay(500)
      listenerApi.dispatch(setSearchTerm(listenerApi.getState().bookingDraft.search.trim()))
    },
  })

  return configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().prepend(listenerMiddleware.middleware).concat(movieApi.middleware),
  })
}

export const store = makeStore()
export type AppDispatch = ReturnType<typeof makeStore>['dispatch']
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
