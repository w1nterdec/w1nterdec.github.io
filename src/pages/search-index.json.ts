import { getPosts } from '../lib/posts';

// No search UI; this keeps the URL answering with the current canonical map.
export async function GET() {
  const posts = await getPosts();
  const index = [
    { t: 'zhixing', d: 'Notes on local-first software and personal agents.', u: '/', k: 'page' },
    { t: 'About', d: 'Identity, projects, contact.', u: '/about/', k: 'page' },
    ...posts.map((p) => ({ t: p.data.title, d: p.data.description, u: `/writing/${p.id}/`, k: 'post' })),
  ];
  return new Response(JSON.stringify(index), { headers: { 'Content-Type': 'application/json' } });
}
