// ─────────────────────────────────────────────────────────────
//  Tout le contenu du site est ici. Modifie ce fichier, le reste suit.
// ─────────────────────────────────────────────────────────────

export const couple = {
  prenom1: 'Sophie',
  prenom2: 'Mike',
  // Date et heure de début de la fête (heure locale)
  date: '2027-01-16T11:00:00',
  accroche: 'On se pacse — et on veut fêter ça avec vous.',
  intro:
    "Après quelques années à partager le même canapé, on officialise. Pas de grande cérémonie, juste une belle journée entourés des gens qu'on aime. Venez comme vous êtes, repartez avec de beaux souvenirs.",
}

// Date limite de réponse au questionnaire
export const rsvpDeadline = '2026-12-31'

export const programme = [
  { heure: '11h00', titre: 'Rendez-vous au marché', texte: 'On se retrouve au marché couvert Saint-Quentin pour trinquer.' },
  { heure: '12h30', titre: 'Déjeuner', texte: 'On fait le tour des stands et on mange ensemble.' },
  { heure: 'Après-midi', titre: 'Direction le bar', texte: 'On continue la fête au bar (adresse donnée sur place).' },
  { heure: 'Soirée', titre: "Jusqu'au bout de la nuit", texte: 'Pas d’heure de fin. On compte sur vous.' },
]

export const lieu = {
  nom: 'Marché couvert Saint-Quentin',
  adresse: '85 bis boulevard de Magenta, 75010 Paris',
  lat: 48.8784,
  lng: 2.3557,
  zoom: 15,
  description: 'Un marché couvert du XIXe siècle, à deux pas de la gare de l’Est. On vous attend à l’intérieur.',
}

export const infos = [
  {
    icone: '🚇',
    titre: 'Venir en transports',
    texte: 'Métro Gare de l’Est (lignes 4, 5, 7), Château-d’Eau (4) ou Poissonnière (7). RER B, D et E : Gare du Nord / Magenta, à 5 min à pied.',
  },
  {
    icone: '🚗',
    titre: 'En voiture',
    texte: 'Franchement, évitez : le stationnement est compliqué et on va trinquer. Parkings les plus proches : Gare de l’Est et Gare du Nord.',
  },
  {
    icone: '🛏️',
    titre: 'Dormir sur place',
    texte: 'Vous venez de loin ? Beaucoup d’hôtels autour des gares du Nord et de l’Est. Dites-nous dans le questionnaire si vous voulez des conseils.',
  },
  {
    icone: '🧥',
    titre: 'Dress code',
    texte: 'Chic et décontracté. C’est en janvier : prévoyez un manteau pour passer du marché au bar.',
  },
  {
    icone: '🎁',
    titre: 'Cadeaux',
    texte: 'Votre présence est le plus beau cadeau. Pour ceux qui insistent, une urne sera prévue sur place.',
  },
  {
    icone: '👶',
    titre: 'Enfants',
    texte: 'Les enfants sont les bienvenus au déjeuner. Précisez leur nombre et leur âge dans le questionnaire.',
  },
]

export const faq = [
  { q: 'Jusqu’à quand puis-je répondre au questionnaire ?', r: 'Idéalement avant le 31 décembre 2026, pour qu’on puisse tout organiser.' },
  { q: 'Je ne suis pas sûr·e de pouvoir venir, je fais quoi ?', r: 'Répondez quand même et dites-le-nous dans le message, vous pourrez nous recontacter plus tard.' },
  { q: 'Puis-je venir accompagné·e ?', r: 'Si votre invitation le mentionne, oui ! Indiquez le nom de la personne dans le questionnaire.' },
  { q: 'Qui contacter le jour J ?', r: 'Nos témoins : Alex au 06 00 00 00 00 ou Sam au 06 00 00 00 00.' },
]

export const contact = {
  email: 'contact@exemple.fr',
}

// URL où sont envoyées les réponses du questionnaire.
// Se règle dans un fichier .env : VITE_FORM_ENDPOINT=https://...
// (Google Apps Script → voir docs/google-apps-script.gs, ou Formspree)
export const formEndpoint = import.meta.env.VITE_FORM_ENDPOINT || ''

// Légende du plan du marché (src/assets/plan-marche.webp)
export const planLegende = {
  principaux: [
    { couleur: '#e4572e', icone: '🪑', titre: 'Nos tables', detail: 'Espace de convivialité, partie haute' },
    { couleur: '#8c1c3a', icone: '🍷', titre: 'Vin', detail: 'Vitis Vinifera' },
    { couleur: '#c07f12', icone: '🍺', titre: 'Bière', detail: 'Brasserie' },
    { couleur: '#1f7a45', icone: '🍝', titre: 'Italien' },
    { couleur: '#2f6fb5', icone: '🦪', titre: 'Huîtres' },
    { couleur: '#9a5a2e', icone: '🥖', titre: 'Boulangerie' },
    { couleur: '#7b5cd6', icone: '🧸', titre: 'Table enfants', detail: 'Au bout de l’Italien, à côté de nos tables', contour: true },
  ],
  autres: [
    { icone: '🥘', titre: 'Marrakech' },
    { icone: '🧆', titre: 'Libanais' },
    { icone: '🫒', titre: 'Tapas' },
    { icone: '🍕', titre: 'Pizza' },
    { icone: '🚻', titre: 'Toilettes', detail: 'Près de l’entrée du bas' },
  ],
}
