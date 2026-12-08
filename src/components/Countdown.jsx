import { useEffect, useState } from 'react'
import { useLang } from '../i18n.jsx'

const diff = (target) => {
  const ms = Math.max(0, new Date(target) - new Date())
  return {
    jours: Math.floor(ms / 86400000),
    heures: Math.floor((ms / 3600000) % 24),
    minutes: Math.floor((ms / 60000) % 60),
    done: ms === 0,
  }
}

const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`

export default function Countdown({ target }) {
  const { lang } = useLang()
  const [t, setT] = useState(() => diff(target))
  useEffect(() => {
    const id = setInterval(() => setT(diff(target)), 15000)
    return () => clearInterval(id)
  }, [target])

  if (t.done) return <p className="countdown countdown--done">{lang === 'en' ? 'It’s today!' : 'C’est aujourd’hui !'}</p>

  return lang === 'en' ? (
    <p className="countdown">
      Only <strong>{pluriel(t.jours, 'day')}</strong>, {t.heures} h and {t.minutes} min to go
    </p>
  ) : (
    <p className="countdown">
      Plus que <strong>{pluriel(t.jours, 'jour')}</strong>, {t.heures} h et {t.minutes} min
    </p>
  )
}
