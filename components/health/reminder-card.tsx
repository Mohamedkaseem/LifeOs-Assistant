"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Clock, Bell } from "lucide-react"
import type { ReminderCardData } from "@/lib/types"

interface ReminderCardProps {
  data: ReminderCardData["data"]
}

export function ReminderCard({ data }: ReminderCardProps) {
  if (!data) {
    return <Card className="w-full p-4">Loading reminder...</Card>
  }
  
  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl flex items-center gap-2">
            <Bell className="w-6 h-6 text-blue-500" />
            {data.title}
          </CardTitle>
          {data.confirmed && (
            <CheckCircle2 className="w-6 h-6 text-green-500" />
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
            <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <div>
              <p className="text-sm text-muted-foreground">Scheduled for</p>
              <p className="text-lg font-semibold">{data.time}</p>
            </div>
          </div>

          {data.description && (
            <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Details</p>
              <p className="text-base">{data.description}</p>
            </div>
          )}

          {data.confirmed ? (
            <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg border-2 border-green-200 dark:border-green-800">
              <div className="flex items-center gap-2 text-green-700 dark:text-green-300">
                <CheckCircle2 className="w-5 h-5" />
                <span className="font-medium">Reminder set successfully!</span>
              </div>
            </div>
          ) : (
            <div className="p-4 bg-yellow-50 dark:bg-yellow-950 rounded-lg border-2 border-yellow-200 dark:border-yellow-800">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                Reminder pending confirmation
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
