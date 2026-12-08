import { Link } from 'react-router-dom'
import { couple, lieu } from '../config.js'
import { formatDate, scrollToId } from '../utils.js'
import Countdown from './Countdown.jsx'
import AddToCalendar from './AddToCalendar.jsx'
import { useBrigade } from '../useBrigade.js'
import { useLang } from '../i18n.jsx'

// Les arches de la verrière du marché, en filigrane
const Verriere = () => (
  <svg className="hero__verriere" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i} transform={`translate(${i * 240} 0)`}>
        <path d="M0 400 V180 A120 120 0 0 1 240 180 V400" />
        <path d="M30 400 V185 A90 90 0 0 1 210 185 V400" />
        <path d="M120 60 V400" />
      </g>
    ))}
  </svg>
)

export default function Hero() {
  const { personnes } = useBrigade()
  const { t, lang } = useLang()
  const adresseCourte = lieu.adresse.split(',')[0].replace('boulevard', 'bd')
  return (
    <section className="hero" id="accueil">
      <Verriere />
      <div className="hero__inner">
        <div className="hero__content">
          <h1 className="hero__title">
            <span>{couple.prenom1}</span>
            <span><span className="amp">&</span> {couple.prenom2}</span>
          </h1>
          <p className="hero__subtitle">{t(couple.accroche)}</p>
          <div className="hero__actions">
            <Link to="/questionnaire" className="btn">{t({ fr: 'Répondre au questionnaire', en: 'RSVP' })}</Link>
            <AddToCalendar />
          </div>
          <button className="hero__brigade" onClick={() => scrollToId('brigade')}>
            🎖️ {lang === 'en'
              ? (personnes > 0
                ? <><strong>{personnes}</strong> {personnes > 1 ? 'people' : 'person'} in the 11am Brigade</>
                : <>Join the <strong>11am Brigade</strong></>)
              : (personnes > 0
                ? <><strong>{personnes}</strong> personne{personnes > 1 ? 's' : ''} dans la Brigade de 11h</>
                : <>Rejoignez la <strong>Brigade de 11h</strong></>)}
          </button>
        </div>

        <aside className="forfait" aria-label={t({ fr: 'L’essentiel du jour J', en: 'The day at a glance' })}>
          <p className="forfait__bande">
            <span>{t({ fr: 'Forfait journée', en: 'Day pass' })}</span>
            <span>Paris 10e</span>
          </p>
          <div className="forfait__corps">
            <p className="forfait__date">{formatDate(couple.date, {}, lang)}</p>
            <p className="forfait__heure">{t({ fr: 'Dès 11h, jusqu’au bout de la nuit', en: 'From 11am until late' })}</p>
            <p className="forfait__lieu">
              {lieu.nom}
              <br />
              {adresseCourte}
            </p>
            <Countdown target={couple.date} />
          </div>
        </aside>
      </div>
    </section>
  )
}
