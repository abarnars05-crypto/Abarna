"use client"

import { useMemo } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, DollarSign, Calendar, PieChart } from "lucide-react"
import type { Expense } from "./expense-tracker"

interface ExpenseSummaryProps {
  expenses: Expense[]
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount)
}

const getCategoryColor = (category: string) => {
  const colors: Record<string, string> = {
    "Food & Dining": "bg-orange-100 text-orange-800 border-orange-200",
    Transportation: "bg-blue-100 text-blue-800 border-blue-200",
    Shopping: "bg-purple-100 text-purple-800 border-purple-200",
    Entertainment: "bg-pink-100 text-pink-800 border-pink-200",
    "Bills & Utilities": "bg-red-100 text-red-800 border-red-200",
    Healthcare: "bg-green-100 text-green-800 border-green-200",
    Education: "bg-indigo-100 text-indigo-800 border-indigo-200",
    Travel: "bg-teal-100 text-teal-800 border-teal-200",
    Other: "bg-gray-100 text-gray-800 border-gray-200",
  }
  return colors[category] || colors["Other"]
}

export function ExpenseSummary({ expenses }: ExpenseSummaryProps) {
  const summary = useMemo(() => {
    const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0)
    const totalCount = expenses.length
    const averageExpense = totalCount > 0 ? totalAmount / totalCount : 0

    // Current month expenses
    const currentMonth = new Date().getMonth()
    const currentYear = new Date().getFullYear()
    const currentMonthExpenses = expenses.filter((expense) => {
      const expenseDate = new Date(expense.date)
      return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear
    })
    const currentMonthTotal = currentMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0)

    // Previous month expenses for comparison
    const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1
    const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear
    const prevMonthExpenses = expenses.filter((expense) => {
      const expenseDate = new Date(expense.date)
      return expenseDate.getMonth() === prevMonth && expenseDate.getFullYear() === prevYear
    })
    const prevMonthTotal = prevMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0)

    // Category breakdown
    const categoryTotals = expenses.reduce(
      (acc, expense) => {
        acc[expense.category] = (acc[expense.category] || 0) + expense.amount
        return acc
      },
      {} as Record<string, number>,
    )

    const topCategories = Object.entries(categoryTotals)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)

    // Recent expenses (last 7 days)
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
    const recentExpenses = expenses.filter((expense) => new Date(expense.date) >= sevenDaysAgo)
    const recentTotal = recentExpenses.reduce((sum, expense) => sum + expense.amount, 0)

    return {
      totalAmount,
      totalCount,
      averageExpense,
      currentMonthTotal,
      prevMonthTotal,
      topCategories,
      recentTotal,
      recentCount: recentExpenses.length,
    }
  }, [expenses])

  const monthlyChange =
    summary.prevMonthTotal > 0
      ? ((summary.currentMonthTotal - summary.prevMonthTotal) / summary.prevMonthTotal) * 100
      : 0

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Total Expenses */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Total Expenses</p>
            <p className="text-2xl font-bold text-foreground">{formatCurrency(summary.totalAmount)}</p>
            <p className="text-xs text-muted-foreground mt-1">{summary.totalCount} transactions</p>
          </div>
          <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
            <DollarSign className="h-6 w-6 text-primary" />
          </div>
        </div>
      </Card>

      {/* This Month */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">This Month</p>
            <p className="text-2xl font-bold text-foreground">{formatCurrency(summary.currentMonthTotal)}</p>
            <div className="flex items-center mt-1">
              {monthlyChange !== 0 && (
                <>
                  {monthlyChange > 0 ? (
                    <TrendingUp className="h-3 w-3 text-red-500 mr-1" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-green-500 mr-1" />
                  )}
                  <p className={`text-xs ${monthlyChange > 0 ? "text-red-500" : "text-green-500"}`}>
                    {Math.abs(monthlyChange).toFixed(1)}% vs last month
                  </p>
                </>
              )}
            </div>
          </div>
          <div className="h-12 w-12 bg-secondary/50 rounded-lg flex items-center justify-center">
            <Calendar className="h-6 w-6 text-secondary-foreground" />
          </div>
        </div>
      </Card>

      {/* Average Expense */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Average Expense</p>
            <p className="text-2xl font-bold text-foreground">{formatCurrency(summary.averageExpense)}</p>
            <p className="text-xs text-muted-foreground mt-1">per transaction</p>
          </div>
          <div className="h-12 w-12 bg-accent/50 rounded-lg flex items-center justify-center">
            <PieChart className="h-6 w-6 text-accent-foreground" />
          </div>
        </div>
      </Card>

      {/* Recent Activity */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Last 7 Days</p>
            <p className="text-2xl font-bold text-foreground">{formatCurrency(summary.recentTotal)}</p>
            <p className="text-xs text-muted-foreground mt-1">{summary.recentCount} transactions</p>
          </div>
          <div className="h-12 w-12 bg-muted/50 rounded-lg flex items-center justify-center">
            <TrendingUp className="h-6 w-6 text-muted-foreground" />
          </div>
        </div>
      </Card>

      {/* Top Categories */}
      {summary.topCategories.length > 0 && (
        <Card className="p-6 md:col-span-2 lg:col-span-4">
          <h3 className="text-lg font-semibold text-foreground mb-4">Top Spending Categories</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {summary.topCategories.map(([category, amount], index) => (
              <div key={category} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="text-2xl font-bold text-muted-foreground">#{index + 1}</div>
                  <div>
                    <Badge variant="secondary" className={getCategoryColor(category)}>
                      {category}
                    </Badge>
                    <p className="text-lg font-semibold text-foreground mt-1">{formatCurrency(amount)}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">{((amount / summary.totalAmount) * 100).toFixed(1)}%</p>
                  <p className="text-xs text-muted-foreground">of total</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
