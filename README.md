# Portfolio de Coach Bin Adan Seya

React, Tailwind CSS, daisyUI et Vite. Aucun serveur nécessaire.

- `npm install` puis `npm run dev` : travailler en local (http://localhost:5173)
- `npm run build` : créer le site dans `dist/`, à envoyer chez l'hébergeur

Textes, dates, contacts et réseaux : `src/data/profile.js`.
Pour activer les liens YouTube et Facebook, remplacer `url: null` par l'adresse du profil.
Photos : `public/img/`.
Couleurs : thèmes daisyUI « nuit » et « clair » dans `src/index.css`.
Référencement : `index.html`, `public/robots.txt`, `public/sitemap.xml`. Le build écrit aussi tout le texte dans la page (`scripts/prerender.mjs`).

À chaque envoi sur la branche `main`, GitHub Actions publie le site sur GitHub Pages (`.github/workflows/pages.yml`).

Adresse du site : https://www.coachbinadan.site/. Si le domaine change, remplacer l'ancienne adresse dans `index.html`, `robots.txt` et `sitemap.xml`.
