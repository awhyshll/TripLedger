"use client"

import { MainLayout } from "@/components/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { MapPin, Calendar, Users, DollarSign, ArrowLeft } from "lucide-react"
import Link from "next/link"

// Sample trip data
const tripDetail = {
  id: 1,
  name: "Paris Weekend",
  destination: "Paris, France",
  description: "An amazing weekend trip to the City of Light with friends",
  startDate: "2024-02-10",
  endDate: "2024-02-12",
  status: "ongoing",
  members: ["You", "Alice", "Bob", "Charlie"],
  totalExpenses: 1200,
  expenses: [
    { date: "Feb 10", amount: 320 },
    { date: "Feb 11", amount: 520 },
    { date: "Feb 12", amount: 360 },
  ],
  expenses_detail: [
    { category: "Hotel", amount: 600, paid_by: "You" },
    { category: "Food", amount: 350, paid_by: "Alice" },
    { category: "Activities", amount: 200, paid_by: "Bob" },
    { category: "Transport", amount: 50, paid_by: "You" },
  ],
}

export default function TripDetailPage({ params }: { params: { id: string } }) {
  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header with back button */}
        <div className="flex items-center gap-4">
          <Link href="/trips">
            <Button variant="ghost" size="icon" className="text-accent">
              <ArrowLeft size={20} />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-primary glow-primary">{tripDetail.name}</h1>
            <p className="text-muted-foreground mt-1">{tripDetail.description}</p>
          </div>
        </div>

        {/* Trip info grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-card border-sidebar-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
                <MapPin size={16} />
                Location
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-semibold text-foreground">{tripDetail.destination}</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-sidebar-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
                <Calendar size={16} />
                Duration
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-semibold text-foreground">
                {new Date(tripDetail.startDate).toLocaleDateString()} -{" "}
                {new Date(tripDetail.endDate).toLocaleDateString()}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-sidebar-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
                <Users size={16} />
                Members
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-semibold text-foreground">{tripDetail.members.length}</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-sidebar-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
                <DollarSign size={16} />
                Total
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-semibold text-primary glow-primary">${tripDetail.totalExpenses}</p>
            </CardContent>
          </Card>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Expenses trend */}
            <Card className="bg-card border-sidebar-border">
              <CardHeader>
                <CardTitle>Daily Expenses</CardTitle>
                <CardDescription>Spending pattern during the trip</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    amount: {
                      label: "Expenses ($)",
                      color: "hsl(var(--color-primary))",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={tripDetail.expenses}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-sidebar-border)" />
                      <XAxis dataKey="date" stroke="var(--color-muted-foreground)" />
                      <YAxis stroke="var(--color-muted-foreground)" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="amount"
                        stroke="var(--color-primary)"
                        strokeWidth={2}
                        dot={{ fill: "var(--color-primary)", r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Expense breakdown */}
            <Card className="bg-card border-sidebar-border">
              <CardHeader>
                <CardTitle>Expense Breakdown</CardTitle>
                <CardDescription>Categorized expenses for this trip</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {tripDetail.expenses_detail.map((expense, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-sidebar rounded-lg border border-sidebar-border"
                    >
                      <div className="flex-1">
                        <p className="font-medium text-sidebar-foreground">{expense.category}</p>
                        <p className="text-xs text-muted-foreground">Paid by {expense.paid_by}</p>
                      </div>
                      <span className="font-semibold text-accent">${expense.amount}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Status */}
            <Card className="bg-card border-sidebar-border">
              <CardHeader>
                <CardTitle className="text-sm">Trip Status</CardTitle>
              </CardHeader>
              <CardContent>
                <Badge
                  variant="outline"
                  className={`
                    ${tripDetail.status === "ongoing" ? "bg-primary/20 text-primary border-primary/50" : ""}
                    ${tripDetail.status === "planned" ? "bg-accent/20 text-accent border-accent/50" : ""}
                    ${tripDetail.status === "completed" ? "bg-muted/20 text-muted-foreground border-muted/50" : ""}
                  `}
                >
                  {tripDetail.status.charAt(0).toUpperCase() + tripDetail.status.slice(1)}
                </Badge>
              </CardContent>
            </Card>

            {/* Members */}
            <Card className="bg-card border-sidebar-border">
              <CardHeader>
                <CardTitle className="text-sm">Trip Members</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {tripDetail.members.map((member) => (
                    <div
                      key={member}
                      className="flex items-center justify-between p-2 bg-sidebar rounded border border-sidebar-border"
                    >
                      <span className="text-sm text-sidebar-foreground">{member}</span>
                      <div className="w-2 h-2 bg-primary rounded-full" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card className="bg-card border-sidebar-border">
              <CardHeader>
                <CardTitle className="text-sm">Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button
                  variant="outline"
                  className="w-full text-accent border-accent/50 hover:bg-accent/10 bg-transparent"
                >
                  Edit Trip
                </Button>
                <Button
                  variant="outline"
                  className="w-full text-chart-4 border-chart-4/50 hover:bg-chart-4/10 bg-transparent"
                >
                  Export Data
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
