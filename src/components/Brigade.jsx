import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { formEndpoint } from '../config.js'
import Section from './Section.jsx'

// Tableau d'honneur : invités qui arrivent avant 11h30 (lu depuis la Google Sheet)
export default function Brigade() {
  // La section est toujours visible ; la liste se remplit dès que le script Google répond
  const [membres, setMembres] = useState([])

  useEffect(() => {
    if (!formEndpoint) return
    fetch(`${formEndpoint}?action=brigade`)
      .then((r) => r.json())
      .then((j) => {
        if (j.ok && Array.isArray(j.membres)) setMembres(j.membres)
        else console.warn('Brigade : réponse inattendue du script Google', j)
      })
      .catch((err) => console.warn('Brigade : script Google injoignable', err))
  }, [])
  const personnes = membres.reduce((n, m) => n + (m.moitie ? 2 : 1), 0)

  return (
    <Section id="brigade" eyebrow="Tableau d’honneur" title="La Brigade de 11h">
      <div className="brigade">
        <div className="brigade__compteur">
          <span className="brigade__nombre">{personnes}</span>
          <span>personne{personnes > 1 ? 's' : ''} engagée{personnes > 1 ? "s" : ""} à être là entre 11h et 11h30</span>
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
        <Link to="/questionnaire" className="btn btn--outline">Rejoindre la brigade</Link>
      </div>
    </Section>
  )
}
