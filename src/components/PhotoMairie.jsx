import { useState } from 'react'

// Déposer la photo dans public/photo-mairie.jpg : elle s'affiche automatiquement.
// Tant qu'elle n'existe pas, rien ne s'affiche.
const SRC = `${import.meta.env.BASE_URL}photo-mairie.jpg`

export default function PhotoMairie() {
  const [ok, setOk] = useState(true)
  if (!ok) return null
  return (
    <figure className="polaroid">
      <img src={SRC} alt="Sophie et Mike devant la mairie du 10e arrondissement" onError={() => setOk(false)} />
      <figcaption>Mairie du 10ᵉ — c’est signé ! ✍️</figcaption>
    </figure>
  )
}
