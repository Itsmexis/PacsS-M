// ─────────────────────────────────────────────────────────────
//  Tout le contenu du site est ici. Modifie ce fichier, le reste suit.
// ─────────────────────────────────────────────────────────────

export const couple = {
  prenom1: 'Sophie',
  prenom2: 'Mike',
  // Début et fin de la fête (heure de Paris : +01:00 en hiver)
  date: '2027-01-16T11:00:00+01:00',
  fin: '2027-01-17T02:00:00+01:00',
  accroche: 'On se pacse — et on veut fêter ça avec vous.',
  intro:
    "Après quelques années à partager le même canapé, on officialise. Pas de grande cérémonie, juste une belle journée entourés des gens qu'on aime. Venez comme vous êtes, repartez avec de beaux souvenirs.",
}

// Date limite de réponse au questionnaire
export const rsvpDeadline = '2026-12-31'

export const programme = [
  { heure: '11h00', titre: 'Rendez-vous au marché', texte: 'Mode happening : on prend les tables d’assaut. Soyez là dès 11h, au plus tard 11h30 !' },
  { heure: '12h30', titre: 'Déjeuner', texte: 'On fait le tour des stands et on mange ensemble. Les retardataires nous rejoignent au fil de l’après-midi.' },
  { heure: 'Apéro', titre: 'Direction le bar', texte: 'On continue la fête au bar. Adresse : TBD.' },
  { heure: 'Soirée', titre: "Jusqu'au bout de la nuit", texte: 'Pas d’heure de fin. On compte sur vous.' },
]

// Les 3 infos à ne pas rater (affichées en haut de page)
export const essentiels = [
  {
    icone: '⏰',
    titre: 'Mode happening : 11h, 11h30 max',
    texte: 'Les tables ne se réservent pas au marché, c’est interdit. Alors on fait ça en happening : on a besoin d’un maximum de monde dès 11h, au plus tard 11h30, pour occuper les tables. Les autres nous rejoindront au fil de la journée.',
  },
  {
    icone: '⛷️',
    titre: 'Thème après-ski',
    texte: 'Le marché est couvert mais pas chauffé : il fait froid ! Le thème après-ski, c’est à la fois le dress code et notre conseil pour rester au chaud tout l’après-midi. Doudoune, bonnet, moon boots, combi de ski : tout est permis.',
  },
  {
    icone: '🧸',
    titre: 'Enfants bienvenus, babysitters prévues',
    texte: 'Amenez-les, avec plaisir ! Des babysitters s’en occupent à une table rien qu’à eux, à l’intérieur de l’Italien, avec des lasagnes. Il y fait un peu plus chaud et le lieu est clos, donc c’est sûr. Indiquez-les dans le questionnaire pour qu’on prévoie le bon nombre de babysitters.',
  },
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
    icone: '📍',
    titre: 'Où nous trouver ?',
    texte: 'Nos tables sont en partie haute du marché, à côté de l’Italien. Vous arrivez en cours de route ? Suivez le plan.',
    lien: { label: 'Voir nos tables sur le plan', spot: 'tables' },
  },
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
    icone: '🎁',
    titre: 'Cadeaux',
    texte: 'On ne veut pas de cadeaux. Votre présence suffit !',
  },
]

export const faq = [
  { q: 'Jusqu’à quand puis-je répondre au questionnaire ?', r: 'Idéalement avant le 31 décembre 2026, pour qu’on puisse tout organiser.' },
  { q: 'Je ne pourrai pas être là à 11h30, je viens quand même ?', r: 'Bien sûr ! Indiquez-le dans le questionnaire et rejoignez-nous quand vous pouvez : au marché, puis au bar.' },
  { q: 'Je ne suis pas sûr·e de pouvoir venir, je fais quoi ?', r: 'Répondez quand même au questionnaire, et écrivez-nous si ça change.' },
  { q: 'Puis-je venir accompagné·e ?', r: 'Oui, avec votre moitié ! Indiquez-le dans le questionnaire.' },
  { q: 'Qui contacter le jour J ?', r: 'Nos témoins : Alex au 06 00 00 00 00 ou Sam au 06 00 00 00 00.' },
]

