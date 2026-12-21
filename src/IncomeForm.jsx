import EntryForm from './EntryForm'
import { INCOME_CATEGORIES } from './incomeCategories'

export default function IncomeForm({ onAdd }) {
  return (
    <EntryForm
      categories={INCOME_CATEGORIES}
      onAdd={onAdd}
      idPrefix="income"
      submitLabel="Einnahme hinzufügen"
    />
  )
}
