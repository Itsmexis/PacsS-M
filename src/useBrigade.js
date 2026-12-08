import { useEffect, useState } from 'react'
import { formEndpoint } from './config.js'

// Une seule requête partagée entre l'accueil (badge) et la section Brigade
let requete = null
const charger = () => {
  if (!requete) {
    requete = fetch(`${formEndpoint}?action=brigade`)
      .then((r) => r.json())
      .then((j) => {
        if (j.ok && Array.isArray(j.membres)) return j.membres
        console.warn('Brigade : réponse inattendue du script Google', j)
        return []
      })
      .catch((err) => {
        console.warn('Brigade : script Google injoignable', err)
        requete = null // on retentera à la prochaine visite de la page
        return []
      })
  }
  return requete
}

export function useBrigade() {
  const [membres, setMembres] = useState([])
  useEffect(() => {
    if (!formEndpoint) return
    let actif = true
    charger().then((m) => actif && setMembres(m))
    return () => {
      actif = false
    }
  }, [])
  const personnes = membres.reduce((n, m) => n + (m.moitie ? 2 : 1), 0)
  return { membres, personnes }
}
