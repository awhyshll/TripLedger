"use client"

import { useState } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { addTrip } from "@/lib/storage"
import type { Trip } from "@/lib/types"
import { toast } from "sonner"

interface CreateTripModalProps {
  onClose: () => void
  onSave?: (trip: Trip) => void
}

interface FormData {
  tripName: string
  destination: string
  startDate: string
  endDate: string
  budget: string
}

export default function CreateTripModal({ onClose, onSave }: CreateTripModalProps) {
  const [formData, setFormData] = useState<FormData>({
    tripName: "",
    destination: "",
    startDate: "",
    endDate: "",
    budget: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.tripName || !formData.startDate || !formData.endDate) {
      toast.error("Please fill in all required fields")
      return
    }

    // Determine status based on dates
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const start = new Date(formData.startDate)
    const end = new Date(formData.endDate)
    
    let status: "planned" | "ongoing" | "completed" = "planned"
    if (today >= start && today <= end) {
      status = "ongoing"
    } else if (today > end) {
      status = "completed"
    }

    const colors = ["#00ff88", "#00d4ff", "#8b5cf6", "#ec4899", "#f59e0b", "#06b6d4"]
    const randomColor = colors[Math.floor(Math.random() * colors.length)]

    const newTrip = addTrip({
      name: formData.tripName,
      destination: formData.destination || "Not specified",
      startDate: formData.startDate,
      endDate: formData.endDate,
      status,
      members: 0,
      totalExpenses: 0,
      budget: formData.budget ? parseFloat(formData.budget) : undefined,
      color: randomColor,
    })

    toast.success(`Trip "${formData.tripName}" created successfully!`)
    onSave?.(newTrip)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-card border border-border rounded-lg max-w-md w-full mx-4">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">Create New Trip</h2>
          <button onClick={onClose} className="p-1 hover:bg-secondary rounded-lg transition-colors">
            <X size={20} className="text-muted-foreground" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Trip Name <span className="text-destructive">*</span>
            </label>
            <input
              type="text"
              name="tripName"
              value={formData.tripName}
              onChange={handleChange}
              placeholder="e.g., Summer Vacation"
              required
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Destination</label>
            <input
              type="text"
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              placeholder="e.g., Paris, France"
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Start Date <span className="text-destructive">*</span>
              </label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                End Date <span className="text-destructive">*</span>
              </label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Budget (Optional)</label>
            <input
              type="number"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              placeholder="₹0.00"
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              onClick={onClose}
              className="flex-1 bg-secondary text-foreground hover:bg-secondary/80"
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
              Create Trip
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
