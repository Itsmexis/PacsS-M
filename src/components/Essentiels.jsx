import { Link } from 'react-router-dom'
import { essentiels } from '../config.js'
import Section from './Section.jsx'
import Icone from './Icone.jsx'
import { useLang } from '../i18n.jsx'

export default function Essentiels() {
  const { t } = useLang()
  return (
    <Section id="essentiels" title={t({ fr: 'L’essentiel', en: 'The essentials' })}>
      <div className="essentiels">
        {essentiels.map((e) => (
          <article key={e.icone} className="essentiel">
            <Icone nom={e.icone} className="essentiel__icone" />
            <h3>{t(e.titre)}</h3>
            <p>{t(e.texte)}</p>
            {e.lien && <Link to={e.lien.to} className="btn btn--small essentiel__lien">{t(e.lien.label)}</Link>}
          </article>
        ))}
      </div>
    </Section>
  )
}
