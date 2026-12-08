/**
 * Reçoit les réponses du questionnaire (doPost) et alimente la page /#/stats (doGet).
 *
 * MISE À JOUR d'un script déjà déployé :
 * 1. Dans la Google Sheet → Extensions → Apps Script : remplace tout le code par celui-ci
 * 2. Change STATS_KEY ci-dessous (c'est le mot de passe de la page stats)
 * 3. Enregistre, puis Déployer → Gérer les déploiements → ✏️ (crayon) → Version : « Nouvelle version » → Déployer
 *    ⚠️ Ne crée PAS un nouveau déploiement : l'URL changerait et le site ne la connaîtrait plus.
 */
const STATS_KEY = 'change-moi'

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
  return json({ ok: true })
}

function doGet(e) {
  if (!e.parameter.key || e.parameter.key !== STATS_KEY) return json({ ok: false, error: 'unauthorized' })
  const values = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].getDataRange().getDisplayValues()
  const [headers, ...rows] = values
  const reponses = rows
    .filter((r) => r.some((c) => c !== ''))
    .map((r) => Object.fromEntries(headers.map((h, i) => [h, r[i]])))
  return json({ ok: true, reponses })
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}
