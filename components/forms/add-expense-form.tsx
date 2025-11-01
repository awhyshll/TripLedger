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
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"

interface AddExpenseFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit?: (data: ExpenseData) => void
}

export interface ExpenseData {
  description: string
  category: string
  amount: number
  trip: string
  members: string[]
  date: string
}

export function AddExpenseForm({ open, onOpenChange, onSubmit }: AddExpenseFormProps) {
  const [formData, setFormData] = useState<ExpenseData>({
    description: "",
    category: "Food",
    amount: 0,
    trip: "Paris Weekend",
    members: ["You"],
    date: new Date().toISOString().split("T")[0],
  })

  const members = ["You", "Alice", "Bob", "Charlie"]
  const categories = ["Accommodation", "Food", "Transport", "Activities", "Other"]
  const trips = ["Paris Weekend", "Tokyo Adventure", "Summer Road Trip"]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit?.(formData)
    setFormData({
      description: "",
      category: "Food",
      amount: 0,
      trip: "Paris Weekend",
      members: ["You"],
      date: new Date().toISOString().split("T")[0],
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border-sidebar-border max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-foreground">Add New Expense</DialogTitle>
          <DialogDescription>Record a new expense for your group trip</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-sidebar-foreground">
              Description
            </Label>
            <Input
              id="description"
              placeholder="e.g., Restaurant dinner"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="bg-sidebar border-sidebar-border text-sidebar-foreground"
              required
            />
          </div>

          {/* Amount and Category */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-sidebar-foreground">
                Amount ($)
              </Label>
              <Input
                id="amount"
                type="number"
                placeholder="0.00"
                step="0.01"
                min="0"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: Number.parseFloat(e.target.value) })}
                className="bg-sidebar border-sidebar-border text-sidebar-foreground"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category" className="text-sidebar-foreground">
                Category
              </Label>
              <Select value={formData.category} onValueChange={(val) => setFormData({ ...formData, category: val })}>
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

          {/* Trip and Date */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="trip" className="text-sidebar-foreground">
                Trip
              </Label>
              <Select value={formData.trip} onValueChange={(val) => setFormData({ ...formData, trip: val })}>
                <SelectTrigger className="bg-sidebar border-sidebar-border text-sidebar-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-sidebar-border">
                  {trips.map((trip) => (
                    <SelectItem key={trip} value={trip}>
                      {trip}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="date" className="text-sidebar-foreground">
                Date
              </Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="bg-sidebar border-sidebar-border text-sidebar-foreground"
                required
              />
            </div>
          </div>

          {/* Members */}
          <div className="space-y-2">
            <Label className="text-sidebar-foreground">Split Among</Label>
            <div className="space-y-2">
              {members.map((member) => (
                <div key={member} className="flex items-center gap-2">
                  <Checkbox
                    id={member}
                    checked={formData.members.includes(member)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setFormData({ ...formData, members: [...formData.members, member] })
                      } else {
                        setFormData({ ...formData, members: formData.members.filter((m) => m !== member) })
                      }
                    }}
                    className="border-sidebar-border"
                  />
                  <Label htmlFor={member} className="text-sidebar-foreground font-normal cursor-pointer">
                    {member}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-sidebar-border bg-transparent"
            >
              Cancel
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90">
              Add Expense
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
