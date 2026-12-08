import { useCallback, useEffect, useState } from 'react'
import { formEndpoint } from '../config.js'
import { computeStats } from '../stats.js'

const STORAGE = 'pacs-stats-key'

const ERREURS = {
  doget: 'Le script Google n’a pas de fonction doGet : colle le nouveau code, puis Déployer → Gérer les déploiements → ✏️ → Nouvelle version.',
  nonjson: 'Le script Google ne renvoie pas de JSON : as-tu bien déployé une « Nouvelle version » après avoir collé le code ?',
  acces: 'Le script Google refuse l’accès : dans Déployer → Gérer les déploiements, « Qui a accès » doit être « Tout le monde ».',
  inconnue: '',
}

function Tuile({ valeur, label, detail }) {
  return (
    <div className="stat">
      <span className="stat__valeur">{valeur}</span>
      <span className="stat__label">{label}</span>
      {detail && <span className="stat__detail">{detail}</span>}
    </div>
  )
}

const COLONNES = ['prenom', 'nom', 'avant1130', 'moitie', 'enfants', 'babysitter', 'huitres', 'allergies']

// Vérifie que la Brigade et la Sheet sont cohérentes, et explique quoi faire sinon
function Diagnostic({ brutes }) {
  const [brigade, setBrigade] = useState(undefined) // undefined = en cours

  useEffect(() => {
    fetch(`${formEndpoint}?action=brigade`)
      .then((r) => r.text())
      .then((t) => {
        try {
          setBrigade(JSON.parse(t))
        } catch {
          setBrigade({ ok: false, error: 'html' })
        }
      })
      .catch(() => setBrigade({ ok: false, error: 'reseau' }))
  }, [])

  const colonnes = brutes.length ? Object.keys(brutes[0]) : []
  const manquantes = brutes.length ? COLONNES.filter((c) => !colonnes.includes(c)) : []
  const ouiSheet = brutes.filter((r) => String(r.avant1130).toLowerCase() === 'oui').length

  let statut, message
  if (brigade === undefined) {
    statut = 'attente'
    message = 'Test en cours…'
  } else if (manquantes.length) {
    statut = 'ko'
    message = (
      <>
        La <strong>ligne 1 de la Google Sheet</strong> ne contient pas les bons titres de colonnes. Il manque :{' '}
        <code>{manquantes.join(', ')}</code>. Colonnes trouvées : <code>{colonnes.join(', ') || 'aucune'}</code>.
        <br />→ Insère une ligne tout en haut de la Sheet et écris dedans les titres, dans l’ordre des réponses :{' '}
        <code>{COLONNES.join(' | ')} | envoyeLe</code>.
      </>
    )
  } else if (!brigade.ok && brigade.error === 'unauthorized') {
    statut = 'ko'
    message = (
      <>
        Le script Google en ligne est une <strong>ancienne version</strong> : il ne connaît pas encore la Brigade.
        <br />→ Dans Apps Script : <strong>Déployer → Gérer les déploiements → ✏️ (crayon) → Version : « Nouvelle version » → Déployer</strong>.
      </>
    )
  } else if (!brigade.ok) {
    statut = 'ko'
    message = <>Le script Google renvoie une erreur. → Dans Apps Script, lance ▶ Exécuter et regarde le journal.</>
  } else if (brigade.membres.length === 0 && ouiSheet > 0) {
    statut = 'ko'
    message = <>La Sheet contient {ouiSheet} « oui », mais le script n’en voit aucun. → Recolle le dernier code du script, puis déploie une <strong>Nouvelle version</strong>.</>
  } else {
    statut = 'ok'
    message = <>Tout fonctionne : {brigade.membres.length} membre(s) affiché(s) sur le site.</>
  }

  return (
    <div className={`diagnostic diagnostic--${statut}`}>
      <strong>{statut === 'ok' ? '✅' : statut === 'ko' ? '⚠️' : '⏳'} Brigade de 11h</strong>
      <p>{message}</p>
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
    let res
    try {
      res = await fetch(`${formEndpoint}?key=${encodeURIComponent(k)}`)
    } catch (err) {
      console.error(err)
      return setState({ status: 'error', raison: 'acces' })
    }
    try {
      const texte = await res.text()
      let json
      try {
        json = JSON.parse(texte)
      } catch {
        console.error('Réponse non JSON du script :', texte.slice(0, 500))
        return setState({ status: 'error', raison: /doGet/i.test(texte) ? 'doget' : 'nonjson' })
      }
      if (!json.ok) {
        localStorage.removeItem(STORAGE)
        setKey('')
        return setState({ status: 'unauthorized' })
      }
      localStorage.setItem(STORAGE, k)
      setState({ status: 'ok', stats: computeStats(json.reponses), brutes: json.reponses, maj: new Date() })
    } catch (err) {
      console.error(err)
      setState({ status: 'error', raison: 'inconnue' })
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
        {state.status === 'error' ? (
          <div className="form-error">
            <p>Impossible de charger les réponses. {ERREURS[state.raison]}</p>
            <p><button className="link" onClick={() => charger(key)}>Réessayer</button></p>
          </div>
        ) : <p>Chargement…</p>}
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
      <Diagnostic key={state.maj.getTime()} brutes={state.brutes} />

      <div className="stats">
        <Tuile valeur={s.foyers} label="réponses" detail={s.doublons ? `${s.doublons} doublon(s) ignoré(s)` : 'foyers'} />
        <Tuile valeur={s.adultes + s.enfants} label="personnes" detail={`${s.adultes} adultes · ${s.enfants} enfants`} />
        <Tuile valeur={s.avant1130.personnes} label="adultes dès 11h" detail={`${s.avant1130.foyers} foyer(s) sur ${s.foyers}`} />
        <Tuile valeur={s.moities} label="moitiés" detail="viennent accompagnés" />
        <Tuile valeur={s.babysitter.enfants} label="enfants aux babysitters" detail={`sur ${s.enfants} enfant(s) · ${s.babysitter.foyers} foyer(s)`} />
        <Tuile valeur={s.huitres.personnes} label="mangeurs d’huîtres" detail={`${s.huitres.foyers} foyer(s)`} />
      </div>

      {s.couples.length > 0 && (
        <div className="diagnostic diagnostic--ko">
          <strong>⚠️ Couple(s) compté(s) en double</strong>
          <p>Ces personnes ont chacune répondu « avec ma moitié » : les totaux les comptent 4 au lieu de 2. Supprime une des deux lignes dans la Google Sheet.</p>
          <ul>{s.couples.map((c) => <li key={c.a + c.b}>{c.a} ↔ {c.b}</li>)}</ul>
        </div>
      )}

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
            <tr><th>Nom</th><th>Dès 11h</th><th>Moitié</th><th>Enfants</th><th>Babysitter</th><th>Huîtres</th><th>Allergies</th></tr>
          </thead>
          <tbody>
            {s.reponses.map((r, i) => (
              <tr key={`${r.prenom}-${r.nom}-${i}`}>
                <td><strong>{r.prenom} {r.nom}</strong></td>
                <td><OuiNon v={r.avant1130} /></td>
                <td>{String(r.moitie).toLowerCase() === 'oui' ? (r.prenomMoitie || '✓') : <OuiNon v={r.moitie} />}</td>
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
