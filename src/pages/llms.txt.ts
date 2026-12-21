import { getCollection } from 'astro:content';
import { contact, projects, identity } from '../data/site';

export async function GET() {
  const site = 'https://w1nterdec.github.io';
  const posts = (await getCollection('writing', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  const lines = [
    '# zhixing',
    '',
    `> ${identity.vision} Indie developer and university student (Information`,
    '> and Computing Science, junior year, Wuhan) working on LLM applications,',
    '> local-first software, and personal agents. Devlogs and study notes.',
    '',
    `## Writing (${posts.length} posts)`, 
    '',
    ...posts.map(
      (p) => `- [${p.data.title}](${site}/writing/${p.id}/)${p.data.description ? `: ${p.data.description}` : ''}`,
    ),
    '',
    '## Selected Projects (5)',
    '',
    ...projects
      .filter((p) => ['Lumen', 'guimian', 'techrag-lab', 'FortressLife', 'skills'].includes(p.name))
      .map((p) => `- [${p.name}](${p.url}): ${p.desc}`),
    '',
    '## Pages',
    '',
    `- [Home](${site}/): ${identity.vision} (Profile, Education, Selected Projects, Writing, Skills, and Now on one page)`,
    `- [Writing](${site}/#writing): All posts, newest first`,
    `- [Selected Projects](${site}/#projects): Projects with status and stack`,
    '',
    '## Contact',
    '',
    `- GitHub: ${contact.github}`,
    `- Email: ${contact.email}`,
    `- RSS: ${site}/rss.xml`,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

