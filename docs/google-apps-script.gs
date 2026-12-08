/**
 * Reçoit les réponses du questionnaire (doPost) et alimente la page /#/stats (doGet).
 *
 * MISE À JOUR d'un script déjà déployé :
 * 0. Après avoir collé le code : choisis la fonction « autoriser » en haut de l'éditeur → ▶ Exécuter
 *    → accepte l'accès à Google Drive (« Paramètres avancés → Accéder à… » si Google avertit).
 * 1. Dans la Google Sheet → Extensions → Apps Script : remplace tout le code par celui-ci
 * 2. Change STATS_KEY ci-dessous (c'est le mot de passe de la page stats)
 * 3. Enregistre, puis Déployer → Gérer les déploiements → ✏️ (crayon) → Version : « Nouvelle version » → Déployer
 *    ⚠️ Ne crée PAS un nouveau déploiement : l'URL changerait et le site ne la connaîtrait plus.
 */
const STATS_KEY = 'change-moi'

// Dossier Google Drive du mur photos
const DOSSIER_PHOTOS = '1GIsEQBE9IbVR0vKqWGYTrsMFr5m0CoB7'

/**
 * À lancer UNE FOIS depuis l'éditeur (menu déroulant en haut → « autoriser » → ▶ Exécuter).
 * Déclenche l'autorisation Google Drive et vérifie que le dossier photos est accessible.
 * (Ne lance pas doPost / doGet depuis l'éditeur : elles ne marchent qu'appelées par le site.)
 */
function autoriser() {
  const dossier = DriveApp.getFolderById(DOSSIER_PHOTOS)
  const feuille = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
  Logger.log('✅ Dossier photos : « ' + dossier.getName() + ' » (' + listerPhotos().length + ' photo(s))')
  Logger.log('✅ Feuille réponses : « ' + feuille.getName() + ' » (' + Math.max(0, feuille.getLastRow() - 1) + ' réponse(s))')
  Logger.log('✅ Brigade de 11h : ' + brigade().length + ' membre(s)')
}

function doPost(e) {
  if (!e) return autoriser() // lancé depuis l'éditeur : on fait juste la vérification
  if (e.parameter.action === 'photo') return ajouterPhoto(e.parameter)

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
  if (!e) return autoriser() // lancé depuis l'éditeur : on fait juste la vérification
  // Public : liste des photos du mur
  if (e.parameter.action === 'photos') return json({ ok: true, photos: listerPhotos() })

  // Public : tableau d'honneur de la Brigade de 11h (prénom + initiale seulement)
  if (e.parameter.action === 'brigade') return json({ ok: true, membres: brigade() })

  if (!e.parameter.key || e.parameter.key !== STATS_KEY) return json({ ok: false, error: 'unauthorized' })
  const values = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].getDataRange().getDisplayValues()
  if (values.length < 2) return json({ ok: true, reponses: [] })
  const [headers, ...rows] = values
  const reponses = rows
    .filter((r) => r.some((c) => c !== ''))
    .map((r) => Object.fromEntries(headers.map((h, i) => [h, r[i]])))
  return json({ ok: true, reponses })
}

function brigade() {
  const values = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].getDataRange().getDisplayValues()
  if (values.length < 2) return [] // feuille vide ou en-têtes seuls
  const [headers, ...rows] = values
  const col = (nom) => headers.indexOf(nom)
  const parPersonne = new Map()
  rows.forEach((r) => {
    const prenom = String(r[col('prenom')] || '').trim()
    const nom = String(r[col('nom')] || '').trim()
    if (!prenom) return
    // Même personne qui répond deux fois : on garde sa dernière réponse
    parPersonne.set((prenom + ' ' + nom).toLowerCase(), {
      prenom,
      initiale: nom ? nom[0].toUpperCase() + '.' : '',
      moitie: String(r[col('moitie')]).toLowerCase() === 'oui',
      brigade: String(r[col('avant1130')]).toLowerCase() === 'oui',
    })
  })
  return [...parPersonne.values()].filter((m) => m.brigade).map(({ prenom, initiale, moitie }) => ({ prenom, initiale, moitie }))
}

function ajouterPhoto(p) {
  const prenom = String(p.prenom || '').trim().slice(0, 40)
  const nom = Date.now() + '-' + (prenom.replace(/[^A-Za-z0-9-]/g, '') || 'invite') + '.jpg'
  const blob = Utilities.newBlob(Utilities.base64Decode(p.data), 'image/jpeg', nom)
  const fichier = DriveApp.getFolderById(DOSSIER_PHOTOS).createFile(blob)
  fichier.setDescription(prenom)
  try {
    fichier.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW)
  } catch (err) {
    // Partage déjà hérité du dossier
  }
  return json({ ok: true, id: fichier.getId() })
}

function listerPhotos() {
  const fichiers = DriveApp.getFolderById(DOSSIER_PHOTOS).getFiles()
  const photos = []
  while (fichiers.hasNext() && photos.length < 1000) {
    const f = fichiers.next()
    if (!f.getMimeType().startsWith('image/') || f.isTrashed()) continue
    photos.push({ id: f.getId(), prenom: f.getDescription() || '', date: f.getDateCreated().toISOString() })
  }
  return photos.sort((a, b) => (a.date < b.date ? 1 : -1))
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}
