import { mockExpenseData, mockReminderListData, mockTaskListData } from "./mock-data"

export interface Expense {
  category: string
  amount: number
  description?: string
  color: string
}

export interface Reminder {
  id: string
  title: string
  time: string
  completed: boolean
}

export interface Task {
  id: string
  title: string
  completed: boolean
  priority: "low" | "medium" | "high"
  dueDate?: string
}

const CATEGORY_COLORS: Record<string, string> = {
  Food: "#10b981",
  Transport: "#3b82f6",
  Entertainment: "#8b5cf6",
  Bills: "#ef4444",
  Shopping: "#f59e0b",
  Health: "#ec4899",
  Other: "#6b7280",
}

class DataStore {
  private expenses: Expense[] = mockExpenseData.data.categories.map(cat => ({
    category: cat.name,
    amount: cat.amount,
    color: cat.color,
  }))

  private reminders: Reminder[] = mockReminderListData.data.reminders

  private tasks: Task[] = mockTaskListData.data.tasks

  addExpense(expense: { category: string; amount: number; description?: string }) {
    const color = CATEGORY_COLORS[expense.category] || CATEGORY_COLORS.Other
    this.expenses.push({ ...expense, color })
  }

  addReminder(reminder: { title: string; time: string; description?: string }) {
    this.reminders.push({
      id: Date.now().toString(),
      title: reminder.title,
      time: reminder.time,
      completed: false,
    })
  }

  addTask(task: { title: string; priority: "low" | "medium" | "high"; dueDate?: string }) {
    this.tasks.push({
      id: Date.now().toString(),
      title: task.title,
      completed: false,
      priority: task.priority,
      dueDate: task.dueDate,
    })
  }

  toggleTask(taskId: string) {
    const task = this.tasks.find(t => t.id === taskId)
    if (task) {
      task.completed = !task.completed
    }
  }

  toggleReminder(reminderId: string) {
    const reminder = this.reminders.find(r => r.id === reminderId)
    if (reminder) {
      reminder.completed = !reminder.completed
    }
  }

  deleteReminder(reminderId: string) {
    this.reminders = this.reminders.filter(r => r.id !== reminderId)
  }

  deleteTask(taskId: string) {
    this.tasks = this.tasks.filter(t => t.id !== taskId)
  }

  getExpenseData() {
    const categoryTotals = this.expenses.reduce((acc, expense) => {
      if (!acc[expense.category]) {
        acc[expense.category] = { amount: 0, color: expense.color }
      }
      acc[expense.category].amount += expense.amount
      return acc
    }, {} as Record<string, { amount: number; color: string }>)

    const categories = Object.entries(categoryTotals).map(([name, data]) => ({
      name,
      amount: data.amount,
      color: data.color,
    }))

    const total = categories.reduce((sum, cat) => sum + cat.amount, 0)

    return {
      type: "expense-chart" as const,
      data: {
        month: "January 2026",
        categories,
        total,
      },
    }
  }

  getReminderData() {
    return {
      type: "reminder-list" as const,
      data: {
        reminders: [...this.reminders],
      },
    }
  }

  getTaskData() {
    return {
      type: "task-list" as const,
      data: {
        tasks: [...this.tasks],
      },
    }
  }

  getDashboardData() {
    const expenseTotal = this.expenses.reduce((sum, e) => sum + e.amount, 0)
    const reminderCount = this.reminders.filter(r => !r.completed).length
    const taskCount = this.tasks.length
    const completedTaskCount = this.tasks.filter(t => t.completed).length

    return {
      type: "dashboard" as const,
      data: {
        expenseTotal,
        reminderCount,
        taskCount,
        completedTaskCount,
      },
    }
  }
}

export const dataStore = new DataStore()
