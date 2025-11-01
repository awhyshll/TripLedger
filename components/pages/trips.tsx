"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Users, Calendar, Trash2 } from "lucide-react"
import CreateTripModal from "@/components/modals/create-trip-modal"

interface Trip {
  id: number
  name: string
  code: string
  members: number
  startDate: string
  endDate: string
  totalExpense: number
}

const trips: Trip[] = [
  {
    id: 1,
    name: "Summer Vacation 2024",
    code: "SUM2024",
    members: 5,
    startDate: "2024-07-15",
    endDate: "2024-07-22",
    totalExpense: 2450.75,
  },
  {
    id: 2,
    name: "Weekend Getaway",
    code: "WKND2024",
    members: 4,
    startDate: "2024-08-10",
    endDate: "2024-08-12",
    totalExpense: 680.5,
  },
  {
    id: 3,
    name: "Europe Tour",
    code: "EUR2024",
    members: 6,
    startDate: "2024-09-01",
    endDate: "2024-09-15",
    totalExpense: 5420.25,
  },
]

export default function Trips() {
  const [showModal, setShowModal] = useState<boolean>(false)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Trips</h2>
          <p className="text-muted-foreground mt-2">Manage and track all your group trips</p>
        </div>
        <Button onClick={() => setShowModal(true)} className="bg-primary text-primary-foreground hover:bg-primary/90">
          Create New Trip
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trips.map((trip) => (
          <Card key={trip.id} className="bg-card border-border overflow-hidden hover:border-primary transition-colors">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{trip.name}</h3>
                  <p className="text-sm text-muted-foreground font-mono">Code: {trip.code}</p>
                </div>
                <button className="p-2 hover:bg-secondary rounded-lg text-destructive">
                  <Trash2 size={18} />
                </button>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Users size={16} />
                  <span>{trip.members} participants</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Calendar size={16} />
                  <span>
                    {new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-primary font-semibold">
                  <MapPin size={16} />
                  <span>₹{trip.totalExpense.toFixed(2)}</span>
                </div>
              </div>

              <button className="w-full py-2 bg-secondary hover:bg-secondary/80 text-foreground rounded-lg transition-colors">
                View Details
              </button>
            </div>
          </Card>
        ))}
      </div>

      {showModal && <CreateTripModal onClose={() => setShowModal(false)} />}
    </div>
  )
}
