import { useState } from 'react'

const todayISO = () => new Date().toISOString().slice(0, 10)

export default function EntryForm({ categories, onAdd, idPrefix, submitLabel }) {
  const [amount, setAmount] = useState('')
  const [categoryId, setCategoryId] = useState(categories[0].id)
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
    <form className="entry-form" onSubmit={handleSubmit}>
      <div className="field-row">
        <label htmlFor={`${idPrefix}-amount`}>Betrag (€)</label>
        <input
          id={`${idPrefix}-amount`}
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
        <label htmlFor={`${idPrefix}-category`}>Kategorie</label>
        <select
          id={`${idPrefix}-category`}
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>

      <div className="field-row">
        <label htmlFor={`${idPrefix}-date`}>Datum</label>
        <input
          id={`${idPrefix}-date`}
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <div className="field-row">
        <label htmlFor={`${idPrefix}-note`}>Notiz (optional)</label>
        <input
          id={`${idPrefix}-note`}
          type="text"
          placeholder="z.B. Wocheneinkauf"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>

      <button type="submit" className="add-button">
        {submitLabel}
      </button>
    </form>
  )
}
