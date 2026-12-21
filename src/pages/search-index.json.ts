import { getCollection } from 'astro:content';

// Tombstone endpoint: there is no search UI anymore. This returns the
// current canonical map (home + published posts) so the URL keeps
// answering truthfully instead of describing deleted pages.
export async function GET() {
  const posts = (await getCollection('writing', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  const index = [
    { t: 'zhixing', d: 'Profile, education, selected projects, writing, skills, and now.', u: '/', k: 'page' },
    ...posts.map((p) => ({
      t: p.data.title,
      d: p.data.description ?? '',
      u: `/writing/${p.id}/`,
      k: 'post',
    })),
  ];
  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json' },
  });
}
