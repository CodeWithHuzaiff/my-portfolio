import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import PostLayout from "../layouts/PostLayout";
import { getPostMetaBySlug, loadPostHtml } from "../lib/posts";

export default function PostPage() {
	const { slug } = useParams<{ slug: string }>();
	const meta = slug ? getPostMetaBySlug(slug) : undefined;
	const [html, setHtml] = useState<string | null>(null);

	useEffect(() => {
		if (!slug || !meta) {
			setHtml(null);
			return;
		}

		let cancelled = false;
		setHtml(null);
		loadPostHtml(slug).then((rendered) => {
			if (!cancelled) {
				setHtml(rendered);
			}
		});

		return () => {
			cancelled = true;
		};
	}, [slug, meta]);

	if (!meta) {
		return (
			<MainLayout title="Post Not Found">
				<section className="relative z-20 max-w-2xl mx-auto my-12 px-7 lg:px-0">
					<h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-3xl">
						Post not found
					</h1>
					<p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400">
						The post you&apos;re looking for doesn&apos;t exist.{" "}
						<Link to="/posts" className="text-indigo-600 underline">
							View all posts
						</Link>
						.
					</p>
				</section>
			</MainLayout>
		);
	}

	return (
		<PostLayout title={meta.title}>
			{html !== null ? (
				// biome-ignore lint/security/noDangerouslySetInnerHtml: Static local markdown content rendered from local post files
				<div dangerouslySetInnerHTML={{ __html: html }} />
			) : (
				<div className="py-8 text-sm text-neutral-500 dark:text-neutral-400">
					Loading post...
				</div>
			)}
		</PostLayout>
	);
}
