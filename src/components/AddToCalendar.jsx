import { useEffect, useRef, useState } from 'react'
import { couple, lieu } from '../config.js'
import { useLang } from '../i18n.jsx'

const site = 'https://sm.de-wit.fr'
const titre = (lang) => (lang === 'en' ? `${couple.prenom1} & ${couple.prenom2}’s PACS party` : `PACS de ${couple.prenom1} & ${couple.prenom2}`)
const description = (lang) => (lang === 'en' ? [
  'We just got PACSed, let’s celebrate together!',
  '',
  '⏰ Happening mode: tables can’t be booked, be there from 11am.',
  '⛷️ Theme: Après-ski Folie Douce. The market isn’t heated, bring your puffer jacket, beanie and moon boots. Surprise us!',
  '🧸 Kids welcome: babysitters at the Italian’s table.',
  '',
  `🗺️ Market map: ${site}/?lang=en#/plan`,
  `📸 Photo wall: ${site}/?lang=en#/photos`,
  '',
  'Then the bar, until late!',
] : [
  'On s’est pacsés, on fête ça avec vous !',
  '',
  '⏰ Mode happening : les tables ne se réservent pas, soyez là dès 11h.',
  '⛷️ Thème Après-ski Folie Douce : le marché n’est pas chauffé, sortez doudoune, bonnet et moon boots. Surprenez-nous !',
  '🧸 Enfants bienvenus : babysitters à la table de l’Italien.',
  '',
  `🗺️ Plan du marché : ${site}/#/plan`,
  `📸 Mur photos : ${site}/#/photos`,
  '',
  'Puis le bar, jusqu’au bout de la nuit !',
]).join('\n')
const adresse = `${lieu.nom}, ${lieu.adresse}`

// 20270116T100000Z
const utc = (iso) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
const esc = (t) => t.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1')

const googleUrl = (lang) =>
  'https://calendar.google.com/calendar/render?' +
  new URLSearchParams({
    action: 'TEMPLATE',
    text: titre(lang),
    dates: `${utc(couple.date)}/${utc(couple.fin)}`,
    details: description(lang),
    location: adresse,
    ctz: 'Europe/Paris',
  })

const outlookUrl = (lang) =>
  'https://outlook.live.com/calendar/0/deeplink/compose?' +
  new URLSearchParams({
    path: '/calendar/action/compose',
    rru: 'addevent',
    subject: titre(lang),
    startdt: new Date(couple.date).toISOString(),
    enddt: new Date(couple.fin).toISOString(),
    body: description(lang),
    location: adresse,
  })

const downloadIcs = (lang) => {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Sophie & Mike//PACS//FR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:pacs-${utc(couple.date)}@sophie-mike`,
    `DTSTAMP:${utc(new Date().toISOString())}`,
    `DTSTART:${utc(couple.date)}`,
    `DTEND:${utc(couple.fin)}`,
    `SUMMARY:${esc(titre(lang))}`,
    `DESCRIPTION:${esc(description(lang))}`,
    `LOCATION:${esc(adresse)}`,
    `GEO:${lieu.lat};${lieu.lng}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${esc(titre(lang))}${lang === 'en' ? ' tomorrow!' : ' demain !'}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: 'pacs-sophie-mike.ics' })
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export default function AddToCalendar() {
  const [open, setOpen] = useState(false)
  const { t, lang } = useLang()
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const close = (e) => {
      if (e.type === 'keydown' ? e.key === 'Escape' : !ref.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])

  return (
    <div className="agenda" ref={ref}>
      <button className="agenda__toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-haspopup="menu">
        📅 {t({ fr: 'Ajouter au calendrier', en: 'Add to calendar' })}
      </button>
      {open && (
        <div className="agenda__menu" role="menu">
          <a role="menuitem" href={googleUrl(lang)} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>{t({ fr: 'Google Agenda', en: 'Google Calendar' })}</a>
          <button role="menuitem" onClick={() => { downloadIcs(lang); setOpen(false) }}>{t({ fr: 'Apple Calendrier', en: 'Apple Calendar' })}</button>
          <a role="menuitem" href={outlookUrl(lang)} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Outlook.com</a>
          <button role="menuitem" onClick={() => { downloadIcs(lang); setOpen(false) }}>{t({ fr: 'Autre (fichier .ics)', en: 'Other (.ics file)' })}</button>
        </div>
      )}
    </div>
  )
}
