import { getCollection, type CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'notes'> | CollectionEntry<'blogs'>;

export async function getArticles(): Promise<Article[]> {
  const [notes, blogs] = await Promise.all([getCollection('notes'), getCollection('blogs')]);
  return [...notes, ...blogs].sort((a, b) =>
    (b.data.publishDate?.getTime() ?? 0) - (a.data.publishDate?.getTime() ?? 0));
}

export function articleUrl(article: Article) {
  return `/${article.collection}/${article.id}/`;
}

export function tagUrl(tag: string) {
  return `/notes/tag/${encodeURIComponent(tag.toLowerCase())}/`;
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('ja-JP', {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
  }).format(date);
}
