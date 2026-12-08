import { couple } from '../config.js'

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__names">{couple.prenom1} & {couple.prenom2}</p>
    </footer>
  )
}
