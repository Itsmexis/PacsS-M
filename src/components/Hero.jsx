import { Link } from 'react-router-dom'
import { couple } from '../config.js'
import { formatDate } from '../utils.js'
import Countdown from './Countdown.jsx'
import AddToCalendar from './AddToCalendar.jsx'

export default function Hero() {
  return (
    <section className="hero" id="accueil">
      <div className="hero__content">
        <p className="eyebrow">Save the date</p>
        <h1 className="hero__title">
          {couple.prenom1} <span className="amp">&</span> {couple.prenom2}
        </h1>
        <p className="hero__subtitle">{couple.accroche}</p>
        <p className="hero__date">{formatDate(couple.date)} · 11h</p>
        <AddToCalendar />
        <Countdown target={couple.date} />
        <Link to="/questionnaire" className="btn">Répondre au questionnaire</Link>
      </div>
    </section>
  )
}
