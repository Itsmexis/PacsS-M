// Génère l'image du badge « Brigade de 11h » (1080×1080, PNG)
import { couple } from './config.js'

export async function genererBadge(prenom, lang = 'fr') {
  const en = lang === 'en'
  await document.fonts.ready
  await Promise.all([
    document.fonts.load('600 150px "Cormorant Garamond"'),
    document.fonts.load('italic 400 60px "Cormorant Garamond"'),
    document.fonts.load('600 40px Inter'),
  ]).catch(() => {})

  const S = 1080
  const c = Object.assign(document.createElement('canvas'), { width: S, height: S })
  const ctx = c.getContext('2d')

  // Fond
  ctx.fillStyle = '#f5f8f9'
  ctx.fillRect(0, 0, S, S)
  const g1 = ctx.createRadialGradient(150, 160, 0, 150, 160, 520)
  g1.addColorStop(0, 'rgba(156,185,198,.35)')
  g1.addColorStop(1, 'rgba(156,185,198,0)')
  ctx.fillStyle = g1
  ctx.fillRect(0, 0, S, S)
  const g2 = ctx.createRadialGradient(930, 940, 0, 930, 940, 520)
  g2.addColorStop(0, 'rgba(194,81,27,.16)')
  g2.addColorStop(1, 'rgba(194,81,27,0)')
  ctx.fillStyle = g2
  ctx.fillRect(0, 0, S, S)

  // Flocons
  ctx.fillStyle = 'rgba(150,168,186,.45)'
  for (let i = 0; i < 70; i++) {
    const x = (i * 173) % S, y = (i * 389) % S, r = 2 + ((i * 7) % 5)
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill()
  }

  // Cadre façon écusson
  ctx.strokeStyle = '#c2511b'
  ctx.lineWidth = 6
  roundRect(ctx, 60, 60, S - 120, S - 120, 48); ctx.stroke()
  ctx.strokeStyle = '#d3e0e6'
  ctx.lineWidth = 2
  roundRect(ctx, 84, 84, S - 168, S - 168, 36); ctx.stroke()

  ctx.textAlign = 'center'
  ctx.fillStyle = '#1c2f3d'
  ctx.font = '140px serif'
  ctx.fillText('⛷️', S / 2, 300)

  ctx.fillStyle = '#c2511b'
  ctx.font = '600 34px Inter, sans-serif'
  ctx.letterSpacing = '10px'
  ctx.fillText(en ? 'OFFICIAL MEMBER OF THE' : 'MEMBRE OFFICIEL·LE DE LA', S / 2 + 5, 395)
  ctx.letterSpacing = '0px'

  ctx.fillStyle = '#1c2f3d'
  ctx.font = '600 132px "Cormorant Garamond", Georgia, serif'
  ctx.fillText(en ? '11am Brigade' : 'Brigade de 11h', S / 2, 525)

  // Prénom (réduit si trop long)
  let taille = 110
  ctx.font = `italic 400 ${taille}px "Cormorant Garamond", Georgia, serif`
  while (ctx.measureText(prenom).width > S - 260 && taille > 50) {
    taille -= 6
    ctx.font = `italic 400 ${taille}px "Cormorant Garamond", Georgia, serif`
  }
  ctx.fillStyle = '#1f3a4d'
  ctx.fillText(prenom, S / 2, 680)

  ctx.fillStyle = '#50697a'
  ctx.font = 'italic 400 44px "Cormorant Garamond", Georgia, serif'
  ctx.fillText(en ? '“Tables don’t hold themselves.”' : '« Les tables ne se gardent pas toutes seules. »', S / 2, 790)

  ctx.fillStyle = '#1c2f3d'
  ctx.font = '500 30px Inter, sans-serif'
  ctx.fillText(en ? `${couple.prenom1} & ${couple.prenom2}’s PACS · 16 January · from 11am` : `PACS de ${couple.prenom1} & ${couple.prenom2} · 16 janvier · dès 11h`, S / 2, 900)
  ctx.fillStyle = '#4f7487'
  ctx.font = '600 28px Inter, sans-serif'
  ctx.fillText('sm.de-wit.fr', S / 2, 950)

  return new Promise((ok) => c.toBlob(ok, 'image/png'))
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}
