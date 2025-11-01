"use client"

import { useState, useEffect } from "react"
import { MainLayout } from "@/components/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { MapPin, Calendar, Users, Plus, ChevronRight } from "lucide-react"
import Link from "next/link"
import CreateTripModal from "@/components/modals/create-trip-modal"
import { getStoredTrips } from "@/lib/storage"
import type { Trip } from "@/lib/types"

const sampleTrips: Trip[] = [
  {
    id: "1",
    name: "Paris Weekend",
    destination: "Paris, France",
    startDate: "2024-02-10",
    endDate: "2024-02-12",
    status: "ongoing",
    members: 4,
    totalExpenses: 1200,
    color: "#00ff88",
    createdAt: new Date("2024-01-15").toISOString(),
  },
  {
    id: "2",
    name: "Tokyo Adventure",
    destination: "Tokyo, Japan",
    startDate: "2024-03-15",
    endDate: "2024-03-25",
    status: "planned",
    members: 6,
    totalExpenses: 3450,
    color: "#00d4ff",
    createdAt: new Date("2024-01-20").toISOString(),
  },
  {
    id: "3",
    name: "Summer Road Trip",
    destination: "California Coast",
    startDate: "2024-06-01",
    endDate: "2024-06-14",
    status: "planned",
    members: 5,
    totalExpenses: 2100,
    color: "#8b5cf6",
    createdAt: new Date("2024-02-01").toISOString(),
  },
  {
    id: "4",
    name: "London Holiday",
    destination: "London, UK",
    startDate: "2023-12-20",
    endDate: "2023-12-27",
    status: "completed",
    members: 3,
    totalExpenses: 890,
    color: "#ec4899",
    createdAt: new Date("2023-11-15").toISOString(),
  },
]

export default function TripsPage() {
  const [trips, setTrips] = useState<Trip[]>([])
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)

  useEffect(() => {
    loadTrips()
  }, [])

  const loadTrips = () => {
    const storedTrips = getStoredTrips()
    // Merge with sample trips if no stored trips
    if (storedTrips.length === 0) {
      setTrips(sampleTrips)
    } else {
      setTrips(storedTrips)
    }
  }

  const handleTripCreated = () => {
    loadTrips()
    setShowCreateModal(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ongoing":
        return "bg-primary/20 text-primary border-primary/50"
      case "planned":
        return "bg-accent/20 text-accent border-accent/50"
      case "completed":
        return "bg-muted/20 text-muted-foreground border-muted/50"
      default:
        return "bg-secondary/20 text-secondary-foreground border-secondary/50"
    }
  }

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-primary">Trips</h1>
            <p className="text-muted-foreground mt-2">Manage your group travel experiences</p>
          </div>
          <Button className="gap-2 bg-primary hover:bg-primary/90" onClick={() => setShowCreateModal(true)}>
            <Plus size={20} />
            New Trip
          </Button>
        </div>

        {/* Trips grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trips.map((trip) => (
            <Link key={trip.id} href={`/trips/${trip.id}`}>
              <Card className="bg-card border-sidebar-border hover:border-primary/50 transition-colors cursor-pointer h-full">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg text-foreground">{trip.name}</CardTitle>
                      <CardDescription className="flex items-center gap-1 mt-1">
                        <MapPin size={14} />
                        {trip.destination}
                      </CardDescription>
                    </div>
                    <Badge variant="outline" className={getStatusColor(trip.status)}>
                      {trip.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Trip details */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar size={16} />
                      <span>
                        {new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users size={16} />
                      <span>{trip.members} members</span>
                    </div>
                  </div>

                  {/* Total expenses */}
                  <div className="pt-2 border-t border-sidebar-border">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Total Expenses:</span>
                      <span className="font-semibold text-primary">₹{trip.totalExpenses}</span>
                    </div>
                  </div>

                  {/* View details button */}
                  <Button variant="ghost" className="w-full justify-between text-accent hover:text-accent-foreground">
                    View Details
                    <ChevronRight size={16} />
                  </Button>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Trips table view */}
        <Card className="bg-card border-sidebar-border">
          <CardHeader>
            <CardTitle>All Trips</CardTitle>
            <CardDescription>Detailed view of all trips and their status</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-sidebar-border hover:bg-transparent">
                  <TableHead className="text-sidebar-foreground">Trip Name</TableHead>
                  <TableHead className="text-sidebar-foreground">Destination</TableHead>
                  <TableHead className="text-sidebar-foreground">Dates</TableHead>
                  <TableHead className="text-sidebar-foreground">Members</TableHead>
                  <TableHead className="text-sidebar-foreground">Total</TableHead>
                  <TableHead className="text-sidebar-foreground">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {trips.map((trip) => (
                  <TableRow key={trip.id} className="border-sidebar-border hover:bg-sidebar">
                    <TableCell className="font-medium text-sidebar-foreground">{trip.name}</TableCell>
                    <TableCell className="text-muted-foreground">{trip.destination}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-muted-foreground">{trip.members}</TableCell>
                    <TableCell className="font-semibold text-primary">₹{trip.totalExpenses}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getStatusColor(trip.status)}>
                        {trip.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Create Trip Modal */}
      {showCreateModal && (
        <CreateTripModal 
          onClose={() => setShowCreateModal(false)} 
          onSave={handleTripCreated}
        />
      )}
    </MainLayout>
  )
}
