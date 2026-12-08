import { useCallback, useEffect, useRef, useState } from 'react'
import { formEndpoint } from '../config.js'
import { envoyerPhoto, listerPhotos, urlDrive } from '../photos.js'
import Visionneuse from '../components/Visionneuse.jsx'
import Icone from '../components/Icone.jsx'

const STORAGE = 'pacs-prenom'
const ACTUALISATION = 20000 // le mur se met à jour tout seul toutes les 20 s

export default function Photos() {
  const [photos, setPhotos] = useState(null)
  const [etat, setEtat] = useState('chargement') // chargement | ok | indisponible
  const [prenom, setPrenom] = useState(() => localStorage.getItem(STORAGE) || '')
  const [envoi, setEnvoi] = useState(null) // { fait, total } | 'merci' | 'erreur'
  const [ouverte, setOuverte] = useState(null)
  const input = useRef(null)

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
          <p className="eyebrow">En direct</p>
          <h1 className="section__title">Le mur photos</h1>
          <p className="mur__intro">Partagez vos plus belles photos de la journée : elles apparaissent ici pour tout le monde.</p>

          <div className="mur__envoi">
            <label className="mur__prenom">
              Votre prénom
              <input value={prenom} onChange={(e) => setPrenom(e.target.value)} placeholder="ex. Julie" maxLength={40} />
            </label>
            <input ref={input} type="file" accept="image/*" multiple hidden onChange={choisir} />
            <button className="btn" onClick={() => input.current.click()} disabled={enCours || !formEndpoint}>
              {enCours ? `Envoi ${envoi.fait + 1} / ${envoi.total}…` : 'Ajouter mes photos'}
            </button>
          </div>
          {envoi === 'merci' && <p className="mur__message">Merci ! Vos photos arrivent sur le mur 🎉</p>}
          {envoi === 'erreur' && <p className="form-error">Oups, l’envoi a échoué. Réessayez (en Wi-Fi si possible).</p>}
        </div>

        {etat === 'chargement' && <p className="mur__vide">Chargement…</p>}
        {etat === 'indisponible' && <p className="mur__vide">Le mur photos n’est pas encore ouvert. Revenez le 16 janvier !</p>}
        {etat === 'ok' && photos.length === 0 && <p className="mur__vide">Aucune photo pour l’instant… Soyez le ou la premier·e !</p>}

        {etat === 'ok' && photos.length > 0 && (
          <>
            <p className="mur__compteur">{photos.length} photo{photos.length > 1 ? 's' : ''}</p>
            <div className="mur">
              {photos.map((p, i) => (
                <button key={p.id} className="mur__photo" onClick={() => setOuverte(i)}>
                  <img src={urlDrive(p.id, 700)} alt={p.prenom ? `Photo de ${p.prenom}` : 'Photo'} loading="lazy" referrerPolicy="no-referrer" />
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
