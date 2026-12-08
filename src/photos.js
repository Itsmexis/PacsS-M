import { formEndpoint } from './config.js'

// URL d'affichage d'une image Google Drive (dossier partagé « tous les utilisateurs disposant du lien »)
export const urlDrive = (id, largeur = 800) => `https://lh3.googleusercontent.com/d/${id}=w${largeur}`

export async function listerPhotos() {
  const res = await fetch(`${formEndpoint}?action=photos`)
  const json = await res.json()
  if (!json.ok) throw new Error('script-pas-a-jour')
  return json.photos
}

// Réduit la photo (max 1920 px, JPEG) avant envoi : rapide même en 4G
async function compresser(file, max = 1920) {
  const bitmap = await createImageBitmap(file)
  const ratio = Math.min(1, max / Math.max(bitmap.width, bitmap.height))
  const c = document.createElement('canvas')
  c.width = Math.round(bitmap.width * ratio)
  c.height = Math.round(bitmap.height * ratio)
  c.getContext('2d').drawImage(bitmap, 0, 0, c.width, c.height)
  bitmap.close?.()
  const blob = await new Promise((ok) => c.toBlob(ok, 'image/jpeg', 0.85))
  const dataUrl = await new Promise((ok) => {
    const r = new FileReader()
    r.onload = () => ok(r.result)
    r.readAsDataURL(blob)
  })
  return dataUrl.split(',')[1]
}

export async function envoyerPhoto(file, prenom) {
  const body = new FormData()
  body.append('action', 'photo')
  body.append('prenom', prenom)
  body.append('data', await compresser(file))
  // Google Apps Script ne gère pas CORS en POST : envoi « opaque »
  await fetch(formEndpoint, { method: 'POST', body, mode: 'no-cors' })
}
