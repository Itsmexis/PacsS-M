import { useEffect, useState } from 'react'
import { genererBadge } from '../badge.js'

export default function BrigadeBadge({ prenom }) {
  const [badge, setBadge] = useState(null) // { blob, url }

  useEffect(() => {
    let url
    genererBadge(prenom).then((blob) => {
      url = URL.createObjectURL(blob)
      setBadge({ blob, url })
    })
    return () => url && URL.revokeObjectURL(url)
  }, [prenom])

  const fichier = () => new File([badge.blob], `brigade-de-11h-${prenom.toLowerCase()}.png`, { type: 'image/png' })
  const peutPartager = badge && navigator.canShare?.({ files: [fichier()] })

  const partager = async () => {
    try {
      await navigator.share({
        files: [fichier()],
        text: 'Je fais partie de la Brigade de 11h ⛷️ On prend les tables d’assaut au PACS de Sophie & Mike ! https://sm.de-wit.fr',
      })
    } catch {
      /* partage annulé */
    }
  }

  return (
    <div className="badge">
      <p className="eyebrow">Bienvenue dans la brigade</p>
      <h2 className="badge__titre">Vous êtes officiellement membre de la Brigade de 11h 🎖️</h2>
      <p className="badge__texte">Merci de nous aider à tenir les tables ! Voici votre badge, à partager sans modération.</p>
      {badge ? <img src={badge.url} alt={`Badge Brigade de 11h de ${prenom}`} className="badge__img" /> : <div className="badge__img badge__img--vide" />}
      <div className="badge__actions">
        {peutPartager && <button className="btn" onClick={partager}>Partager mon badge</button>}
        {badge && (
          <a className={`btn ${peutPartager ? 'btn--outline' : ''}`} href={badge.url} download={`brigade-de-11h-${prenom.toLowerCase()}.png`}>
            Télécharger
          </a>
        )}
      </div>
    </div>
  )
}
