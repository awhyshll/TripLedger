"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import type { RecurringExpense, Participant, ExpenseSplit } from "@/lib/types"
import { generateId } from "@/lib/storage"
import { calculateNextDueDate } from "@/lib/recurring"
import { Calendar } from "lucide-react"

interface AddRecurringExpenseModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (recurring: RecurringExpense) => void
  participants: Participant[]
}

export function AddRecurringExpenseModal({ isOpen, onClose, onAdd, participants }: AddRecurringExpenseModalProps) {
  const [description, setDescription] = useState("")
  const [amount, setAmount] = useState("")
  const [paidBy, setPaidBy] = useState("")
  const [category, setCategory] = useState("Other")
  const [frequency, setFrequency] = useState<"weekly" | "monthly" | "yearly">("monthly")
  const [startDate, setStartDate] = useState(new Date().toISOString().split("T")[0])
  const [hasEndDate, setHasEndDate] = useState(false)
  const [endDate, setEndDate] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!description || !amount || !paidBy) {
      return
    }

    const splits: ExpenseSplit[] = participants.map((p) => ({
      participantId: p.id,
      amount: Number(amount) / participants.length,
      percentage: 100 / participants.length,
    }))

    const recurring: RecurringExpense = {
      id: generateId(),
      templateExpense: {
        description,
        amount: Number(amount),
        paidBy,
        category,
        splitType: "equal",
        splits,
      },
      frequency,
      startDate,
      endDate: hasEndDate ? endDate : undefined,
      nextDueDate: startDate,
      isActive: true,
      createdAt: new Date().toISOString(),
    }

    onAdd(recurring)
    handleClose()
  }

  const handleClose = () => {
    setDescription("")
    setAmount("")
    setPaidBy("")
    setCategory("Other")
    setFrequency("monthly")
    setStartDate(new Date().toISOString().split("T")[0])
    setHasEndDate(false)
    setEndDate("")
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-card border-sidebar-border max-w-md">
        <DialogHeader>
          <DialogTitle className="text-foreground">Add Recurring Expense</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Create an expense that repeats automatically
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., Monthly rent"
              required
              className="bg-secondary border-sidebar-border"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="amount">Amount (₹)</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                required
                className="bg-secondary border-sidebar-border"
              />
            </div>

            <div>
              <Label htmlFor="category">Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="bg-secondary border-sidebar-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Accommodation">Accommodation</SelectItem>
                  <SelectItem value="Food">Food</SelectItem>
                  <SelectItem value="Transport">Transport</SelectItem>
                  <SelectItem value="Activities">Activities</SelectItem>
                  <SelectItem value="Utilities">Utilities</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="paidBy">Paid By</Label>
            <Select value={paidBy} onValueChange={setPaidBy}>
              <SelectTrigger className="bg-secondary border-sidebar-border">
                <SelectValue placeholder="Select payer" />
              </SelectTrigger>
              <SelectContent>
                {participants.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="frequency">Frequency</Label>
            <Select value={frequency} onValueChange={(v: any) => setFrequency(v)}>
              <SelectTrigger className="bg-secondary border-sidebar-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="yearly">Yearly</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="startDate">Start Date</Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="bg-secondary border-sidebar-border pl-10"
                required
              />
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
            <Label htmlFor="hasEndDate" className="cursor-pointer">
              Set end date (optional)
            </Label>
            <Switch id="hasEndDate" checked={hasEndDate} onCheckedChange={setHasEndDate} />
          </div>

          {hasEndDate && (
            <div>
              <Label htmlFor="endDate">End Date</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                <Input
                  id="endDate"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  min={startDate}
                  className="bg-secondary border-sidebar-border pl-10"
                />
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={handleClose} className="flex-1 border-sidebar-border">
              Cancel
            </Button>
            <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90">
              Create Recurring Expense
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
