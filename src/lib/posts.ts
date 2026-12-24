import { getCollection } from 'astro:content';

export async function publishedPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function postSlug(id: string) {
  return id.replace(/\/de$/, '');
}

export function tagSlug(tag: string) {
  return tag.toLocaleLowerCase('de').trim().replace(/\s+/g, '-');
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('de-CH', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
