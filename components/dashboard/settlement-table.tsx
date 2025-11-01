"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Settlement {
  id: number
  from: string
  to: string
  amount: number
  status: "pending" | "completed"
}

const settlements: Settlement[] = [
  { id: 1, from: "Alex Chen", to: "Sarah Johnson", amount: 245.5, status: "pending" },
  { id: 2, from: "Mike Wilson", to: "Emma Davis", amount: 180.75, status: "pending" },
  { id: 3, from: "Lisa Anderson", to: "John Smith", amount: 92.3, status: "completed" },
  { id: 4, from: "Tom Brady", to: "Alex Chen", amount: 156.25, status: "pending" },
]

export default function SettlementTable() {
  return (
    <Card className="bg-card border-border">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Recent Settlements</h3>
          <Button variant="outline" className="text-primary border-primary hover:bg-secondary bg-transparent">
            View All
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-muted-foreground text-sm font-medium">From</th>
                <th className="text-left py-3 px-4 text-muted-foreground text-sm font-medium">To</th>
                <th className="text-left py-3 px-4 text-muted-foreground text-sm font-medium">Amount</th>
                <th className="text-left py-3 px-4 text-muted-foreground text-sm font-medium">Status</th>
                <th className="text-left py-3 px-4 text-muted-foreground text-sm font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {settlements.map((settlement) => (
                <tr key={settlement.id} className="border-b border-border hover:bg-secondary transition-colors">
                  <td className="py-3 px-4 text-foreground">{settlement.from}</td>
                  <td className="py-3 px-4 text-foreground">{settlement.to}</td>
                  <td className="py-3 px-4 text-primary font-semibold">₹{settlement.amount.toFixed(2)}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded ${
                        settlement.status === "completed" ? "bg-primary/20 text-primary" : "bg-accent/20 text-accent"
                      }`}
                    >
                      {settlement.status.charAt(0).toUpperCase() + settlement.status.slice(1)}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button className="text-primary hover:text-accent transition-colors text-sm font-medium">
                      Mark Paid
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Card>
  )
}
