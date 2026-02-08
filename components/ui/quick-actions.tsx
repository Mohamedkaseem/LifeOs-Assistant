"use client"

import { Button } from "@/components/ui/button"
import { Plus, DollarSign, Bell, CheckSquare, BarChart3 } from "lucide-react"

interface QuickActionsProps {
  onAction: (action: string) => void
}

export function QuickActions({ onAction }: QuickActionsProps) {
  const actions = [
    {
      id: "get my dashboard overview",
      label: "Dashboard",
      icon: BarChart3,
      color: "bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white",
    },
    {
      id: "add an expense of $50 for lunch",
      label: "Add Expense",
      icon: DollarSign,
      color: "bg-green-500 hover:bg-green-600 text-white",
    },
    {
      id: "add a reminder to call mom at 5pm",
      label: "Add Reminder",
      icon: Bell,
      color: "bg-blue-500 hover:bg-blue-600 text-white",
    },
    {
      id: "add a task to finish project with high priority",
      label: "Add Task",
      icon: CheckSquare,
      color: "bg-purple-500 hover:bg-purple-600 text-white",
    },
  ]

  return (
    <div className="flex flex-wrap gap-2">
      {actions.map((action) => {
        const Icon = action.icon
        return (
          <Button
            key={action.id}
            onClick={() => onAction(action.id)}
            className={action.color}
            size="sm"
          >
            <Icon className="w-4 h-4 mr-2" />
            {action.label}
          </Button>
        )
      })}
    </div>
  )
}
