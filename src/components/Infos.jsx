import { infos } from '../config.js'
import Section from './Section.jsx'
import Icone from './Icone.jsx'
import { selectSpot } from './PlanMarche.jsx'

export default function Infos() {
  return (
    <Section id="infos" title="Infos pratiques">
      <div className="cards">
        {infos.map((i) => (
          <article key={i.titre} className="card">
            <Icone nom={i.icone} className="card__icon" />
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
