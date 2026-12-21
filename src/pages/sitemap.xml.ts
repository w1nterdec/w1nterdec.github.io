import { getPosts, categoriesOf, archivePath } from '../lib/posts';

export async function GET() {
  const site = 'https://w1nterdec.github.io';
  const posts = await getPosts();
  const cats = [...new Set(posts.flatMap(categoriesOf))];
  const archives = [...new Set(posts.map((p) => `${p.data.date.getUTCFullYear()}-${String(p.data.date.getUTCMonth() + 1).padStart(2, '0')}`))];
  const tags = [...new Set(posts.flatMap((p) => p.data.tags))];
  const paths = [
    '/', '/about/',
    ...posts.map((p) => `/writing/${p.id}/`),
    ...cats.map((c) => `/category/${c}/`),
    ...archives.map(archivePath),
    ...tags.map((t) => `/tag/${t}/`),
  ];
  const lastmod = new Map(posts.map((p) => [`/writing/${p.id}/`, (p.data.updated ?? p.data.date).toISOString().slice(0, 10)]));
  const urls = paths.map((p) => `  <url><loc>${site}${p}</loc>${lastmod.has(p) ? `<lastmod>${lastmod.get(p)}</lastmod>` : ''}</url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
