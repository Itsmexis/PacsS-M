import { Link } from 'react-router-dom'
import { useBrigade } from '../useBrigade.js'
import Section from './Section.jsx'
import { useLang } from '../i18n.jsx'

// Tableau d'honneur : invités qui sont là dès 11h (lu depuis la Google Sheet)
export default function Brigade() {
  const { membres, personnes } = useBrigade()
  const { t, lang } = useLang()

  return (
    <Section id="brigade" title={t({ fr: 'La Brigade de 11h', en: 'The 11am Brigade' })}>
      <div className="brigade">
        {personnes > 0 ? (
          <>
            <div className="brigade__compteur">
              <span className="brigade__nombre">{personnes}</span>
              <span>{lang === 'en'
                ? `${personnes > 1 ? 'people' : 'person'} committed to being there from 11am`
                : `personne${personnes > 1 ? 's' : ''} engagée${personnes > 1 ? 's' : ''} à être là dès 11h`}</span>
            </div>
            <ul className="brigade__liste">
              {membres.map((m, i) => (
                <li key={i} className="brigade__membre">
                  🎖️ {m.prenom} {m.initiale}{m.moitie && <span className="brigade__plus"> +1</span>}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="brigade__vide">{t({ fr: 'Soyez le premier ou la première à rejoindre la Brigade : rendez-vous au marché dès 11h pour tenir les tables.', en: 'Be the first to join the Brigade: meet us at the market from 11am to hold the tables.' })}</p>
        )}
        <Link to="/questionnaire" className="btn">{t({ fr: 'Rejoindre la Brigade', en: 'Join the Brigade' })}</Link>
      </div>
    </Section>
  )
}
