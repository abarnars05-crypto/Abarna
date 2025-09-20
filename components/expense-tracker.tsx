"use client"

import { useState, useMemo } from "react"
import { Card } from "@/components/ui/card"
import { ExpenseForm } from "./expense-form"
import { ExpenseList } from "./expense-list"
import { ExpenseSummary } from "./expense-summary"
import { ExpenseFilter } from "./expense-filter"

export interface Expense {
  id: string
  amount: number
  description: string
  category: string
  date: string
}

const EXPENSE_CATEGORIES = [
  "Food & Dining",
  "Transportation",
  "Shopping",
  "Entertainment",
  "Bills & Utilities",
  "Healthcare",
  "Education",
  "Travel",
  "Other",
]

export function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [dateRange, setDateRange] = useState({ start: "", end: "" })

  const addExpense = (expense: Omit<Expense, "id">) => {
    const newExpense: Expense = {
      ...expense,
      id: Date.now().toString(),
    }
    setExpenses((prev) => [newExpense, ...prev])
  }

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id))
  }

  const filteredExpenses = useMemo(() => {
    return expenses.filter((expense) => {
      // Category filter
      const categoryMatch = selectedCategory === "all" || expense.category === selectedCategory

      // Search filter
      const searchMatch =
        !searchTerm ||
        expense.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        expense.category.toLowerCase().includes(searchTerm.toLowerCase())

      // Date range filter
      const expenseDate = new Date(expense.date)
      const startDate = dateRange.start ? new Date(dateRange.start) : null
      const endDate = dateRange.end ? new Date(dateRange.end) : null

      const dateMatch = (!startDate || expenseDate >= startDate) && (!endDate || expenseDate <= endDate)

      return categoryMatch && searchMatch && dateMatch
    })
  }, [expenses, selectedCategory, searchTerm, dateRange])

  return (
    <div className="space-y-8">
      {/* Summary Cards */}
      <ExpenseSummary expenses={expenses} />

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Add Expense Form */}
        <Card className="p-6">
          <h2 className="text-2xl font-semibold mb-6 text-foreground">Add New Expense</h2>
          <ExpenseForm categories={EXPENSE_CATEGORIES} onAddExpense={addExpense} />
        </Card>

        {/* Expense List */}
        <div className="lg:col-span-2 space-y-6">
          <ExpenseFilter
            categories={EXPENSE_CATEGORIES}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
            totalExpenses={expenses.length}
            filteredCount={filteredExpenses.length}
          />

          <Card className="p-6">
            <h2 className="text-2xl font-semibold mb-6 text-foreground">Your Expenses</h2>
            <ExpenseList expenses={filteredExpenses} onDeleteExpense={deleteExpense} />
          </Card>
        </div>
      </div>
    </div>
  )
}
