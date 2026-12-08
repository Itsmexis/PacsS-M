import { couple, contact } from '../config.js'

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__names">{couple.prenom1} & {couple.prenom2}</p>
      <p>Une question ? <a href={`mailto:${contact.email}`}>{contact.email}</a></p>
    </footer>
  )
}
