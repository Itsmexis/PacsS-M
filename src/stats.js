// Calculs de la page /stats, à partir des lignes brutes de la Google Sheet

const nbEnfants = (v) => (v === '5+' ? 5 : Number(v) || 0)
const oui = (v) => String(v).toLowerCase() === 'oui'

// Un même email qui répond deux fois : on garde sa dernière réponse
export function dedupe(reponses) {
  const parEmail = new Map()
  reponses.forEach((r, i) => {
    const cle = (r.email || '').trim().toLowerCase() || `sans-email-${i}`
    parEmail.set(cle, r)
  })
  return [...parEmail.values()]
}

export function computeStats(brutes) {
  const reponses = dedupe(brutes).map((r) => {
    const adultes = 1 + (oui(r.moitie) ? 1 : 0)
    const enfants = nbEnfants(r.enfants)
    return { ...r, adultes, enfants, babysitter: enfants > 0 && oui(r.babysitter) }
  })
  const somme = (f) => reponses.reduce((n, r) => n + f(r), 0)
  return {
    reponses,
    doublons: brutes.length - reponses.length,
    foyers: reponses.length,
    adultes: somme((r) => r.adultes),
    enfants: somme((r) => r.enfants),
    moities: somme((r) => (oui(r.moitie) ? 1 : 0)),
    avant1130: {
      foyers: somme((r) => (oui(r.avant1130) ? 1 : 0)),
      personnes: somme((r) => (oui(r.avant1130) ? r.adultes : 0)),
    },
    babysitter: {
      enfants: somme((r) => (r.babysitter ? r.enfants : 0)),
      foyers: somme((r) => (r.babysitter ? 1 : 0)),
    },
    huitres: {
      foyers: somme((r) => (oui(r.huitres) ? 1 : 0)),
      personnes: somme((r) => (oui(r.huitres) ? r.adultes : 0)),
    },
    allergies: reponses.filter((r) => (r.allergies || '').trim()).map((r) => ({ qui: `${r.prenom} ${r.nom}`, texte: r.allergies })),
  }
}
