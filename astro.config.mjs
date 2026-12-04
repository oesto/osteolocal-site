// @ts-check
import { defineConfig } from 'astro/config';
import { SITE_URL } from './src/content/site.ts';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  // Sortie « dossier/index.html » : servie telle quelle par tout hébergeur statique.
  // Les URL (liens, canonical, sitemap) se terminent donc toutes par « / ».
  trailingSlash: 'always',
  build: {
    // CSS inline : aucune feuille de style bloquante pour le rendu.
    inlineStylesheets: 'always',
  },
});
