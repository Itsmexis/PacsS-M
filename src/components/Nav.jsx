import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { couple } from '../config.js'
import { scrollToId } from '../utils.js'

const sections = [
  { id: 'essentiels', label: 'L’essentiel' },
  { id: 'programme', label: 'Programme' },
  { id: 'lieu', label: 'Accès' },
  { id: 'plan', label: 'Plan' },
  { id: 'infos', label: 'Infos pratiques' },
  { id: 'faq', label: 'FAQ' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const goTo = (id) => {
    setOpen(false)
    if (pathname === '/') scrollToId(id)
    else navigate('/', { state: { scrollTo: id } })
  }

  return (
    <header className="nav">
      <div className="nav__inner">
        <Link to="/" className="nav__logo" onClick={() => setOpen(false)}>
          {couple.prenom1} <span>&</span> {couple.prenom2}
        </Link>
        <button className="nav__burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {sections.map((s) => (
            <button key={s.id} onClick={() => goTo(s.id)}>{s.label}</button>
          ))}
          <Link to="/questionnaire" className="btn btn--small" onClick={() => setOpen(false)}>
            Je réponds
          </Link>
        </nav>
      </div>
    </header>
  )
}
