"use client"

import { Card } from "@/components/ui/card"
import { Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

interface ChartData {
  name: string
  value: number
  [key: string]: string | number
}

const chartData: ChartData[] = [
  { name: "Accommodation", value: 1200 },
  { name: "Food", value: 850 },
  { name: "Transport", value: 650 },
  { name: "Activities", value: 450 },
  { name: "Other", value: 135 },
]

const COLORS = ["#00ff88", "#00d4ff", "#8b5cf6", "#ec4899", "#f59e0b"]

export default function ExpenseChart() {
  return (
    <Card className="bg-card border-border">
      <div className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6">Expense Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: ₹${value}`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `₹${value}`} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
