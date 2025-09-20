"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CalendarIcon, DollarSign, Tag, FileText } from "lucide-react"

interface ExpenseFormProps {
  categories: string[]
  onAddExpense: (expense: {
    amount: number
    description: string
    category: string
    date: string
  }) => void
}

export function ExpenseForm({ categories, onAddExpense }: ExpenseFormProps) {
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [date, setDate] = useState(new Date().toISOString().split("T")[0])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!amount || !description || !category) {
      return
    }

    onAddExpense({
      amount: Number.parseFloat(amount),
      description,
      category,
      date,
    })

    // Reset form
    setAmount("")
    setDescription("")
    setCategory("")
    setDate(new Date().toISOString().split("T")[0])
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Amount Input */}
      <div className="space-y-2">
        <Label htmlFor="amount" className="text-sm font-medium text-foreground flex items-center gap-2">
          <DollarSign className="h-4 w-4" />
          Amount
        </Label>
        <Input
          id="amount"
          type="number"
          step="0.01"
          min="0"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="text-lg font-semibold"
          required
        />
      </div>

      {/* Description Input */}
      <div className="space-y-2">
        <Label htmlFor="description" className="text-sm font-medium text-foreground flex items-center gap-2">
          <FileText className="h-4 w-4" />
          Description
        </Label>
        <Textarea
          id="description"
          placeholder="What did you spend on?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="resize-none"
          rows={3}
          required
        />
      </div>

      {/* Category Select */}
      <div className="space-y-2">
        <Label htmlFor="category" className="text-sm font-medium text-foreground flex items-center gap-2">
          <Tag className="h-4 w-4" />
          Category
        </Label>
        <Select value={category} onValueChange={setCategory} required>
          <SelectTrigger>
            <SelectValue placeholder="Select a category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Date Input */}
      <div className="space-y-2">
        <Label htmlFor="date" className="text-sm font-medium text-foreground flex items-center gap-2">
          <CalendarIcon className="h-4 w-4" />
          Date
        </Label>
        <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
      </div>

      {/* Submit Button */}
      <Button type="submit" className="w-full text-lg py-6">
        Add Expense
      </Button>
    </form>
  )
}
