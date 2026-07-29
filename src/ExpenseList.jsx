import { categoryById } from './categories'

export default function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) return null

  const sorted = [...expenses].sort((a, b) => (a.date < b.date ? 1 : -1))

  return (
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
  )
}
