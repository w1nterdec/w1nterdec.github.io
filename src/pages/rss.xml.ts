import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';

// Hand-written RSS to avoid the @astrojs/rss dependency
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site }) => {
  const posts = (await getCollection('writing', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  const base = site?.toString().replace(/\/$/, '') ?? 'https://w1nterdec.github.io';
  const items = posts
    .map(
      (p) => `    <item>
      <title>${esc(p.data.title)}</title>
      <link>${base}/writing/${p.id}/</link>
      <guid>${base}/writing/${p.id}/</guid>
      <pubDate>${p.data.date.toUTCString()}</pubDate>
      ${p.data.description ? `<description>${esc(p.data.description)}</description>` : ''}
    </item>`,
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>zhixing</title>
    <link>${base}/</link>
    <atom:link href="${base}/rss.xml" rel="self" type="application/rss+xml" />
    <description>zhixing — indie developer building toward a local-first personal agent. Writing on LLM applications, local-first software, and agents.</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <image><url>${base}/og.svg</url><title>zhixing</title><link>${base}/</link></image>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
