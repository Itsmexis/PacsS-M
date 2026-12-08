import { useEffect, useState } from 'react'
import { genererBadge } from '../badge.js'

export default function BrigadeBadge({ prenom, lang = 'fr' }) {
  const t = (v) => v[lang] ?? v.fr
  const [badge, setBadge] = useState(null) // { blob, url }

  useEffect(() => {
    let url
    genererBadge(prenom, lang).then((blob) => {
      url = URL.createObjectURL(blob)
      setBadge({ blob, url })
    })
    return () => url && URL.revokeObjectURL(url)
  }, [prenom, lang])

  const fichier = () => new File([badge.blob], `brigade-de-11h-${prenom.toLowerCase()}.png`, { type: 'image/png' })
  const peutPartager = badge && navigator.canShare?.({ files: [fichier()] })

  const partager = async () => {
    try {
      await navigator.share({
        files: [fichier()],
        text: t({
          fr: 'Je fais partie de la Brigade de 11h ⛷️ On prend les tables d’assaut au PACS de Sophie & Mike ! https://sm.de-wit.fr',
          en: 'I’m in the 11am Brigade ⛷️ We’re storming the tables at Sophie & Mike’s PACS party! https://sm.de-wit.fr/?lang=en',
        }),
      })
    } catch {
      /* partage annulé */
    }
  }

  return (
    <div className="badge">
      <p className="eyebrow">{t({ fr: 'Bienvenue dans la brigade', en: 'Welcome to the brigade' })}</p>
      <h2 className="badge__titre">{t({ fr: 'Vous êtes officiellement membre de la Brigade de 11h 🎖️', en: 'You’re officially a member of the 11am Brigade 🎖️' })}</h2>
      <p className="badge__texte">{t({ fr: 'Merci de nous aider à tenir les tables ! Voici votre badge, à partager sans modération.', en: 'Thanks for helping us hold the tables! Here’s your badge, share it as much as you like.' })}</p>
      {badge ? <img src={badge.url} alt={t({ fr: `Badge Brigade de 11h de ${prenom}`, en: `${prenom}’s 11am Brigade badge` })} className="badge__img" /> : <div className="badge__img badge__img--vide" />}
      <div className="badge__actions">
        {peutPartager && <button className="btn" onClick={partager}>{t({ fr: 'Partager mon badge', en: 'Share my badge' })}</button>}
        {badge && (
          <a className={`btn ${peutPartager ? 'btn--outline' : ''}`} href={badge.url} download={`brigade-de-11h-${prenom.toLowerCase()}.png`}>
            {t({ fr: 'Télécharger', en: 'Download' })}
          </a>
        )}
      </div>
    </div>
  )
}
