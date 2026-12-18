import { useState } from 'react'
import { toShareText, parseShareText, mergeExpenses } from './shareExport'

export default function ShareExport({ expenses, onImport }) {
  const [shareStatus, setShareStatus] = useState('idle') // idle | copied | error
  const [importOpen, setImportOpen] = useState(false)
  const [importText, setImportText] = useState('')
  const [importMessage, setImportMessage] = useState('')

  async function handleShare() {
    const text = toShareText(expenses)
    if (navigator.share) {
      try {
        await navigator.share({ text, title: 'Meine Ausgaben' })
        return
      } catch {
        // Nutzer hat abgebrochen oder Teilen nicht verfügbar — als Fallback kopieren
      }
    }
    try {
      await navigator.clipboard.writeText(text)
      setShareStatus('copied')
    } catch {
      setShareStatus('error')
    }
    setTimeout(() => setShareStatus('idle'), 2000)
  }

  function handleImportSubmit() {
    const imported = parseShareText(importText)
    if (!imported) {
      setImportMessage('Das sieht nicht nach einem gültigen Export aus. Bitte den kompletten Text einfügen.')
      return
    }
    const { merged, addedCount } = mergeExpenses(expenses, imported)
    onImport(merged)
    setImportMessage(
      addedCount > 0
        ? `${addedCount} neue Ausgabe(n) übernommen.`
        : 'Keine neuen Ausgaben gefunden (alles schon vorhanden).',
    )
    setImportText('')
  }

  return (
    <div className="share-export">
      <div className="share-export-buttons">
        <button type="button" className="share-button" onClick={handleShare}>
          {shareStatus === 'copied'
            ? 'Kopiert! In WhatsApp einfügen'
            : shareStatus === 'error'
              ? 'Fehlgeschlagen, erneut versuchen'
              : 'Teilen'}
        </button>
        <button type="button" className="import-button" onClick={() => setImportOpen(true)}>
          Importieren
        </button>
      </div>

      {importOpen && (
        <div className="import-modal">
          <p>Füge hier den Text ein, den du von deiner Partnerin/deinem Partner bekommen hast:</p>
          <textarea
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder="AUSGABEN-EXPORT-v1&#10;..."
            rows={6}
          />
          {importMessage && <p className="import-message">{importMessage}</p>}
          <div className="import-modal-buttons">
            <button type="button" className="add-button" onClick={handleImportSubmit}>
              Übernehmen
            </button>
            <button
              type="button"
              className="cancel-button"
              onClick={() => {
                setImportOpen(false)
                setImportText('')
                setImportMessage('')
              }}
            >
              Schließen
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
