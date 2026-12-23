import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function fmtDate(d: Date, style: 'full' | 'short' = 'full') {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return style === 'full' ? `${y}-${m}-${day}` : `${m}-${day}`;
}

/** 中英混排的粗略阅读时长：中文按 300 字/分，英文/代码按 200 词/分 */
export function readingTime(body = '') {
  const text = body.replace(/<[^>]+>/g, '');
  const cjk = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
  const words = (text.replace(/[\u4e00-\u9fa5]/g, ' ').match(/[A-Za-z0-9_]+/g) || []).length;
  return Math.max(1, Math.ceil(cjk / 300 + words / 200));
}

export function getAllTags(posts: Post[]) {
  const map = new Map<string, number>();
  posts.forEach((p) => p.data.tags.forEach((t) => map.set(t, (map.get(t) || 0) + 1)));
  return [...map.entries()].sort((a, b) => b[1] - a[1]);
}
