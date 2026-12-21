import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'writing'>;

export async function getPosts(): Promise<Post[]> {
  return (await getCollection('writing', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
}

export const categoriesOf = (p: Post) => [p.data.genre, ...p.data.domains];

export function categoryCounts(posts: Post[]) {
  const counts = new Map<string, number>();
  for (const p of posts) for (const c of categoriesOf(p)) counts.set(c, (counts.get(c) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]));
}

export function archiveCounts(posts: Post[]) {
  const counts = new Map<string, number>();
  for (const p of posts) {
    const key = `${p.data.date.getUTCFullYear()}-${String(p.data.date.getUTCMonth() + 1).padStart(2, '0')}`;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[0].localeCompare(a[0]));
}

const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
export const formatDate = (d: Date) => `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
export const archiveLabel = (key: string) => {
  const [y, m] = key.split('-').map(Number);
  return `${months[m - 1]} ${y}`;
};
export const archivePath = (key: string) => `/archive/${key.replace('-', '/')}/`;
