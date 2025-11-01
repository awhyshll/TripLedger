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
import { Textarea } from "@/components/ui/textarea"

interface PaymentFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit?: (data: PaymentData) => void
}

export interface PaymentData {
  from: string
  to: string
  amount: number
  reason: string
  date: string
}

export function PaymentForm({ open, onOpenChange, onSubmit }: PaymentFormProps) {
  const [formData, setFormData] = useState<PaymentData>({
    from: "You",
    to: "Alice",
    amount: 0,
    reason: "",
    date: new Date().toISOString().split("T")[0],
  })

  const members = ["You", "Alice", "Bob", "Charlie", "Diana"]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit?.(formData)
    setFormData({
      from: "You",
      to: "Alice",
      amount: 0,
      reason: "",
      date: new Date().toISOString().split("T")[0],
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border-sidebar-border max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-foreground">Record Payment</DialogTitle>
          <DialogDescription>Record a payment or transfer between group members</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* From and To */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="from" className="text-sidebar-foreground">
                From
              </Label>
              <Select value={formData.from} onValueChange={(val) => setFormData({ ...formData, from: val })}>
                <SelectTrigger className="bg-sidebar border-sidebar-border text-sidebar-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-sidebar-border">
                  {members.map((member) => (
                    <SelectItem key={member} value={member}>
                      {member}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="to" className="text-sidebar-foreground">
                To
              </Label>
              <Select value={formData.to} onValueChange={(val) => setFormData({ ...formData, to: val })}>
                <SelectTrigger className="bg-sidebar border-sidebar-border text-sidebar-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-sidebar-border">
                  {members.map((member) => (
                    <SelectItem key={member} value={member}>
                      {member}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Amount and Date */}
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

          {/* Reason */}
          <div className="space-y-2">
            <Label htmlFor="reason" className="text-sidebar-foreground">
              Reason/Notes
            </Label>
            <Textarea
              id="reason"
              placeholder="e.g., Settlement for Paris trip..."
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
              className="bg-sidebar border-sidebar-border text-sidebar-foreground min-h-20"
            />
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
              Record Payment
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
