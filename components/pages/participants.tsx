"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { UserPlus, Trash2 } from "lucide-react"
import AddMemberModal from "@/components/modals/add-member-modal"

interface Participant {
  id: number
  name: string
  email: string
  totalSpent: number
  totalOwes: number
}

const participants: Participant[] = [
  { id: 1, name: "Alex Chen", email: "alex@example.com", totalSpent: 450.75, totalOwes: 125.5 },
  { id: 2, name: "Sarah Johnson", email: "sarah@example.com", totalSpent: 680.25, totalOwes: 0 },
  { id: 3, name: "Mike Wilson", email: "mike@example.com", totalSpent: 320.5, totalOwes: 95.25 },
  { id: 4, name: "Emma Davis", email: "emma@example.com", totalSpent: 1200.0, totalOwes: 0 },
  { id: 5, name: "John Smith", email: "john@example.com", totalSpent: 280.0, totalOwes: 50.75 },
]

export default function Participants() {
  const [showModal, setShowModal] = useState<boolean>(false)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Participants</h2>
          <p className="text-muted-foreground mt-2">Manage group members and their balances</p>
        </div>
        <Button
          onClick={() => setShowModal(true)}
          className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2"
        >
          <UserPlus size={18} />
          Add Member
        </Button>
      </div>

      <Card className="bg-card border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary">
                <th className="text-left py-4 px-6 text-muted-foreground text-sm font-semibold">Name</th>
                <th className="text-left py-4 px-6 text-muted-foreground text-sm font-semibold">Email</th>
                <th className="text-left py-4 px-6 text-muted-foreground text-sm font-semibold">Total Spent</th>
                <th className="text-left py-4 px-6 text-muted-foreground text-sm font-semibold">Balance</th>
                <th className="text-left py-4 px-6 text-muted-foreground text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {participants.map((participant) => (
                <tr key={participant.id} className="border-b border-border hover:bg-secondary/50 transition-colors">
                  <td className="py-4 px-6">
                    <p className="font-medium text-foreground">{participant.name}</p>
                  </td>
                  <td className="py-4 px-6 text-muted-foreground text-sm">{participant.email}</td>
                  <td className="py-4 px-6">
                    <span className="font-semibold text-primary">₹{participant.totalSpent.toFixed(2)}</span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      {participant.totalOwes > 0 ? (
                        <>
                          <span className="text-destructive font-semibold">-₹{participant.totalOwes.toFixed(2)}</span>
                          <span className="text-xs bg-destructive/20 text-destructive px-2 py-1 rounded">Owes</span>
                        </>
                      ) : (
                        <span className="text-primary text-sm">Settled</span>
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <button className="p-2 hover:bg-secondary rounded-lg text-destructive transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {showModal && <AddMemberModal onClose={() => setShowModal(false)} />}
    </div>
  )
}
