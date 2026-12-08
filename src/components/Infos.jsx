import { infos } from '../config.js'
import Section from './Section.jsx'
import { selectSpot } from './PlanMarche.jsx'

export default function Infos() {
  return (
    <Section id="infos" eyebrow="Bon à savoir" title="Infos pratiques">
      <div className="cards">
        {infos.map((i) => (
          <article key={i.titre} className="card">
            <span className="card__icon" aria-hidden>{i.icone}</span>
            <h3>{i.titre}</h3>
            <p>{i.texte}</p>
            {i.lien && (
              <button className="card__lien" onClick={() => selectSpot(i.lien.spot)}>
                {i.lien.label} →
              </button>
            )}
          </article>
        ))}
      </div>
    </Section>
  )
}
