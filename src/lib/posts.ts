import { type PostMeta, postsMeta } from "virtual:posts-meta";

export type { PostMeta };

const postModules = import.meta.glob<string>("../content/post/*.md", {
	query: "?raw",
	import: "default",
});

const htmlCache = new Map<string, string>();

function stripFrontmatter(raw: string): string {
	const normalized = raw.replace(/\r\n/g, "\n");
	const match = normalized.match(/^---\n[\s\S]*?\n---\n?([\s\S]*)$/);
	return match ? match[1] : normalized;
}

export function getAllPostMetas(): PostMeta[] {
	return postsMeta;
}

export function getPostMetaBySlug(slug: string): PostMeta | undefined {
	return postsMeta.find((post) => post.slug === slug);
}

export async function loadPostHtml(slug: string): Promise<string | null> {
	const cached = htmlCache.get(slug);
	if (cached !== undefined) {
		return cached;
	}

	const loader = postModules[`../content/post/${slug}.md`];
	if (!loader) {
		return null;
	}

	const [raw, { marked }] = await Promise.all([loader(), import("marked")]);
	const body = stripFrontmatter(raw);
	const html = marked.parse(body, { async: false, gfm: true }) as string;
	htmlCache.set(slug, html);
	return html;
}
