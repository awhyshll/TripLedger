"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Trash2, Filter } from "lucide-react"
import CreateExpenseModal from "@/components/modals/create-expense-modal"

interface Expense {
  id: number
  category: string
  description: string
  amount: number
  paidBy: string
  splitType: string
  date: string
  participants: number
}

const expenses: Expense[] = [
  {
    id: 1,
    category: "Accommodation",
    description: "Hotel booking",
    amount: 450.0,
    paidBy: "Emma Davis",
    splitType: "equal",
    date: "2024-07-15",
    participants: 5,
  },
  {
    id: 2,
    category: "Food",
    description: "Dinner at restaurant",
    amount: 185.5,
    paidBy: "Sarah Johnson",
    splitType: "equal",
    date: "2024-07-16",
    participants: 4,
  },
  {
    id: 3,
    category: "Transport",
    description: "Taxi to airport",
    amount: 65.0,
    paidBy: "Alex Chen",
    splitType: "custom",
    date: "2024-07-17",
    participants: 3,
  },
  {
    id: 4,
    category: "Activities",
    description: "Tour ticket",
    amount: 120.0,
    paidBy: "Mike Wilson",
    splitType: "percentage",
    date: "2024-07-18",
    participants: 5,
  },
]

export default function Expenses() {
  const [showModal, setShowModal] = useState<boolean>(false)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Expenses</h2>
          <p className="text-muted-foreground mt-2">Track all trip expenses</p>
        </div>
        <Button
          onClick={() => setShowModal(true)}
          className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
        >
          <Plus size={18} />
          Add Expense
        </Button>
      </div>

      <div className="flex gap-3 mb-6">
        <Button variant="outline" className="text-foreground border-border hover:bg-secondary gap-2 bg-transparent">
          <Filter size={18} />
          Filter
        </Button>
      </div>

      <div className="space-y-4">
        {expenses.map((expense) => (
          <Card key={expense.id} className="bg-card border-border hover:border-primary transition-colors">
            <div className="p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-foreground">{expense.description}</h3>
                    <span className="px-2 py-1 bg-secondary text-xs font-medium text-muted-foreground rounded">
                      {expense.category}
                    </span>
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded ${
                        expense.splitType === "equal"
                          ? "bg-primary/20 text-primary"
                          : expense.splitType === "percentage"
                            ? "bg-accent/20 text-accent"
                            : "bg-purple-500/20 text-purple-400"
                      }`}
                    >
                      {expense.splitType}
                    </span>
                  </div>
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <span>
                      Paid by: <span className="text-foreground font-medium">{expense.paidBy}</span>
                    </span>
                    <span>
                      Split among: <span className="text-foreground font-medium">{expense.participants} people</span>
                    </span>
                    <span>{new Date(expense.date).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">₹{expense.amount.toFixed(2)}</p>
                  </div>
                  <button className="p-2 hover:bg-secondary rounded-lg text-destructive">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {showModal && <CreateExpenseModal onClose={() => setShowModal(false)} />}
    </div>
  )
}
