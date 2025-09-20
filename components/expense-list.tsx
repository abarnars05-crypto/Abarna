"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Trash2, Calendar, DollarSign } from "lucide-react"
import type { Expense } from "./expense-tracker"

interface ExpenseListProps {
  expenses: Expense[]
  onDeleteExpense: (id: string) => void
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

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount)
}

export function ExpenseList({ expenses, onDeleteExpense }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
          <DollarSign className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-2">No expenses yet</h3>
        <p className="text-muted-foreground text-pretty">
          Start tracking your expenses by adding your first expense using the form.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4 max-h-96 overflow-y-auto">
      {expenses.map((expense) => (
        <div
          key={expense.id}
          className="flex items-center justify-between p-4 border border-border rounded-lg bg-card hover:bg-accent/50 transition-colors"
        >
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <Badge variant="secondary" className={getCategoryColor(expense.category)}>
                {expense.category}
              </Badge>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Calendar className="h-3 w-3" />
                {formatDate(expense.date)}
              </div>
            </div>
            <h4 className="font-medium text-foreground truncate mb-1">{expense.description}</h4>
            <div className="flex items-center gap-1">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              <span className="text-lg font-semibold text-foreground">{formatCurrency(expense.amount)}</span>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDeleteExpense(expense.id)}
            className="text-destructive hover:text-destructive hover:bg-destructive/10 ml-4"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ))}
    </div>
  )
}
