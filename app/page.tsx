"use client"

import { useState, useEffect, useMemo } from "react"
import { MainLayout } from "@/components/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { TrendingUp, Users, Wallet, Calendar, Plus, Receipt, Calculator, CreditCard, Download, Repeat, Trash2 } from "lucide-react"
import type { TripData, Participant, Expense, RecurringExpense } from "@/lib/types"
import { getStoredData, formatCurrency, saveData, clearData } from "@/lib/storage"
import { calculateBalances, calculateSettlements, getTotalExpenses } from "@/lib/calculations"
import { processRecurringExpenses } from "@/lib/recurring"
import { AddParticipantModal } from "@/components/modals/add-participant-modal"
import { AddExpenseModal } from "@/components/modals/add-expense-modal"
import { AddRecurringExpenseModal } from "@/components/modals/add-recurring-expense-modal"
import { toast } from "sonner"
import { useAuth } from "@/hooks/use-auth"

export default function DashboardPage() {
  const { isChecking } = useAuth()
  const [tripData, setTripData] = useState<TripData | null>(null)
  const [balances, setBalances] = useState<Record<string, number>>({})
  const [settlements, setSettlements] = useState<any[]>([])
  const [isParticipantModalOpen, setIsParticipantModalOpen] = useState(false)
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false)
  const [isRecurringModalOpen, setIsRecurringModalOpen] = useState(false)

  useEffect(() => {
    const data = getStoredData()

    // Process recurring expenses (auto-create due ones)
    const { updatedData, createdCount } = processRecurringExpenses(data)
    if (createdCount > 0) {
      saveData(updatedData)
      toast.success(`Created ${createdCount} recurring expense${createdCount > 1 ? "s" : ""}!`)
    }

    setTripData(updatedData)

    if (data.participants.length > 0) {
      const calculatedBalances = calculateBalances(data.participants, data.expenses, data.payments)
      const calculatedSettlements = calculateSettlements(data.participants, data.expenses, data.payments)
      setBalances(calculatedBalances)
      setSettlements(calculatedSettlements)
    }

    // Add global helper function for easy data clearing from console
    if (typeof window !== 'undefined') {
      (window as any).clearExpenseData = () => {
        clearData()
        window.location.reload()
      }
      console.log('💡 Tip: Run clearExpenseData() in console to reset all data')
    }
  }, [])

  const refreshData = () => {
    const data = getStoredData()

    // Process recurring expenses
    const { updatedData, createdCount } = processRecurringExpenses(data)
    if (createdCount > 0) {
      saveData(updatedData)
      toast.success(`Created ${createdCount} recurring expense${createdCount > 1 ? "s" : ""}!`)
    }

    setTripData(updatedData)

    if (data.participants.length > 0) {
      const calculatedBalances = calculateBalances(data.participants, data.expenses, data.payments)
      const calculatedSettlements = calculateSettlements(data.participants, data.expenses, data.payments)
      setBalances(calculatedBalances)
      setSettlements(calculatedSettlements)
    }
  }

  const handleAddParticipant = (participant: Participant) => {
    if (!tripData) return

    const updatedData = {
      ...tripData,
      participants: [...tripData.participants, participant],
    }

    saveData(updatedData)
    refreshData()
    toast.success(`${participant.name} added successfully!`)
  }

  const handleAddExpense = (expense: Expense) => {
    if (!tripData) return

    const updatedData = {
      ...tripData,
      expenses: [...tripData.expenses, expense],
    }

    saveData(updatedData)
    refreshData()
    toast.success(`Expense "${expense.description}" added successfully!`)
  }

  const handleAddRecurring = (recurring: RecurringExpense) => {
    if (!tripData) return

    const updatedData = {
      ...tripData,
      recurringExpenses: [...(tripData.recurringExpenses || []), recurring],
    }

    saveData(updatedData)
    refreshData()
    toast.success(`Recurring expense "${recurring.templateExpense.description}" created!`)
  }

  const handleExport = () => {
    if (!tripData) {
      toast.error("No data to export")
      return
    }

    // Create comprehensive CSV with sections
    const sections: string[] = []

    // Trip Summary Section
    sections.push("=== TRIP SUMMARY ===")
    sections.push(`Trip Name,${tripData.tripName}`)
    sections.push(`Currency,${tripData.currency}`)
    sections.push(`Total Participants,${tripData.participants.length}`)
    sections.push(`Total Expenses,${tripData.expenses.length}`)
    sections.push(`Total Amount,${formatCurrency(totalExpenses, tripData.currency)}`)
    sections.push(`Created Date,${new Date(tripData.createdAt).toLocaleDateString()}`)
    sections.push("")

    // Participants Balance Section
    sections.push("=== PARTICIPANT BALANCES ===")
    sections.push("Name,Email,Balance,Status")
    Object.entries(balances).forEach(([participantId, balance]) => {
      const participant = tripData.participants.find((p) => p.id === participantId)
      if (participant) {
        const status = balance > 0 ? "Gets Back" : balance < 0 ? "Owes" : "Settled"
        sections.push(
          `${participant.name},${participant.email || "N/A"},${formatCurrency(Math.abs(balance), tripData.currency)},${status}`,
        )
      }
    })
    sections.push("")

    // Settlements Section
    sections.push("=== RECOMMENDED SETTLEMENTS ===")
    sections.push("From,To,Amount")
    settlements.forEach((settlement) => {
      const from = getParticipantName(settlement.fromParticipantId)
      const to = getParticipantName(settlement.toParticipantId)
      sections.push(`${from},${to},${formatCurrency(settlement.amount, tripData.currency)}`)
    })
    sections.push("")

    // Expenses Section
    sections.push("=== ALL EXPENSES ===")
    sections.push("Date,Description,Category,Amount,Paid By,Split Type,Participants")
    tripData.expenses
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .forEach((expense) => {
        const paidBy = getParticipantName(expense.paidBy)
        const participantCount = expense.splits.length
        sections.push(
          `${expense.date},${expense.description},${expense.category || "Other"},${formatCurrency(expense.amount, tripData.currency)},${paidBy},${expense.splitType},${participantCount} people`,
        )
      })
    sections.push("")

    // Payments Section if any
    if (tripData.payments.length > 0) {
      sections.push("=== PAYMENTS MADE ===")
      sections.push("Date,From,To,Amount,Description")
      tripData.payments.forEach((payment) => {
        const from = getParticipantName(payment.fromParticipantId)
        const to = getParticipantName(payment.toParticipantId)
        sections.push(
          `${payment.date},${from},${to},${formatCurrency(payment.amount, tripData.currency)},${payment.description || "Settlement"}`,
        )
      })
      sections.push("")
    }

    // Category Summary Section
    const categoryTotals = new Map<string, number>()
    tripData.expenses.forEach((expense) => {
      const category = expense.category || "Other"
      categoryTotals.set(category, (categoryTotals.get(category) || 0) + expense.amount)
    })

    sections.push("=== EXPENSES BY CATEGORY ===")
    sections.push("Category,Total Amount,Percentage")
    Array.from(categoryTotals.entries())
      .sort((a, b) => b[1] - a[1])
      .forEach(([category, amount]) => {
        const percentage = ((amount / totalExpenses) * 100).toFixed(1)
        sections.push(`${category},${formatCurrency(amount, tripData.currency)},${percentage}%`)
      })

    const csv = sections.join("\n")

    // Download CSV
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${tripData.tripName.replace(/\s+/g, "-")}-export-${new Date().toISOString().split("T")[0]}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)

    toast.success("Complete export generated successfully!")
  }

  const getParticipantName = (id: string): string => {
    return tripData?.participants.find((p) => p.id === id)?.name || "Unknown"
  }

  const totalExpenses = tripData ? getTotalExpenses(tripData.expenses) : 0
  const participantCount = tripData?.participants.length || 0
  const expenseCount = tripData?.expenses.length || 0
  const paymentCount = tripData?.payments.length || 0

  // Calculate real chart data from tripData
  const expensesByCategory = useMemo(() => {
    if (!tripData || tripData.expenses.length === 0) {
      return []
    }

    const categoryMap = new Map<string, number>()
    tripData.expenses.forEach((expense) => {
      const category = expense.category || "Other"
      categoryMap.set(category, (categoryMap.get(category) || 0) + expense.amount)
    })

    // Define distinct, vibrant colors for each category
    const COLORS = ["#00ff88", "#00d4ff", "#8b5cf6", "#ec4899", "#f59e0b", "#06b6d4", "#10b981", "#f43f5e"]
    
    return Array.from(categoryMap.entries())
      .map(([name, value], index) => ({
        name,
        value,
        color: COLORS[index % COLORS.length],
      }))
      .sort((a, b) => b.value - a.value)
  }, [tripData])

  const dailyExpenses = useMemo(() => {
    if (!tripData || tripData.expenses.length === 0) {
      return []
    }

    const dailyMap = new Map<string, { amount: number; count: number }>()
    tripData.expenses.forEach((expense) => {
      const date = new Date(expense.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })
      const existing = dailyMap.get(date) || { amount: 0, count: 0 }
      dailyMap.set(date, {
        amount: existing.amount + expense.amount,
        count: existing.count + 1,
      })
    })

    return Array.from(dailyMap.entries())
      .map(([date, data]) => ({
        date,
        amount: data.amount,
        members: tripData.participants.length,
      }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(-7) // Last 7 days
  }, [tripData])

  const sampleTotal = expensesByCategory.reduce((sum, cat) => sum + cat.value, 0)
  const avgExpensePerDay = dailyExpenses.length > 0 ? (sampleTotal / dailyExpenses.length).toFixed(2) : "0.00"
  const activeTrips = 1
  const groupMembers = participantCount

  // Show loading or nothing while checking auth
  if (isChecking) {
    return null
  }

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Page header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-primary">Dashboard</h1>
            <p className="text-muted-foreground mt-2">{tripData?.tripName || "Group expense tracking and analytics"}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 border-sidebar-border bg-transparent hover:bg-primary/10 hover:text-primary hover:border-primary/50" onClick={handleExport}>
              <Download size={20} />
              Export
            </Button>
            <AddParticipantModal
              open={isParticipantModalOpen}
              onOpenChange={setIsParticipantModalOpen}
              onSave={handleAddParticipant}
              trigger={
                <Button variant="outline" className="gap-2 border-sidebar-border bg-transparent hover:bg-primary/10 hover:text-primary hover:border-primary/50">
                  <Plus size={20} />
                  Add Member
                </Button>
              }
            />
            <AddExpenseModal
              open={isExpenseModalOpen}
              onOpenChange={setIsExpenseModalOpen}
              onSave={handleAddExpense}
              participants={tripData?.participants || []}
              currentUserId={tripData?.participants[0]?.id || ""}
              trigger={
                <Button variant="outline" className="gap-2 border-sidebar-border bg-transparent hover:bg-primary/10 hover:text-primary hover:border-primary/50">
                  <Receipt size={20} />
                  Add Expense
                </Button>
              }
            />
            <Button
              variant="outline"
              className="gap-2 border-sidebar-border bg-transparent hover:bg-accent/10 hover:text-accent hover:border-accent/50"
              onClick={() => setIsRecurringModalOpen(true)}
            >
              <Repeat size={20} />
              Recurring
            </Button>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-card border-sidebar-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Expenses</CardTitle>
                <Wallet className="w-4 h-4 text-accent" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{tripData ? formatCurrency(totalExpenses, tripData.currency) : '₹0.00'}</div>
              <p className="text-xs text-muted-foreground mt-1">{expenseCount} transactions</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-sidebar-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">Daily Average</CardTitle>
                <TrendingUp className="w-4 h-4 text-chart-2" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">₹{avgExpensePerDay}</div>
              <p className="text-xs text-muted-foreground mt-1">Across {dailyExpenses.length} days</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-sidebar-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">Active Trips</CardTitle>
                <Calendar className="w-4 h-4 text-chart-3" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-chart-3">{activeTrips}</div>
              <p className="text-xs text-muted-foreground mt-1">2 planned, 1 ongoing</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-sidebar-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">Group Members</CardTitle>
                <Users className="w-4 h-4 text-chart-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-chart-4">{groupMembers}</div>
              <p className="text-xs text-muted-foreground mt-1">{settlements.length} pending settlements</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Daily expenses line chart */}
          <Card className="bg-card border-sidebar-border">
            <CardHeader>
              <CardTitle>Daily Expenses</CardTitle>
              <CardDescription>Expense trends over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  amount: {
                    label: "Amount (₹)",
                    color: "hsl(var(--color-primary))",
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={dailyExpenses}>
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
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Expenses by category pie chart */}
          <Card className="bg-card border-sidebar-border">
            <CardHeader>
              <CardTitle>Expenses by Category</CardTitle>
              <CardDescription>Breakdown of spending</CardDescription>
            </CardHeader>
            <CardContent>
              {expensesByCategory.length > 0 ? (
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={expensesByCategory}
                        cx="50%"
                        cy="50%"
                        labelLine={true}
                        label={(entry: any) => {
                          const { name, value } = entry
                          const total = expensesByCategory.reduce((sum, item) => sum + item.value, 0)
                          const percentage = ((value / total) * 100).toFixed(0)
                          return `${name} (${percentage}%)`
                        }}
                        outerRadius={100}
                        dataKey="value"
                      >
                        {expensesByCategory.map((entry, index) => {
                          const COLORS = ["#00ff88", "#00d4ff", "#8b5cf6", "#ec4899", "#f59e0b", "#06b6d4", "#10b981", "#f43f5e"];
                          return <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />;
                        })}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          background: "hsl(var(--card))",
                          border: "1px solid hsl(var(--sidebar-border))",
                          borderRadius: "8px",
                          color: "hsl(var(--foreground))",
                        }}
                        formatter={(value: number) => [
                          tripData ? formatCurrency(value, tripData.currency) : `₹${value.toFixed(2)}`,
                          "Amount"
                        ]}
                      />
                      <Legend 
                        wrapperStyle={{ color: "hsl(var(--foreground))" }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="h-[300px] flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <Receipt className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No expenses yet</p>
                    <p className="text-sm">Add expenses to see category breakdown</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Member balances and summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Member balances */}
          <Card className="bg-card border-sidebar-border">
            <CardHeader>
              <CardTitle>Member Balances</CardTitle>
              <CardDescription>Who owes or is owed money</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {tripData && Object.entries(balances).slice(0, 4).map(([participantId, balance]) => {
                  const participant = tripData.participants.find(p => p.id === participantId)
                  if (!participant) return null
                  return (
                    <div
                      key={participantId}
                      className="flex items-center justify-between p-3 bg-sidebar rounded-lg border border-sidebar-border"
                    >
                      <span className="font-medium text-sidebar-foreground">{participant.name}</span>
                      <span
                        className={`font-semibold ${balance > 0 ? "text-primary" : "text-chart-4"}`}
                      >
                        {balance > 0 ? "+" : ""}{formatCurrency(Math.abs(balance), tripData.currency || 'INR')}
                      </span>
                    </div>
                  )
                })}
                {participantCount === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No participants yet</p>
                    <p className="text-sm">Add people to start tracking</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recent activity */}
          <Card className="bg-card border-sidebar-border">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest transactions and updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { action: "You paid Alice", amount: "₹180.00", time: "2 hours ago", type: "payment" },
                  { action: "Bob added expense", amount: "₹45.50", time: "4 hours ago", type: "expense" },
                  { action: "New trip created", amount: "₹0.00", time: "1 day ago", type: "trip" },
                  { action: "Charlie settled", amount: "₹165.00", time: "2 days ago", type: "settlement" },
                ].map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-sidebar rounded-lg border border-sidebar-border"
                  >
                    <div className="flex-1">
                      <p className="text-sm font-medium text-sidebar-foreground">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                    <span className="text-sm font-semibold text-accent">{activity.amount}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Modals */}
        <AddRecurringExpenseModal
          isOpen={isRecurringModalOpen}
          onClose={() => setIsRecurringModalOpen(false)}
          onAdd={handleAddRecurring}
          participants={tripData?.participants || []}
        />
      </div>
    </MainLayout>
  )
}
