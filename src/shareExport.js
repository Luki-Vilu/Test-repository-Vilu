const EXPORT_HEADER = 'AUSGABEN-EXPORT-v1'

function sanitize(text) {
  return text.replace(/[\n\r|]/g, ' ').trim()
}

export function toShareText(expenses) {
  const lines = expenses.map((e) =>
    [e.id, e.date, e.categoryId, e.amount, sanitize(e.note ?? '')].join('|'),
  )
  return [EXPORT_HEADER, ...lines].join('\n')
}

// Gibt die importierten Ausgaben zurück, oder null bei ungültigem Format.
export function parseShareText(text) {
  const lines = text.trim().split('\n').map((l) => l.trim()).filter(Boolean)
  if (lines[0] !== EXPORT_HEADER) return null

  const expenses = []
  for (const line of lines.slice(1)) {
    const [id, date, categoryId, amount, note] = line.split('|')
    if (!id || !date || !categoryId || !amount) continue
    expenses.push({ id, date, categoryId, amount: parseFloat(amount), note: note ?? '' })
  }
  return expenses
}

// Bestehende und importierte Ausgaben zusammenführen, Duplikate (gleiche id) überspringen.
export function mergeExpenses(existing, imported) {
  const existingIds = new Set(existing.map((e) => e.id))
  const newOnes = imported.filter((e) => !existingIds.has(e.id))
  return { merged: [...existing, ...newOnes], addedCount: newOnes.length }
}
