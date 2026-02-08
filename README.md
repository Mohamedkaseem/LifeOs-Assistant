# 🌍 LifeOS Assistant

**Powered by Tambo AI - Talk to Your Life, Get the Right UI**

A conversational life management assistant built with **Tambo AI's generative UI SDK**. The AI dynamically generates interactive components based on natural language - manage finances, health, and tasks through conversation.

## 🏆 Built with Tambo AI

This project showcases **Tambo's full stack**:
- ✅ **Generative Components** - 7 registered components with Zod schemas
- ✅ **Local Tools** - 5 browser-side tools for CRUD operations
- ✅ **MCP Integration** - Model Context Protocol for external data
- ✅ **TamboProvider & Hooks** - React SDK integration
- ✅ **Real AI Intent Detection** - Not keyword matching
- ✅ **Progressive Streaming** - Components render as props stream in

## Features

### 🤖 Tambo Generative Components
- **AI-powered rendering** - Tambo picks the right component based on user intent
- **7 component types** - Dashboard, expense charts, task lists, reminder cards, calendars
- **Zod schema validation** - Type-safe prop generation
- **Progressive streaming** - Watch components build in real-time

### 🛠️ Tambo Local Tools
- **addExpense** - Create new expense entries
- **addReminder** - Set reminders with times
- **addTask** - Add tasks with priorities
- **deleteReminder** - Remove reminders
- **deleteTask** - Delete tasks
- **Browser-side execution** - Fast, secure, no backend needed

### 🔌 MCP Integration
- **Model Context Protocol** - Connect Tambo to external systems
- **Memory store** - Persist data across conversations
- **memory_set** - Store key-value pairs
- **memory_get** - Retrieve stored values
- **memory_list** - List all stored keys
- **Extensible** - Can connect to databases, APIs, file systems

### 🎤 Voice Input
- **Hands-free interaction** - Click mic and speak naturally
- **Accessibility-first** - Perfect for elderly, disabled, or multitasking users
- **Tambo integration** - Voice transcripts processed by Tambo AI

### 📊 Dashboard Overview
- **Complete life snapshot** - All your data in one view
- **Smart metrics** - Total expenses, active reminders, task completion rate
- **Tambo-generated** - AI decides when to show dashboard vs detailed views

### ⚡ Quick Action Buttons
- **One-click access** - Trigger Tambo AI with preset commands
- **4 main actions**: Dashboard, Add Expense, Add Reminder, Add Task
- **Always visible** - Persistent header for instant interaction

## ✨ Features by Domain

### 💰 Finance Management
- Expense tracking with interactive pie charts
- Budget summaries with savings rate
- Category-based spending analysis
- Add/view expenses with real-time chart updates

### 🩺 Health & Reminders
- Medicine reminders with time scheduling
- Reminder lists with completion tracking
- Delete reminders with one click
- Visual reminder cards with status indicators

### 📅 Planning & Tasks
- Task management with priority levels (low, medium, high)
- Progress tracking with completion rates
- Due date management
- Delete tasks instantly
- Weekly planner with event categorization

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- Tambo API key (free to start)

### Setup

1. **Clone and install dependencies:**
```bash
git clone <your-repo>
cd lifeos-assistant
npm install
```

2. **Get your Tambo API key:**
```bash
npx tambo init
```
This will guide you through creating a Tambo account and generating an API key. The key will be automatically saved to `.env.local`.

3. **Run the development server:**
```bash
npm run dev
```

