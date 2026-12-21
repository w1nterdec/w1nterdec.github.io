import { getCollection } from 'astro:content';

export async function GET() {
  const site = 'https://w1nterdec.github.io';
  const posts = (await getCollection('writing', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  // Single-page index (leerob-style): only home + posts are canonical.
  const paths = ['/', ...posts.map((p) => `/writing/${p.id}/`)];
  const lastmod = new Map(
    posts.map((p) => [
      `/writing/${p.id}/`,
      (p.data.updated ?? p.data.date).toISOString().slice(0, 10),
    ]),
  );
  const urls = paths
    .map(
      (p) =>
        `  <url><loc>${site}${p}</loc>${lastmod.has(p) ? `<lastmod>${lastmod.get(p)}</lastmod>` : ''}</url>`,
    )
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
