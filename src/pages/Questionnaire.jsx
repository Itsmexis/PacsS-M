import { useState } from 'react'
import { Link } from 'react-router-dom'
import { couple, rsvpDeadline, formEndpoint } from '../config.js'
import { formatDate } from '../utils.js'

const REGIMES = ['Végétarien', 'Végan', 'Sans gluten', 'Sans lactose', 'Halal', 'Sans porc']

const initial = {
  prenom: '', nom: '', email: '', telephone: '',
  presence: '', moments: '', adultes: 1, enfants: 0, agesEnfants: '', accompagnants: '',
  regimes: [], allergies: '',
  hebergement: '', transport: '', covoiturage: '',
  chanson: '', message: '',
}

async function send(data) {
  const payload = { ...data, regimes: data.regimes.join(', '), envoyeLe: new Date().toISOString() }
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

function Choice({ name, value, current, onChange, children }) {
  return (
    <label className={`choice ${current === value ? 'is-checked' : ''}`}>
      <input type="radio" name={name} value={value} checked={current === value} onChange={onChange} required />
      {children}
    </label>
  )
}

export default function Questionnaire() {
  const [data, setData] = useState(initial)
  const [status, setStatus] = useState('idle') // idle | sending | done | error

  const set = (e) => {
    const { name, value, type } = e.target
    setData((d) => ({ ...d, [name]: type === 'number' ? Number(value) : value }))
  }
  const toggleRegime = (r) =>
    setData((d) => ({ ...d, regimes: d.regimes.includes(r) ? d.regimes.filter((x) => x !== r) : [...d.regimes, r] }))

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
          <h1 className="section__title">{vient ? 'On a hâte de vous voir 🥂' : 'Vous allez nous manquer 💛'}</h1>
          <p>
            {vient
              ? `Votre réponse est bien enregistrée. Rendez-vous le ${formatDate(couple.date)}.`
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
          Quelques questions pour organiser au mieux la journée. Merci de répondre avant le{' '}
          <strong>{formatDate(rsvpDeadline, { weekday: undefined })}</strong>. Une réponse par foyer suffit.
        </p>

        <form className="form" onSubmit={submit}>
          <fieldset>
            <legend>Vous</legend>
            <div className="grid-2">
              <label>Prénom *<input name="prenom" value={data.prenom} onChange={set} required autoComplete="given-name" /></label>
              <label>Nom *<input name="nom" value={data.nom} onChange={set} required autoComplete="family-name" /></label>
              <label>Email *<input type="email" name="email" value={data.email} onChange={set} required autoComplete="email" /></label>
              <label>Téléphone<input type="tel" name="telephone" value={data.telephone} onChange={set} autoComplete="tel" /></label>
            </div>
          </fieldset>

          <fieldset>
            <legend>Serez-vous des nôtres ? *</legend>
            <div className="choices">
              <Choice name="presence" value="oui" current={data.presence} onChange={set}>Oui, avec plaisir !</Choice>
              <Choice name="presence" value="non" current={data.presence} onChange={set}>Non, malheureusement</Choice>
            </div>
          </fieldset>

          {vient && (
            <>
              <fieldset>
                <legend>Qui vient ?</legend>
                <p className="hint">Serez-vous là…</p>
                <div className="choices">
                  <Choice name="moments" value="toute la journée" current={data.moments} onChange={set}>Toute la journée</Choice>
                  <Choice name="moments" value="déjeuner seulement" current={data.moments} onChange={set}>Au déjeuner seulement</Choice>
                  <Choice name="moments" value="soirée seulement" current={data.moments} onChange={set}>Le soir seulement</Choice>
                </div>
                <div className="grid-2">
                  <label>Adultes (vous compris)<input type="number" min="1" max="10" name="adultes" value={data.adultes} onChange={set} /></label>
                  <label>Enfants<input type="number" min="0" max="10" name="enfants" value={data.enfants} onChange={set} /></label>
                </div>
                {data.enfants > 0 && (
                  <label>Âge des enfants<input name="agesEnfants" value={data.agesEnfants} onChange={set} placeholder="ex. 4 et 9 ans" /></label>
                )}
                {data.adultes + data.enfants > 1 && (
                  <label>Prénoms et noms des accompagnants<textarea name="accompagnants" rows="2" value={data.accompagnants} onChange={set} /></label>
                )}
              </fieldset>

              <fieldset>
                <legend>À table</legend>
                <p className="hint">Régimes alimentaires (plusieurs choix possibles)</p>
                <div className="tags">
                  {REGIMES.map((r) => (
                    <label key={r} className={`tag ${data.regimes.includes(r) ? 'is-checked' : ''}`}>
                      <input type="checkbox" checked={data.regimes.includes(r)} onChange={() => toggleRegime(r)} />
                      {r}
                    </label>
                  ))}
                </div>
                <label>Allergies ou intolérances<input name="allergies" value={data.allergies} onChange={set} placeholder="ex. fruits à coque" /></label>
              </fieldset>

              <fieldset>
                <legend>Logistique</legend>
                <p className="hint">Avez-vous besoin d’un hébergement ? *</p>
                <div className="choices">
                  <Choice name="hebergement" value="oui" current={data.hebergement} onChange={set}>Oui</Choice>
                  <Choice name="hebergement" value="non" current={data.hebergement} onChange={set}>Non, c’est géré</Choice>
                </div>
                <label>
                  Comment venez-vous ? *
                  <select name="transport" value={data.transport} onChange={set} required>
                    <option value="">Choisir…</option>
                    <option>J’habite à Paris / en Île-de-France</option>
                    <option>Je viens de loin en train</option>
                    <option>Je viens de loin en avion</option>
                    <option>Je viens en voiture</option>
                    <option>Je propose des places en covoiturage</option>
                    <option>Je cherche un covoiturage</option>
                  </select>
                </label>
                {data.transport.startsWith('Je propose') && (
                  <label>Combien de places et depuis où ?<input name="covoiturage" value={data.covoiturage} onChange={set} placeholder="ex. 3 places depuis Paris 11e" /></label>
                )}
              </fieldset>

              <fieldset>
                <legend>Pour le fun</legend>
                <label>La chanson qui vous fera danser<input name="chanson" value={data.chanson} onChange={set} /></label>
              </fieldset>
            </>
          )}

          <fieldset>
            <legend>Un petit mot ?</legend>
            <label>Message pour les futurs pacsés<textarea name="message" rows="4" value={data.message} onChange={set} /></label>
          </fieldset>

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
