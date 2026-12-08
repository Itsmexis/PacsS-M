import { useState } from 'react'
import { Link } from 'react-router-dom'
import { couple, rsvpDeadline, formEndpoint } from '../config.js'
import { formatDate } from '../utils.js'
import BrigadeBadge from '../components/BrigadeBadge.jsx'
import { useLang } from '../i18n.jsx'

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

function OuiNon({ name, label, hint, value, onChange, oui, non }) {
  const { t } = useLang()
  oui = oui ?? t({ fr: 'Oui', en: 'Yes' })
  non = non ?? t({ fr: 'Non', en: 'No' })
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
  const { t, lang } = useLang()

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
          <p className="eyebrow">{t({ fr: 'Merci', en: 'Thank you' })} {data.prenom}{lang === 'en' ? '!' : ' !'}</p>
          <h1 className="section__title">{t({ fr: 'On a hâte de vous voir ⛷️', en: 'We can’t wait to see you ⛷️' })}</h1>
          <p>
            {lang === 'en'
              ? `Got it. See you on ${formatDate(couple.date, {}, 'en')}${data.avant1130 === 'oui' ? ', from 11am' : ''}. Don’t forget your Après-ski Folie Douce outfit!`
              : `C’est noté. Rendez-vous le ${formatDate(couple.date)}${data.avant1130 === 'oui' ? ', dès 11h' : ''}. N’oubliez pas votre tenue Après-ski Folie Douce !`}
          </p>
          {data.avant1130 === 'oui' && <BrigadeBadge prenom={data.prenom.trim()} lang={lang} />}
          <Link to="/" className="btn">{t({ fr: 'Retour à l’accueil', en: 'Back to home' })}</Link>
        </div>
      </section>
    )
  }

  return (
    <section className="form-page">
      <div className="container container--narrow">
        <p className="eyebrow">{t({ fr: 'Questionnaire invités', en: 'Guest RSVP' })}</p>
        <h1 className="section__title">{t({ fr: 'Dites-nous tout', en: 'Tell us everything' })}</h1>
        <p className="form-intro">
          {t({ fr: '1 minute chrono. Merci de répondre avant le', en: 'Takes 1 minute. Please reply by' })}{' '}
          <strong>{formatDate(rsvpDeadline, { weekday: undefined }, lang)}</strong>.
        </p>
        <p className="form-note">💑 {lang === 'en'
          ? <><strong>One reply per couple</strong>: if you’re coming as two, one of you answers for both.</>
          : <><strong>Une seule réponse par couple</strong> : si vous venez à deux, l’un de vous répond pour les deux.</>}</p>

        <form className="form" onSubmit={submit}>
          <fieldset>
            <legend>{t({ fr: 'Vous', en: 'You' })}</legend>
            <div className="grid-2">
              <label>{t({ fr: 'Prénom', en: 'First name' })} *<input name="prenom" value={data.prenom} onChange={set} required autoComplete="given-name" /></label>
              <label>{t({ fr: 'Nom', en: 'Last name' })} *<input name="nom" value={data.nom} onChange={set} required autoComplete="family-name" /></label>
            </div>
          </fieldset>

          <fieldset>
            <legend>{t({ fr: 'Le jour J', en: 'On the day' })}</legend>
            <OuiNon
                name="avant1130"
                label={t({ fr: 'On fait l’effort d’être là dès 11h ?', en: 'Can you make it for 11am?' })}
                hint={t({ fr: 'Les tables ne se réservent pas : plus on est nombreux tôt, plus on en garde. En bonus : un badge officiel de la Brigade de 11h 🎖️', en: 'Tables can’t be booked: the more of us early, the more we keep. Bonus: an official 11am Brigade badge 🎖️' })}
                value={data.avant1130}
                onChange={set}
                oui={t({ fr: 'Oui, on y sera 💪', en: 'Yes, we’ll be there 💪' })}
                non={t({ fr: 'Non, on vous rejoint plus tard', en: 'No, we’ll join you later' })}
                
              />
          </fieldset>

              <fieldset>
                <legend>{t({ fr: 'Qui vient avec vous ?', en: 'Who’s coming with you?' })}</legend>
                <OuiNon name="moitie" label={t({ fr: 'Je viens accompagné·e de ma moitié', en: 'I’m bringing my partner' })} value={data.moitie} onChange={set} />
                {data.moitie === 'oui' && (
                  <label>
                    {t({ fr: 'Prénom de votre moitié', en: 'Your partner’s first name' })} *
                    <input name="prenomMoitie" value={data.prenomMoitie} onChange={set} required placeholder={t({ fr: 'Pas besoin qu’elle/il réponde à son tour 😉', en: 'No need for them to reply too 😉' })} />
                  </label>
                )}
                <label>
                  {t({ fr: 'Nombre d’enfants', en: 'Number of kids' })}
                  <select name="enfants" value={data.enfants} onChange={set}>
                    <option value="0">{t({ fr: 'Aucun', en: 'None' })}</option>
                    {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}</option>)}
                    <option value="5+">{t({ fr: '5 ou plus', en: '5 or more' })}</option>
                  </select>
                </label>
                {data.enfants !== '0' && (
                  <OuiNon
                    name="babysitter"
                    label={t({ fr: 'Les enfants profiteront des babysitters ?', en: 'Will the kids stay with the babysitters?' })}
                    hint={t({ fr: 'Table à l’intérieur de l’Italien, au chaud, avec des lasagnes. Ça nous aide à prévoir le bon nombre de babysitters.', en: 'A table inside the Italian, warm, with lasagne. It helps us book the right number of babysitters.' })}
                    value={data.babysitter}
                    onChange={set}
                  />
                )}
              </fieldset>

              <fieldset>
                <legend>{t({ fr: 'À table', en: 'Food' })}</legend>
                <OuiNon name="huitres" label={t({ fr: 'On mange des huîtres ?', en: 'Oysters for you?' })} value={data.huitres} onChange={set} oui={t({ fr: 'Oui 🦪', en: 'Yes 🦪' })} />
                <label>
                  {t({ fr: 'Des allergies ?', en: 'Any allergies?' })}
                  <textarea name="allergies" rows="2" value={data.allergies} onChange={set} placeholder={t({ fr: 'ex. fruits à coque, gluten… (laissez vide si aucune)', en: 'e.g. nuts, gluten… (leave empty if none)' })} />
                </label>
              </fieldset>

          {status === 'error' && (
            <p className="form-error">{t({ fr: 'Oups, l’envoi a échoué. Réessayez dans un instant.', en: 'Oops, sending failed. Please try again in a moment.' })}</p>
          )}
          <button className="btn btn--block" disabled={status === 'sending'}>
            {status === 'sending' ? t({ fr: 'Envoi…', en: 'Sending…' }) : t({ fr: 'Envoyer ma réponse', en: 'Send my reply' })}
          </button>
        </form>
      </div>
    </section>
  )
}
