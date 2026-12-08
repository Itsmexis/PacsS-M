import { AlarmClock, Baby, CarFront, Gift, MountainSnow } from 'lucide-react'

// Icônes des cartes : la clé est celle utilisée dans config.js (champ « icone »)
const icones = { horloge: AlarmClock, ski: MountainSnow, enfants: Baby, voiture: CarFront, cadeau: Gift }

export default function Icone({ nom, className }) {
  const Composant = icones[nom]
  if (!Composant) return null
  return (
    <span className={className} aria-hidden>
      <Composant size={30} strokeWidth={1.6} />
    </span>
  )
}
