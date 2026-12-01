import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, jest } from '@jest/globals'
import { useDebouncedValue } from './useDebouncedValue'

describe('useDebouncedValue', () => {
  afterEach(() => {
    jest.useRealTimers()
  })

  it('memakai value terbaru setelah delay selesai', () => {
    jest.useFakeTimers()
    const { result, rerender } = renderHook(({ value }) => useDebouncedValue(value, 500), {
      initialProps: { value: 'bat' },
    })

    rerender({ value: 'batm' })
    expect(result.current).toBe('bat')

    act(() => {
      jest.advanceTimersByTime(499)
    })
    expect(result.current).toBe('bat')

    act(() => {
      jest.advanceTimersByTime(1)
    })
    expect(result.current).toBe('batm')
  })
})
