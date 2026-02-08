import { z } from "zod"
import type { TamboTool } from "@tambo-ai/react"
import { dataStore } from "./data-store"

export const tamboTools: TamboTool[] = [
  {
    name: "fetchDashboardData",
    description: "Fetches current dashboard metrics. Call this to get data for rendering a DashboardCard component.",
    tool: async () => {
      const { data } = dataStore.getDashboardData()
      return data
    },
    inputSchema: z.object({}),
    outputSchema: z.object({
      expenseTotal: z.number(),
      reminderCount: z.number(),
      taskCount: z.number(),
      completedTaskCount: z.number(),
    }),
  },
  {
    name: "fetchExpenseData",
    description: "Fetches expense breakdown by category. Call this to get data for rendering an ExpenseList component.",
    tool: async () => {
      const { data } = dataStore.getExpenseData()
      return {
        month: data.month,
        total: data.total,
        categories: data.categories.map(c => ({
          name: c.name,
          amount: c.amount,
          color: c.color,
        })),
      }
    },
    inputSchema: z.object({}),
    outputSchema: z.object({
      month: z.string(),
      total: z.number(),
      categories: z.array(z.object({
        name: z.string(),
        amount: z.number(),
        color: z.string(),
      })),
    }),
  },
  {
    name: "fetchTaskData",
    description: "Fetches all tasks. Call this to get data for rendering a TaskCard component.",
    tool: async () => {
      const { data } = dataStore.getTaskData()
      return { tasks: data.tasks }
    },
    inputSchema: z.object({}),
    outputSchema: z.object({
      tasks: z.array(z.object({
        id: z.string(),
        title: z.string(),
        completed: z.boolean(),
        priority: z.enum(["low", "medium", "high"]),
        dueDate: z.string().optional(),
      })),
    }),
  },
  {
    name: "fetchReminderData",
    description: "Fetches all reminders. Call this to get data for rendering a ReminderCard component.",
    tool: async () => {
      const { data } = dataStore.getReminderData()
      return { reminders: data.reminders }
    },
    inputSchema: z.object({}),
    outputSchema: z.object({
      reminders: z.array(z.object({
        id: z.string(),
        title: z.string(),
        time: z.string(),
        completed: z.boolean(),
      })),
    }),
  },
  {
    name: "addExpense",
    description: "Add a new expense to the user's financial records. Use when user wants to add, create, or record an expense.",
    tool: async (params: { amount: number; category: string; description?: string }) => {
      dataStore.addExpense(params)
      return {
        success: true,
        message: `Added expense: $${params.amount} for ${params.category}${params.description ? ` - ${params.description}` : ""}`,
      }
    },
    inputSchema: z.object({
      amount: z.number().positive().describe("The expense amount in dollars"),
      category: z.enum(["Food", "Transport", "Entertainment", "Shopping", "Bills", "Health", "Other"]).describe("The expense category"),
      description: z.string().optional().describe("Optional description of the expense"),
    }),
    outputSchema: z.object({
      success: z.boolean(),
      message: z.string(),
    }),
  },
  {
    name: "addReminder",
    description: "Create a new reminder for the user. Use when user wants to set, add, or create a reminder.",
    tool: async (params: { title: string; time: string; description?: string }) => {
      dataStore.addReminder(params)
      return {
        success: true,
        message: `Reminder set: ${params.title} at ${params.time}`,
      }
    },
    inputSchema: z.object({
      title: z.string().describe("The reminder title or task"),
      time: z.string().describe("The time for the reminder (e.g., '9:00 PM', '14:30')"),
      description: z.string().optional().describe("Optional additional details about the reminder"),
    }),
    outputSchema: z.object({
      success: z.boolean(),
      message: z.string(),
    }),
  },
  {
    name: "addTask",
    description: "Add a new task to the user's task list. Use when user wants to add, create, or record a task or todo item.",
    tool: async (params: { title: string; priority: "low" | "medium" | "high"; dueDate?: string }) => {
      dataStore.addTask(params)
      return {
        success: true,
        message: `Task added: ${params.title} (${params.priority} priority)${params.dueDate ? ` - Due: ${params.dueDate}` : ""}`,
      }
    },
    inputSchema: z.object({
      title: z.string().describe("The task title or description"),
      priority: z.enum(["low", "medium", "high"]).describe("Task priority level"),
      dueDate: z.string().optional().describe("Optional due date for the task"),
    }),
    outputSchema: z.object({
      success: z.boolean(),
      message: z.string(),
    }),
  },
  {
    name: "deleteReminder",
    description: "Delete a reminder by its ID. Use when user wants to remove or delete a reminder.",
    tool: async (params: { reminderId: string }) => {
      dataStore.deleteReminder(params.reminderId)
      return {
        success: true,
        message: "Reminder deleted successfully",
      }
    },
    inputSchema: z.object({
      reminderId: z.string().describe("The ID of the reminder to delete"),
    }),
    outputSchema: z.object({
      success: z.boolean(),
      message: z.string(),
    }),
  },
  {
    name: "deleteTask",
    description: "Delete a task by its ID. Use when user wants to remove or delete a task.",
    tool: async (params: { taskId: string }) => {
      dataStore.deleteTask(params.taskId)
      return {
        success: true,
        message: "Task deleted successfully",
      }
    },
    inputSchema: z.object({
      taskId: z.string().describe("The ID of the task to delete"),
    }),
    outputSchema: z.object({
      success: z.boolean(),
      message: z.string(),
    }),
  },
]
