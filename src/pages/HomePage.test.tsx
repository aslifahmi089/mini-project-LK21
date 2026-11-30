import { configureStore } from '@reduxjs/toolkit'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from '@jest/globals'
import { HelmetProvider } from 'react-helmet-async'
import { Provider } from 'react-redux'
import HomePage from './HomePage'
import bookingReducer from '../store/bookingSlice'

describe('HomePage', () => {
  afterEach(() => cleanup())

  it('menampilkan panel pencarian dan riwayat', () => {
    const store = configureStore({
      reducer: { booking: bookingReducer },
    })
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    })

    render(
      <HelmetProvider>
        <Provider store={store}>
          <QueryClientProvider client={queryClient}>
            <HomePage />
          </QueryClientProvider>
        </Provider>
      </HelmetProvider>,
    )

    expect(screen.getByText('Nonton Film di LK21')).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { name: 'Pesan Tiket' })).toHaveLength(2)
    expect(screen.getByRole('heading', { name: 'Riwayat Pemesanan' })).toBeInTheDocument()
  })
})