export const contact = {
  email: 'contact@exemple.fr',
}

// URL où sont envoyées les réponses du questionnaire.
// Se règle dans un fichier .env : VITE_FORM_ENDPOINT=https://...
// (Google Apps Script → voir docs/google-apps-script.gs, ou Formspree)
export const formEndpoint = import.meta.env.VITE_FORM_ENDPOINT || ''

// Plan interactif du marché (src/assets/plan-marche.webp, 1370×2000)
// x / y = centre du point sur l'image, en % ; w / h = taille de la zone cliquable, en %
export const planSpots = [
  { id: 'tables', groupe: 'principal', couleur: '#e4572e', icone: '🪑', titre: 'Nos tables', detail: 'Espace de convivialité, partie haute',
    description: 'Notre QG toute la journée. Tables non réservables : arrivez entre 11h et 11h30 pour nous aider à les tenir !', x: 29.9, y: 46.5, w: 13.2, h: 15.2, forme: 'rect' },
  { id: 'vin', groupe: 'principal', couleur: '#8c1c3a', icone: '🍷', titre: 'Vin', detail: 'Vitis Vinifera',
    description: 'Le caviste du marché, juste à côté de nos tables.', x: 42.8, y: 43.9, w: 9, h: 6.2 },
  { id: 'biere', groupe: 'principal', couleur: '#c07f12', icone: '🍺', titre: 'Bière', detail: 'Brasserie',
    description: 'Pression et bières artisanales.', x: 58.9, y: 41.9, w: 9, h: 6.2 },
  { id: 'italien', groupe: 'principal', couleur: '#1f7a45', icone: '🍝', titre: 'Italien',
    description: 'Pâtes fraîches et antipasti, en haut à gauche.', x: 30.4, y: 30.8, w: 9, h: 6.2 },
  { id: 'huitres', groupe: 'principal', couleur: '#2f6fb5', icone: '🦪', titre: 'Huîtres',
    description: 'Huîtres et fruits de mer, côté entrée du haut.', x: 54.9, y: 19.8, w: 9, h: 6.2 },
  { id: 'boulangerie', groupe: 'principal', couleur: '#9a5a2e', icone: '🥖', titre: 'Boulangerie',
    description: 'Pain, viennoiseries et douceurs.', x: 42.5, y: 35.9, w: 9, h: 6.2 },
  { id: 'enfants', groupe: 'principal', couleur: '#7b5cd6', icone: '🧸', titre: 'Table enfants', detail: 'À l’intérieur de l’Italien, avec les babysitters',
    description: 'Une table rien que pour eux, avec les babysitters et des lasagnes. Il y fait un peu plus chaud et le lieu est clos.', x: 21.9, y: 36.9, w: 17, h: 3.8, contour: true, forme: 'pilule' },
  { id: 'marrakech', groupe: 'autre', icone: '🥘', titre: 'Marrakech', description: 'Couscous et tajines.', x: 42.6, y: 75.4, w: 5, h: 3.4 },
  { id: 'libanais', groupe: 'autre', icone: '🧆', titre: 'Libanais', description: 'Mezzés, falafels et houmous.', x: 33.5, y: 69.3, w: 5, h: 3.4 },
  { id: 'tapas', groupe: 'autre', icone: '🫒', titre: 'Tapas', description: 'Pour grignoter à l’espagnole.', x: 47.6, y: 70.6, w: 5, h: 3.4 },
  { id: 'toilettes', groupe: 'autre', icone: '🚻', titre: 'Toilettes', detail: 'Près de l’entrée du bas',
    description: 'Tout en bas du marché, à côté de l’entrée boulevard de Magenta.', x: 69.9, y: 96.1, w: 5, h: 3.4 },
]
