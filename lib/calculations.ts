import type { Participant, Expense, Payment, Settlement } from "./types"
import { roundToTwoDecimals } from "./storage"

export const calculateBalances = (
  participants: Participant[],
  expenses: Expense[],
  payments: Payment[],
): Record<string, number> => {
  const balances: Record<string, number> = {}

  // Initialize balances
  participants.forEach((p) => {
    balances[p.id] = 0
  })

  // Calculate from expenses
  expenses.forEach((expense) => {
    // Person who paid gets positive balance
    balances[expense.paidBy] = (balances[expense.paidBy] || 0) + expense.amount

    // Each person owes their split amount (negative balance)
    expense.splits.forEach((split) => {
      balances[split.participantId] = (balances[split.participantId] || 0) - split.amount
    })
  })

  // Apply payments
  payments.forEach((payment) => {
    balances[payment.fromParticipantId] = (balances[payment.fromParticipantId] || 0) + payment.amount
    balances[payment.toParticipantId] = (balances[payment.toParticipantId] || 0) - payment.amount
  })

  // Round all balances
  Object.keys(balances).forEach((id) => {
    balances[id] = roundToTwoDecimals(balances[id])
  })

  return balances
}

export const calculateSettlements = (
  participants: Participant[],
  expenses: Expense[],
  payments: Payment[],
): Settlement[] => {
  const balances = calculateBalances(participants, expenses, payments)
  const settlements: Settlement[] = []

  // Separate creditors (positive balance) and debtors (negative balance)
  const creditors = participants
    .filter((p) => balances[p.id] > 0.01)
    .map((p) => ({ id: p.id, amount: balances[p.id] }))
    .sort((a, b) => b.amount - a.amount)

  const debtors = participants
    .filter((p) => balances[p.id] < -0.01)
    .map((p) => ({ id: p.id, amount: Math.abs(balances[p.id]) }))
    .sort((a, b) => b.amount - a.amount)

  // Calculate minimal settlements using greedy algorithm
  let i = 0,
    j = 0

  while (i < creditors.length && j < debtors.length) {
    const creditor = creditors[i]
    const debtor = debtors[j]

    const settlementAmount = Math.min(creditor.amount, debtor.amount)

    if (settlementAmount > 0.01) {
      settlements.push({
        fromParticipantId: debtor.id,
        toParticipantId: creditor.id,
        amount: roundToTwoDecimals(settlementAmount),
      })
    }

    creditor.amount -= settlementAmount
    debtor.amount -= settlementAmount

    if (creditor.amount < 0.01) i++
    if (debtor.amount < 0.01) j++
  }

  return settlements
}

export const getTotalExpenses = (expenses: Expense[]): number => {
  return roundToTwoDecimals(expenses.reduce((sum, expense) => sum + expense.amount, 0))
}

export const getParticipantExpenses = (participantId: string, expenses: Expense[]): number => {
  return roundToTwoDecimals(
    expenses.filter((expense) => expense.paidBy === participantId).reduce((sum, expense) => sum + expense.amount, 0),
  )
}

export const getParticipantOwes = (participantId: string, expenses: Expense[]): number => {
  return roundToTwoDecimals(
    expenses.reduce((sum, expense) => {
      const split = expense.splits.find((s) => s.participantId === participantId)
      return sum + (split?.amount || 0)
    }, 0),
  )
}
