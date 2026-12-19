import { getCollection } from 'astro:content';
import { contact, projects, themes, pages } from '../data/site';

export async function GET() {
  const site = 'https://w1nterdec.github.io';
  const posts = (await getCollection('writing', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  const lines = [
    '# zhixing',
    '',
    '> Indie developer and university student, working on LLM applications,',
    '> local-first software, and personal agents. Devlogs and study notes.',
    '',
    '## Writing',
    '',
    ...posts.map(
      (p) => `- [${p.data.title}](${site}/writing/${p.id}/)${p.data.description ? `: ${p.data.description}` : ''}`,
    ),
    '',
    '## Projects',
    '',
    ...projects.map((p) => `- [${p.name}](${p.url}): ${p.desc}`),
    '',
    '## Themes',
    '',
    ...themes.map((t) => `- [${t.name}](${site}/themes/${t.slug}/): ${t.desc}`),
    '',
    '## Pages',
    '',
    ...pages.map((p) => `- [${p.title}](${site}${p.url}): ${p.desc}`),
    '',
    '## Contact',
    '',
    `- GitHub: ${contact.github}`,
    `- X: ${contact.x}`,
    `- Email: ${contact.email}`,
    `- RSS: ${site}/rss.xml`,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
