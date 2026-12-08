import { infos } from '../config.js'
import Section from './Section.jsx'
import Icone from './Icone.jsx'
import { selectSpot } from './PlanMarche.jsx'
import { useLang } from '../i18n.jsx'

export default function Infos() {
  const { t } = useLang()
  return (
    <Section id="infos" title={t({ fr: 'Infos pratiques', en: 'Practical info' })}>
      <div className="cards">
        {infos.map((i) => (
          <article key={i.icone} className="card">
            <Icone nom={i.icone} className="card__icon" />
            <h3>{t(i.titre)}</h3>
            <p>{t(i.texte)}</p>
            {i.lien && (
              <button className="card__lien" onClick={() => selectSpot(i.lien.spot)}>
                {t(i.lien.label)} →
              </button>
            )}
          </article>
        ))}
      </div>
    </Section>
  )
}
