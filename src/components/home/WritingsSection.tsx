import Button from "../Button";
import PostsLoop from "../PostsLoop";

export default function WritingsSection() {
	return (
		<section className="max-w-4xl mx-auto px-7 lg:px-0">
			<h2 className="text-2xl font-bold leading-10 tracking-tight text-neutral-900 dark:text-neutral-100">
				My Writings
			</h2>
			<p className="mb-6 text-base text-neutral-600 dark:text-neutral-400">
				Along with coding I also like to write about life and technology. Here
				are some of my recent posts.
			</p>

			<div className="w-full max-w-4xl mx-auto my-7 xl:px-0">
				<div className="w-full space-y-7">
					<PostsLoop count={3} />

					<div className="flex items-center justify-center w-full py-5">
						<Button text="View All My Writing" link="/posts" />
					</div>
				</div>
			</div>
		</section>
	);
}
