import { ExpenseTracker } from "@/components/expense-tracker"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2 text-balance">Expense Tracker</h1>
            <p className="text-muted-foreground text-lg text-pretty">
              Track your daily expenses with ease and stay on top of your spending
            </p>
          </header>
          <ExpenseTracker />
        </div>
      </div>
    </main>
  )
}
