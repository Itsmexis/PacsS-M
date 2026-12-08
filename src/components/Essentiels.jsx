import { essentiels } from '../config.js'
import Section from './Section.jsx'

export default function Essentiels() {
  return (
    <Section id="essentiels" title="L’essentiel">
      <div className="essentiels">
        {essentiels.map((e) => (
          <article key={e.titre} className="essentiel">
            <span className="essentiel__icone" aria-hidden>{e.icone}</span>
            <h3>{e.titre}</h3>
            <p>{e.texte}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
