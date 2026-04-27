import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import useLocalStorage from './useLocalStorage'

beforeEach(() => {
  localStorage.clear()
})

describe('useLocalStorage', () => {
  it('returns the initial value when nothing is in localStorage', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 42))
    expect(result.current[0]).toBe(42)
  })

  it('stores and retrieves a value from localStorage', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 0))

    act(() => {
      result.current[1](99)
    })

    expect(result.current[0]).toBe(99)
    expect(localStorage.getItem('test-key')).toBe('99')
  })

  it('works with arrays as initial value', () => {
    const { result } = renderHook(() => useLocalStorage<number[]>('test-key', []))

    act(() => {
      result.current[1]([1, 2, 3])
    })

    expect(result.current[0]).toEqual([1, 2, 3])
  })

  it('reads an existing value from localStorage on first render', () => {
    localStorage.setItem('test-key', JSON.stringify('hello'))
    const { result } = renderHook(() => useLocalStorage('test-key', ''))
    expect(result.current[0]).toBe('hello')
  })
})