import { useState } from 'react'
import { CATEGORIES } from './categories'

const todayISO = () => new Date().toISOString().slice(0, 10)

export default function ExpenseForm({ onAdd }) {
  const [amount, setAmount] = useState('')
  const [categoryId, setCategoryId] = useState(CATEGORIES[0].id)
  const [date, setDate] = useState(todayISO())
  const [note, setNote] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const parsedAmount = parseFloat(amount.replace(',', '.'))
    if (!parsedAmount || parsedAmount <= 0) return

    onAdd({
      id: crypto.randomUUID(),
      amount: parsedAmount,
      categoryId,
      date,
      note: note.trim(),
    })

    setAmount('')
    setNote('')
    setDate(todayISO())
  }

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <div className="field-row">
        <label htmlFor="amount">Betrag (€)</label>
        <input
          id="amount"
          type="number"
          inputMode="decimal"
          step="0.01"
          min="0"
          placeholder="0,00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </div>

      <div className="field-row">
        <label htmlFor="category">Kategorie</label>
        <select id="category" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
          {CATEGORIES.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>

      <div className="field-row">
        <label htmlFor="date">Datum</label>
        <input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>

      <div className="field-row">
        <label htmlFor="note">Notiz (optional)</label>
        <input
          id="note"
          type="text"
          placeholder="z.B. Wocheneinkauf"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>

      <button type="submit" className="add-button">
        Ausgabe hinzufügen
      </button>
    </form>
  )
}
