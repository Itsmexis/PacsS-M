import { Link } from 'react-router-dom'
import { rsvpDeadline } from '../config.js'
import { formatDate } from '../utils.js'
import { useLang } from '../i18n.jsx'

export default function RsvpCta() {
  const { t, lang } = useLang()
  return (
    <section className="cta">
      <div className="container">
        <h2>{t({ fr: 'Vous venez ?', en: 'Are you coming?' })}</h2>
        <p>
          {t({ fr: 'Aidez-nous à tout organiser : présence, arrivée dès 11h, enfants, huîtres…', en: 'Help us plan everything: who’s coming, 11am arrivals, kids, oysters…' })}<br />
          {t({ fr: 'Merci de répondre avant le', en: 'Please reply by' })} <strong>{formatDate(rsvpDeadline, { weekday: undefined }, lang)}</strong>.
        </p>
        <Link to="/questionnaire" className="btn btn--light">{t({ fr: 'Remplir le questionnaire', en: 'Fill in the RSVP' })}</Link>
      </div>
    </section>
  )
}
