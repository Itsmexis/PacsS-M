import { useLang } from '../i18n.jsx'

// Drapeaux dessinés en SVG : les émojis drapeaux ne s'affichent pas sous Windows
const France = () => (
  <svg viewBox="0 0 3 2" aria-hidden>
    <rect width="1" height="2" fill="#002395" />
    <rect x="1" width="1" height="2" fill="#fff" />
    <rect x="2" width="1" height="2" fill="#ed2939" />
  </svg>
)

const RoyaumeUni = () => (
  <svg viewBox="0 0 60 30" aria-hidden>
    <clipPath id="uk-cadre"><path d="M0 0v30h60V0z" /></clipPath>
    <clipPath id="uk-diag"><path d="M30 15h30v15zv15H0zH0V0zV0h30z" /></clipPath>
    <g clipPath="url(#uk-cadre)">
      <path d="M0 0v30h60V0z" fill="#012169" />
      <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0l60 30m0-30L0 30" clipPath="url(#uk-diag)" stroke="#c8102e" strokeWidth="4" />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#c8102e" strokeWidth="6" />
    </g>
  </svg>
)

const DRAPEAUX = [
  { lang: 'fr', nom: 'Français', Drapeau: France },
  { lang: 'en', nom: 'English', Drapeau: RoyaumeUni },
]

export default function Langues() {
  const { lang, setLang } = useLang()
  return (
    <div className="langues" role="group" aria-label="Langue / Language">
      {DRAPEAUX.map(({ lang: l, nom, Drapeau }) => (
        <button
          key={l}
          className={`langues__drapeau ${lang === l ? 'is-active' : ''}`}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          aria-label={nom}
          title={nom}
          lang={l}
        >
          <Drapeau />
        </button>
      ))}
    </div>
  )
}
