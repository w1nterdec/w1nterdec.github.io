import { getCollection } from 'astro:content';
import { themes } from '../data/site';

export async function GET() {
  const site = 'https://w1nterdec.github.io';
  const posts = (await getCollection('writing', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  const tags = [...new Set(posts.flatMap((p) => p.data.tags))];
  const paths = [
    '/', '/writing/', '/themes/', '/projects/', '/speaking/', '/about/',
    '/start-here/', '/subscribe/', '/readme/', '/how-i-can-help/', '/now/', '/tag/',
    ...themes.map((t) => `/themes/${t.slug}/`),
    ...tags.map((t) => `/tag/${encodeURIComponent(t)}/`),
    ...posts.map((p) => `/writing/${p.id}/`),
  ];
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
