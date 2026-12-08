# PACS S & M — site invités

Landing page React (Vite) : accueil + compte à rebours, programme, lieu avec carte (OpenStreetMap), infos pratiques, FAQ et questionnaire invités.

## Lancer en local

```bash
npm install
npm run dev
```

## Modifier le contenu

Tout le texte (prénoms, date, programme, adresse, coordonnées GPS, infos, FAQ) est dans **`src/config.js`**.

## Collecter les réponses du questionnaire

Les réponses sont envoyées vers l'URL définie dans `VITE_FORM_ENDPOINT`.

**Option recommandée — Google Sheet (gratuit) :** suivre les étapes en tête de `docs/google-apps-script.gs`, puis :
- en local : copier `.env.example` en `.env` et coller l'URL ;
- en ligne : *Settings → Secrets and variables → Actions → New repository secret* `VITE_FORM_ENDPOINT`.

Alternative : un formulaire [Formspree](https://formspree.io) (coller son URL d'endpoint).

Sans endpoint, le formulaire fonctionne mais les réponses ne sont qu'affichées dans la console.

## Mise en ligne (GitHub Pages)

1. *Settings → Pages → Source : GitHub Actions*
2. Chaque push sur `main` déploie automatiquement le site.

## Structure

```
src/
  config.js            ← contenu du site
  pages/Home.jsx       ← landing page
  pages/Questionnaire.jsx
  components/          ← Hero, Countdown, Programme, Lieu (carte), Infos, Faq…
docs/google-apps-script.gs
```
