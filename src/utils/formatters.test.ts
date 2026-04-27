import { describe, it, expect } from 'vitest'
import { formatCurrency, formatMonthLabel } from './formatters'

describe('formatCurrency', () => {
  it('formats a whole number correctly', () => {
    expect(formatCurrency(1000)).toBe('$1,000.00')
  })

  it('formats zero correctly', () => {
    expect(formatCurrency(0)).toBe('$0.00')
  })

  it('formats a decimal amount correctly', () => {
    expect(formatCurrency(9.99)).toBe('$9.99')
  })

  it('formats a negative number correctly', () => {
    expect(formatCurrency(-50)).toBe('-$50.00')
  })
})

describe('formatMonthLabel', () => {
  it('formats a month key into a readable label', () => {
    expect(formatMonthLabel('2024-01')).toBe('January 2024')
  })

  it('formats December correctly', () => {
    expect(formatMonthLabel('2024-12')).toBe('December 2024')
  })
})