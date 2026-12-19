import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// base relative : le dossier dist fonctionne aussi dans un sous-dossier d'hébergement.
export default defineConfig({ base: './', plugins: [react(), tailwindcss()] });
