// Écrit tout le texte du site dans dist/index.html, pour que Google le lise sans exécuter JavaScript.
import { readFile, writeFile } from 'node:fs/promises';
import { render } from '../node_modules/.prerender/entry-server.js';

const file = new URL('../dist/index.html', import.meta.url);
const html = await readFile(file, 'utf8');
const empty = '<div id="root"></div>';
if (!html.includes(empty)) throw new Error('Emplacement #root introuvable dans dist/index.html');
await writeFile(file, html.replace(empty, () => `<div id="root">${render()}</div>`));
console.log('Page pré-rendue.');
