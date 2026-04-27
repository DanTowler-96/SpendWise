import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import SummaryCards from './SummaryCards'
import { Transaction } from '../types'

afterEach(() => {
  cleanup()
})

const mockTransactions: Transaction[] = [
  { id: '1', type: 'income', category: 'Salary', amount: 2000, date: '2024-01-01', note: '' },
  { id: '2', type: 'expense', category: 'Food', amount: 500, date: '2024-01-02', note: '' },
  { id: '3', type: 'expense', category: 'Transport', amount: 100, date: '2024-01-03', note: '' },
]

describe('SummaryCards', () => {
  it('renders all three card headings', () => {
    render(<SummaryCards transactions={mockTransactions} />)
    expect(screen.getByText('Income')).toBeDefined()
    expect(screen.getByText('Expenses')).toBeDefined()
    expect(screen.getByText('Balance')).toBeDefined()
  })

  it('displays the correct income total', () => {
    render(<SummaryCards transactions={mockTransactions} />)
    expect(screen.getByText('$2,000.00')).toBeDefined()
  })

  it('displays the correct expenses total', () => {
    render(<SummaryCards transactions={mockTransactions} />)
    expect(screen.getByText('$600.00')).toBeDefined()
  })

  it('displays the correct balance', () => {
    render(<SummaryCards transactions={mockTransactions} />)
    expect(screen.getByText('$1,400.00')).toBeDefined()
  })

  it('shows zero balance when there are no transactions', () => {
    render(<SummaryCards transactions={[]} />)
    expect(screen.getAllByText('$0.00')).toHaveLength(3)
  })
})