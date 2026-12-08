import { useEffect, useState } from 'react'
import plan from '../assets/plan-marche.webp'
import { planSpots } from '../config.js'
import Section from './Section.jsx'
import Icone from './Icone.jsx'
import { useLang } from '../i18n.jsx'

// Permet à n'importe quel composant de sélectionner un point du plan
export const selectSpot = (id) => {
  document.getElementById('plan')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  window.dispatchEvent(new CustomEvent('plan:select', { detail: id }))
}

function Pastille({ s }) {
  const style = s.couleur
    ? s.contour ? { borderColor: s.couleur, background: '#efeafc', color: s.couleur } : { background: s.couleur, color: '#fff' }
    : undefined
  return (
    <Icone nom={s.icone} taille={18} className={`legende__pastille ${s.couleur ? '' : 'legende__pastille--neutre'}`} style={style} />
  )
}

export default function PlanMarche() {
  const { t } = useLang()
  const [selected, setSelected] = useState(null) // clic : sélection persistante
  const [hovered, setHovered] = useState(null) // survol : aperçu
  const activeId = hovered ?? selected
  const active = planSpots.find((s) => s.id === activeId)

  const toggle = (id) => setSelected((cur) => (cur === id ? null : id))

  useEffect(() => {
    const onSelect = (e) => setSelected(e.detail)
    const onKey = (e) => e.key === 'Escape' && setSelected(null)
    window.addEventListener('plan:select', onSelect)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('plan:select', onSelect)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const legende = (groupe) => (
    <ul>
      {planSpots.filter((s) => s.groupe === groupe).map((s) => (
        <li key={s.id}>
          <button
            className={`legende__item ${activeId === s.id ? 'is-active' : ''}`}
            onClick={() => {
              toggle(s.id)
              // Sur mobile, la légende est sous le plan : on remonte pour voir le point
              if (window.innerWidth < 860) document.querySelector('.plan__stage')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
            }}
            onMouseEnter={() => setHovered(s.id)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(s.id)}
            onBlur={() => setHovered(null)}
            aria-pressed={selected === s.id}
          >
            <Pastille s={s} />
            <span>
              <strong>{t(s.titre)}</strong>
              {s.detail && <span className="legende__detail"> · {t(s.detail)}</span>}
            </span>
          </button>
        </li>
      ))}
    </ul>
  )

  return (
    <Section id="plan" title={t({ fr: 'Le plan du marché', en: 'Market map' })}>
      <p className="plan__aide">{t({ fr: 'Touchez un stand sur le plan ou dans la légende pour le repérer.', en: 'Tap a stall on the map or in the list to find it.' })}</p>
      <div className="plan">
        <div className="plan__stage">
          <div className={`plan__canvas ${active ? 'has-active' : ''}`} onClick={() => setSelected(null)}>
            <img src={plan} alt={t({ fr: 'Plan du marché couvert Saint-Quentin', en: 'Map of the Saint-Quentin covered market' })} draggable="false" />

            {/* Projecteur : assombrit tout sauf le point actif */}
            <div
              className="plan__spotlight"
              style={active ? { '--x': `${active.x}%`, '--y': `${active.y}%` } : undefined}
              aria-hidden
            />

            {planSpots.map((s) => (
              <button
                key={s.id}
                className={`plan__spot plan__spot--${s.forme ?? 'rond'} ${activeId === s.id ? 'is-active' : ''}`}
                style={{
                  left: `${s.x}%`, top: `${s.y}%`, width: `${s.w}%`, height: `${s.h}%`,
                  '--c': s.couleur ?? 'var(--primaire)',
                }}
                onClick={(e) => { e.stopPropagation(); toggle(s.id) }}
                onMouseEnter={() => setHovered(s.id)}
                onMouseLeave={() => setHovered(null)}
                aria-label={t(s.titre)}
              />
            ))}

            {active && (
              <div
                key={active.id}
                className={`plan__bulle ${active.x > 50 ? 'plan__bulle--gauche' : ''} ${active.y > 85 ? 'plan__bulle--haut' : ''} ${active.y > 50 ? 'is-bas' : 'is-haut'}`}
                style={{ left: `${active.x}%`, top: `${active.y}%`, '--c': active.couleur ?? 'var(--primaire)' }}
                onClick={(e) => e.stopPropagation()}
              >
                <strong><Icone nom={active.icone} taille={16} className="plan__bulle-icone" /> {t(active.titre)}</strong>
                {active.detail && <span className="plan__bulle-detail">{t(active.detail)}</span>}
                <p>{t(active.description)}</p>
              </div>
            )}
          </div>
          <a className="plan__zoom" href={plan} target="_blank" rel="noreferrer">{t({ fr: 'Agrandir', en: 'Enlarge' })} ↗</a>
        </div>

        <div className="legende">
          {legende('principal')}
          <p className="legende__titre">{t({ fr: 'Aussi sur place', en: 'Also at the market' })}</p>
          {legende('autre')}
        </div>
      </div>
    </Section>
  )
}
