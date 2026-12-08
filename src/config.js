// ─────────────────────────────────────────────────────────────
//  Tout le contenu du site est ici. Modifie ce fichier, le reste suit.
//  Textes bilingues : { fr: '…', en: '…' } (voir src/i18n.jsx).
// ─────────────────────────────────────────────────────────────

export const couple = {
  prenom1: 'Sophie',
  prenom2: 'Mike',
  // Début et fin de la fête (heure de Paris : +01:00 en hiver)
  date: '2027-01-16T11:00:00+01:00',
  fin: '2027-01-17T02:00:00+01:00',
  // Textes bilingues : { fr: '…', en: '…' }
  accroche: {
    fr: 'On s’est pacsés ! Maintenant, on fête ça avec vous.',
    en: 'We just got PACSed, France’s civil union! Now let’s celebrate together.',
  },
  intro: {
    // Un retour à la ligne (\n) = une nouvelle ligne sur le site
    fr: "Après quelques années à partager le même canapé, c’est officiel.\nPas de grande cérémonie, juste une belle journée entourés des gens qu'on aime.\nVenez comme vous êtes, repartez avec de beaux souvenirs.",
    en: 'After a few years of sharing the same sofa, it’s official.\nNo big ceremony, just a great day with the people we love.\nCome as you are, leave with great memories.',
  },
}

// Date limite de réponse au questionnaire
export const rsvpDeadline = '2026-12-31'

export const programme = [
  { heure: { fr: '11h00', en: '11:00' }, titre: { fr: 'Rendez-vous au marché', en: 'Meet at the market' },
    texte: { fr: 'Mode happening : on prend les tables d’assaut. Soyez là dès 11h !', en: 'Happening mode: we storm the tables. Be there from 11am!' } },
  { heure: { fr: '11h30', en: '11:30' }, titre: { fr: 'Premier drink', en: 'First drink' },
    texte: { fr: 'On trinque tous ensemble ! 🥂', en: 'A toast, all together! 🥂' } },
  { heure: { fr: '12h00', en: '12:00' }, titre: { fr: 'Déjeuner', en: 'Lunch' },
    texte: { fr: 'On fait le tour des stands et on mange ensemble. Les retardataires nous rejoignent au fil de l’après-midi.', en: 'We tour the stalls and eat together. Latecomers join us during the afternoon.' } },
  { heure: { fr: 'Apéro', en: 'Drinks' }, titre: { fr: 'Direction le bar', en: 'On to the bar' },
    texte: { fr: 'On continue la fête au bar. Adresse : TBD.', en: 'The party carries on at the bar. Address: TBC.' } },
  { heure: { fr: 'Soirée', en: 'Evening' }, titre: { fr: "Jusqu'au bout de la nuit", en: 'Until late' },
    texte: { fr: 'Pas d’heure de fin. On compte sur vous.', en: 'No end time. We’re counting on you.' } },
]

// Les 3 infos à ne pas rater (affichées en haut de page)
export const essentiels = [
  {
    icone: 'horloge',
    titre: { fr: 'Mode happening : dès 11h', en: 'Happening mode: from 11am' },
    lien: { label: { fr: 'Rejoindre la Brigade', en: 'Join the Brigade' }, to: '/questionnaire' },
    texte: {
      fr: 'Les tables ne se réservent pas au marché, c’est interdit. Alors on fait ça en happening : on a besoin d’un maximum de monde dès 11h pour occuper les tables. Les autres nous rejoindront au fil de la journée.',
      en: 'You can’t book tables at the market, it’s not allowed. So we’re doing it happening-style: we need as many people as possible from 11am to hold the tables. Everyone else joins us during the day.',
    },
  },
  {
    icone: 'ski',
    titre: { fr: 'Thème Après-ski Folie Douce', en: 'Theme: Après-ski Folie Douce' },
    texte: {
      fr: 'Le marché est couvert mais pas chauffé : il fait froid ! Le thème Après-ski Folie Douce, c’est à la fois le dress code et notre conseil pour rester au chaud tout l’après-midi. Doudoune, bonnet, moon boots, combi de ski… Surprenez-nous !',
      en: 'The market is covered but not heated: it’s cold! The Après-ski Folie Douce theme is both the dress code and our tip to stay warm all afternoon. Puffer jacket, beanie, moon boots, ski suit… Surprise us!',
    },
  },
  {
    icone: 'enfants',
    titre: { fr: 'Enfants bienvenus, babysitters prévues', en: 'Kids welcome, babysitters on hand' },
    texte: {
      fr: 'Amenez-les, avec plaisir ! Des babysitters s’en occupent à une table rien qu’à eux, à l’intérieur de l’Italien, avec des lasagnes. Il y fait un peu plus chaud et le lieu est clos, donc c’est sûr. Indiquez-les dans le questionnaire pour qu’on prévoie le bon nombre de babysitters.',
      en: 'Bring them along, we’d love that! Babysitters look after them at their own table inside the Italian restaurant, with lasagne. It’s a bit warmer and enclosed, so it’s safe. Tell us about them in the RSVP so we book enough babysitters.',
    },
  },
]

export const lieu = {
  nom: 'Marché couvert Saint-Quentin',
  adresse: '85 bis boulevard de Magenta, 75010 Paris',
  lat: 48.8784,
  lng: 2.3557,
  zoom: 15,
  description: {
    fr: 'Un marché couvert du XIXe siècle, à deux pas de la gare de l’Est. On vous attend à l’intérieur.',
    en: 'A 19th-century covered market, a short walk from Gare de l’Est. We’ll be waiting inside.',
  },
}

