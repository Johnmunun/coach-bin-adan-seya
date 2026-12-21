import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/playfair-display/wght.css';
import '@fontsource-variable/playfair-display/wght-italic.css';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-600.css';
import './index.css';
import App from './App.jsx';

const root = document.getElementById('root');
const app = <StrictMode><App /></StrictMode>;

// En ligne, la page est déjà écrite dans le HTML (scripts/prerender.mjs) : React la reprend.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
