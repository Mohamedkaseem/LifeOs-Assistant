"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Briefcase, Heart, User } from "lucide-react"
import type { WeeklyPlannerData } from "@/lib/types"

interface WeeklyPlannerProps {
  data: WeeklyPlannerData["data"]
}

const eventTypeConfig = {
  work: { icon: Briefcase, color: "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-700" },
  health: { icon: Heart, color: "bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 border-red-300 dark:border-red-700" },
  personal: { icon: User, color: "bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 border-purple-300 dark:border-purple-700" },
}

export function WeeklyPlanner({ data }: WeeklyPlannerProps) {
  if (!data || !data.days) {
    return <Card className="w-full p-4">Loading weekly plan...</Card>
  }
  
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-2xl flex items-center gap-2">
          <Calendar className="w-6 h-6 text-primary" />
          Weekly Plan
        </CardTitle>
        <p className="text-sm text-muted-foreground">{data.week}</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data.days.map((day) => (
            <div key={day.date} className="border-l-4 border-primary pl-4">
              <div className="flex items-baseline gap-2 mb-2">
                <h3 className="font-semibold text-lg">{day.dayName}</h3>
                <span className="text-sm text-muted-foreground">
                  {new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </div>
              
              {day.events.length > 0 ? (
                <div className="space-y-2">
                  {day.events.map((event, idx) => {
                    const Icon = eventTypeConfig[event.type].icon
                    return (
                      <div
                        key={idx}
                        className={`flex items-center gap-3 p-3 rounded-lg border-2 ${eventTypeConfig[event.type].color}`}
                      >
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        <div className="flex-1">
                          <p className="font-medium text-sm">{event.title}</p>
                          <p className="text-xs opacity-75">{event.time}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground italic">No events scheduled</p>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
