import type { APIRoute } from 'astro';
import { absoluta, paginas } from '../config';

export const GET: APIRoute = () => {
  const urls: string = Object.values(paginas)
    .map(
      (p) =>
        `  <url>\n    <loc>${absoluta(p.caminho)}</loc>\n    <lastmod>${p.atualizadaEm}</lastmod>\n    <image:image><image:loc>${absoluta(p.og)}</image:loc></image:image>\n  </url>`,
    )
    .join('\n');
  const xml: string = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
