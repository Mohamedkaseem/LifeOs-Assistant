"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Circle, AlertCircle, Trash2 } from "lucide-react"
import type { TaskListData } from "@/lib/types"

interface TaskListProps {
  data: TaskListData["data"]
  onDelete?: (taskId: string) => void
}

const priorityConfig = {
  low: { color: "text-gray-500", bg: "bg-gray-100 dark:bg-gray-800" },
  medium: { color: "text-yellow-600 dark:text-yellow-400", bg: "bg-yellow-100 dark:bg-yellow-900" },
  high: { color: "text-red-600 dark:text-red-400", bg: "bg-red-100 dark:bg-red-900" },
}

export function TaskList({ data, onDelete }: TaskListProps) {
  if (!data || !data.tasks) {
    return <Card className="w-full p-4">Loading tasks...</Card>
  }
  
  const completedCount = data.tasks.filter(t => t.completed).length
  const totalCount = data.tasks.length

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-2xl">Your Tasks</CardTitle>
        <p className="text-sm text-muted-foreground">
          {completedCount} of {totalCount} completed
        </p>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2">
          <div
            className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all"
            style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {data.tasks.map((task) => (
            <div
              key={task.id}
              className={`flex items-start gap-3 p-4 rounded-lg border-2 transition-all ${
                task.completed
                  ? "bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800 opacity-60"
                  : "bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-700"
              }`}
            >
              {task.completed ? (
                <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              ) : (
                <Circle className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
              )}
              
              <div className="flex-1">
                <p className={`font-medium ${task.completed ? "line-through text-muted-foreground" : ""}`}>
                  {task.title}
                </p>
                
                <div className="flex items-center gap-2 mt-2">
                  <span className={`text-xs px-2 py-1 rounded-full ${priorityConfig[task.priority].bg} ${priorityConfig[task.priority].color} font-medium`}>
                    {task.priority}
                  </span>
                  
                  {task.dueDate && !task.completed && (
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      Due {task.dueDate}
                    </span>
                  )}
                </div>
              </div>

              {onDelete && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onDelete(task.id)}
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
