"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import DashboardStats from "@/components/dashboard/dashboard-stats"
import ExpenseChart from "@/components/dashboard/expense-chart"
import SettlementTable from "@/components/dashboard/settlement-table"
import CreateTripModal from "@/components/modals/create-trip-modal"
import CreateExpenseModal from "@/components/modals/create-expense-modal"

export default function Dashboard() {
  const [showCreateTrip, setShowCreateTrip] = useState<boolean>(false)
  const [showCreateExpense, setShowCreateExpense] = useState<boolean>(false)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Dashboard</h2>
          <p className="text-muted-foreground mt-2">Track all your group expenses at a glance</p>
        </div>
        <div className="flex gap-3">
          <Button
            onClick={() => setShowCreateTrip(true)}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Create Trip
          </Button>
          <Button
            onClick={() => setShowCreateExpense(true)}
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            Add Expense
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <DashboardStats />

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ExpenseChart />
        </div>
        <div>
          <Card className="bg-card border-border h-full">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                  <span className="text-muted-foreground">Active Trips</span>
                  <span className="text-xl font-bold text-primary">3</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                  <span className="text-muted-foreground">Total Members</span>
                  <span className="text-xl font-bold text-accent">12</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                  <span className="text-muted-foreground">Pending Settlements</span>
                  <span className="text-xl font-bold text-primary">5</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Settlement Preview */}
      <SettlementTable />

      {/* Modals */}
      {showCreateTrip && <CreateTripModal onClose={() => setShowCreateTrip(false)} />}
      {showCreateExpense && <CreateExpenseModal onClose={() => setShowCreateExpense(false)} />}
    </div>
  )
}
