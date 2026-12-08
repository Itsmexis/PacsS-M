// ─────────────────────────────────────────────────────────────
//  Tout le contenu du site est ici. Modifie ce fichier, le reste suit.
// ─────────────────────────────────────────────────────────────

export const couple = {
  prenom1: 'S.',
  prenom2: 'M.',
  // Date et heure de début de la fête (heure locale)
  date: '2027-06-19T16:00:00',
  accroche: 'On se pacse — et on veut fêter ça avec vous.',
  intro:
    "Après quelques années à partager le même canapé, on officialise. Pas de grande cérémonie, juste une belle journée entourés des gens qu'on aime. Venez comme vous êtes, repartez avec de beaux souvenirs.",
}

// Date limite de réponse au questionnaire
export const rsvpDeadline = '2027-04-30'

export const programme = [
  { heure: '16h00', titre: 'Accueil des invités', texte: 'Arrivée, verre de bienvenue et retrouvailles.' },
  { heure: '17h00', titre: 'Le moment officiel', texte: 'Quelques mots, quelques larmes (peut-être), beaucoup de sourires.' },
  { heure: '18h00', titre: 'Cocktail', texte: 'Apéritif dans le jardin, jeux et photos.' },
  { heure: '20h30', titre: 'Dîner', texte: 'On passe à table.' },
  { heure: '23h00', titre: 'Soirée dansante', texte: "Jusqu'au bout de la nuit." },
  { heure: 'Dim. 11h', titre: 'Brunch du lendemain', texte: 'Pour ceux qui restent, café et viennoiseries.' },
]

export const lieu = {
  nom: 'Domaine des Tilleuls',
  adresse: '12 chemin des Tilleuls, 77000 Melun',
  // Coordonnées GPS (clic droit sur Google Maps → copier les coordonnées)
  lat: 48.5394,
  lng: 2.6556,
  zoom: 14,
  description: "Une grande maison avec jardin, à 45 min de Paris. Le parking est sur place, l'entrée se fait par le portail vert.",
}

export const infos = [
  {
    icone: '🚗',
    titre: 'Venir en voiture',
    texte: "Parking gratuit sur place (40 places). Suivez les panneaux « S & M » depuis l'entrée du village.",
  },
  {
    icone: '🚆',
    titre: 'Venir en train',
    texte: "Gare de Melun (RER D / Transilien R), puis 10 min en taxi. Indiquez-le dans le questionnaire, on organise des navettes.",
  },
  {
    icone: '🛏️',
    titre: 'Dormir sur place',
    texte: "Quelques chambres au domaine et plusieurs hôtels à proximité. Dites-nous si vous avez besoin d'un hébergement.",
  },
  {
    icone: '👗',
    titre: 'Dress code',
    texte: "Chic et décontracté. Pensez à des chaussures confortables : on sera en partie sur l'herbe.",
  },
  {
    icone: '🎁',
    titre: 'Cadeaux',
    texte: 'Votre présence est le plus beau cadeau. Pour ceux qui insistent, une urne sera prévue sur place.',
  },
  {
    icone: '👶',
    titre: 'Enfants',
    texte: "Les enfants sont les bienvenus ! Un coin jeux sera installé. Précisez leur nombre et leur âge dans le questionnaire.",
  },
]

export const faq = [
  { q: 'Jusqu’à quand puis-je répondre au questionnaire ?', r: 'Idéalement avant le 30 avril 2027, pour qu’on puisse caler le traiteur.' },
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
