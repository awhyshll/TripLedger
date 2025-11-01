"use client"

import { useState } from "react"
import { MainLayout } from "@/components/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { ArrowUpRight, ArrowDownLeft, Plus } from "lucide-react"

const payments = [
  {
    id: 1,
    from: "You",
    to: "Alice",
    amount: 180,
    date: "2024-02-12",
    reason: "Settled from Paris trip",
    status: "completed",
    type: "outgoing",
  },
  {
    id: 2,
    from: "Bob",
    to: "You",
    amount: 95,
    date: "2024-02-11",
    reason: "Partial payment for hotel",
    status: "pending",
    type: "incoming",
  },
  {
    id: 3,
    from: "You",
    to: "Charlie",
    amount: 165,
    date: "2024-02-10",
    reason: "Full settlement",
    status: "completed",
    type: "outgoing",
  },
  {
    id: 4,
    from: "Alice",
    to: "You",
    amount: 120,
    date: "2024-02-09",
    reason: "Transport reimbursement",
    status: "completed",
    type: "incoming",
  },
  {
    id: 5,
    from: "You",
    to: "Bob",
    amount: 50,
    date: "2024-02-08",
    reason: "Activities cost split",
    status: "pending",
    type: "outgoing",
  },
]

export default function PaymentsPage() {
  const [activeTab, setActiveTab] = useState("all")

  const filteredPayments =
    activeTab === "all"
      ? payments
      : activeTab === "incoming"
        ? payments.filter((p) => p.type === "incoming")
        : payments.filter((p) => p.type === "outgoing")

  const totalIncoming = payments.filter((p) => p.type === "incoming").reduce((sum, p) => sum + p.amount, 0)
  const totalOutgoing = payments.filter((p) => p.type === "outgoing").reduce((sum, p) => sum + p.amount, 0)

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-primary glow-primary">Payments</h1>
            <p className="text-muted-foreground mt-2">Manage payments between group members</p>
          </div>
          <Button className="gap-2 bg-primary hover:bg-primary/90">
            <Plus size={20} />
            Record Payment
          </Button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="bg-card border-sidebar-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm text-muted-foreground">Total Incoming</CardTitle>
                <ArrowDownLeft className="w-4 h-4 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary glow-primary">${totalIncoming.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {payments.filter((p) => p.type === "incoming").length} payments
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-sidebar-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm text-muted-foreground">Total Outgoing</CardTitle>
                <ArrowUpRight className="w-4 h-4 text-accent" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent glow-accent">${totalOutgoing.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {payments.filter((p) => p.type === "outgoing").length} payments
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Payments list */}
        <Card className="bg-card border-sidebar-border">
          <CardHeader>
            <CardTitle>Payment History</CardTitle>
            <CardDescription>All payments and transfers between members</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="bg-sidebar border border-sidebar-border">
                <TabsTrigger value="all">All Payments</TabsTrigger>
                <TabsTrigger value="incoming">Incoming</TabsTrigger>
                <TabsTrigger value="outgoing">Outgoing</TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab} className="mt-6 space-y-3">
                {filteredPayments.map((payment) => (
                  <div
                    key={payment.id}
                    className="flex items-center justify-between p-4 bg-sidebar rounded-lg border border-sidebar-border hover:border-primary/50 transition-colors"
                  >
                    <div className="flex items-start gap-4 flex-1">
                      {/* Avatar and direction icon */}
                      <div className="flex items-center justify-center w-10 h-10 bg-card rounded-lg">
                        {payment.type === "incoming" ? (
                          <ArrowDownLeft className="w-5 h-5 text-primary" />
                        ) : (
                          <ArrowUpRight className="w-5 h-5 text-accent" />
                        )}
                      </div>

                      {/* Payment info */}
                      <div className="flex-1">
                        <p className="font-medium text-sidebar-foreground">
                          {payment.type === "incoming" ? `${payment.from} → You` : `You → ${payment.to}`}
                        </p>
                        <p className="text-sm text-muted-foreground">{payment.reason}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(payment.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    {/* Amount and status */}
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className={`font-semibold ${payment.type === "incoming" ? "text-primary" : "text-accent"}`}>
                          {payment.type === "incoming" ? "+" : "-"}${payment.amount.toFixed(2)}
                        </p>
                      </div>
                      <Badge
                        variant="outline"
                        className={
                          payment.status === "completed"
                            ? "bg-primary/20 text-primary border-primary/50"
                            : "bg-accent/20 text-accent border-accent/50"
                        }
                      >
                        {payment.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
