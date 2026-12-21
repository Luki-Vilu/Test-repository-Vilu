import { incomeCategoryById } from './incomeCategories'

export default function IncomeList({ incomes, onDelete }) {
  if (incomes.length === 0) return null

  const sorted = [...incomes].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <ul className="expense-list">
      {sorted.map((income) => {
        const category = incomeCategoryById(income.categoryId)
        return (
          <li key={income.id} className="expense-item">
            <span className="swatch" style={{ background: category.color }} />
            <div className="expense-details">
              <span className="expense-category">{category.label}</span>
              {income.note && <span className="expense-note">{income.note}</span>}
              <span className="expense-date">{income.date}</span>
            </div>
            <span className="expense-amount">{income.amount.toFixed(2)} €</span>
            <button
              type="button"
              className="delete-button"
              aria-label={`Einnahme ${category.label} ${income.amount.toFixed(2)} Euro löschen`}
              onClick={() => onDelete(income.id)}
            >
              ×
            </button>
          </li>
        )
      })}
    </ul>
  )
}
