/**
 * Reçoit les réponses du questionnaire et les ajoute dans une Google Sheet.
 *
 * 1. Crée une Google Sheet vide → Extensions → Apps Script
 * 2. Colle ce code, enregistre
 * 3. Déployer → Nouveau déploiement → Type « Application Web »
 *    - Exécuter en tant que : Moi
 *    - Qui a accès : Tout le monde
 * 4. Copie l'URL (https://script.google.com/macros/s/.../exec)
 *    → VITE_FORM_ENDPOINT dans .env (local) ou secret GitHub (déploiement)
 */
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
  const data = e.parameter
  let headers = sheet.getLastRow() ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0] : []
  // Ajoute automatiquement les colonnes manquantes
  Object.keys(data).forEach((k) => {
    if (!headers.includes(k)) {
      headers.push(k)
      sheet.getRange(1, headers.length).setValue(k)
    }
  })
  sheet.appendRow(headers.map((h) => data[h] ?? ''))
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON)
}
