"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, CheckCircle, AlertCircle } from "lucide-react"

export default function Settlements() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Settlements</h2>
          <p className="text-muted-foreground mt-2">View and manage settlement calculations</p>
        </div>
        <div className="flex gap-3">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
            <Download size={18} />
            Export PDF
          </Button>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
            <Download size={18} />
            Export CSV
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-card border-border">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground">Total Owed</h3>
              <AlertCircle className="text-accent" size={24} />
            </div>
            <p className="text-3xl font-bold text-accent">₹246.00</p>
            <p className="text-sm text-muted-foreground mt-2">Across 2 settlements</p>
          </div>
        </Card>
        <Card className="bg-card border-border">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground">Resolved</h3>
              <CheckCircle className="text-primary" size={24} />
            </div>
            <p className="text-3xl font-bold text-primary">₹331.00</p>
            <p className="text-sm text-muted-foreground mt-2">2 settlements completed</p>
          </div>
        </Card>
      </div>

      <Card className="bg-card border-border">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-6">Settlement Summary</h3>
          <div className="space-y-4">
            <div className="p-4 bg-secondary rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-foreground">Alex Chen → Emma Davis</p>
                  <p className="text-sm text-muted-foreground">Summer Vacation 2024</p>
                </div>
                <span className="text-lg font-bold text-primary">₹125.50</span>
              </div>
              <Button size="sm" className="bg-primary/20 text-primary hover:bg-primary/30">
                Mark as Settled
              </Button>
            </div>

            <div className="p-4 bg-secondary rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-foreground">Mike Wilson → Sarah Johnson</p>
                  <p className="text-sm text-muted-foreground">Europe Tour</p>
                </div>
                <span className="text-lg font-bold text-accent">₹95.25</span>
              </div>
              <Button size="sm" className="bg-accent/20 text-accent hover:bg-accent/30">
                Remind
              </Button>
            </div>

            <div className="p-4 bg-secondary rounded-lg border border-primary">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-foreground">John Smith → Emma Davis</p>
                  <p className="text-sm text-muted-foreground">Weekend Getaway</p>
                </div>
                <span className="text-lg font-bold text-primary">₹150.75</span>
              </div>
              <Button size="sm" className="bg-primary/20 text-primary hover:bg-primary/30">
                Mark as Settled
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
