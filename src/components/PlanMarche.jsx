import plan from '../assets/plan-marche.webp'
import { lieu, planLegende } from '../config.js'
import Section from './Section.jsx'

function Item({ i }) {
  return (
    <li className="legende__item">
      <span
        className={`legende__pastille ${i.couleur ? '' : 'legende__pastille--neutre'}`}
        style={i.couleur ? (i.contour ? { borderColor: i.couleur, background: '#efeafc' } : { background: i.couleur }) : undefined}
        aria-hidden
      >
        {i.icone}
      </span>
      <span>
        <strong>{i.titre}</strong>
        {i.detail && <span className="legende__detail"> · {i.detail}</span>}
      </span>
    </li>
  )
}

export default function PlanMarche() {
  return (
    <Section id="plan" eyebrow={`${lieu.nom} · 85 bis bd de Magenta`} title="Le plan du marché">
      <div className="plan">
        <a className="plan__image" href={plan} target="_blank" rel="noreferrer" title="Ouvrir le plan en grand">
          <img src={plan} alt="Plan du marché couvert Saint-Quentin : nos tables en partie haute, à côté de l’Italien et de la table enfants ; vin, bière, boulangerie et huîtres au centre ; toilettes près de l’entrée du bas." loading="lazy" />
          <span className="plan__zoom">Agrandir ↗</span>
        </a>
        <div className="legende">
          <ul>{planLegende.principaux.map((i) => <Item key={i.titre} i={i} />)}</ul>
          <p className="legende__titre">Aussi sur place</p>
          <ul>{planLegende.autres.map((i) => <Item key={i.titre} i={i} />)}</ul>
        </div>
      </div>
    </Section>
  )
}
