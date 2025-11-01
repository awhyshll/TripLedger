"use client"

import { useState } from "react"
import { MainLayout } from "@/components/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, CheckCircle2, Clock, AlertCircle, Plus, Check } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { toast } from "sonner"

const settlements = [
  {
    id: 1,
    from: "You",
    to: "Alice",
    amount: 180,
    date: "2024-02-12",
    trip: "Paris Weekend",
    status: "settled",
    reason: "You paid $320 hotel (split 2 ways: You $160, Alice $160, but paid $320 total)",
  },
  {
    id: 2,
    from: "Bob",
    to: "You",
    amount: 95,
    date: "2024-02-11",
    trip: "Paris Weekend",
    status: "pending",
    reason: "Bob's share of expenses",
  },
  {
    id: 3,
    from: "You",
    to: "Charlie",
    amount: 165,
    date: "2024-02-10",
    trip: "Paris Weekend",
    status: "settled",
    reason: "Final settlement for Paris trip",
  },
  {
    id: 4,
    from: "Alice",
    to: "You",
    amount: 120,
    date: "2024-02-09",
    trip: "Paris Weekend",
    status: "settled",
    reason: "Alice paid for activities and is reimbursing",
  },
]

export default function SettlementsPage() {
  const [settlementsData, setSettlementsData] = useState(settlements)

  const pendingSettlements = settlementsData.filter((s) => s.status === "pending")
  const settledCount = settlementsData.filter((s) => s.status === "settled").length
  const totalSettled = settlementsData.filter((s) => s.status === "settled").reduce((sum, s) => sum + s.amount, 0)

  const handleSettleOne = (settlementId: number) => {
    setSettlementsData((prev) =>
      prev.map((s) => (s.id === settlementId ? { ...s, status: "settled" as const } : s)),
    )
    toast.success("Settlement marked as complete!")
  }

  const handleSettleAll = () => {
    const pendingCount = pendingSettlements.length
    const totalAmount = pendingSettlements.reduce((sum, s) => sum + s.amount, 0)

    setSettlementsData((prev) => prev.map((s) => (s.status === "pending" ? { ...s, status: "settled" as const } : s)))

    toast.success(`Settled ${pendingCount} payment${pendingCount > 1 ? "s" : ""} totaling ₹${totalAmount.toFixed(2)}!`)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "settled":
        return <CheckCircle2 className="w-5 h-5 text-primary" />
      case "pending":
        return <Clock className="w-5 h-5 text-accent" />
      default:
        return <AlertCircle className="w-5 h-5 text-chart-4" />
    }
  }

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-primary">Settlements</h1>
            <p className="text-muted-foreground mt-2">Resolve debts and finalize group expense splits</p>
          </div>
          <Button className="gap-2 bg-primary hover:bg-primary/90">
            <Plus size={20} />
            New Settlement
          </Button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-card border-sidebar-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground">Total Settled</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">₹{totalSettled.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground mt-1">{settledCount} settlements completed</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-sidebar-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground">Pending</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">
                ₹{pendingSettlements.reduce((sum, s) => sum + s.amount, 0).toFixed(2)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">{pendingSettlements.length} pending settlements</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-sidebar-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground">Completion Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-chart-3">
                {Math.round((settledCount / settlementsData.length) * 100)}%
              </div>
              <p className="text-xs text-muted-foreground mt-1">Of all settlements</p>
            </CardContent>
          </Card>
        </div>

        {/* Pending settlements */}
        {pendingSettlements.length > 0 && (
          <Card className="bg-card border-sidebar-border border-accent/50 bg-accent/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-accent" />
                Pending Settlements
              </CardTitle>
              <CardDescription>Action required to complete these settlements</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {/* Settle All button */}
              {pendingSettlements.length > 1 && (
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="default" className="w-full bg-accent hover:bg-accent/90 gap-2">
                      <Check size={18} />
                      Settle All Pending ({pendingSettlements.length} payments - ₹
                      {pendingSettlements.reduce((sum, s) => sum + s.amount, 0).toFixed(2)})
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent className="bg-card border-sidebar-border">
                    <AlertDialogHeader>
                      <AlertDialogTitle className="text-foreground">Settle All Pending Payments?</AlertDialogTitle>
                      <AlertDialogDescription className="text-muted-foreground">
                        This will mark all {pendingSettlements.length} pending settlements as complete. Total amount: ₹
                        {pendingSettlements.reduce((sum, s) => sum + s.amount, 0).toFixed(2)}
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel className="border-sidebar-border">Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={handleSettleAll} className="bg-accent hover:bg-accent/90">
                        Settle All
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              )}

              {pendingSettlements.map((settlement) => (
                <div
                  key={settlement.id}
                  className="flex items-center justify-between p-4 bg-sidebar rounded-lg border border-sidebar-border"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div className="flex items-center gap-2 flex-1">
                      <span className="font-medium text-sidebar-foreground">{settlement.from}</span>
                      <ArrowRight className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium text-sidebar-foreground">{settlement.to}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-accent">₹{settlement.amount.toFixed(2)}</p>
                      <p className="text-xs text-muted-foreground">{settlement.trip}</p>
                    </div>
                  </div>
                  <Button variant="default" size="sm" className="ml-4" onClick={() => handleSettleOne(settlement.id)}>
                    Mark as Settled
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* All settlements */}
        <Card className="bg-card border-sidebar-border">
          <CardHeader>
            <CardTitle>Settlement History</CardTitle>
            <CardDescription>Complete history of all settlements</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {settlementsData.map((settlement) => (
                <div
                  key={settlement.id}
                  className="flex items-center justify-between p-4 bg-sidebar rounded-lg border border-sidebar-border hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-start gap-4 flex-1">
                    {/* Status icon */}
                    <div className="pt-0.5">{getStatusIcon(settlement.status)}</div>

                    {/* Settlement details */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sidebar-foreground">{settlement.from}</span>
                        <ArrowRight className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium text-sidebar-foreground">{settlement.to}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{settlement.reason}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {settlement.trip} • {new Date(settlement.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {/* Amount and status */}
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-semibold text-primary">₹{settlement.amount.toFixed(2)}</p>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        settlement.status === "settled"
                          ? "bg-primary/20 text-primary border-primary/50"
                          : "bg-accent/20 text-accent border-accent/50"
                      }
                    >
                      {settlement.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
