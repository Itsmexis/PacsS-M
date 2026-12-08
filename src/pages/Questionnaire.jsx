import { useState } from 'react'
import { Link } from 'react-router-dom'
import { couple, rsvpDeadline, formEndpoint } from '../config.js'
import { formatDate } from '../utils.js'

const initial = {
  prenom: '', nom: '', email: '',
  presence: '', avant1130: '', moitie: '', enfants: '0', babysitter: '', huitres: '', allergies: '',
}

async function send(data) {
  const payload = { ...data, envoyeLe: new Date().toISOString() }
  // Champs sans objet quand on ne vient pas / sans enfants
  if (data.presence === 'non') ['avant1130', 'moitie', 'enfants', 'babysitter', 'huitres', 'allergies'].forEach((k) => (payload[k] = ''))
  if (data.enfants === '0') payload.babysitter = ''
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

  const vient = data.presence === 'oui'

  if (status === 'done') {
    return (
      <section className="form-page">
        <div className="container container--narrow form-done">
          <p className="eyebrow">Merci {data.prenom} !</p>
          <h1 className="section__title">{vient ? 'On a hâte de vous voir ⛷️' : 'Vous allez nous manquer 💛'}</h1>
          <p>
            {vient
              ? `C’est noté. Rendez-vous le ${formatDate(couple.date)}${data.avant1130 === 'oui' ? ', entre 11h et 11h30' : ''}. N’oubliez pas votre tenue après-ski !`
              : 'Merci d’avoir pris le temps de répondre. On pensera à vous !'}
          </p>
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
          1 minute chrono, une réponse par foyer. Merci de répondre avant le{' '}
          <strong>{formatDate(rsvpDeadline, { weekday: undefined })}</strong>.
        </p>

        <form className="form" onSubmit={submit}>
          <fieldset>
            <legend>Vous</legend>
            <div className="grid-2">
              <label>Prénom *<input name="prenom" value={data.prenom} onChange={set} required autoComplete="given-name" /></label>
              <label>Nom *<input name="nom" value={data.nom} onChange={set} required autoComplete="family-name" /></label>
            </div>
            <label>Email *<input type="email" name="email" value={data.email} onChange={set} required autoComplete="email" /></label>
          </fieldset>

          <fieldset>
            <legend>Le jour J</legend>
            <OuiNon name="presence" label="Vous serez des nôtres ?" value={data.presence} onChange={set} oui="Oui, avec plaisir !" non="Non, malheureusement" />
            {vient && (
              <OuiNon
                name="avant1130"
                label="On fait l’effort d’arriver avant 11h30 ?"
                hint="Les tables ne se réservent pas : plus on est nombreux tôt, plus on en garde."
                value={data.avant1130}
                onChange={set}
                oui="Oui, on y sera 💪"
                non="Non, on vous rejoint plus tard"
              />
            )}
          </fieldset>

          {vient && (
            <>
              <fieldset>
                <legend>Qui vient avec vous ?</legend>
                <OuiNon name="moitie" label="Je viens accompagné·e de ma moitié" value={data.moitie} onChange={set} />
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
            </>
          )}

          {status === 'error' && (
            <p className="form-error">Oups, l’envoi a échoué. Réessayez ou écrivez-nous directement.</p>
          )}
          <button className="btn btn--block" disabled={status === 'sending'}>
            {status === 'sending' ? 'Envoi…' : 'Envoyer ma réponse'}
          </button>
        </form>
      </div>
    </section>
  )
}
