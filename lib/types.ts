export interface Participant {
  id: string
  name: string
  email?: string
  avatar?: string
}

export interface Expense {
  id: string
  description: string
  amount: number
  paidBy: string // participant id
  date: string
  category?: string
  splitType: "equal" | "percentage" | "custom"
  splits: ExpenseSplit[]
  createdAt: string
}

export interface ExpenseSplit {
  participantId: string
  amount: number
  percentage?: number
}

export interface Payment {
  id: string
  fromParticipantId: string
  toParticipantId: string
  amount: number
  date: string
  description?: string
  createdAt: string
}

export interface Settlement {
  fromParticipantId: string
  toParticipantId: string
  amount: number
}

export interface TripData {
  participants: Participant[]
  expenses: Expense[]
  payments: Payment[]
  recurringExpenses?: RecurringExpense[]
  tripName: string
  currency: string
  createdAt: string
  updatedAt: string
}

export interface Trip {
  id: string
  name: string
  destination?: string
  startDate: string
  endDate: string
  status: "planned" | "ongoing" | "completed"
  members: number
  totalExpenses: number
  budget?: number
  color?: string
  createdAt: string
}

export interface RecurringExpense {
  id: string
  templateExpense: Omit<Expense, "id" | "date" | "createdAt">
  frequency: "weekly" | "monthly" | "yearly"
  startDate: string
  endDate?: string
  nextDueDate: string
  isActive: boolean
  createdAt: string
}
