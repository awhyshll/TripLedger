import type { RecurringExpense, Expense, TripData } from "./types"
import { generateId } from "./storage"

export function calculateNextDueDate(currentDate: string, frequency: RecurringExpense["frequency"]): string {
  const date = new Date(currentDate)

  switch (frequency) {
    case "weekly":
      date.setDate(date.getDate() + 7)
      break
    case "monthly":
      date.setMonth(date.getMonth() + 1)
      break
    case "yearly":
      date.setFullYear(date.getFullYear() + 1)
      break
  }

  return date.toISOString().split("T")[0]
}

export function isDueForCreation(nextDueDate: string): boolean {
  const today = new Date()
  const dueDate = new Date(nextDueDate)
  return dueDate <= today
}

export function isActive(recurringExpense: RecurringExpense): boolean {
  if (!recurringExpense.isActive) return false

  if (recurringExpense.endDate) {
    const today = new Date()
    const endDate = new Date(recurringExpense.endDate)
    return today <= endDate
  }

  return true
}

export function createExpenseFromRecurring(recurring: RecurringExpense): Expense {
  return {
    ...recurring.templateExpense,
    id: generateId(),
    date: new Date().toISOString().split("T")[0],
    createdAt: new Date().toISOString(),
  }
}

export function processRecurringExpenses(tripData: TripData): {
  updatedData: TripData
  createdCount: number
} {
  if (!tripData.recurringExpenses || tripData.recurringExpenses.length === 0) {
    return { updatedData: tripData, createdCount: 0 }
  }

  const newExpenses: Expense[] = []
  const updatedRecurring: RecurringExpense[] = []

  tripData.recurringExpenses.forEach((recurring) => {
    if (isActive(recurring) && isDueForCreation(recurring.nextDueDate)) {
      // Create new expense
      const newExpense = createExpenseFromRecurring(recurring)
      newExpenses.push(newExpense)

      // Update next due date
      updatedRecurring.push({
        ...recurring,
        nextDueDate: calculateNextDueDate(recurring.nextDueDate, recurring.frequency),
      })
    } else {
      updatedRecurring.push(recurring)
    }
  })

  return {
    updatedData: {
      ...tripData,
      expenses: [...tripData.expenses, ...newExpenses],
      recurringExpenses: updatedRecurring,
    },
    createdCount: newExpenses.length,
  }
}
