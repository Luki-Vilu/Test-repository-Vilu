import { categoryById } from './categories'

function toGermanDate(isoDate) {
  const [year, month, day] = isoDate.split('-')
  return `${day}.${month}.${year}`
}

function toGermanAmount(amount) {
  return amount.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

// Tab-getrennt, damit Excel die Werte beim Einfügen direkt in Spalten aufteilt.
export function toExcelRows(expenses) {
  const chronological = [...expenses].sort((a, b) => a.date.localeCompare(b.date))

  return chronological
    .map((expense) => {
      const category = categoryById(expense.categoryId)
      return [
        toGermanDate(expense.date),
        category.label,
        toGermanAmount(expense.amount),
        expense.note ?? '',
      ].join('\t')
    })
    .join('\n')
}
