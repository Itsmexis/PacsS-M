import {
  AlarmClock, Baby, Beer, Camera, CarFront, CookingPot, Croissant, Gift,
  MountainSnow, Salad, Shell, Users, UtensilsCrossed, Wine,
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

// Pictogramme toilettes homme / femme, dessiné pour rester lisible en petit
const Toilettes = ({ size, strokeWidth }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="6" cy="4" r="1.8" />
    <path d="M3.5 8.5h5v6.5h-1v6h-3v-6h-1Z" />
    <circle cx="18" cy="4" r="1.8" />
    <path d="M18 8.5c1.6 0 2.4.7 2.8 2.2l1.2 4.8h-2.5V21h-3v-5.5H14l1.2-4.8c.4-1.5 1.2-2.2 2.8-2.2Z" />
    <path d="M12 2v20" />
  </svg>
)

// Icônes du site : la clé est celle utilisée dans config.js (champ « icone »)
const icones = {
  horloge: AlarmClock, ski: MountainSnow, enfants: Baby, voiture: CarFront, cadeau: Gift,
  tables: Users, vin: Wine, biere: Beer, italien: UtensilsCrossed, huitres: Shell, boulangerie: Croissant,
  marrakech: CookingPot, photo: Camera, montagne: MountainSnow, libanais: Salad, tapas: Olive, toilettes: Toilettes,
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
