import { Link } from 'react-router-dom'
import { rsvpDeadline } from '../config.js'
import { formatDate } from '../utils.js'

export default function RsvpCta() {
  return (
    <section className="cta">
      <div className="container">
        <h2>Vous venez ?</h2>
        <p>
          Aidez-nous à tout organiser : présence, arrivée avant 11h30, enfants, huîtres…<br />
          Merci de répondre avant le <strong>{formatDate(rsvpDeadline, { weekday: undefined })}</strong>.
        </p>
        <Link to="/questionnaire" className="btn btn--light">Remplir le questionnaire</Link>
      </div>
    </section>
  )
}
