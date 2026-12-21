import { getPosts } from '../lib/posts';
import { contact } from '../data/site';

export async function GET() {
  const site = 'https://w1nterdec.github.io';
  const posts = await getPosts();
  const lines = [
    '# zhixing',
    '',
    '> Notes on local-first software and personal agents. By zhixing.',
    '',
    `## Writing (${posts.length} posts)`,
    '',
    ...posts.map((p) => `- [${p.data.title}](${site}/writing/${p.id}/): ${p.data.description}`),
    '',
    '## Pages',
    '',
    `- [Home](${site}/): Article stream, newest first`,
    `- [About](${site}/about/): Identity, projects, contact`,
    '',
    '## Contact',
    '',
    `- GitHub: ${contact.github}`,
    `- Email: ${contact.email}`,
    `- RSS: ${site}/rss.xml`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
