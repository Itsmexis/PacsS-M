import { essentiels } from '../config.js'
import Section from './Section.jsx'
import Icone from './Icone.jsx'

export default function Essentiels() {
  return (
    <Section id="essentiels" title="L’essentiel">
      <div className="essentiels">
        {essentiels.map((e) => (
          <article key={e.titre} className="essentiel">
            <Icone nom={e.icone} className="essentiel__icone" />
            <h3>{e.titre}</h3>
            <p>{e.texte}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
