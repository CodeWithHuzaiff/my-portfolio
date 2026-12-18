import PageHeading from "../components/PageHeading";
import ProjectCard from "../components/ProjectCard";
import MainLayout from "../layouts/MainLayout";
import { useProjects } from "../lib/projects";

export default function ProjectsPage() {
	const { projects } = useProjects();

	return (
		<MainLayout title="Projects · Huzaif">
			<section className="relative z-20 max-w-2xl mx-auto my-12 px-7 lg:px-0">
				<PageHeading
					title="My Projects"
					description="Here are some of the projects I've built across full-stack web applications and interactive frontend experiences."
				/>

				<div className="z-50 grid items-stretch w-full grid-cols-1 my-8 gap-7 sm:gap-5 sm:grid-cols-2">
					{projects.length === 0 ? (
						<div className="col-span-full p-7 border border-dashed rounded-2xl border-neutral-300 dark:border-neutral-700 text-sm text-neutral-600 dark:text-neutral-400">
							No projects published yet.
						</div>
					) : (
						projects.map((project) => (
							<ProjectCard
								key={project.id ?? project.name}
								name={project.name}
								category={project.category}
								description={project.description}
								technologies={project.technologies}
								image={project.image}
								url={project.url}
								codeUrl={project.codeUrl}
							/>
						))
					)}
				</div>
			</section>
		</MainLayout>
	);
}
