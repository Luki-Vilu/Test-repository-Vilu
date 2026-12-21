function loadList(key) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveList(key, items) {
  localStorage.setItem(key, JSON.stringify(items))
}

export function loadExpenses() {
  return loadList('expenses')
}

export function saveExpenses(expenses) {
  saveList('expenses', expenses)
}

export function loadIncomes() {
  return loadList('incomes')
}

export function saveIncomes(incomes) {
  saveList('incomes', incomes)
}
