import { getCollection } from 'astro:content';
import { pages, projects, themes } from '../data/site';

// Static search index for the Ctrl+K overlay, generated at build time and
// fetched lazily by src/scripts/site.js. Keeping it in its own JSON file
// (instead of inlining it into every page) makes it cacheable and keeps
// per-page HTML small.
export async function GET() {
  const posts = (await getCollection('writing', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  const index = [
    ...posts.map((p) => ({
      t: p.data.title,
      d: p.data.description ?? '',
      u: `/writing/${p.id}/`,
      k: 'post',
      s: [...p.data.tags, ...p.data.themes].join(' '),
    })),
    ...projects.map((p) => ({ t: p.name, d: p.desc, u: p.url, k: 'project' })),
    ...themes.map((t) => ({ t: t.name, d: t.desc, u: `/themes/${t.slug}/`, k: 'theme' })),
    ...pages.map((p) => ({ t: p.title, d: p.desc, u: p.url, k: 'page' })),
  ];
  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json' },
  });
}