export const infos = [
  {
    icone: 'voiture',
    titre: { fr: 'En voiture', en: 'By car' },
    texte: {
      fr: 'Franchement, évitez : le stationnement est compliqué et on va trinquer. Parkings les plus proches : Gare de l’Est et Gare du Nord.',
      en: 'Honestly, skip it: parking is a pain and there will be drinks. Nearest car parks: Gare de l’Est and Gare du Nord.',
    },
  },
  {
    icone: 'cadeau',
    titre: { fr: 'Cadeaux', en: 'Gifts' },
    texte: {
      fr: 'Notre plus beau cadeau, c’est vous, et ce moment partagé ensemble. On ne veut pas de cadeau 🙂',
      en: 'You are our best gift, and this moment together. No gifts, please 🙂',
    },
  },
]

// URL où sont envoyées les réponses du questionnaire.
// Se règle dans un fichier .env : VITE_FORM_ENDPOINT=https://...
// (Google Apps Script → voir docs/google-apps-script.gs, ou Formspree)
export const formEndpoint = import.meta.env.VITE_FORM_ENDPOINT || ''

// Plan interactif du marché (src/assets/plan-marche.webp, 1370×2000)
// x / y = centre du point sur l'image, en % ; w / h = taille de la zone cliquable, en %
export const planSpots = [
  { id: 'tables', groupe: 'principal', couleur: '#c2511b', icone: 'tables', titre: { fr: 'Nos tables', en: 'Our tables' }, detail: { fr: 'Espace de convivialité, partie haute', en: 'Seating area, upper part' },
    description: { fr: 'Notre QG toute la journée. Tables non réservables : arrivez dès 11h pour nous aider à les tenir !', en: 'Our base all day. Tables can’t be booked: come from 11am to help us hold them!' }, x: 29.9, y: 46.5, w: 13.2, h: 15.2, forme: 'rect' },
  { id: 'vin', groupe: 'principal', couleur: '#8c1c3a', icone: 'vin', titre: { fr: 'Vin', en: 'Wine' }, detail: 'Vitis Vinifera',
    description: { fr: 'Le caviste du marché, juste à côté de nos tables.', en: 'The market’s wine shop, right next to our tables.' }, x: 42.8, y: 43.9, w: 9, h: 6.2 },
  { id: 'biere', groupe: 'principal', couleur: '#c07f12', icone: 'biere', titre: { fr: 'Bière', en: 'Beer' }, detail: { fr: 'Brasserie', en: 'Brewery' },
    description: { fr: 'Pression et bières artisanales.', en: 'Draught and craft beers.' }, x: 58.9, y: 41.9, w: 9, h: 6.2 },
  { id: 'italien', groupe: 'principal', couleur: '#1f7a45', icone: 'italien', titre: { fr: 'Italien', en: 'Italian' },
    description: { fr: 'Pâtes fraîches et antipasti, en haut à gauche.', en: 'Fresh pasta and antipasti, top left.' }, x: 30.4, y: 30.8, w: 9, h: 6.2 },
  { id: 'huitres', groupe: 'principal', couleur: '#2f6fb5', icone: 'huitres', titre: { fr: 'Huîtres', en: 'Oysters' },
    description: { fr: 'Huîtres et fruits de mer, côté entrée du haut.', en: 'Oysters and seafood, by the top entrance.' }, x: 54.9, y: 19.8, w: 9, h: 6.2 },
  { id: 'boulangerie', groupe: 'principal', couleur: '#9a5a2e', icone: 'boulangerie', titre: { fr: 'Boulangerie', en: 'Bakery' },
    description: { fr: 'Pain, viennoiseries et douceurs.', en: 'Bread, pastries and treats.' }, x: 42.5, y: 35.9, w: 9, h: 6.2 },
  { id: 'enfants', groupe: 'principal', couleur: '#7b5cd6', icone: 'enfants', titre: { fr: 'Table enfants', en: 'Kids’ table' }, detail: { fr: 'À l’intérieur de l’Italien, avec les babysitters', en: 'Inside the Italian, with the babysitters' },
    description: { fr: 'Une table rien que pour eux, avec les babysitters et des lasagnes. Il y fait un peu plus chaud et le lieu est clos.', en: 'A table just for them, with the babysitters and lasagne. It’s a bit warmer and enclosed.' }, x: 21.9, y: 36.9, w: 17, h: 3.8, contour: true, forme: 'pilule' },
  { id: 'marrakech', groupe: 'autre', icone: 'marrakech', titre: 'Marrakech', description: { fr: 'Couscous et tajines.', en: 'Couscous and tagines.' }, x: 42.6, y: 75.4, w: 5, h: 3.4 },
  { id: 'libanais', groupe: 'autre', icone: 'libanais', titre: { fr: 'Libanais', en: 'Lebanese' }, description: { fr: 'Mezzés, falafels et houmous.', en: 'Mezze, falafel and hummus.' }, x: 33.5, y: 69.3, w: 5, h: 3.4 },
  { id: 'tapas', groupe: 'autre', icone: 'tapas', titre: 'Tapas', description: { fr: 'Pour grignoter à l’espagnole.', en: 'Spanish-style nibbles.' }, x: 47.6, y: 70.6, w: 5, h: 3.4 },
  { id: 'toilettes', groupe: 'autre', icone: 'toilettes', titre: { fr: 'Toilettes', en: 'Toilets' }, detail: { fr: 'Près de l’entrée du bas', en: 'By the bottom entrance' },
    description: { fr: 'Tout en bas du marché, à côté de l’entrée boulevard de Magenta.', en: 'At the very bottom of the market, by the boulevard de Magenta entrance.' }, x: 69.9, y: 96.1, w: 5, h: 3.4 },
]
