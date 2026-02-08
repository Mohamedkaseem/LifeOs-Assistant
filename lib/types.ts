import { z } from "zod"

export const ExpenseChartSchema = z.object({
  type: z.literal("expense-chart"),
  data: z.object({
    month: z.string(),
    categories: z.array(z.object({
      name: z.string(),
      amount: z.number(),
      color: z.string(),
    })),
    total: z.number(),
  }),
})

export const BudgetSummarySchema = z.object({
  type: z.literal("budget-summary"),
  data: z.object({
    month: z.string(),
    income: z.number(),
    expenses: z.number(),
    savings: z.number(),
    savingsRate: z.number(),
  }),
})

export const ReminderCardSchema = z.object({
  type: z.literal("reminder-card"),
  data: z.object({
    id: z.string(),
    title: z.string(),
    time: z.string(),
    description: z.string().optional(),
    confirmed: z.boolean(),
  }),
})

export const ReminderListSchema = z.object({
  type: z.literal("reminder-list"),
  data: z.object({
    reminders: z.array(z.object({
      id: z.string(),
      title: z.string(),
      time: z.string(),
      completed: z.boolean(),
    })),
  }),
})

export const WeeklyPlannerSchema = z.object({
  type: z.literal("weekly-planner"),
  data: z.object({
    week: z.string(),
    days: z.array(z.object({
      date: z.string(),
      dayName: z.string(),
      events: z.array(z.object({
        time: z.string(),
        title: z.string(),
        type: z.enum(["work", "personal", "health"]),
      })),
    })),
  }),
})

export const TaskListSchema = z.object({
  type: z.literal("task-list"),
  data: z.object({
    tasks: z.array(z.object({
      id: z.string(),
      title: z.string(),
      completed: z.boolean(),
      priority: z.enum(["low", "medium", "high"]),
      dueDate: z.string().optional(),
    })),
  }),
})

export const DashboardSchema = z.object({
  type: z.literal("dashboard"),
  data: z.object({
    expenseTotal: z.number(),
    reminderCount: z.number(),
    taskCount: z.number(),
    completedTaskCount: z.number(),
  }),
})

export type ExpenseChartData = z.infer<typeof ExpenseChartSchema>
export type BudgetSummaryData = z.infer<typeof BudgetSummarySchema>
export type ReminderCardData = z.infer<typeof ReminderCardSchema>
export type ReminderListData = z.infer<typeof ReminderListSchema>
export type WeeklyPlannerData = z.infer<typeof WeeklyPlannerSchema>
export type TaskListData = z.infer<typeof TaskListSchema>
export type DashboardData = z.infer<typeof DashboardSchema>

export type ComponentData = 
  | ExpenseChartData 
  | BudgetSummaryData 
  | ReminderCardData 
  | ReminderListData 
  | WeeklyPlannerData 
  | TaskListData
  | DashboardData

export interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  component?: ComponentData
  showForm?: "expense" | "reminder" | "task"
  timestamp: Date
}
