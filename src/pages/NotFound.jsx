import { Link } from 'react-router-dom'
import Icone from '../components/Icone.jsx'

export default function NotFound() {
  return (
    <section className="form-page">
      <div className="container container--narrow perdu">
        <Icone nom="montagne" taille={72} className="perdu__emoji" />
        <p className="eyebrow">Erreur 404</p>
        <h1 className="section__title">Perdu dans la neige ?</h1>
        <p className="perdu__texte">Cette page a dû partir en hors-piste. Pas de panique, on vous ramène à la station.</p>
        <Link to="/" className="btn">Retour à l’accueil</Link>
      </div>
    </section>
  )
}
