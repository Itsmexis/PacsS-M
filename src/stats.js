// Calculs de la page /stats, à partir des lignes brutes de la Google Sheet

const nbEnfants = (v) => (v === '5+' ? 5 : Number(v) || 0)
const oui = (v) => String(v).toLowerCase() === 'oui'

// Même prénom + nom (sans tenir compte des accents, majuscules, espaces) : on garde la dernière réponse
const normalise = (t = '') => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim()

export function dedupe(reponses) {
  const parPersonne = new Map()
  reponses.forEach((r, i) => {
    const cle = normalise(`${r.prenom} ${r.nom}`) || `anonyme-${i}`
    parPersonne.set(cle, r)
  })
  return [...parPersonne.values()]
}

// Les deux membres d'un couple ont répondu chacun en cochant « avec ma moitié » : ils sont comptés 2 fois
function couplesEnDouble(reponses) {
  const paires = []
  reponses.forEach((a, i) => {
    if (!oui(a.moitie)) return
    reponses.forEach((b, j) => {
      if (j <= i || !oui(b.moitie)) return
      const aCiteB = normalise(a.prenomMoitie) && normalise(a.prenomMoitie) === normalise(b.prenom)
      const bCiteA = normalise(b.prenomMoitie) && normalise(b.prenomMoitie) === normalise(a.prenom)
      if (aCiteB || bCiteA) paires.push([a, b])
    })
  })
  return paires.map(([a, b]) => ({ a: `${a.prenom} ${a.nom}`, b: `${b.prenom} ${b.nom}` }))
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
    couples: couplesEnDouble(reponses),
    allergies: reponses.filter((r) => (r.allergies || '').trim()).map((r) => ({ qui: `${r.prenom} ${r.nom}`, texte: r.allergies })),
  }
}
