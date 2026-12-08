import { useEffect, useState } from 'react'

const diff = (target) => {
  const ms = Math.max(0, new Date(target) - new Date())
  return {
    jours: Math.floor(ms / 86400000),
    heures: Math.floor((ms / 3600000) % 24),
    minutes: Math.floor((ms / 60000) % 60),
    secondes: Math.floor((ms / 1000) % 60),
    done: ms === 0,
  }
}

export default function Countdown({ target }) {
  const [t, setT] = useState(() => diff(target))
  useEffect(() => {
    const id = setInterval(() => setT(diff(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  if (t.done) return <p className="countdown__done">C'est aujourd'hui ! 🥂</p>

  return (
    <div className="countdown" aria-label="Compte à rebours">
      {['jours', 'heures', 'minutes', 'secondes'].map((k) => (
        <div key={k} className="countdown__item">
          <span className="countdown__num">{String(t[k]).padStart(2, '0')}</span>
          <span className="countdown__label">{k}</span>
        </div>
      ))}
    </div>
  )
}
