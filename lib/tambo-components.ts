import { z } from "zod"
import type { TamboComponent } from "@tambo-ai/react"
import { ExpenseChart } from "@/components/finance/expense-chart"
import { BudgetSummary } from "@/components/finance/budget-summary"
import { ReminderCard } from "@/components/health/reminder-card"
import { ReminderList } from "@/components/health/reminder-list"
import { WeeklyPlanner } from "@/components/planning/weekly-planner"
import { TaskList } from "@/components/planning/task-list"
import { OverviewDashboard } from "@/components/dashboard/overview-dashboard"

export const tamboComponents: TamboComponent[] = [
  {
    name: "ExpenseChart",
    description: "Displays expense data as an interactive pie chart with category breakdown for a specific month. Use this when user asks about expenses, spending, or financial breakdown.",
    component: ExpenseChart,
    propsSchema: z.object({
      data: z.object({
        month: z.string(),
        categories: z.array(z.object({
          name: z.string(),
          value: z.number(),
          color: z.string(),
        })),
        total: z.number(),
      }),
    }),
  },
  {
    name: "BudgetSummary",
    description: "Shows a comprehensive budget summary including income, expenses, savings, and savings rate with progress visualization. Use when user asks about budget, financial summary, or savings.",
    component: BudgetSummary,
    propsSchema: z.object({
      data: z.object({
        month: z.string(),
        income: z.number(),
        expenses: z.number(),
        savings: z.number(),
        savingsRate: z.number(),
      }),
    }),
  },
  {
    name: "ReminderCard",
    description: "Displays a single reminder card with title, time, description, and confirmation status. Use when user creates a new reminder or asks about a specific reminder.",
    component: ReminderCard,
    propsSchema: z.object({
      data: z.object({
        title: z.string(),
        time: z.string(),
        description: z.string().optional(),
        confirmed: z.boolean(),
      }),
    }),
  },
  {
    name: "ReminderList",
    description: "Shows all active reminders in a list format with completion status and times. Use when user asks to see all reminders or reminder list.",
    component: ReminderList,
    propsSchema: z.object({
      data: z.object({
        reminders: z.array(z.object({
          id: z.string(),
          title: z.string(),
          time: z.string(),
          completed: z.boolean(),
        })),
      }),
    }),
  },
  {
    name: "TaskList",
    description: "Displays tasks with priorities (low, medium, high), completion status, and due dates. Shows progress tracking. Use when user asks about tasks, todos, or to-do list.",
    component: TaskList,
    propsSchema: z.object({
      data: z.object({
        tasks: z.array(z.object({
          id: z.string(),
          title: z.string(),
          completed: z.boolean(),
          priority: z.enum(["low", "medium", "high"]),
          dueDate: z.string().optional(),
        })),
      }),
    }),
  },
  {
    name: "WeeklyPlanner",
    description: "Shows a weekly calendar view with events categorized by type (work, health, personal). Use when user asks about weekly schedule, plan, or calendar.",
    component: WeeklyPlanner,
    propsSchema: z.object({
      data: z.object({
        weekStart: z.string(),
        days: z.array(z.object({
          date: z.string(),
          dayName: z.string(),
          events: z.array(z.object({
            time: z.string(),
            title: z.string(),
            type: z.enum(["work", "health", "personal"]),
          })),
        })),
      }),
    }),
  },
  {
    name: "OverviewDashboard",
    description: "Displays a complete life overview with metrics: total expenses, active reminders count, total tasks, and task completion rate. Use when user asks for dashboard, overview, or to see everything at once.",
    component: OverviewDashboard,
    propsSchema: z.object({
      expenseTotal: z.number(),
      reminderCount: z.number(),
      taskCount: z.number(),
      completedTaskCount: z.number(),
    }),
  },
]
