import { type CollectionEntry, getCollection } from 'astro:content';
import { COLLECTIONS, type Lang, LANGS } from '../i18n';

export type Post = CollectionEntry<'blog'> | CollectionEntry<'blogFr'> | CollectionEntry<'blogPt'>;

export async function postPaths(lang: Lang) {
	const posts = (await getCollection(COLLECTIONS[lang])) as Post[];
	const ids = Object.fromEntries(
		await Promise.all(LANGS.map(async (l) => [l, new Set(((await getCollection(COLLECTIONS[l])) as Post[]).map((p) => p.id))])),
	) as Record<Lang, Set<string>>;
	return posts.map((post) => ({
		params: { slug: post.id },
		props: { post, lang, available: LANGS.filter((l) => ids[l].has(post.id)) },
	}));
}
