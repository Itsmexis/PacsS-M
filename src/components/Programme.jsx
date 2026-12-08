import { programme } from '../config.js'
import Section from './Section.jsx'
import { useLang } from '../i18n.jsx'

export default function Programme() {
  const { t } = useLang()
  return (
    <Section id="programme" title={t({ fr: 'Programme', en: 'Schedule' })}>
      <ol className="timeline">
        {programme.map((p, i) => (
          <li key={i} className="timeline__item">
            <span className="timeline__time">{t(p.heure)}</span>
            <div>
              <h3>{t(p.titre)}</h3>
              <p>{t(p.texte)}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
