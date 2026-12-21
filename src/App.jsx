import { useEffect, useState } from 'react'
import ExpenseForm from './ExpenseForm'
import ExpenseList from './ExpenseList'
import ExpensePieChart from './ExpensePieChart'
import ShareExport from './ShareExport'
import IncomeForm from './IncomeForm'
import IncomeList from './IncomeList'
import BalanceSummary from './BalanceSummary'
import { loadExpenses, saveExpenses, loadIncomes, saveIncomes } from './storage'
import './App.css'

function App() {
  const [expenses, setExpenses] = useState(() => loadExpenses())
  const [incomes, setIncomes] = useState(() => loadIncomes())

  useEffect(() => {
    saveExpenses(expenses)
  }, [expenses])

  useEffect(() => {
    saveIncomes(incomes)
  }, [incomes])

  function handleAddExpense(expense) {
    setExpenses((prev) => [...prev, expense])
  }

  function handleDeleteExpense(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id))
  }

  function handleAddIncome(income) {
    setIncomes((prev) => [...prev, income])
  }

  function handleDeleteIncome(id) {
    setIncomes((prev) => prev.filter((i) => i.id !== id))
  }

  return (
    <div className="app viz-root">
      <header className="app-header">
        <h1>Meine Ausgaben</h1>
      </header>

      <main>
        <BalanceSummary expenses={expenses} incomes={incomes} />

        <section className="app-section">
          <h2 className="section-title">Ausgaben</h2>
          <ExpenseForm onAdd={handleAddExpense} />
          <ExpensePieChart expenses={expenses} />
          <ShareExport expenses={expenses} onImport={setExpenses} />
          <ExpenseList expenses={expenses} onDelete={handleDeleteExpense} />
        </section>

        <section className="app-section">
          <h2 className="section-title">Einnahmen</h2>
          <IncomeForm onAdd={handleAddIncome} />
          <IncomeList incomes={incomes} onDelete={handleDeleteIncome} />
        </section>
      </main>
    </div>
  )
}

export default App
