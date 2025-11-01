/**
 * Export utilities for generating reports and downloadable files
 */

export interface ExpenseRecord {
  date: string
  description: string
  category: string
  amount: number
  member: string
  trip: string
  status: string
}

export interface SettlementRecord {
  date: string
  from: string
  to: string
  amount: number
  trip: string
  status: string
}

/**
 * Generate CSV content from expense records
 */
export function generateExpenseCSV(expenses: ExpenseRecord[]): string {
  const headers = ["Date", "Description", "Category", "Amount", "Member", "Trip", "Status"]
  const rows = expenses.map((e) => [e.date, e.description, e.category, e.amount.toFixed(2), e.member, e.trip, e.status])

  const csvContent = [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n")

  return csvContent
}

/**
 * Generate CSV content from settlement records
 */
export function generateSettlementCSV(settlements: SettlementRecord[]): string {
  const headers = ["Date", "From", "To", "Amount", "Trip", "Status"]
  const rows = settlements.map((s) => [s.date, s.from, s.to, s.amount.toFixed(2), s.trip, s.status])

  const csvContent = [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n")

  return csvContent
}

/**
 * Download CSV file
 */
export function downloadCSV(content: string, filename: string): void {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.setAttribute("href", url)
  link.setAttribute("download", filename)
  link.style.visibility = "hidden"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

/**
 * Generate summary statistics
 */
export function calculateSummary(expenses: ExpenseRecord[]) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0)
  const count = expenses.length
  const average = count > 0 ? total / count : 0
  const maxExpense = expenses.length > 0 ? Math.max(...expenses.map((e) => e.amount)) : 0

  return {
    total: total.toFixed(2),
    count,
    average: average.toFixed(2),
    maxExpense: maxExpense.toFixed(2),
  }
}

/**
 * Group expenses by category
 */
export function groupByCategory(expenses: ExpenseRecord[]): Record<string, number> {
  return expenses.reduce(
    (acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount
      return acc
    },
    {} as Record<string, number>,
  )
}

/**
 * Group expenses by member
 */
export function groupByMember(expenses: ExpenseRecord[]): Record<string, number> {
  return expenses.reduce(
    (acc, expense) => {
      acc[expense.member] = (acc[expense.member] || 0) + expense.amount
      return acc
    },
    {} as Record<string, number>,
  )
}
