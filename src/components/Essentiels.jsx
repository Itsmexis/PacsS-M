import { Link } from 'react-router-dom'
import { essentiels } from '../config.js'
import Section from './Section.jsx'

export default function Essentiels() {
  return (
    <Section id="essentiels" eyebrow="À ne pas rater" title="L’essentiel">
      <div className="essentiels">
        {essentiels.map((e, i) => (
          <article key={e.titre} className="essentiel">
            <span className="essentiel__num">0{i + 1}</span>
            <span className="essentiel__icone" aria-hidden>{e.icone}</span>
            <h3>{e.titre}</h3>
            <p>{e.texte}</p>
            {e.lien && <Link to={e.lien.to} className="btn btn--small essentiel__lien">{e.lien.label}</Link>}
          </article>
        ))}
      </div>
    </Section>
  )
}
