import { useState } from 'react'
import { categoryById } from './categories'
import { toExcelRows } from './exportExcel'

export default function ExpenseList({ expenses, onDelete }) {
  const [copyStatus, setCopyStatus] = useState('idle') // idle | copied | error

  if (expenses.length === 0) return null

  const sorted = [...expenses].sort((a, b) => b.date.localeCompare(a.date))

  async function handleCopyForExcel() {
    try {
      await navigator.clipboard.writeText(toExcelRows(expenses))
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
    setTimeout(() => setCopyStatus('idle'), 2000)
  }

  return (
    <>
      <button type="button" className="copy-excel-button" onClick={handleCopyForExcel}>
        {copyStatus === 'copied'
          ? 'Kopiert! Jetzt in Excel einfügen (Strg+V)'
          : copyStatus === 'error'
            ? 'Kopieren fehlgeschlagen, bitte erneut versuchen'
            : 'Für Excel kopieren'}
      </button>

      <ul className="expense-list">
        {sorted.map((expense) => {
          const category = categoryById(expense.categoryId)
          return (
            <li key={expense.id} className="expense-item">
              <span className="swatch" style={{ background: category.color }} />
              <div className="expense-details">
                <span className="expense-category">{category.label}</span>
                {expense.note && <span className="expense-note">{expense.note}</span>}
                <span className="expense-date">{expense.date}</span>
              </div>
              <span className="expense-amount">{expense.amount.toFixed(2)} €</span>
              <button
                type="button"
                className="delete-button"
                aria-label={`Ausgabe ${category.label} ${expense.amount.toFixed(2)} Euro löschen`}
                onClick={() => onDelete(expense.id)}
              >
                ×
              </button>
            </li>
          )
        })}
      </ul>
    </>
  )
}
