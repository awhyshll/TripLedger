"use client"

import type React from "react"
import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { generateId } from "@/lib/storage"
import type { Expense, Participant } from "@/lib/types"

interface AddExpenseModalProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onSave: (expense: Expense) => void
  participants: Participant[]
  currentUserId: string // The user who paid for the expense
  trigger?: React.ReactNode
}

export function AddExpenseModal({
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  onSave,
  participants,
  currentUserId,
  trigger,
}: AddExpenseModalProps) {
  // Handle both controlled and uncontrolled state
  const [internalOpen, setInternalOpen] = useState(false)
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen
  const onOpenChange = controlledOnOpenChange || setInternalOpen

  const [description, setDescription] = useState("")
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState("Food")
  const [date, setDate] = useState(new Date().toISOString().split("T")[0])
  const [selectedParticipants, setSelectedParticipants] = useState<string[]>([])
  const [errors, setErrors] = useState<{ description?: string; amount?: string; participants?: string }>({})

  const categories = ["Food", "Accommodation", "Transport", "Activities", "Shopping", "Other"]

  const validateForm = () => {
    const newErrors: { description?: string; amount?: string; participants?: string } = {}

    if (!description.trim()) {
      newErrors.description = "Description is required"
    }

    const amountNum = Number.parseFloat(amount)
    if (!amount || isNaN(amountNum) || amountNum <= 0) {
      newErrors.amount = "Amount must be greater than 0"
    }

    if (selectedParticipants.length === 0) {
      newErrors.participants = "Select at least one participant to split with"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    const amountNum = Number.parseFloat(amount)
    const splitAmount = amountNum / selectedParticipants.length

    const newExpense: Expense = {
      id: generateId(),
      description: description.trim(),
      amount: amountNum,
      category,
      paidBy: currentUserId,
      date,
      splitType: "equal",
      splits: selectedParticipants.map((participantId) => ({
        participantId,
        amount: splitAmount,
      })),
      createdAt: new Date().toISOString(),
    }

    onSave(newExpense)
    resetForm()
    onOpenChange(false)
  }

  const resetForm = () => {
    setDescription("")
    setAmount("")
    setCategory("Food")
    setDate(new Date().toISOString().split("T")[0])
    setSelectedParticipants([])
    setErrors({})
  }

  const handleCancel = () => {
    resetForm()
    onOpenChange(false)
  }

  const toggleParticipant = (participantId: string) => {
    setSelectedParticipants((prev) => {
      if (prev.includes(participantId)) {
        return prev.filter((id) => id !== participantId)
      }
      return [...prev, participantId]
    })
    // Clear error when user makes a selection
    if (errors.participants) {
      setErrors({ ...errors, participants: undefined })
    }
  }

  const dialogContent = (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="bg-card border-sidebar-border max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-foreground">Add New Expense</DialogTitle>
          <DialogDescription>Record an expense and split it among participants</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-sidebar-foreground">
              Description *
            </Label>
            <Input
              id="description"
              placeholder="e.g., Restaurant dinner"
              value={description}
              onChange={(e) => {
                setDescription(e.target.value)
                if (errors.description) setErrors({ ...errors, description: undefined })
              }}
              className="bg-sidebar border-sidebar-border text-sidebar-foreground"
            />
            {errors.description && <p className="text-xs text-red-400">{errors.description}</p>}
          </div>

          {/* Amount and Category */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-sidebar-foreground">
                Amount (₹) *
              </Label>
              <Input
                id="amount"
                type="number"
                placeholder="0.00"
                step="0.01"
                min="0"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value)
                  if (errors.amount) setErrors({ ...errors, amount: undefined })
                }}
                className="bg-sidebar border-sidebar-border text-sidebar-foreground"
              />
              {errors.amount && <p className="text-xs text-red-400">{errors.amount}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="category" className="text-sidebar-foreground">
                Category
              </Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="bg-sidebar border-sidebar-border text-sidebar-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-sidebar-border">
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="date" className="text-sidebar-foreground">
              Date
            </Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="bg-sidebar border-sidebar-border text-sidebar-foreground"
            />
          </div>

          {/* Participants */}
          <div className="space-y-2">
            <Label className="text-sidebar-foreground">Split Among *</Label>
            {participants.length === 0 ? (
              <p className="text-sm text-muted-foreground">No participants available. Add participants first.</p>
            ) : (
              <div className="space-y-2 max-h-[200px] overflow-y-auto pr-2">
                {participants.map((participant) => (
                  <div key={participant.id} className="flex items-center gap-2">
                    <Checkbox
                      id={`participant-${participant.id}`}
                      checked={selectedParticipants.includes(participant.id)}
                      onCheckedChange={() => toggleParticipant(participant.id)}
                      className="border-sidebar-border"
                    />
                    <Label
                      htmlFor={`participant-${participant.id}`}
                      className="text-sidebar-foreground font-normal cursor-pointer flex-1"
                    >
                      {participant.name}
                      {participant.id === currentUserId && (
                        <span className="text-xs text-primary ml-2">(You - Paid)</span>
                      )}
                    </Label>
                  </div>
                ))}
              </div>
            )}
            {errors.participants && <p className="text-xs text-red-400">{errors.participants}</p>}
          </div>

          {/* Split Preview */}
          {selectedParticipants.length > 0 && amount && Number.parseFloat(amount) > 0 && (
            <div className="p-3 rounded-lg bg-sidebar/50 border border-sidebar-border">
              <p className="text-xs text-muted-foreground mb-1">Split Amount:</p>
              <p className="text-sm text-sidebar-foreground">
                ₹{(Number.parseFloat(amount) / selectedParticipants.length).toFixed(2)} per person ({selectedParticipants.length}{" "}
                {selectedParticipants.length === 1 ? "person" : "people"})
              </p>
            </div>
          )}

          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              className="border-sidebar-border bg-transparent"
            >
              Cancel
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90" disabled={participants.length === 0}>
              Add Expense
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )

  return dialogContent
}
