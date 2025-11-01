"use client"

import { Bell, Settings, LogOut, User } from "lucide-react"
import { useRouter } from "next/navigation"
import { clearAuthUser, getAuthUser } from "@/lib/storage"
import { toast } from "sonner"
import { useState, useEffect } from "react"

export default function Header() {
  const router = useRouter()
  const [userName, setUserName] = useState<string>("")

  useEffect(() => {
    const user = getAuthUser()
    if (user) {
      setUserName(user.name)
    }
  }, [])

  const handleLogout = () => {
    clearAuthUser()
    toast.success("Logged out successfully")
    router.push("/login")
  }

  return (
    <header className="border-b border-border bg-card h-16 flex items-center justify-between px-8">
      <div className="flex items-center gap-3">
        <div className="text-2xl font-bold">💰</div>
        <h1 className="text-lg font-semibold text-foreground">Group Expense Ledger</h1>
      </div>
      <div className="flex items-center gap-4">
        {userName && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-sidebar rounded-lg border border-sidebar-border">
            <User size={16} className="text-primary" />
            <span className="text-sm font-medium text-sidebar-foreground">{userName}</span>
          </div>
        )}
        <button className="p-2 hover:bg-secondary rounded-lg transition-colors" title="Notifications">
          <Bell size={20} className="text-muted-foreground" />
        </button>
        <button className="p-2 hover:bg-secondary rounded-lg transition-colors" title="Settings">
          <Settings size={20} className="text-muted-foreground" />
        </button>
        <button 
          className="p-2 hover:bg-destructive/10 rounded-lg transition-colors group" 
          onClick={handleLogout}
          title="Logout"
        >
          <LogOut size={20} className="text-muted-foreground group-hover:text-destructive" />
        </button>
      </div>
    </header>
  )
}
