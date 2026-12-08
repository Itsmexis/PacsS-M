import {
  AlarmClock, Baby, Beer, CarFront, CookingPot, Croissant, Gift, Ham,
  MountainSnow, Salad, Shell, Toilet, Users, UtensilsCrossed, Wine,
} from 'lucide-react'

// Icônes du site : la clé est celle utilisée dans config.js (champ « icone »)
const icones = {
  horloge: AlarmClock, ski: MountainSnow, enfants: Baby, voiture: CarFront, cadeau: Gift,
  tables: Users, vin: Wine, biere: Beer, italien: UtensilsCrossed, huitres: Shell, boulangerie: Croissant,
  marrakech: CookingPot, libanais: Salad, tapas: Ham, toilettes: Toilet,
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
