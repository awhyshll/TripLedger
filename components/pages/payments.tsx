"use client"

import { Card } from "@/components/ui/card"
import { CreditCard, DollarSign, ArrowRight } from "lucide-react"

interface Payment {
  id: number
  from: string
  to: string
  amount: number
  date: string
  status: "paid" | "pending"
}

const payments: Payment[] = [
  { id: 1, from: "Alex Chen", to: "Emma Davis", amount: 125.5, date: "2024-07-20", status: "paid" },
  { id: 2, from: "Mike Wilson", to: "Sarah Johnson", amount: 95.25, date: "2024-07-21", status: "pending" },
  { id: 3, from: "John Smith", to: "Emma Davis", amount: 150.75, date: "2024-07-22", status: "pending" },
  { id: 4, from: "Sarah Johnson", to: "Alex Chen", amount: 60.0, date: "2024-07-23", status: "paid" },
]

export default function Payments() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Payments</h2>
        <p className="text-muted-foreground mt-2">View payment history and status</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card className="bg-card border-border">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground">Total Paid</h3>
              <CreditCard className="text-primary" size={24} />
            </div>
            <p className="text-3xl font-bold text-foreground">₹331.00</p>
            <p className="text-sm text-muted-foreground mt-2">2 payments completed</p>
          </div>
        </Card>
        <Card className="bg-card border-border">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground">Pending</h3>
              <DollarSign className="text-accent" size={24} />
            </div>
            <p className="text-3xl font-bold text-foreground">₹246.00</p>
            <p className="text-sm text-muted-foreground mt-2">2 payments awaiting</p>
          </div>
        </Card>
      </div>

      <Card className="bg-card border-border">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-6">Payment History</h3>
          <div className="space-y-4">
            {payments.map((payment) => (
              <div
                key={payment.id}
                className="flex items-center justify-between p-4 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-foreground">{payment.from}</span>
                    <ArrowRight size={16} className="text-muted-foreground" />
                    <span className="font-medium text-foreground">{payment.to}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{new Date(payment.date).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-lg font-bold text-primary">₹{payment.amount.toFixed(2)}</span>
                  <span
                    className={`px-3 py-1 rounded text-xs font-semibold ${
                      payment.status === "paid" ? "bg-primary/20 text-primary" : "bg-accent/20 text-accent"
                    }`}
                  >
                    {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}
