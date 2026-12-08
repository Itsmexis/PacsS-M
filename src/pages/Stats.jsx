import { useCallback, useEffect, useState } from 'react'
import { formEndpoint } from '../config.js'
import { computeStats } from '../stats.js'

const STORAGE = 'pacs-stats-key'

function Tuile({ valeur, label, detail }) {
  return (
    <div className="stat">
      <span className="stat__valeur">{valeur}</span>
      <span className="stat__label">{label}</span>
      {detail && <span className="stat__detail">{detail}</span>}
    </div>
  )
}

const OuiNon = ({ v }) => (String(v).toLowerCase() === 'oui' ? '✓' : v ? '—' : '')

export default function Stats() {
  const [key, setKey] = useState(() => localStorage.getItem(STORAGE) || '')
  const [saisie, setSaisie] = useState('')
  const [state, setState] = useState({ status: 'idle' }) // idle | loading | ok | error | unauthorized

  const charger = useCallback(async (k) => {
    setState({ status: 'loading' })
    try {
      const res = await fetch(`${formEndpoint}?key=${encodeURIComponent(k)}`)
      const json = await res.json()
      if (!json.ok) {
        localStorage.removeItem(STORAGE)
        setKey('')
        return setState({ status: 'unauthorized' })
      }
      localStorage.setItem(STORAGE, k)
      setState({ status: 'ok', stats: computeStats(json.reponses), maj: new Date() })
    } catch (err) {
      console.error(err)
      setState({ status: 'error' })
    }
  }, [])

  useEffect(() => {
    if (key && formEndpoint) charger(key)
  }, [key, charger])

  if (!formEndpoint) {
    return <Page><p>VITE_FORM_ENDPOINT n’est pas configuré : impossible de lire les réponses.</p></Page>
  }

  if (!key || state.status === 'unauthorized') {
    return (
      <Page>
        <form className="stats-login" onSubmit={(e) => { e.preventDefault(); setKey(saisie.trim()) }}>
          <label>
            Mot de passe
            <input type="password" value={saisie} onChange={(e) => setSaisie(e.target.value)} autoFocus required />
          </label>
          <button className="btn">Voir les réponses</button>
          {state.status === 'unauthorized' && <p className="form-error">Mot de passe incorrect.</p>}
        </form>
      </Page>
    )
  }

  if (state.status !== 'ok') {
    return (
      <Page>
        {state.status === 'error'
          ? <p className="form-error">Impossible de charger les réponses. <button className="link" onClick={() => charger(key)}>Réessayer</button></p>
          : <p>Chargement…</p>}
      </Page>
    )
  }

  const s = state.stats
  return (
    <Page
      actions={
        <>
          <button className="btn btn--small btn--outline" onClick={() => charger(key)}>Actualiser</button>
          <button className="link" onClick={() => { localStorage.removeItem(STORAGE); setKey(''); setState({ status: 'idle' }) }}>Se déconnecter</button>
        </>
      }
      maj={state.maj}
    >
      <div className="stats">
        <Tuile valeur={s.foyers} label="réponses" detail={s.doublons ? `${s.doublons} doublon(s) ignoré(s)` : 'foyers'} />
        <Tuile valeur={s.adultes + s.enfants} label="personnes" detail={`${s.adultes} adultes · ${s.enfants} enfants`} />
        <Tuile valeur={s.avant1130.personnes} label="adultes avant 11h30" detail={`${s.avant1130.foyers} foyer(s) sur ${s.foyers}`} />
        <Tuile valeur={s.moities} label="moitiés" detail="viennent accompagnés" />
        <Tuile valeur={s.babysitter.enfants} label="enfants aux babysitters" detail={`sur ${s.enfants} enfant(s) · ${s.babysitter.foyers} foyer(s)`} />
        <Tuile valeur={s.huitres.personnes} label="mangeurs d’huîtres" detail={`${s.huitres.foyers} foyer(s)`} />
      </div>

      {s.allergies.length > 0 && (
        <>
          <h2 className="stats__titre">Allergies</h2>
          <ul className="stats__allergies">
            {s.allergies.map((a) => <li key={a.qui + a.texte}><strong>{a.qui}</strong> : {a.texte}</li>)}
          </ul>
        </>
      )}

      <h2 className="stats__titre">Toutes les réponses</h2>
      <div className="stats__table-wrap">
        <table className="stats__table">
          <thead>
            <tr><th>Nom</th><th>Avant 11h30</th><th>Moitié</th><th>Enfants</th><th>Babysitter</th><th>Huîtres</th><th>Allergies</th></tr>
          </thead>
          <tbody>
            {s.reponses.map((r, i) => (
              <tr key={r.email || i}>
                <td><strong>{r.prenom} {r.nom}</strong><br /><span className="stats__email">{r.email}</span></td>
                <td><OuiNon v={r.avant1130} /></td>
                <td><OuiNon v={r.moitie} /></td>
                <td>{r.enfants || ''}</td>
                <td>{r.enfants ? (r.babysitter ? '✓' : '—') : ''}</td>
                <td><OuiNon v={r.huitres} /></td>
                <td>{r.allergies}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Page>
  )
}

function Page({ children, actions, maj }) {
  return (
    <section className="form-page">
      <div className="container">
        <p className="eyebrow">Réservé à Sophie &amp; Mike</p>
        <div className="stats__entete">
          <h1 className="section__title">Les réponses</h1>
          {actions && <div className="stats__actions">{actions}</div>}
        </div>
        {maj && <p className="stats__maj">Mis à jour à {maj.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</p>}
        {children}
      </div>
    </section>
  )
}
