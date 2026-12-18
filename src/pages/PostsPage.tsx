import PageHeading from "../components/PageHeading";
import PostsLoop from "../components/PostsLoop";
import MainLayout from "../layouts/MainLayout";

export default function PostsPage() {
	return (
		<MainLayout title="Writing · Huzaif">
			<section className="relative z-20 max-w-2xl mx-auto my-12 px-7 lg:px-0">
				<PageHeading
					title="My Writing"
					description="Dive into my musings on life and tech in my latest posts; a blend of introspection and innovation. Keep an eye out for fresh insights and updates!"
				/>

				<div className="z-50 flex flex-col items-stretch w-full gap-5 my-8">
					<PostsLoop />
				</div>
			</section>
		</MainLayout>
	);
}
