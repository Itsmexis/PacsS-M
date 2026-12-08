import { useState } from 'react'
import { Link } from 'react-router-dom'
import { couple, rsvpDeadline, formEndpoint } from '../config.js'
import { formatDate } from '../utils.js'
import BrigadeBadge from '../components/BrigadeBadge.jsx'

const initial = {
  prenom: '', nom: '',
  avant1130: '', moitie: '', prenomMoitie: '', enfants: '0', babysitter: '', huitres: '', allergies: '',
}

async function send(data) {
  const payload = { ...data, envoyeLe: new Date().toISOString() }
  // Pas d'enfants : la question babysitter est sans objet
  if (data.enfants === '0') payload.babysitter = ''
  if (data.moitie !== 'oui') payload.prenomMoitie = ''
  if (!formEndpoint) {
    console.warn('VITE_FORM_ENDPOINT non configuré — réponse non envoyée :', payload)
    await new Promise((r) => setTimeout(r, 600))
    return
  }
  const body = new FormData()
  Object.entries(payload).forEach(([k, v]) => body.append(k, v))
  // Google Apps Script ne gère pas CORS : envoi "opaque"
  const isAppsScript = formEndpoint.includes('script.google.com')
  const res = await fetch(formEndpoint, {
    method: 'POST',
    body,
    ...(isAppsScript ? { mode: 'no-cors' } : { headers: { Accept: 'application/json' } }),
  })
  if (!isAppsScript && !res.ok) throw new Error(`HTTP ${res.status}`)
}

function OuiNon({ name, label, hint, value, onChange, oui = 'Oui', non = 'Non' }) {
  return (
    <div className="question">
      <p className="hint">{label} *</p>
      {hint && <p className="hint hint--sub">{hint}</p>}
      <div className="choices">
        {[['oui', oui], ['non', non]].map(([v, txt]) => (
          <label key={v} className={`choice ${value === v ? 'is-checked' : ''}`}>
            <input type="radio" name={name} value={v} checked={value === v} onChange={onChange} required />
            {txt}
          </label>
        ))}
      </div>
    </div>
  )
}

export default function Questionnaire() {
  const [data, setData] = useState(initial)
  const [status, setStatus] = useState('idle') // idle | sending | done | error

  const set = (e) => setData((d) => ({ ...d, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await send(data)
      setStatus('done')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <section className="form-page">
        <div className="container container--narrow form-done">
          <p className="eyebrow">Merci {data.prenom} !</p>
          <h1 className="section__title">On a hâte de vous voir ⛷️</h1>
          <p>
            {`C’est noté. Rendez-vous le ${formatDate(couple.date)}${data.avant1130 === 'oui' ? ', dès 11h' : ''}. N’oubliez pas votre tenue Après-ski Folie Douce !`}
          </p>
          {data.avant1130 === 'oui' && <BrigadeBadge prenom={data.prenom.trim()} />}
          <Link to="/" className="btn">Retour à l’accueil</Link>
        </div>
      </section>
    )
  }

  return (
    <section className="form-page">
      <div className="container container--narrow">
        <p className="eyebrow">Questionnaire invités</p>
        <h1 className="section__title">Dites-nous tout</h1>
        <p className="form-intro">
          1 minute chrono. Merci de répondre avant le{' '}
          <strong>{formatDate(rsvpDeadline, { weekday: undefined })}</strong>.
        </p>
        <p className="form-note">💑 <strong>Une seule réponse par couple</strong> : si vous venez à deux, l’un de vous répond pour les deux.</p>

        <form className="form" onSubmit={submit}>
          <fieldset>
            <legend>Vous</legend>
            <div className="grid-2">
              <label>Prénom *<input name="prenom" value={data.prenom} onChange={set} required autoComplete="given-name" /></label>
              <label>Nom *<input name="nom" value={data.nom} onChange={set} required autoComplete="family-name" /></label>
            </div>
          </fieldset>

          <fieldset>
            <legend>Le jour J</legend>
            <OuiNon
                name="avant1130"
                label="On fait l’effort d’être là dès 11h ?"
                hint="Les tables ne se réservent pas : plus on est nombreux tôt, plus on en garde. En bonus : un badge officiel de la Brigade de 11h 🎖️"
                value={data.avant1130}
                onChange={set}
                oui="Oui, on y sera 💪"
                non="Non, on vous rejoint plus tard"
                
              />
          </fieldset>

              <fieldset>
                <legend>Qui vient avec vous ?</legend>
                <OuiNon name="moitie" label="Je viens accompagné·e de ma moitié" value={data.moitie} onChange={set} />
                {data.moitie === 'oui' && (
                  <label>
                    Prénom de votre moitié *
                    <input name="prenomMoitie" value={data.prenomMoitie} onChange={set} required placeholder="Pas besoin qu’elle/il réponde à son tour 😉" />
                  </label>
                )}
                <label>
                  Nombre d’enfants
                  <select name="enfants" value={data.enfants} onChange={set}>
                    <option value="0">Aucun</option>
                    {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}</option>)}
                    <option value="5+">5 ou plus</option>
                  </select>
                </label>
                {data.enfants !== '0' && (
                  <OuiNon
                    name="babysitter"
                    label="Les enfants profiteront des babysitters ?"
                    hint="Table à l’intérieur de l’Italien, au chaud, avec des lasagnes. Ça nous aide à prévoir le bon nombre de babysitters."
                    value={data.babysitter}
                    onChange={set}
                  />
                )}
              </fieldset>

              <fieldset>
                <legend>À table</legend>
                <OuiNon name="huitres" label="On mange des huîtres ?" value={data.huitres} onChange={set} oui="Oui 🦪" />
                <label>
                  Des allergies ?
                  <textarea name="allergies" rows="2" value={data.allergies} onChange={set} placeholder="ex. fruits à coque, gluten… (laissez vide si aucune)" />
                </label>
              </fieldset>

          {status === 'error' && (
            <p className="form-error">Oups, l’envoi a échoué. Réessayez dans un instant.</p>
          )}
          <button className="btn btn--block" disabled={status === 'sending'}>
            {status === 'sending' ? 'Envoi…' : 'Envoyer ma réponse'}
          </button>
        </form>
      </div>
    </section>
  )
}
