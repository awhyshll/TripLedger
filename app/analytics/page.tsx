"use client"

import { useState, useMemo } from "react"
import { MainLayout } from "@/components/main-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExpenseAnalytics } from "@/components/analytics/expense-analytics"
import { BalanceSheet } from "@/components/analytics/balance-sheet"
import { Download, Calendar, TrendingUp, TrendingDown, ArrowUpRight } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

// Sample data with dates for monthly analysis
const mockExpenses = [
  { id: 1, description: "Hotel", category: "Accommodation", amount: 300, date: "2024-01-15", paidBy: "You" },
  { id: 2, description: "Restaurant", category: "Food", amount: 85.5, date: "2024-01-20", paidBy: "Alice" },
  { id: 3, description: "Museum", category: "Activities", amount: 120, date: "2024-02-05", paidBy: "Bob" },
  { id: 4, description: "Taxi", category: "Transport", amount: 45, date: "2024-02-10", paidBy: "You" },
  { id: 5, description: "Lunch", category: "Food", amount: 65, date: "2024-02-12", paidBy: "Charlie" },
  { id: 6, description: "Coffee", category: "Food", amount: 25.5, date: "2024-03-01", paidBy: "Alice" },
  { id: 7, description: "Hotel", category: "Accommodation", amount: 280, date: "2024-03-05", paidBy: "Bob" },
  { id: 8, description: "Concert", category: "Activities", amount: 150, date: "2024-03-08", paidBy: "You" },
]

export default function AnalyticsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState<string>("all")

  // Group expenses by month
  const monthlyData = useMemo(() => {
    const grouped = mockExpenses.reduce(
      (acc, exp) => {
        const month = new Date(exp.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })
        if (!acc[month]) {
          acc[month] = { month, total: 0, count: 0 }
        }
        acc[month].total += exp.amount
        acc[month].count += 1
        return acc
      },
      {} as Record<string, { month: string; total: number; count: number }>,
    )
    return Object.values(grouped).sort(
      (a, b) => new Date(a.month).getTime() - new Date(b.month).getTime(),
    )
  }, [])

  // Group expenses by category
  const categoryData = useMemo(() => {
    const grouped = mockExpenses.reduce(
      (acc, exp) => {
        if (!acc[exp.category]) {
          acc[exp.category] = { category: exp.category, amount: 0, count: 0 }
        }
        acc[exp.category].amount += exp.amount
        acc[exp.category].count += 1
        return acc
      },
      {} as Record<string, { category: string; amount: number; count: number }>,
    )
    return Object.values(grouped).sort((a, b) => b.amount - a.amount)
  }, [])

  // Calculate trends
  const currentMonthTotal = monthlyData[monthlyData.length - 1]?.total || 0
  const previousMonthTotal = monthlyData[monthlyData.length - 2]?.total || 0
  const trend = currentMonthTotal - previousMonthTotal
  const trendPercentage = previousMonthTotal > 0 ? ((trend / previousMonthTotal) * 100).toFixed(1) : "0"
  const handleExportCSV = () => {
    const csv = `Date,Description,Category,Amount,Member,Trip,Status\n2024-02-10,Hotel booking,Accommodation,300,You,Paris Weekend,Settled\n2024-02-10,Restaurant dinner,Food,85.5,Alice,Paris Weekend,Pending\n2024-02-11,Museum tickets,Activities,120,Bob,Paris Weekend,Pending`

    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `expenses-${new Date().toISOString().split("T")[0]}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleExportPDF = () => {
    alert("PDF export would be generated with all analytics and detailed reports")
  }

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-primary">Analytics</h1>
            <p className="text-muted-foreground mt-2">Detailed insights and reports on group expenses</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 border-sidebar-border bg-transparent" onClick={handleExportCSV}>
              <Download size={20} />
              Export CSV
            </Button>
            <Button variant="outline" className="gap-2 border-sidebar-border bg-transparent" onClick={handleExportPDF}>
              <Download size={20} />
              Export PDF
            </Button>
          </div>
        </div>

        {/* Balance sheet */}
        <BalanceSheet />

        {/* Monthly Trend Analysis */}
        <Card className="bg-card border-sidebar-border">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Monthly Spending Trend</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">Track your expenses over time</p>
              </div>
              <div className="flex items-center gap-2">
                {trend !== 0 && (
                  <div
                    className={`flex items-center gap-1 text-sm ${trend > 0 ? "text-chart-4" : "text-primary"}`}
                  >
                    {trend > 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                    {Math.abs(Number(trendPercentage))}% vs last month
                  </div>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--sidebar-border))" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--sidebar-border))",
                    borderRadius: "8px",
                  }}
                  formatter={(value: number) => [`₹${value.toFixed(2)}`, "Total"]}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="total"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--primary))", r: 4 }}
                  activeDot={{ r: 6 }}
                  name="Total Expenses"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Breakdown */}
        <Card className="bg-card border-sidebar-border">
          <CardHeader>
            <CardTitle>Spending by Category</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">See where your money goes</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--sidebar-border))" />
                <XAxis dataKey="category" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--sidebar-border))",
                    borderRadius: "8px",
                  }}
                  formatter={(value: number) => [`₹${value.toFixed(2)}`, "Amount"]}
                />
                <Legend />
                <Bar dataKey="amount" fill="hsl(var(--accent))" radius={[8, 8, 0, 0]} name="Total Spent" />
              </BarChart>
            </ResponsiveContainer>

            {/* Category details list */}
            <div className="mt-6 space-y-3">
              {categoryData.map((cat) => {
                const total = categoryData.reduce((sum, c) => sum + c.amount, 0)
                const percentage = ((cat.amount / total) * 100).toFixed(1)
                return (
                  <div key={cat.category} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-accent"></div>
                      <div>
                        <p className="font-medium text-foreground">{cat.category}</p>
                        <p className="text-xs text-muted-foreground">
                          {cat.count} transaction{cat.count > 1 ? "s" : ""}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-primary">₹{cat.amount.toFixed(2)}</p>
                      <p className="text-xs text-muted-foreground">{percentage}% of total</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Advanced charts */}
        <ExpenseAnalytics />

        {/* Summary stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-card border-sidebar-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground">Avg Expense</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">₹142.50</div>
              <p className="text-xs text-muted-foreground mt-1">Per transaction</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-sidebar-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground">Largest Expense</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-chart-2">₹300.00</div>
              <p className="text-xs text-muted-foreground mt-1">Hotel booking</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-sidebar-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground">Total Settled</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">₹740.00</div>
              <p className="text-xs text-muted-foreground mt-1">2 settlements</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-sidebar-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground">Active Period</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-chart-4 flex items-center gap-1">
                <Calendar size={20} />3 days
              </div>
              <p className="text-xs text-muted-foreground mt-1">Current trip</p>
            </CardContent>
          </Card>
        </div>

        {/* Export info */}
        <Card className="bg-accent/5 border-accent/50">
          <CardHeader>
            <CardTitle className="text-accent flex items-center gap-2">
              <Download size={20} />
              Export Options
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <p className="font-medium text-sidebar-foreground">CSV Export</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Download all expenses in CSV format for Excel or Google Sheets
                </p>
              </div>
              <div>
                <p className="font-medium text-sidebar-foreground">PDF Report</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Generate a comprehensive PDF report with charts, analysis, and settlement details
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
