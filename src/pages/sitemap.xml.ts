import type { APIRoute } from 'astro';
import { routes, pathFor } from '../data/routes';

export const GET: APIRoute = ({ site }) => {
  const entries = routes.map(({lang,page}) =>
    '<url><loc>' + new URL(pathFor(lang,page), site).href + '</loc></url>'
  );
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries.join('\n') + '\n</urlset>', { headers: { 'Content-Type': 'application/xml' } });
};
