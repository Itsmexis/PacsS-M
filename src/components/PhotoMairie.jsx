import { useState } from 'react'
import { useLang } from '../i18n.jsx'

// Déposer la photo dans public/photo-mairie.jpg : elle s'affiche automatiquement.
// Tant qu'elle n'existe pas, rien ne s'affiche.
const SRC = `${import.meta.env.BASE_URL}photo-mairie.jpg`

export default function PhotoMairie() {
  const { t } = useLang()
  const [ok, setOk] = useState(true)
  if (!ok) return null
  return (
    <figure className="polaroid">
      <img src={SRC} alt={t({ fr: 'Sophie et Mike devant la mairie du 10e arrondissement', en: 'Sophie and Mike outside the 10th arrondissement town hall' })} onError={() => setOk(false)} />
      <figcaption>{t({ fr: 'Mairie du 10ᵉ — c’est signé ! ✍️', en: '10th arrondissement town hall: signed! ✍️' })}</figcaption>
    </figure>
  )
}
