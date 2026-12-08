import { useCallback, useEffect, useRef, useState } from 'react'
import { formEndpoint } from '../config.js'
import { envoyerPhoto, listerPhotos, urlDrive } from '../photos.js'
import Visionneuse from '../components/Visionneuse.jsx'
import Icone from '../components/Icone.jsx'
import { useLang } from '../i18n.jsx'

const STORAGE = 'pacs-prenom'
const ACTUALISATION = 20000 // le mur se met à jour tout seul toutes les 20 s

export default function Photos() {
  const [photos, setPhotos] = useState(null)
  const [etat, setEtat] = useState('chargement') // chargement | ok | indisponible
  const [prenom, setPrenom] = useState(() => localStorage.getItem(STORAGE) || '')
  const [envoi, setEnvoi] = useState(null) // { fait, total } | 'merci' | 'erreur'
  const [ouverte, setOuverte] = useState(null)
  const input = useRef(null)
  const { t, lang } = useLang()

  const charger = useCallback(async () => {
    try {
      setPhotos(await listerPhotos())
      setEtat('ok')
    } catch {
      setEtat((e) => (e === 'ok' ? 'ok' : 'indisponible'))
    }
  }, [])

  useEffect(() => {
    if (!formEndpoint) return
    charger()
    const id = setInterval(() => document.visibilityState === 'visible' && charger(), ACTUALISATION)
    return () => clearInterval(id)
  }, [charger])

  const choisir = async (e) => {
    const fichiers = [...e.target.files].filter((f) => f.type.startsWith('image/')).slice(0, 15)
    e.target.value = ''
    if (!fichiers.length) return
    localStorage.setItem(STORAGE, prenom.trim())
    try {
      for (let i = 0; i < fichiers.length; i++) {
        setEnvoi({ fait: i, total: fichiers.length })
        await envoyerPhoto(fichiers[i], prenom.trim())
      }
      setEnvoi('merci')
      setTimeout(charger, 1500)
      setTimeout(() => setEnvoi(null), 5000)
    } catch (err) {
      console.error(err)
      setEnvoi('erreur')
    }
  }

  const enCours = envoi && typeof envoi === 'object'

  return (
    <section className="form-page">
      <div className="container">
        <div className="mur__entete">
          <Icone nom="photo" taille={40} className="mur__icone" />
          <p className="eyebrow">{t({ fr: 'En direct', en: 'Live' })}</p>
          <h1 className="section__title">{t({ fr: 'Le mur photos', en: 'Photo wall' })}</h1>
          <p className="mur__intro">{t({ fr: 'Partagez vos plus belles photos de la journée : elles apparaissent ici pour tout le monde.', en: 'Share your best photos of the day: they show up here for everyone.' })}</p>

          <div className="mur__envoi">
            <label className="mur__prenom">
              {t({ fr: 'Votre prénom', en: 'Your first name' })}
              <input value={prenom} onChange={(e) => setPrenom(e.target.value)} placeholder={t({ fr: 'ex. Julie', en: 'e.g. Julie' })} maxLength={40} />
            </label>
            <input ref={input} type="file" accept="image/*" multiple hidden onChange={choisir} />
            <button className="btn" onClick={() => input.current.click()} disabled={enCours || !formEndpoint}>
              {enCours ? `${t({ fr: 'Envoi', en: 'Sending' })} ${envoi.fait + 1} / ${envoi.total}…` : t({ fr: 'Ajouter mes photos', en: 'Add my photos' })}
            </button>
          </div>
          {envoi === 'merci' && <p className="mur__message">{t({ fr: 'Merci ! Vos photos arrivent sur le mur 🎉', en: 'Thanks! Your photos are on their way to the wall 🎉' })}</p>}
          {envoi === 'erreur' && <p className="form-error">{t({ fr: 'Oups, l’envoi a échoué. Réessayez (en Wi-Fi si possible).', en: 'Oops, the upload failed. Try again (on Wi-Fi if you can).' })}</p>}
        </div>

        {etat === 'chargement' && <p className="mur__vide">{t({ fr: 'Chargement…', en: 'Loading…' })}</p>}
        {etat === 'indisponible' && <p className="mur__vide">{t({ fr: 'Le mur photos n’est pas encore ouvert. Revenez le 16 janvier !', en: 'The photo wall isn’t open yet. Come back on 16 January!' })}</p>}
        {etat === 'ok' && photos.length === 0 && <p className="mur__vide">{t({ fr: 'Aucune photo pour l’instant… Soyez le ou la premier·e !', en: 'No photos yet… Be the first!' })}</p>}

        {etat === 'ok' && photos.length > 0 && (
          <>
            <p className="mur__compteur">{photos.length} photo{photos.length > 1 ? 's' : ''}</p>
            <div className="mur">
              {photos.map((p, i) => (
                <button key={p.id} className="mur__photo" onClick={() => setOuverte(i)}>
                  <img src={urlDrive(p.id, 700)} alt={p.prenom ? `${lang === 'en' ? 'Photo by' : 'Photo de'} ${p.prenom}` : 'Photo'} loading="lazy" referrerPolicy="no-referrer" />
                  {p.prenom && <span className="mur__auteur">📷 {p.prenom}</span>}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {ouverte !== null && photos && (
        <Visionneuse
          photos={photos.map((p) => ({ src: urlDrive(p.id, 1800), legende: p.prenom ? `📷 ${p.prenom}` : '' }))}
          index={ouverte}
          onChange={setOuverte}
          onClose={() => setOuverte(null)}
        />
      )}
    </section>
  )
}
