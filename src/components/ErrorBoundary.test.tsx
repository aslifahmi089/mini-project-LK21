import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, jest } from '@jest/globals'
import ErrorBoundary from './ErrorBoundary'

function BrokenComponent(): never {
  throw new Error('test failure')
}

describe('ErrorBoundary', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('menampilkan fallback ketika komponen anak melempar error', () => {
    jest.spyOn(console, 'error').mockImplementation(() => {})

    render(
      <ErrorBoundary>
        <BrokenComponent />
      </ErrorBoundary>,
    )

    expect(screen.getByRole('alert')).toHaveTextContent('test failure')
    expect(screen.getByRole('button', { name: 'Coba lagi' })).toBeInTheDocument()
  })
})
