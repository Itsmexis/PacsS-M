import {
  AlarmClock, Baby, Beer, Camera, CarFront, CookingPot, Croissant, Gift,
  MountainSnow, Salad, Shell, Toilet, Users, UtensilsCrossed, Wine,
} from 'lucide-react'

// Olive sur sa branche, dessinée à la main dans le style des icônes Lucide
const Olive = ({ size, strokeWidth }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="9.5" cy="15" rx="6.2" ry="7.6" transform="rotate(-30 9.5 15)" />
    <path d="M7 12.4c.6-1.2 1.6-1.9 2.8-2.1" />
    <path d="M13.2 8.2 17.6 2.6" />
    <path d="M15.6 5.4c1.9-2.1 4.4-2.8 6.6-2.4-.6 2.9-3.1 4.6-6.6 2.4Z" />
  </svg>
)

// Icônes du site : la clé est celle utilisée dans config.js (champ « icone »)
const icones = {
  horloge: AlarmClock, ski: MountainSnow, enfants: Baby, voiture: CarFront, cadeau: Gift,
  tables: Users, vin: Wine, biere: Beer, italien: UtensilsCrossed, huitres: Shell, boulangerie: Croissant,
  marrakech: CookingPot, photo: Camera, montagne: MountainSnow, libanais: Salad, tapas: Olive, toilettes: Toilet,
}

export default function Icone({ nom, className, style, taille = 36 }) {
  const Composant = icones[nom]
  if (!Composant) return null
  return (
    <span className={className} style={style} aria-hidden>
      <Composant size={taille} strokeWidth={taille > 24 ? 1.6 : 2} />
    </span>
  )
}
