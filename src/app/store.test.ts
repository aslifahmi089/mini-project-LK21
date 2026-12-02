import { afterEach, describe, expect, it, jest } from '@jest/globals'
import { resetDraft, setSearch } from '../features/bookings/bookingDraftSlice'
import { makeStore } from './store'

describe('Redux booking draft', () => {
  afterEach(() => {
    jest.useRealTimers()
  })

  it('menyimpan pencarian ke Redux setelah jeda debounce', async () => {
    jest.useFakeTimers()
    const store = makeStore()

    store.dispatch(setSearch(' Matrix '))
    expect(store.getState().bookingDraft.searchTerm).toBe('')

    await jest.advanceTimersByTimeAsync(500)
    expect(store.getState().bookingDraft.searchTerm).toBe('Matrix')
  })

  it('membatalkan pencarian tertunda saat draft direset', async () => {
    jest.useFakeTimers()
    const store = makeStore()

    store.dispatch(setSearch('Matrix'))
    store.dispatch(resetDraft())
    await jest.advanceTimersByTimeAsync(500)

    expect(store.getState().bookingDraft.search).toBe('')
    expect(store.getState().bookingDraft.searchTerm).toBe('')
  })
})
