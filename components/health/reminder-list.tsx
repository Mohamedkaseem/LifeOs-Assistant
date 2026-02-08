"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Circle, Clock, Trash2 } from "lucide-react"
import type { ReminderListData } from "@/lib/types"

interface ReminderListProps {
  data: ReminderListData["data"]
  onDelete?: (reminderId: string) => void
}

export function ReminderList({ data, onDelete }: ReminderListProps) {
  if (!data || !data.reminders) {
    return <Card className="w-full p-4">Loading reminders...</Card>
  }
  
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-2xl">Your Reminders</CardTitle>
        <p className="text-sm text-muted-foreground">
          {data.reminders.filter(r => !r.completed).length} active reminders
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {data.reminders.map((reminder) => (
            <div
              key={reminder.id}
              className={`flex items-center gap-3 p-4 rounded-lg border-2 transition-all ${
                reminder.completed
                  ? "bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800 opacity-60"
                  : "bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800"
              }`}
            >
              {reminder.completed ? (
                <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
              ) : (
                <Circle className="w-5 h-5 text-blue-500 flex-shrink-0" />
              )}
              
              <div className="flex-1">
                <p className={`font-medium ${reminder.completed ? "line-through" : ""}`}>
                  {reminder.title}
                </p>
                <div className="flex items-center gap-1 mt-1 text-sm text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span>{reminder.time}</span>
                </div>
              </div>

              {onDelete && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onDelete(reminder.id)}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
