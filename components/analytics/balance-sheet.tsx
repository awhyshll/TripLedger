"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUpRight, ArrowDownLeft } from "lucide-react"

// Member balance data
const memberBalances = [
  { name: "You", balance: 245 },
  { name: "Alice", balance: -180 },
  { name: "Bob", balance: 95 },
  { name: "Charlie", balance: -160 },
]

export function BalanceSheet() {
  const positiveBalance = memberBalances.filter((m) => m.balance > 0)
  const negativeBalance = memberBalances.filter((m) => m.balance < 0)
  const netBalance = memberBalances.reduce((sum, m) => sum + m.balance, 0)

  return (
    <Card className="bg-card border-sidebar-border">
      <CardHeader>
        <CardTitle>Balance Summary</CardTitle>
        <CardDescription>Who owes or is owed money</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-sidebar rounded-lg border border-sidebar-border">
            <p className="text-sm text-muted-foreground mb-2">Total Owed To You</p>
            <p className="text-2xl font-bold text-primary">
              ₹{positiveBalance.reduce((sum, m) => sum + m.balance, 0).toFixed(2)}
            </p>
          </div>
          <div className="p-4 bg-sidebar rounded-lg border border-sidebar-border">
            <p className="text-sm text-muted-foreground mb-2">Total You Owe</p>
            <p className="text-2xl font-bold text-accent">
              ₹{Math.abs(negativeBalance.reduce((sum, m) => sum + m.balance, 0)).toFixed(2)}
            </p>
          </div>
          <div className="p-4 bg-sidebar rounded-lg border border-sidebar-border">
            <p className="text-sm text-muted-foreground mb-2">Net Balance</p>
            <p
              className={`text-2xl font-bold ${netBalance >= 0 ? "text-primary" : "text-accent"}`}
            >
              {netBalance >= 0 ? "+" : ""} ₹{netBalance.toFixed(2)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Owed to you */}
          <div>
            <h4 className="font-semibold text-sidebar-foreground mb-3 flex items-center gap-2">
              <ArrowDownLeft className="w-4 h-4 text-primary" />
              Money Owed to You
            </h4>
            <div className="space-y-2">
              {positiveBalance.map((member) => (
                <div
                  key={member.name}
                  className="flex items-center justify-between p-2 bg-sidebar rounded border border-sidebar-border"
                >
                  <span className="text-sm text-sidebar-foreground">{member.name}</span>
                  <span className="font-semibold text-primary">₹{member.balance.toFixed(2)}</span>
                </div>
              ))}
              {positiveBalance.length === 0 && <p className="text-sm text-muted-foreground">None</p>}
            </div>
          </div>

          {/* You owe */}
          <div>
            <h4 className="font-semibold text-sidebar-foreground mb-3 flex items-center gap-2">
              <ArrowUpRight className="w-4 h-4 text-accent" />
              Money You Owe
            </h4>
            <div className="space-y-2">
              {negativeBalance.map((member) => (
                <div
                  key={member.name}
                  className="flex items-center justify-between p-2 bg-sidebar rounded border border-sidebar-border"
                >
                  <span className="text-sm text-sidebar-foreground">{member.name}</span>
                  <span className="font-semibold text-accent">₹{Math.abs(member.balance).toFixed(2)}</span>
                </div>
              ))}
              {negativeBalance.length === 0 && <p className="text-sm text-muted-foreground">None</p>}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
