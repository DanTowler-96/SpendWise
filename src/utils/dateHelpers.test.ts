import { describe, it, expect } from 'vitest'
import { toMonthKey, parseMonthKey, getMonthRange } from './dateHelpers'

describe('toMonthKey', () => {
  it('converts a date string to a month key', () => {
    expect(toMonthKey('2024-03-15')).toBe('2024-03')
  })

  it('pads single digit months with a zero', () => {
    expect(toMonthKey('2024-01-01')).toBe('2024-01')
  })
})

describe('parseMonthKey', () => {
  it('parses a month key into year and month', () => {
    expect(parseMonthKey('2024-03')).toEqual({ year: 2024, month: 3 })
  })

  it('parses January correctly', () => {
    expect(parseMonthKey('2024-01')).toEqual({ year: 2024, month: 1 })
  })
})

describe('getMonthRange', () => {
  it('returns the first day of the month as start', () => {
    const { start } = getMonthRange('2024-03')
    expect(start.getDate()).toBe(1)
    expect(start.getMonth()).toBe(2) // March is month index 2
  })

  it('returns the last day of the month as end', () => {
    const { end } = getMonthRange('2024-03')
    expect(end.getDate()).toBe(31)
  })
})