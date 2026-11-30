import { configureStore } from '@reduxjs/toolkit'
import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals'
import { Provider } from 'react-redux'
import App from './App'
import bookingReducer from './bookingSlice'

function renderApp() {
  const store = configureStore({
    reducer: { bookings: bookingReducer },
  })

  return render(
    <Provider store={store}>
      <App />
    </Provider>,
  )
}

function mockMovieSearch() {
  const fetchMock = jest.fn<typeof fetch>().mockResolvedValue({
    json: async () => ({
      Response: 'True',
      Search: [
        {
          Title: 'The Matrix',
          Year: '1999',
          imdbID: 'tt0133093',
          Poster: 'N/A',
        },
      ],
    }),
  } as Response)

  globalThis.fetch = fetchMock
  return fetchMock
}

describe('halaman pemesanan aktif', () => {
  beforeEach(() => {
    mockMovieSearch()
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('menampilkan identitas LK21 dan formulir pemesanan', () => {
    renderApp()

    expect(screen.getByRole('heading', { name: 'LK21' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Pesan Tiket' })).toBeInTheDocument()
  })

  it('mencari film dan menambahkan pemesanan ke riwayat', async () => {
    const user = userEvent.setup()
    const fetchMock = mockMovieSearch()
    renderApp()

    await user.type(screen.getByPlaceholderText('Cari judul film...'), 'Matrix')
    await user.click(screen.getByRole('button', { name: 'Cari' }))
    await user.click(await screen.findByRole('button', { name: /The Matrix/ }))

    fireEvent.change(screen.getByLabelText('Tanggal'), {
      target: { value: '2026-06-05' },
    })
    await user.clear(screen.getByLabelText('Jumlah tiket'))
    await user.type(screen.getByLabelText('Jumlah tiket'), '2')
    await user.click(screen.getByRole('button', { name: 'Pesan Tiket' }))

    const history = await screen.findByRole('table')
    expect(within(history).getByText('The Matrix')).toBeInTheDocument()
    expect(within(history).getByText('Rp 90.000')).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('menolak pemesanan sebelum film dipilih', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('button', { name: 'Pesan Tiket' }))

    expect(screen.getByText('Pilih film dulu')).toBeInTheDocument()
  })
})
