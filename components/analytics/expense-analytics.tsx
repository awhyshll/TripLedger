"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer } from "recharts"

// Data for member spending comparison
const memberSpendingData = [
  { name: "You", personal: 850, shared: 320 },
  { name: "Alice", personal: 650, shared: 280 },
  { name: "Bob", personal: 420, shared: 150 },
  { name: "Charlie", personal: 380, shared: 190 },
]

// Data for spending trends
const trendData = [
  { week: "Week 1", expenses: 1200, members: 4 },
  { week: "Week 2", expenses: 1850, members: 5 },
  { week: "Week 3", expenses: 1400, members: 4 },
  { week: "Week 4", expenses: 2100, members: 6 },
]

export function ExpenseAnalytics() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Member spending comparison */}
      <Card className="bg-card border-sidebar-border">
        <CardHeader>
          <CardTitle>Spending by Member</CardTitle>
          <CardDescription>Personal vs shared expenses</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              personal: {
                label: "Personal",
                color: "hsl(var(--color-primary))",
              },
              shared: {
                label: "Shared",
                color: "hsl(var(--color-accent))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={memberSpendingData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-sidebar-border)" />
                <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend />
                <Bar dataKey="personal" fill="var(--color-primary)" />
                <Bar dataKey="shared" fill="var(--color-accent)" />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Spending trends */}
      <Card className="bg-card border-sidebar-border">
        <CardHeader>
          <CardTitle>Spending Trends</CardTitle>
          <CardDescription>Weekly expense patterns</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              expenses: {
                label: "Expenses",
                color: "hsl(var(--color-chart-3))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-sidebar-border)" />
                <XAxis dataKey="week" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend />
                <Bar dataKey="expenses" fill="var(--color-chart-3)" />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
