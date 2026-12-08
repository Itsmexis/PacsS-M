import { faq } from '../config.js'
import Section from './Section.jsx'

export default function Faq() {
  return (
    <Section id="faq" title="FAQ" alt>
      <div className="faq">
        {faq.map((f) => (
          <details key={f.q} className="faq__item">
            <summary>{f.q}</summary>
            <p>{f.r}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
