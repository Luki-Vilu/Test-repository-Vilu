import { useEffect, useState } from 'react'
import ExpenseForm from './ExpenseForm'
import ExpenseList from './ExpenseList'
import ExpensePieChart from './ExpensePieChart'
import ShareExport from './ShareExport'
import { loadExpenses, saveExpenses } from './storage'
import './App.css'

function App() {
  const [expenses, setExpenses] = useState(() => loadExpenses())

  useEffect(() => {
    saveExpenses(expenses)
  }, [expenses])

  function handleAdd(expense) {
    setExpenses((prev) => [...prev, expense])
  }

  function handleDelete(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id))
  }

  return (
    <div className="app viz-root">
      <header className="app-header">
        <h1>Meine Ausgaben</h1>
      </header>

      <main>
        <ExpenseForm onAdd={handleAdd} />
        <ExpensePieChart expenses={expenses} />
        <ShareExport expenses={expenses} onImport={setExpenses} />
        <ExpenseList expenses={expenses} onDelete={handleDelete} />
      </main>
    </div>
  )
}

export default App
