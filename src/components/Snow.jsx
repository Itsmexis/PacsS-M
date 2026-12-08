import { useEffect, useRef, useState } from 'react'
import { Snowflake } from 'lucide-react'
import { useLang } from '../i18n.jsx'

const STORAGE = 'pacs-neige'
const CODE = 'moonboot'
const EMOJIS = ['🥾', '🥾', '🥾', '⛷️', '🎿', '🧤', '🧣']
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Déclenche l'avalanche depuis n'importe où (ex. 5 taps sur le logo)
export const avalanche = () => window.dispatchEvent(new Event('pacs:avalanche'))

export default function Snow() {
  const canvas = useRef(null)
  const [on, setOn] = useState(() => localStorage.getItem(STORAGE) !== 'off' && !reduceMotion())
  const [toast, setToast] = useState(false)
  const { t } = useLang()
  const state = useRef({ flocons: [], bottes: [], on })

  useEffect(() => {
    state.current.on = on
    localStorage.setItem(STORAGE, on ? 'on' : 'off')
  }, [on])

  // Animation
  useEffect(() => {
    const c = canvas.current
    const ctx = c.getContext('2d')
    let w, h, raf
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      c.width = w * dpr
      c.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(110, (w * h) / 14000))
      state.current.flocons = Array.from({ length: n }, () => flocon(w, h, true))
    }
    const flocon = (w, h, partout) => ({
      x: Math.random() * w,
      y: partout ? Math.random() * h : -10,
      r: 1.2 + Math.random() * 2.8,
      vy: 0.3 + Math.random() * 0.9,
      vx: -0.2 + Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
    })

    const tick = (t) => {
      ctx.clearRect(0, 0, w, h)
      const { flocons, bottes, on } = state.current
      if (on) {
        ctx.fillStyle = 'rgba(150, 168, 186, 0.55)'
        for (const f of flocons) {
          f.y += f.vy
          f.x += f.vx + Math.sin(t / 1200 + f.phase) * 0.3
          if (f.y > h + 5) Object.assign(f, flocon(w, h, false))
          ctx.beginPath()
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      for (let i = bottes.length - 1; i >= 0; i--) {
        const b = bottes[i]
        b.vy += 0.12
        b.y += b.vy
        b.x += b.vx
        b.rot += b.vr
        ctx.save()
        ctx.translate(b.x, b.y)
        ctx.rotate(b.rot)
        ctx.font = `${b.taille}px serif`
        ctx.textAlign = 'center'
        ctx.fillText(b.emoji, 0, 0)
        ctx.restore()
        if (b.y > h + 80) bottes.splice(i, 1)
      }
      raf = requestAnimationFrame(tick)
    }

    resize()
    window.addEventListener('resize', resize)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  // Easter egg : taper « moonboot » au clavier
  useEffect(() => {
    let buffer = ''
    let timer
    const lancer = () => {
      const w = window.innerWidth
      for (let i = 0; i < 70; i++) {
        state.current.bottes.push({
          emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
          x: Math.random() * w,
          y: -40 - Math.random() * 600,
          vx: -1.5 + Math.random() * 3,
          vy: 1 + Math.random() * 3,
          rot: Math.random() * Math.PI,
          vr: -0.1 + Math.random() * 0.2,
          taille: 28 + Math.random() * 34,
        })
      }
      setToast(true)
      clearTimeout(timer)
      timer = setTimeout(() => setToast(false), 3500)
    }
    const onKey = (e) => {
      if (e.target.closest?.('input, textarea, select')) return
      buffer = (buffer + e.key.toLowerCase()).slice(-CODE.length)
      if (buffer === CODE) {
        buffer = ''
        lancer()
      }
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pacs:avalanche', lancer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pacs:avalanche', lancer)
      clearTimeout(timer)
    }
  }, [])

  return (
    <>
      <canvas ref={canvas} className="neige" aria-hidden />
      <button
        className={`neige__toggle ${on ? 'is-on' : ''}`}
        onClick={() => setOn(!on)}
        aria-pressed={on}
        title={on ? t({ fr: 'Arrêter la neige', en: 'Stop the snow' }) : t({ fr: 'Faire neiger', en: 'Make it snow' })}
      >
        <Snowflake size={20} strokeWidth={1.8} aria-hidden /><span className="sr-only">{on ? t({ fr: 'Arrêter la neige', en: 'Stop the snow' }) : t({ fr: 'Faire neiger', en: 'Make it snow' })}</span>
      </button>
      {toast && <div className="neige__toast" role="status">🥾 {t({ fr: 'MOONBOOT MODE ACTIVÉ', en: 'MOONBOOT MODE ON' })} 🥾</div>}
    </>
  )
}
