"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Bell, CheckSquare, TrendingUp } from "lucide-react"

interface DashboardData {
  expenseTotal: number
  reminderCount: number
  taskCount: number
  completedTaskCount: number
}

interface DashboardProps {
  data: DashboardData
}

export function OverviewDashboard({ data }: DashboardProps) {
  const { 
    expenseTotal = 0, 
    reminderCount = 0, 
    taskCount = 0, 
    completedTaskCount = 0 
  } = data || {}
  const taskCompletionRate = taskCount > 0 ? Math.round((completedTaskCount / taskCount) * 100) : 0

  return (
    <Card className="w-full bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 border-2">
      <CardHeader>
        <CardTitle className="text-2xl">📊 Your Life Overview</CardTitle>
        <p className="text-sm text-muted-foreground">All your data at a glance</p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-gray-950 p-4 rounded-lg shadow-sm border-2 border-green-200 dark:border-green-800">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 bg-green-100 dark:bg-green-900 rounded-full">
                <DollarSign className="w-4 h-4 text-green-600 dark:text-green-400" />
              </div>
              <span className="text-xs font-medium text-muted-foreground">Total Expenses</span>
            </div>
            <p className="text-2xl font-bold text-green-700 dark:text-green-400">
              ${expenseTotal.toLocaleString()}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-950 p-4 rounded-lg shadow-sm border-2 border-blue-200 dark:border-blue-800">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-full">
                <Bell className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </div>
              <span className="text-xs font-medium text-muted-foreground">Active Reminders</span>
            </div>
            <p className="text-2xl font-bold text-blue-700 dark:text-blue-400">
              {reminderCount}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-950 p-4 rounded-lg shadow-sm border-2 border-purple-200 dark:border-purple-800">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-full">
                <CheckSquare className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              </div>
              <span className="text-xs font-medium text-muted-foreground">Total Tasks</span>
            </div>
            <p className="text-2xl font-bold text-purple-700 dark:text-purple-400">
              {taskCount}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-950 p-4 rounded-lg shadow-sm border-2 border-orange-200 dark:border-orange-800">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-full">
                <TrendingUp className="w-4 h-4 text-orange-600 dark:text-orange-400" />
              </div>
              <span className="text-xs font-medium text-muted-foreground">Task Completion</span>
            </div>
            <p className="text-2xl font-bold text-orange-700 dark:text-orange-400">
              {taskCompletionRate}%
            </p>
          </div>
        </div>

        <div className="mt-4 p-4 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-950 dark:to-purple-950 rounded-lg">
          <p className="text-sm font-medium text-center">
            💡 <span className="font-bold">Pro Tip:</span> Use voice input or quick action buttons to manage your life faster!
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
