import { Link } from 'react-router-dom'
import { useBrigade } from '../useBrigade.js'
import Section from './Section.jsx'

// Tableau d'honneur : invités qui sont là dès 11h (lu depuis la Google Sheet)
export default function Brigade() {
  const { membres, personnes } = useBrigade()

  return (
    <Section id="brigade" title="La Brigade de 11h">
      <div className="brigade">
        <div className="brigade__compteur">
          <span className="brigade__nombre">{personnes}</span>
          <span>personne{personnes > 1 ? 's' : ''} engagée{personnes > 1 ? "s" : ""} à être là dès 11h</span>
        </div>
        {membres.length > 0 ? (
          <ul className="brigade__liste">
            {membres.map((m, i) => (
              <li key={i} className="brigade__membre">
                🎖️ {m.prenom} {m.initiale}{m.moitie && <span className="brigade__plus"> +1</span>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="brigade__vide">Personne encore… Soyez le ou la premier·e !</p>
        )}
        <Link to="/questionnaire" className="btn">Rejoindre la Brigade</Link>
      </div>
    </Section>
  )
}
