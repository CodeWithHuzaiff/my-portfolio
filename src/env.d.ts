/// <reference types="vite/client" />

interface ImportMetaEnv {
	readonly VITE_SUPABASE_URL?: string;
	readonly VITE_SUPABASE_ANON_KEY?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}

declare module "virtual:posts-meta" {
	export interface PostMeta {
		slug: string;
		title: string;
		description: string;
		dateFormatted: string;
		link: string;
	}

	export const postsMeta: PostMeta[];
}
