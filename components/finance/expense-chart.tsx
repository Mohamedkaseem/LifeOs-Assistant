"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"
import type { ExpenseChartData } from "@/lib/types"

interface ExpenseChartProps {
  data: ExpenseChartData["data"]
}

export function ExpenseChart({ data }: ExpenseChartProps) {
  if (!data || !data.categories) {
    return <Card className="w-full p-4">Loading expense data...</Card>
  }
  
  const chartData = data.categories.map(cat => ({
    name: cat.name,
    value: cat.amount || 0,
    color: cat.color || "#8884d8",
  }))

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-2xl">Expenses for {data.month}</CardTitle>
        <p className="text-3xl font-bold text-primary mt-2">${data.total.toLocaleString()}</p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `$${value ?? 0}`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
        <div className="mt-6 space-y-2">
          {data.categories.map((cat) => (
            <div key={cat.name} className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                <span className="text-sm font-medium">{cat.name}</span>
              </div>
              <span className="text-sm font-bold">${cat.amount}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
