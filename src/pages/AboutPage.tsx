import experiences from "../collections/experiences.json";
import AboutExperience from "../components/AboutExperience";
import PageHeading from "../components/PageHeading";
import MainLayout from "../layouts/MainLayout";

interface ExperienceItem {
	dates: string;
	role: string;
	company: string;
	description: string;
	logo: string;
}

const skills = [
	"JavaScript",
	"React.js",
	"Node.js",
	"MongoDB",
	"MySQL",
	"C++",
	"Java",
	"Python",
];

export default function AboutPage() {
	const typedExperiences = experiences as ExperienceItem[];

	return (
		<MainLayout title="About · Huzaif">
			<section className="relative z-20 max-w-2xl mx-auto my-12 px-7 lg:px-0">
				<PageHeading
					title="About Me"
					description="Hello 👋 I'm Huzaif, a Computer Science undergraduate at Chandigarh University and a Full-Stack Developer from Jammu & Kashmir. I'm passionate about building new products and learning new technology."
				/>

				<img
					src="/assets/images/about.jpg"
					alt="About Mohammad Huzaifa Dar"
					loading="lazy"
					decoding="async"
					className="relative z-30 w-full my-10 rounded-xl"
				/>

				<h2 className="mb-2 text-2xl font-bold dark:text-neutral-200">
					Short Bio
				</h2>
				<div className="space-y-4 text-sm leading-6 text-gray-600 dark:text-neutral-400 sm:leading-7 lg:leading-8 sm:text-base lg:text-lg">
					<p>
						My journey in development started with curiosity about how websites
						and applications work. That curiosity grew into a passion for
						building full-stack applications and understanding the technology
						behind them.
					</p>
					<p>
						I&apos;m always looking for opportunities to learn, collaborate, and
						build meaningful products.
					</p>
				</div>

				<h2 className="mt-8 mb-4 text-2xl font-bold lg:mt-10 dark:text-neutral-200">
					Skills
				</h2>
				<div className="flex flex-wrap gap-2">
					{skills.map((skill) => (
						<span
							key={skill}
							className="px-3 py-1.5 text-xs font-medium border border-dashed rounded-full border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 bg-white dark:bg-neutral-950"
						>
							{skill}
						</span>
					))}
				</div>

				{typedExperiences.length > 0 && (
					<>
						<h2 className="mt-8 mb-2 text-2xl font-bold lg:mt-10 dark:text-neutral-200">
							Experience
						</h2>
						<div className="px-5 py-10">
							{typedExperiences.map((experience) => (
								<div
									key={`${experience.company}-${experience.dates}`}
									className="pb-10 border-l border-gray-200 last:border-l-0 dark:border-neutral-700"
								>
									<AboutExperience
										dates={experience.dates}
										role={experience.role}
										company={experience.company}
										description={experience.description}
										logo={experience.logo}
									/>
								</div>
							))}
						</div>
					</>
				)}

				<h2 className="mt-8 mb-2 text-2xl font-bold lg:mt-10 dark:text-neutral-200">
					Let&apos;s Connect
				</h2>
				<p className="text-sm leading-6 text-gray-600 dark:text-neutral-400 sm:leading-7 lg:leading-8 sm:text-base lg:text-lg">
					If you want to stay up to date with my work, follow me on{" "}
					<a
						href="https://x.com/CodeWithHuzaif"
						target="_blank"
						rel="noreferrer"
						className="text-indigo-600 underline dark:text-indigo-400"
					>
						X (Twitter)
					</a>
					,{" "}
					<a
						href="https://github.com/CodeWithHuzaiff"
						target="_blank"
						rel="noreferrer"
						className="text-indigo-600 underline dark:text-indigo-400"
					>
						GitHub
					</a>
					, or{" "}
					<a
						href="https://www.linkedin.com/in/mohammad-huzaif/"
						target="_blank"
						rel="noreferrer"
						className="text-indigo-600 underline dark:text-indigo-400"
					>
						LinkedIn
					</a>
					, or send me an{" "}
					<a
						href="mailto:mohammadhuzaiff@gmail.com"
						className="text-indigo-600 underline dark:text-indigo-400"
					>
						email
					</a>{" "}
					and I&apos;ll be sure to get back to you.
				</p>
			</section>
		</MainLayout>
	);
}
