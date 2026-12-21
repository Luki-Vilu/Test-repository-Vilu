export default function BalanceSummary({ expenses, incomes }) {
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0)
  const totalIncomes = incomes.reduce((sum, i) => sum + i.amount, 0)
  const balance = totalIncomes - totalExpenses

  if (totalExpenses === 0 && totalIncomes === 0) return null

  return (
    <div className="balance-summary">
      <div className="balance-item">
        <span className="balance-label">Einnahmen</span>
        <span className="balance-value balance-positive">{totalIncomes.toFixed(2)} €</span>
      </div>
      <div className="balance-item">
        <span className="balance-label">Ausgaben</span>
        <span className="balance-value balance-negative">{totalExpenses.toFixed(2)} €</span>
      </div>
      <div className="balance-item balance-total">
        <span className="balance-label">Übrig</span>
        <span className={`balance-value ${balance >= 0 ? 'balance-positive' : 'balance-negative'}`}>
          {balance.toFixed(2)} €
        </span>
      </div>
    </div>
  )
}
