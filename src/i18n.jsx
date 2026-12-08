// Langue du site : français ou anglais.
// Ordre de choix : ?lang=en dans l'URL, puis le choix mémorisé, puis la langue du navigateur.
import { createContext, useContext, useEffect, useMemo, useState } from 'react'

export const LANGUES = ['fr', 'en']
const STORAGE = 'pacs-langue'

const langueInitiale = () => {
  const url = new URLSearchParams(window.location.search).get('lang')
  if (LANGUES.includes(url)) return url
  const memo = localStorage.getItem(STORAGE)
  if (LANGUES.includes(memo)) return memo
  const nav = (navigator.languages?.[0] || navigator.language || 'fr').toLowerCase()
  return nav.startsWith('fr') ? 'fr' : 'en'
}

// Un texte bilingue s'écrit { fr: '…', en: '…' } ; une chaîne simple est la même dans les deux langues
export const traduire = (valeur, lang) =>
  valeur && typeof valeur === 'object' && 'fr' in valeur ? (valeur[lang] ?? valeur.fr) : valeur

const LangContext = createContext({ lang: 'fr', setLang: () => {}, t: (v) => traduire(v, 'fr') })

export function LangProvider({ children }) {
  const [lang, setLang] = useState(langueInitiale)

  useEffect(() => {
    localStorage.setItem(STORAGE, lang)
    document.documentElement.lang = lang
  }, [lang])

  const valeur = useMemo(() => ({ lang, setLang, t: (v) => traduire(v, lang) }), [lang])
  return <LangContext.Provider value={valeur}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)

// Locale pour les dates
export const locale = (lang) => (lang === 'en' ? 'en-GB' : 'fr-FR')
