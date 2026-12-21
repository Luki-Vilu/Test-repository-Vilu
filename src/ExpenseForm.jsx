import EntryForm from './EntryForm'
import { CATEGORIES } from './categories'

export default function ExpenseForm({ onAdd }) {
  return (
    <EntryForm
      categories={CATEGORIES}
      onAdd={onAdd}
      idPrefix="expense"
      submitLabel="Ausgabe hinzufügen"
    />
  )
}
