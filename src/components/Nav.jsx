import { useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { couple } from '../config.js'
import { scrollToId } from '../utils.js'
import { avalanche } from './Snow.jsx'
import Langues from './Langues.jsx'
import { useLang } from '../i18n.jsx'

const sections = [
  { id: 'essentiels', label: { fr: 'L’essentiel', en: 'Essentials' } },
  { id: 'programme', label: { fr: 'Programme', en: 'Schedule' } },
  { id: 'lieu', label: { fr: 'Accès', en: 'Getting there' } },
  { id: 'plan', label: { fr: 'Plan', en: 'Map' } },
  { id: 'infos', label: { fr: 'Infos pratiques', en: 'Practical info' } },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const { t } = useLang()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  // Easter egg mobile : 5 taps rapides sur le « & » du logo
  const taps = useRef([])
  const tapEsperluette = (e) => {
    const now = Date.now()
    taps.current = [...taps.current.filter((t) => now - t < 2000), now]
    if (taps.current.length >= 5) {
      e.preventDefault()
      taps.current = []
      avalanche()
    }
  }

  const goTo = (id) => {
    setOpen(false)
    if (pathname === '/') scrollToId(id)
    else navigate('/', { state: { scrollTo: id } })
  }

  return (
    <header className="nav">
      <div className="nav__inner">
        <Link to="/" className="nav__logo" onClick={() => setOpen(false)}>
          {couple.prenom1} <span onClick={tapEsperluette}>&</span> {couple.prenom2}
        </Link>
        <Langues />
        <button className="nav__burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {sections.map((s) => (
            <button key={s.id} onClick={() => goTo(s.id)}>{t(s.label)}</button>
          ))}
          <Link to="/photos" className="nav__page" onClick={() => setOpen(false)}>Photos</Link>
          <Link to="/questionnaire" className="btn btn--small" onClick={() => setOpen(false)}>
            {t({ fr: 'Je réponds', en: 'RSVP' })}
          </Link>
        </nav>
      </div>
    </header>
  )
}
