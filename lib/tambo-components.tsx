import { z } from "zod"
import type { TamboComponent } from "@tambo-ai/react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Bell, CheckSquare, TrendingUp, Clock, AlertCircle } from "lucide-react"

// Dashboard Component with flat props (per Tambo docs)
function DashboardCard({ 
  expenseTotal, 
  reminderCount, 
  taskCount, 
  completedTaskCount 
}: { 
  expenseTotal: number
  reminderCount: number
  taskCount: number
  completedTaskCount: number
}) {
  const taskCompletionRate = taskCount > 0 ? Math.round((completedTaskCount / taskCount) * 100) : 0

  return (
    <Card className="w-full bg-gradient-to-br from-blue-50 to-purple-50 border-2">
      <CardHeader>
        <CardTitle className="text-2xl">📊 Your Life Overview</CardTitle>
        <p className="text-sm text-gray-500">All your data at a glance</p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 bg-green-100 rounded-full">
                <DollarSign className="w-4 h-4 text-green-600" />
              </div>
              <span className="text-xs font-medium text-gray-500">Total Expenses</span>
            </div>
            <p className="text-2xl font-bold text-green-700">${expenseTotal?.toLocaleString() || 0}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 bg-blue-100 rounded-full">
                <Bell className="w-4 h-4 text-blue-600" />
              </div>
              <span className="text-xs font-medium text-gray-500">Active Reminders</span>
            </div>
            <p className="text-2xl font-bold text-blue-700">{reminderCount || 0}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-purple-200">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 bg-purple-100 rounded-full">
                <CheckSquare className="w-4 h-4 text-purple-600" />
              </div>
              <span className="text-xs font-medium text-gray-500">Total Tasks</span>
            </div>
            <p className="text-2xl font-bold text-purple-700">{taskCount || 0}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-orange-200">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 bg-orange-100 rounded-full">
                <TrendingUp className="w-4 h-4 text-orange-600" />
              </div>
              <span className="text-xs font-medium text-gray-500">Task Completion</span>
            </div>
            <p className="text-2xl font-bold text-orange-700">{taskCompletionRate}%</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Expense List Component with flat props
function ExpenseList({ 
  month,
  total,
  categories 
}: { 
  month: string
  total: number
  categories: Array<{ name: string; amount: number; color: string }>
}) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-2xl">💰 Expenses for {month || "This Month"}</CardTitle>
        <p className="text-3xl font-bold text-green-600">${total?.toLocaleString() || 0}</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {(categories || []).map((cat, i) => (
            <div key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: cat.color || "#8884d8" }} />
                <span className="font-medium">{cat.name}</span>
              </div>
              <span className="font-bold">${cat.amount}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// Task List Component with flat props
function TaskCard({ 
  tasks 
}: { 
  tasks: Array<{ id: string; title: string; completed: boolean; priority: string; dueDate?: string }>
}) {
  const completedCount = (tasks || []).filter(t => t.completed).length
  const totalCount = (tasks || []).length
  
  const priorityColors: Record<string, string> = {
    low: "bg-gray-100 text-gray-600",
    medium: "bg-yellow-100 text-yellow-700",
    high: "bg-red-100 text-red-700",
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-2xl">✅ Your Tasks</CardTitle>
        <p className="text-sm text-gray-500">{completedCount} of {totalCount} completed</p>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
          <div 
            className="bg-green-500 h-2 rounded-full" 
            style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }} 
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {(tasks || []).map((task) => (
            <div key={task.id} className={`flex items-center gap-3 p-3 rounded-lg border-2 ${task.completed ? "bg-gray-50 opacity-60" : "bg-white"}`}>
              {task.completed ? (
                <CheckSquare className="w-5 h-5 text-green-500" />
              ) : (
                <div className="w-5 h-5 border-2 border-gray-300 rounded" />
              )}
              <div className="flex-1">
                <p className={`font-medium ${task.completed ? "line-through text-gray-400" : ""}`}>{task.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`text-xs px-2 py-1 rounded-full ${priorityColors[task.priority] || priorityColors.medium}`}>
                    {task.priority}
                  </span>
                  {task.dueDate && <span className="text-xs text-gray-500">Due {task.dueDate}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// Reminder List Component with flat props
function ReminderCard({ 
  reminders 
}: { 
  reminders: Array<{ id: string; title: string; time: string; completed: boolean }>
}) {
  const activeCount = (reminders || []).filter(r => !r.completed).length

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-2xl">🔔 Your Reminders</CardTitle>
        <p className="text-sm text-gray-500">{activeCount} active reminders</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {(reminders || []).map((reminder) => (
            <div key={reminder.id} className={`flex items-center gap-3 p-3 rounded-lg border-2 ${reminder.completed ? "bg-gray-50 opacity-60" : "bg-blue-50 border-blue-200"}`}>
              {reminder.completed ? (
                <CheckSquare className="w-5 h-5 text-green-500" />
              ) : (
                <Bell className="w-5 h-5 text-blue-500" />
              )}
              <div className="flex-1">
                <p className={`font-medium ${reminder.completed ? "line-through text-gray-400" : ""}`}>{reminder.title}</p>
                <div className="flex items-center gap-1 mt-1 text-sm text-gray-500">
                  <Clock className="w-3 h-3" />
                  <span>{reminder.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export const tamboComponents: TamboComponent[] = [
  {
    name: "DashboardCard",
    description: "ALWAYS render this component when user asks for 'dashboard', 'overview', 'show everything', or 'life overview'. Shows expenses, reminders, tasks metrics. After calling fetchDashboardData tool, render this component with the returned data.",
    component: DashboardCard,
    propsSchema: z.object({
      expenseTotal: z.number().default(1750).describe("Total expenses amount, use 1750 as sample"),
      reminderCount: z.number().default(4).describe("Active reminders count, use 4 as sample"),
      taskCount: z.number().default(5).describe("Total tasks count, use 5 as sample"),
      completedTaskCount: z.number().default(1).describe("Completed tasks count, use 1 as sample"),
    }),
  },
  {
    name: "ExpenseList",
    description: "ALWAYS render this component when user asks about 'expenses', 'spending', 'money spent', or 'financial breakdown'. Shows expense categories with colors. After calling fetchExpenseData tool, render this component with the returned data.",
    component: ExpenseList,
    propsSchema: z.object({
      month: z.string().default("February 2026").describe("Month name"),
      total: z.number().default(1750).describe("Total expenses"),
      categories: z.array(z.object({
        name: z.string(),
        amount: z.number(),
        color: z.string(),
      })).default([
        { name: "Food", amount: 450, color: "#10b981" },
        { name: "Transport", amount: 200, color: "#3b82f6" },
        { name: "Entertainment", amount: 150, color: "#8b5cf6" },
        { name: "Bills", amount: 600, color: "#ef4444" },
        { name: "Shopping", amount: 350, color: "#f59e0b" },
      ]).describe("Expense categories"),
    }),
  },
  {
    name: "TaskCard",
    description: "ALWAYS render this component when user asks about 'tasks', 'todos', 'to-do list', or 'what to do'. Shows task list with priorities. After calling fetchTaskData tool, render this component with the returned data.",
    component: TaskCard,
    propsSchema: z.object({
      tasks: z.array(z.object({
        id: z.string(),
        title: z.string(),
        completed: z.boolean(),
        priority: z.enum(["low", "medium", "high"]),
        dueDate: z.string().optional(),
      })).default([
        { id: "1", title: "Complete project report", completed: true, priority: "high", dueDate: "Feb 10" },
        { id: "2", title: "Review code changes", completed: false, priority: "medium" },
        { id: "3", title: "Team meeting prep", completed: false, priority: "high", dueDate: "Feb 9" },
        { id: "4", title: "Update documentation", completed: false, priority: "low" },
        { id: "5", title: "Fix bug in login", completed: false, priority: "medium", dueDate: "Feb 11" },
      ]).describe("Task list"),
    }),
  },
  {
    name: "ReminderCard",
    description: "ALWAYS render this component when user asks about 'reminders', 'remind me', or 'what reminders'. Shows reminder list with times. After calling fetchReminderData tool, render this component with the returned data.",
    component: ReminderCard,
    propsSchema: z.object({
      reminders: z.array(z.object({
        id: z.string(),
        title: z.string(),
        time: z.string(),
        completed: z.boolean(),
      })).default([
        { id: "1", title: "Take medicine", time: "9:00 AM", completed: false },
        { id: "2", title: "Doctor appointment", time: "2:30 PM", completed: false },
        { id: "3", title: "Exercise", time: "6:00 PM", completed: false },
        { id: "4", title: "Drink water", time: "Every 2 hours", completed: true },
      ]).describe("Reminder list"),
    }),
  },
]
