# Portfolio de Coach Bin Adan Seya

React, Tailwind CSS et Vite. Aucun serveur nécessaire.

- `npm install` puis `npm run dev` : travailler en local (http://localhost:5173)
- `npm run build` : créer le site dans `dist/`, à envoyer chez l'hébergeur

Textes, dates, contacts et réseaux : `src/data/profile.js`.
Pour activer les liens YouTube et Facebook, remplacer `url: null` par l'adresse du profil.
Photos : `public/img/`.

À chaque envoi sur la branche `main`, GitHub Actions publie le site sur GitHub Pages (`.github/workflows/pages.yml`).

À l'achat du domaine, ajouter dans `index.html` l'adresse canonique et une image de partage (`og:image`), qui exigent une adresse complète.
