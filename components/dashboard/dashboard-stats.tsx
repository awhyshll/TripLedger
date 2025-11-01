"use client"

import { DollarSign, TrendingUp, Users, Zap, type LucideIcon } from "lucide-react"
import { Card } from "@/components/ui/card"

interface Stat {
  label: string
  value: string
  change: string
  icon: LucideIcon
  color: string
}

export default function DashboardStats() {
  const stats: Stat[] = [
    {
      label: "Total Expenses",
      value: "₹4,285.50",
      change: "+12.5%",
      icon: DollarSign,
      color: "text-primary",
    },
    {
      label: "Average per Person",
      value: "₹357.13",
      change: "+2.3%",
      icon: TrendingUp,
      color: "text-accent",
    },
    {
      label: "Active Participants",
      value: "12",
      change: "+0%",
      icon: Users,
      color: "text-primary",
    },
    {
      label: "Pending Settlements",
      value: "5",
      change: "-3%",
      icon: Zap,
      color: "text-accent",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, idx) => {
        const Icon = stat.icon
        return (
          <Card key={idx} className="bg-card border-border">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-muted-foreground text-sm font-medium">{stat.label}</span>
                <Icon size={20} className={`${stat.color} opacity-80`} />
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className={`text-xs mt-2 ${stat.change.includes("+") ? "text-primary" : "text-destructive"}`}>
                    {stat.change}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