4. **Open the app:**
Open [http://localhost:3000](http://localhost:3000) to see the app.

## 💬 Try These Commands

### View Data
- "Show my dashboard" or "overview"
- "Show my expenses"
- "Show my reminders"
- "Show my tasks"
- "Plan my week"
- "What's my budget summary?"

### Add Data
- "Add an expense of $50 for food"
- "Add a reminder to call mom at 5pm"
- "Add a task to finish project with high priority"

### MCP Memory Commands ⭐
- "Remember my favorite color is blue"
- "What's my favorite color?"
- "Remember my demo time is 3pm"
- "When is my demo?"
- "List all stored keys"

### Voice Commands
- Click 🎤 microphone button
- Speak: "Show my dashboard"
- Speak: "Add expense"
- Speak: "Remember my name is John"

### Quick Actions
- Click **Dashboard** button → See overview
- Click **Add Expense** button → Trigger add expense
- Click **Add Reminder** button → Trigger add reminder
- Click **Add Task** button → Trigger add task

## 🛠 Tech Stack

### Core Technologies
- **Tambo AI** - Generative UI SDK for React ([@tambo-ai/react](https://www.npmjs.com/package/@tambo-ai/react))
- **Next.js 16** - React framework with App Router & Turbopack
- **TypeScript** - Type safety throughout
- **Zod** - Schema validation for Tambo components

### UI & Styling
- **TailwindCSS** - Modern styling with custom themes
- **shadcn/ui** - Beautiful, accessible UI components
- **Recharts** - Interactive data visualization
- **Lucide React** - Modern icon library

### Additional Features
- **Web Speech API** - Browser-native voice input
- **In-memory Data Store** - Demo-ready without database

## 🧩 Architecture

### How Tambo Powers This App

1. **User Input** - Type, speak, or click quick action buttons
2. **Tambo AI Processing** - Real AI analyzes intent and context
3. **Component Selection** - Tambo picks the right registered component
4. **Prop Generation** - AI generates type-safe props via Zod schemas
5. **Progressive Rendering** - Components stream in as props are generated
6. **Tool Execution** - Local tools handle actions (add, delete, etc.)
7. **Real-time Updates** - UI refreshes automatically

### Registered Tambo Components

All components registered with Tambo's `TamboProvider`:

- **ExpenseChart** - Pie chart with category breakdown
- **BudgetSummary** - Financial overview with savings rate
- **ReminderCard** - Single reminder with confirmation
- **ReminderList** - All reminders with delete buttons
- **TaskList** - Tasks with priorities and delete buttons
- **WeeklyPlanner** - Calendar view with events
- **OverviewDashboard** - Complete overview with metrics

### Tambo Local Tools

Browser-side tools registered with Tambo:

- **addExpense** - Create expense with amount, category, description
- **addReminder** - Set reminder with title, time, description
- **addTask** - Add task with title, priority, due date
- **deleteReminder** - Remove reminder by ID
- **deleteTask** - Delete task by ID

### MCP Integration

Connected MCP server for external data:

- **Memory Store** - In-memory key-value store at `/api/mcp`
- **memory_set** - Store values by key
- **memory_get** - Retrieve values by key
- **memory_list** - List all stored keys
- **HTTP Transport** - MCP over HTTP protocol

## 📁 Project Structure

```
├── app/
│   ├── api/
│   │   └── mcp/
│   │       └── route.ts          # MCP server endpoint ⭐
│   ├── page.tsx                  # Main Tambo-powered chat interface
│   └── globals.css               # Global styles & theming
├── components/
│   ├── dashboard/
│   │   └── overview-dashboard.tsx # Dashboard component
│   ├── finance/
│   │   ├── expense-chart.tsx      # Expense pie chart
│   │   └── budget-summary.tsx     # Budget overview
│   ├── health/
│   │   ├── reminder-card.tsx      # Single reminder
│   │   └── reminder-list.tsx      # All reminders
│   ├── planning/
│   │   ├── task-list.tsx          # Task management
│   │   └── weekly-planner.tsx     # Calendar view
│   └── ui/
│       ├── quick-actions.tsx      # Header action buttons
│       ├── button.tsx
│       ├── card.tsx
│       └── input.tsx
└── lib/
    ├── tambo-components.ts   # Tambo component registry ⭐
    ├── tambo-tools.ts        # Tambo local tools ⭐
    ├── mcp-config.ts         # MCP server configuration ⭐
    ├── types.ts              # TypeScript types & Zod schemas
    ├── data-store.ts         # In-memory data management
    ├── mock-data.ts          # Initial demo data
    └── utils.ts              # Utility functions
```

**Key Files:**
- `lib/tambo-components.ts` - Registers all components with Tambo
- `lib/tambo-tools.ts` - Defines browser-side tools for Tambo
- `lib/mcp-config.ts` - MCP server configuration
- `app/api/mcp/route.ts` - MCP server implementation
- `app/page.tsx` - TamboProvider wraps the entire app

## 🎯 Key Innovations

### 1. Tambo AI Generative UI
**The core innovation** - Unlike traditional apps with fixed navigation, Tambo AI dynamically generates the appropriate UI component based on natural language understanding. Same chat interface, infinite visual possibilities.

**How it works:**
- User: "Show my expenses"
- Tambo AI: Analyzes intent → Selects `ExpenseChart` → Generates props → Streams component
- Result: Interactive pie chart appears in chat

### 2. Tambo Local Tools
Browser-side function calling without a backend. Tambo AI can:
- Call `addExpense` to create new entries
- Execute `deleteTask` to remove items
- Invoke any registered tool based on user intent
- All type-safe with Zod schemas

### 3. MCP Integration
**Model Context Protocol** - Connect Tambo to external systems:
- Store data: "Remember my favorite color is blue"
- Retrieve data: "What's my favorite color?"
- Tambo calls MCP server at `/api/mcp`
- Extensible to databases, APIs, file systems
- HTTP transport for easy integration

### 4. Multi-Modal Interaction
- **Text input** - Type naturally, Tambo understands
- **Voice input** - Speak, Tambo processes
- **Quick actions** - Click buttons, Tambo responds
- **All modes** feed into Tambo's AI engine

### 5. Progressive Component Streaming
Watch components build in real-time as Tambo streams props:
- Chart data appears progressively
- Task lists populate incrementally
- Smooth, responsive UX

### 6. Type-Safe AI Integration
- Zod schemas ensure valid props
- TypeScript throughout
- Tambo validates at runtime
- No broken components, ever

## 🎬 Demo Flow

Perfect for presentations and hackathons:

1. **MCP Integration**: Type "Remember my demo is at 3pm" → Type "When is my demo?" → MCP retrieves it
2. **Dynamic UI**: Type "Show expenses" → Pie chart appears
3. **Local Tools**: Type "Add expense $50 for food" → Tool executes → Data updates
4. **Voice Input**: Click mic → "Show my tasks" → Tasks appear
5. **Quick Actions**: Click Dashboard button → Overview appears

## 📝 Data Management

**Current Setup (Demo):**
- In-memory data store
- Persists during browser session
- Resets on page refresh
- Perfect for demos and hackathons

**For Production:**
- Add database (PostgreSQL, Supabase, etc.)
- Implement user authentication
- Persist data via Tambo tools
- Multi-user support

## 🎨 Adding New Components

Want to add more Tambo components?

1. **Create the React component** in appropriate folder
2. **Define Zod schema** for props in `lib/types.ts`
3. **Register with Tambo** in `lib/tambo-components.ts`:
```typescript
{
  name: "MyComponent",
  description: "When to use this component",
  component: MyComponent,
  propsSchema: z.object({ /* your schema */ }),
}
```
4. **Tambo handles the rest** - AI will automatically use it when appropriate

## 🐛 Troubleshooting

**Tambo API key issues?**
- Run `npx tambo init` to regenerate
- Check `.env.local` has `NEXT_PUBLIC_TAMBO_API_KEY`
- Restart dev server after adding key

**Voice input not working?**
- Use Chrome or Edge browser (Safari not supported)
- Allow microphone permissions when prompted
- Check browser console for errors

**Components not rendering?**
- Verify Tambo API key is set
- Check browser console for errors
- Ensure Zod schemas match component props
- Restart dev server

**Dev server won't start?**
- Kill existing process: `lsof -ti:3000 | xargs kill -9`
- Clear Next.js cache: `rm -rf .next`
- Reinstall: `rm -rf node_modules && npm install`

## 📄 License

MIT

## 🙏 Acknowledgments

Built with [Tambo AI](https://tambo.co) - the generative UI SDK for React. Special thanks to the Tambo team for creating an amazing developer experience.