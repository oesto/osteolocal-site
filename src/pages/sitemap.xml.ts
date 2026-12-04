import type { APIRoute } from 'astro';
import { ROUTES, SITE_URL } from '../content/site';

/** Sitemap statique généré au build à partir de la liste de routes (sans intégration). */
export const GET: APIRoute = () => {
  const urls = ROUTES.filter((r) => r.indexed)
    .map((r) => `  <url><loc>${new URL(r.path, SITE_URL).href}</loc></url>`)
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
