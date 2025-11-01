"use client"

import { useState } from "react"
import { MainLayout } from "@/components/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Filter, Download, Edit2, Trash2, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

const expenses = [
  {
    id: 1,
    description: "Hotel booking",
    category: "Accommodation",
    amount: 300,
    paid_by: "You",
    trip: "Paris Weekend",
    date: "2024-02-10",
    members: ["You", "Alice", "Bob"],
    status: "settled",
  },
  {
    id: 2,
    description: "Restaurant dinner",
    category: "Food",
    amount: 85.5,
    paid_by: "Alice",
    trip: "Paris Weekend",
    date: "2024-02-10",
    members: ["You", "Alice", "Bob", "Charlie"],
    status: "pending",
  },
  {
    id: 3,
    description: "Museum tickets",
    category: "Activities",
    amount: 120,
    paid_by: "Bob",
    trip: "Paris Weekend",
    date: "2024-02-11",
    members: ["You", "Alice", "Bob"],
    status: "pending",
  },
  {
    id: 4,
    description: "Taxi to airport",
    category: "Transport",
    amount: 45,
    paid_by: "You",
    trip: "Paris Weekend",
    date: "2024-02-12",
    members: ["You", "Alice"],
    status: "settled",
  },
  {
    id: 5,
    description: "Lunch",
    category: "Food",
    amount: 32.75,
    paid_by: "Charlie",
    trip: "Paris Weekend",
    date: "2024-02-11",
    members: ["You", "Alice", "Bob", "Charlie"],
    status: "pending",
  },
]

const categories = ["All", "Accommodation", "Food", "Activities", "Transport", "Other"]

export default function ExpensesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedStatus, setSelectedStatus] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredExpenses = expenses.filter((expense) => {
    const categoryMatch = selectedCategory === "All" || expense.category === selectedCategory
    const statusMatch = selectedStatus === "All" || expense.status === selectedStatus
    const searchMatch =
      searchTerm === "" ||
      expense.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expense.paid_by.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expense.trip.toLowerCase().includes(searchTerm.toLowerCase())
    return categoryMatch && statusMatch && searchMatch
  })

  const getStatusBadge = (status: string) => {
    return status === "settled"
      ? "bg-primary/20 text-primary border-primary/50"
      : "bg-accent/20 text-accent border-accent/50"
  }

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      Accommodation: "bg-chart-1/20 text-chart-1",
      Food: "bg-chart-2/20 text-chart-2",
      Activities: "bg-chart-3/20 text-chart-3",
      Transport: "bg-chart-4/20 text-chart-4",
      Other: "bg-chart-5/20 text-chart-5",
    }
    return colors[category] || "bg-muted/20 text-muted-foreground"
  }

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-primary">Expenses</h1>
            <p className="text-muted-foreground mt-2">Track and manage all group expenses</p>
          </div>
          <Button className="gap-2 bg-primary hover:bg-primary/90">
            <Plus size={20} />
            Add Expense
          </Button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-card border-sidebar-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground">Total Expenses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">
                ₹{expenses.reduce((sum, e) => sum + e.amount, 0).toFixed(2)}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-sidebar-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground">Pending</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">
                ₹
                {expenses
                  .filter((e) => e.status === "pending")
                  .reduce((sum, e) => sum + e.amount, 0)
                  .toFixed(2)}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-sidebar-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground">Settled</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-chart-1">
                ₹
                {expenses
                  .filter((e) => e.status === "settled")
                  .reduce((sum, e) => sum + e.amount, 0)
                  .toFixed(2)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and table */}
        <Card className="bg-card border-sidebar-border">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Expense List</CardTitle>
                <CardDescription>All expenses and their details</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="gap-1 border-sidebar-border bg-transparent">
                  <Filter size={16} />
                  Filter
                </Button>
                <Button variant="outline" size="sm" className="gap-1 border-sidebar-border bg-transparent">
                  <Download size={16} />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Search bar */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                <Input
                  type="text"
                  placeholder="Search expenses by description, payer, or trip..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-secondary border-sidebar-border"
                />
              </div>
            </div>

            {/* Category and status filters */}
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Category</p>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <Button
                      key={cat}
                      variant={selectedCategory === cat ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(cat)}
                      className={`${
                        selectedCategory === cat ? "bg-primary text-primary-foreground" : "border-sidebar-border"
                      }`}
                    >
                      {cat}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Status</p>
                <div className="flex gap-2">
                  {["All", "Pending", "Settled"].map((status) => (
                    <Button
                      key={status}
                      variant={selectedStatus === status ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedStatus(status)}
                      className={`${
                        selectedStatus === status ? "bg-primary text-primary-foreground" : "border-sidebar-border"
                      }`}
                    >
                      {status}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Expenses table */}
            <div className="mt-6 overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-sidebar-border hover:bg-transparent">
                    <TableHead className="text-sidebar-foreground">Description</TableHead>
                    <TableHead className="text-sidebar-foreground">Category</TableHead>
                    <TableHead className="text-sidebar-foreground">Amount</TableHead>
                    <TableHead className="text-sidebar-foreground">Paid By</TableHead>
                    <TableHead className="text-sidebar-foreground">Date</TableHead>
                    <TableHead className="text-sidebar-foreground">Status</TableHead>
                    <TableHead className="text-sidebar-foreground text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredExpenses.map((expense) => (
                    <TableRow key={expense.id} className="border-sidebar-border hover:bg-sidebar">
                      <TableCell className="font-medium text-sidebar-foreground">{expense.description}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getCategoryColor(expense.category)}>
                          {expense.category}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-semibold text-primary">₹{expense.amount.toFixed(2)}</TableCell>
                      <TableCell className="text-muted-foreground">{expense.paid_by}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {new Date(expense.date).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getStatusBadge(expense.status)}>
                          {expense.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" className="text-accent h-8 w-8">
                            <Edit2 size={16} />
                          </Button>
                          <Button variant="ghost" size="icon" className="text-chart-4 h-8 w-8">
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
