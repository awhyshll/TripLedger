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
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"

interface AddTripFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit?: (data: TripData) => void
}

export interface TripData {
  name: string
  destination: string
  description: string
  startDate: string
  endDate: string
  members: string[]
}

export function AddTripForm({ open, onOpenChange, onSubmit }: AddTripFormProps) {
  const [formData, setFormData] = useState<TripData>({
    name: "",
    destination: "",
    description: "",
    startDate: "",
    endDate: "",
    members: ["You"],
  })

  const availableMembers = ["You", "Alice", "Bob", "Charlie", "Diana"]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit?.(formData)
    setFormData({
      name: "",
      destination: "",
      description: "",
      startDate: "",
      endDate: "",
      members: ["You"],
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border-sidebar-border max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-foreground">Create New Trip</DialogTitle>
          <DialogDescription>Plan a new group travel adventure</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 max-h-[60vh] overflow-y-auto">
          {/* Trip name */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sidebar-foreground">
              Trip Name
            </Label>
            <Input
              id="name"
              placeholder="e.g., Summer Vacation 2024"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="bg-sidebar border-sidebar-border text-sidebar-foreground"
              required
            />
          </div>

          {/* Destination */}
          <div className="space-y-2">
            <Label htmlFor="destination" className="text-sidebar-foreground">
              Destination
            </Label>
            <Input
              id="destination"
              placeholder="e.g., Tokyo, Japan"
              value={formData.destination}
              onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
              className="bg-sidebar border-sidebar-border text-sidebar-foreground"
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-sidebar-foreground">
              Description
            </Label>
            <Textarea
              id="description"
              placeholder="Add details about your trip..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="bg-sidebar border-sidebar-border text-sidebar-foreground min-h-20"
            />
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startDate" className="text-sidebar-foreground">
                Start Date
              </Label>
              <Input
                id="startDate"
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                className="bg-sidebar border-sidebar-border text-sidebar-foreground"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate" className="text-sidebar-foreground">
                End Date
              </Label>
              <Input
                id="endDate"
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                className="bg-sidebar border-sidebar-border text-sidebar-foreground"
                required
              />
            </div>
          </div>

          {/* Members */}
          <div className="space-y-2">
            <Label className="text-sidebar-foreground">Add Members</Label>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {availableMembers.map((member) => (
                <div key={member} className="flex items-center gap-2">
                  <Checkbox
                    id={`member-${member}`}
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
                  <Label htmlFor={`member-${member}`} className="text-sidebar-foreground font-normal cursor-pointer">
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
              Create Trip
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
