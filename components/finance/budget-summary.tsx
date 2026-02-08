"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, DollarSign } from "lucide-react"
import type { BudgetSummaryData } from "@/lib/types"

interface BudgetSummaryProps {
  data: BudgetSummaryData["data"]
}

export function BudgetSummary({ data }: BudgetSummaryProps) {
  if (!data) {
    return <Card className="w-full p-4">Loading budget...</Card>
  }
  
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-2xl">Budget Summary - {data.month}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg">
            <div className="flex items-center gap-2 text-green-700 dark:text-green-300 mb-2">
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm font-medium">Income</span>
            </div>
            <p className="text-2xl font-bold text-green-900 dark:text-green-100">
              ${data.income.toLocaleString()}
            </p>
          </div>

          <div className="bg-red-50 dark:bg-red-950 p-4 rounded-lg">
            <div className="flex items-center gap-2 text-red-700 dark:text-red-300 mb-2">
              <TrendingDown className="w-5 h-5" />
              <span className="text-sm font-medium">Expenses</span>
            </div>
            <p className="text-2xl font-bold text-red-900 dark:text-red-100">
              ${data.expenses.toLocaleString()}
            </p>
          </div>

          <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
            <div className="flex items-center gap-2 text-blue-700 dark:text-blue-300 mb-2">
              <DollarSign className="w-5 h-5" />
              <span className="text-sm font-medium">Savings</span>
            </div>
            <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
              ${data.savings.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 rounded-lg">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Savings Rate</span>
            <span className="text-2xl font-bold text-purple-900 dark:text-purple-100">
              {data.savingsRate}%
            </span>
          </div>
          <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all"
              style={{ width: `${data.savingsRate}%` }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
