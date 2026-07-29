// Feste Kategorien mit Farben aus der validierten kategorialen Palette (fixe Reihenfolge, nicht zyklisch).
export const CATEGORIES = [
  { id: 'essen', label: 'Essen', color: '#2a78d6' },
  { id: 'miete', label: 'Miete', color: '#eb6834' },
  { id: 'transport', label: 'Transport', color: '#1baf7a' },
  { id: 'freizeit', label: 'Freizeit', color: '#eda100' },
  { id: 'shopping', label: 'Shopping', color: '#e87ba4' },
  { id: 'sonstiges', label: 'Sonstiges', color: '#008300' },
]

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1]
}
