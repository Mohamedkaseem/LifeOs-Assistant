export const mockExpenseData = {
  type: "expense-chart" as const,
  data: {
    month: "January 2026",
    categories: [
      { name: "Food", amount: 450, color: "#10b981" },
      { name: "Transport", amount: 200, color: "#3b82f6" },
      { name: "Entertainment", amount: 150, color: "#8b5cf6" },
      { name: "Bills", amount: 600, color: "#ef4444" },
      { name: "Shopping", amount: 300, color: "#f59e0b" },
    ],
    total: 1700,
  },
}

export const mockBudgetData = {
  type: "budget-summary" as const,
  data: {
    month: "January 2026",
    income: 3000,
    expenses: 1700,
    savings: 1300,
    savingsRate: 43,
  },
}

export const mockReminderData = {
  type: "reminder-card" as const,
  data: {
    id: "rem-1",
    title: "Take Medicine",
    time: "9:00 PM",
    description: "Blood pressure medication",
    confirmed: true,
  },
}

export const mockReminderListData = {
  type: "reminder-list" as const,
  data: {
    reminders: [
      { id: "1", title: "Take Medicine", time: "9:00 PM", completed: false },
      { id: "2", title: "Doctor Appointment", time: "Tomorrow 10:00 AM", completed: false },
      { id: "3", title: "Exercise", time: "6:00 AM", completed: true },
      { id: "4", title: "Drink Water", time: "Every 2 hours", completed: false },
    ],
  },
}

export const mockWeeklyPlannerData = {
  type: "weekly-planner" as const,
  data: {
    week: "Feb 8 - Feb 14, 2026",
    days: [
      {
        date: "2026-02-08",
        dayName: "Monday",
        events: [
          { time: "9:00 AM", title: "Team Meeting", type: "work" as const },
          { time: "2:00 PM", title: "Gym", type: "health" as const },
        ],
      },
      {
        date: "2026-02-09",
        dayName: "Tuesday",
        events: [
          { time: "10:00 AM", title: "Doctor Appointment", type: "health" as const },
          { time: "4:00 PM", title: "Project Review", type: "work" as const },
        ],
      },
      {
        date: "2026-02-10",
        dayName: "Wednesday",
        events: [
          { time: "11:00 AM", title: "Lunch with Friends", type: "personal" as const },
        ],
      },
      {
        date: "2026-02-11",
        dayName: "Thursday",
        events: [
          { time: "9:00 AM", title: "Client Call", type: "work" as const },
          { time: "6:00 PM", title: "Yoga Class", type: "health" as const },
        ],
      },
      {
        date: "2026-02-12",
        dayName: "Friday",
        events: [
          { time: "3:00 PM", title: "Team Outing", type: "personal" as const },
        ],
      },
    ],
  },
}

export const mockTaskListData = {
  type: "task-list" as const,
  data: {
    tasks: [
      { id: "1", title: "Complete project proposal", completed: false, priority: "high" as const, dueDate: "Feb 10" },
      { id: "2", title: "Buy groceries", completed: false, priority: "medium" as const, dueDate: "Feb 9" },
      { id: "3", title: "Call insurance company", completed: false, priority: "high" as const, dueDate: "Feb 8" },
      { id: "4", title: "Read book chapter", completed: true, priority: "low" as const },
      { id: "5", title: "Schedule dentist appointment", completed: false, priority: "medium" as const },
    ],
  },
}
