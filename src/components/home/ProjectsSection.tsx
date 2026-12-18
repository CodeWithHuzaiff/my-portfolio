import { useProjects } from "../../lib/projects";
import Button from "../Button";
import ProjectCard from "../ProjectCard";

export default function ProjectsSection() {
	const { projects } = useProjects();
	const featuredProjects = projects
		.filter((project) => project.featured)
		.slice(0, 6);
	const visibleProjects =
		featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 6);

	return (
		<section className="max-w-4xl mx-auto px-7 lg:px-0">
			<h2 className="text-2xl font-bold leading-10 tracking-tight text-neutral-900 dark:text-neutral-100">
				My Projects
			</h2>
			<p className="mb-6 text-base text-neutral-600 dark:text-neutral-400">
				Here are some of my recent projects. I&apos;m always working on
				something new, so check back often!
			</p>
			<div className="grid items-stretch w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7 mt-7">
				{visibleProjects.map((project) => (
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
				))}
			</div>

			<div className="flex items-center justify-center w-full py-5">
				<Button text="View All My Projects" link="/projects" />
			</div>
		</section>
	);
}
