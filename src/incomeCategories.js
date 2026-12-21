// Feste Kategorien für Einnahmen, eigene Farben (nur in der Liste genutzt, nicht im Ausgaben-Kuchendiagramm).
export const INCOME_CATEGORIES = [
  { id: 'gehalt', label: 'Gehalt', color: '#4a3aa7' },
  { id: 'nebenjob', label: 'Nebenjob', color: '#e34948' },
  { id: 'geschenk', label: 'Geschenk', color: '#1baf7a' },
  { id: 'sonstiges', label: 'Sonstiges', color: '#008300' },
]

export function incomeCategoryById(id) {
  return INCOME_CATEGORIES.find((c) => c.id === id) ?? INCOME_CATEGORIES[INCOME_CATEGORIES.length - 1]
}
