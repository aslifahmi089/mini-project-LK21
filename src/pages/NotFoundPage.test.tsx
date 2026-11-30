import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from '@jest/globals'
import { HelmetProvider } from 'react-helmet-async'
import { MemoryRouter } from 'react-router-dom'
import NotFoundPage from './NotFoundPage'

describe('NotFoundPage', () => {
  afterEach(() => cleanup())

  it('menampilkan pesan 404 dan tautan kembali', () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={['/alamat-tidak-ada']}>
          <NotFoundPage />
        </MemoryRouter>
      </HelmetProvider>,
    )

    expect(screen.getByText('404')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ke halaman pemesanan' })).toHaveAttribute('href', '/')
  })
})
