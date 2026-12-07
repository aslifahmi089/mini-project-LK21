import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals'
import { Provider } from 'react-redux'
import { HelmetProvider } from 'react-helmet-async'
import App from './App'
import { makeStore } from './app/store'

function renderApp() {
  const store = makeStore()

  return render(
    <HelmetProvider>
      <Provider store={store}>
        <App />
      </Provider>
    </HelmetProvider>,
  )
}

function mockMovieSearch() {
  const fetchMock = jest.fn<typeof fetch>().mockResolvedValue({
    ok: true,
    status: 200,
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

    expect(screen.getByRole('heading', { name: /LK\s*21/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Pesan Tiket' })).toBeInTheDocument()
  })

  it('mencari film dan menambahkan pemesanan ke riwayat', async () => {
    const user = userEvent.setup()
    const fetchMock = mockMovieSearch()
    renderApp()

    await user.type(screen.getByLabelText('Cari film'), 'Matrix')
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
    expect(fetchMock.mock.calls[0][0]).toBe('/api/movies/search?s=Matrix')
    expect(fetchMock.mock.calls[0][0]).not.toContain('apikey=')
  })

  it('tidak menampilkan film tidak ditemukan selama debounce pencarian', async () => {
    const fetchMock = jest.fn<typeof fetch>().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ Response: 'False', Error: 'Movie not found!' }),
    } as Response)
    globalThis.fetch = fetchMock
    renderApp()

    const searchInput = screen.getByLabelText('Cari film')
    fireEvent.change(searchInput, { target: { value: 'Matrix' } })
    expect(screen.getByText('Mencari film...')).toBeInTheDocument()
    expect(screen.queryByText('Film tidak ditemukan.')).not.toBeInTheDocument()

    expect(await screen.findByText('Film tidak ditemukan.')).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(1)

    fireEvent.change(searchInput, { target: { value: 'Matrix Reloaded' } })
    expect(screen.getByText('Mencari film...')).toBeInTheDocument()
    expect(screen.queryByText('Film tidak ditemukan.')).not.toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(1)

    expect(await screen.findByText('Film tidak ditemukan.')).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('menolak pemesanan sebelum film dipilih', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('button', { name: 'Pesan Tiket' }))

    expect(await screen.findByText('Pilih film dulu')).toBeInTheDocument()
  })

  it('menampilkan baris terpisah untuk HTM berbeda pada film dan tanggal yang sama', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.type(screen.getByLabelText('Cari film'), 'Matrix')
    await user.click(await screen.findByRole('button', { name: /The Matrix/ }))
    fireEvent.change(screen.getByLabelText('Tanggal'), {
      target: { value: '2026-06-05' },
    })
    fireEvent.change(screen.getByLabelText('HTM'), { target: { value: '45000' } })
    await user.click(screen.getByRole('button', { name: 'Pesan Tiket' }))

    await user.type(screen.getByLabelText('Cari film'), 'Matrix')
    await user.click(await screen.findByRole('button', { name: /The Matrix/ }))
    fireEvent.change(screen.getByLabelText('Tanggal'), {
      target: { value: '2026-06-05' },
    })
    fireEvent.change(screen.getByLabelText('HTM'), { target: { value: '50000' } })
    await user.click(screen.getByRole('button', { name: 'Pesan Tiket' }))

    const history = screen.getByRole('table', { name: 'Pemesanan tanggal 2026-06-05' })
    expect(within(history).getAllByText('The Matrix')).toHaveLength(2)
    const rows = within(history).getAllByRole('row').slice(1)
    expect(within(rows[0]).getAllByText('Rp 45.000')).toHaveLength(2)
    expect(within(rows[1]).getAllByText('Rp 50.000')).toHaveLength(2)
  })
})
