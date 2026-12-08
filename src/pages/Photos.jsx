import { Link } from 'react-router-dom'

export default function Photos() {
  return (
    <section className="form-page">
      <div className="container container--narrow placeholder">
        <p className="eyebrow">Bientôt</p>
        <h1 className="section__title">Le mur photos 📸</h1>
        <p className="placeholder__texte">
          Le jour J, vous pourrez envoyer vos photos ici, et elles s’afficheront en direct pour tout le monde.
          <br />Revenez le 16 janvier !
        </p>
        <div className="placeholder__grille" aria-hidden>
          {Array.from({ length: 6 }, (_, i) => <span key={i} />)}
        </div>
        <Link to="/" className="btn btn--outline">Retour à l’accueil</Link>
      </div>
    </section>
  )
}
