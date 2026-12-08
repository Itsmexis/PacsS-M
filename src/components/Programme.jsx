import { programme } from '../config.js'
import Section from './Section.jsx'

export default function Programme() {
  return (
    <Section id="programme" eyebrow="Le jour J" title="Programme">
      <ol className="timeline">
        {programme.map((p) => (
          <li key={p.heure + p.titre} className="timeline__item">
            <span className="timeline__time">{p.heure}</span>
            <div>
              <h3>{p.titre}</h3>
              <p>{p.texte}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
