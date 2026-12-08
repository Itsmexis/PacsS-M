import { Link } from 'react-router-dom'
import Icone from '../components/Icone.jsx'
import { useLang } from '../i18n.jsx'

export default function NotFound() {
  const { t } = useLang()
  return (
    <section className="form-page">
      <div className="container container--narrow perdu">
        <Icone nom="montagne" taille={72} className="perdu__emoji" />
        <p className="eyebrow">{t({ fr: 'Erreur 404', en: 'Error 404' })}</p>
        <h1 className="section__title">{t({ fr: 'Perdu dans la neige ?', en: 'Lost in the snow?' })}</h1>
        <p className="perdu__texte">{t({ fr: 'Cette page a dû partir en hors-piste. Pas de panique, on vous ramène à la station.', en: 'This page went off-piste. Don’t panic, we’ll take you back to the resort.' })}</p>
        <Link to="/" className="btn">{t({ fr: 'Retour à l’accueil', en: 'Back to home' })}</Link>
      </div>
    </section>
  )
}
