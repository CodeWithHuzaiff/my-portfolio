import { useState } from "react";

interface ProjectCardProps {
	name: string;
	category?: string;
	description: string;
	technologies?: string[];
	url: string;
	codeUrl?: string;
	image: string;
}

export default function ProjectCard({
	name,
	category,
	description,
	technologies,
	url,
	codeUrl,
	image,
}: ProjectCardProps) {
	const [imgFailed, setImgFailed] = useState(false);

	return (
		<div className="relative flex flex-col items-stretch duration-300 ease-out p-7 sm:p-3 group h-full rounded-2xl">
			<span className="absolute inset-0 z-20 block w-full h-full duration-300 ease-out bg-transparent border border-transparent border-dashed group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:border group-hover:border-neutral-300 dark:group-hover:border-neutral-600 group-hover:border-dashed rounded-2xl group-hover:bg-white dark:group-hover:bg-neutral-950 pointer-events-none" />
			<span className="absolute inset-0 z-10 block w-full h-full duration-300 ease-out border border-dashed rounded-2xl border-neutral-300 dark:border-neutral-600 group-hover:translate-x-1 group-hover:translate-y-1 pointer-events-none" />
			<div className="relative z-30 flex flex-col flex-1 duration-300 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1">
				<a href={url} target="_blank" rel="noreferrer" className="block w-full">
					{imgFailed ? (
						<div className="flex items-center justify-center w-full rounded-lg aspect-[16/9] bg-neutral-100 dark:bg-neutral-900 border border-dashed border-neutral-300 dark:border-neutral-700 text-sm font-semibold text-neutral-700 dark:text-neutral-200">
							{name}
						</div>
					) : (
						<img
							src={image}
							alt={name}
							loading="lazy"
							decoding="async"
							onError={() => setImgFailed(true)}
							className="w-full h-auto rounded-lg aspect-[16/9] object-cover bg-neutral-100 dark:bg-neutral-900"
						/>
					)}
				</a>
				<div className="flex flex-col flex-1 w-full px-1 mt-5 mb-1 sm:mt-3">
					{category && (
						<span className="mb-1 text-[11px] font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
							{category}
						</span>
					)}
					<a
						href={url}
						target="_blank"
						rel="noreferrer"
						className="flex items-center mb-1 text-base font-semibold tracking-tight text-neutral-900 dark:text-neutral-100"
					>
						<span>{name}</span>
						<svg
							aria-hidden="true"
							className="group-hover:translate-x-0 group-hover:translate-y-0 -rotate-45 translate-y-1 -translate-x-1 w-2.5 h-2.5 stroke-current ml-1 transition-all ease-in-out duration-200 transform"
							viewBox="0 0 13 15"
							version="1.1"
							xmlns="http://www.w3.org/2000/svg"
						>
							<g
								stroke="none"
								strokeWidth="1"
								fill="none"
								fillRule="evenodd"
								strokeLinecap="round"
								strokeLinejoin="round"
							>
								<g
									transform="translate(0.666667, 2.333333)"
									stroke="currentColor"
									strokeWidth="2.4"
								>
									<g>
										<polyline
											className="transition-all duration-200 ease-out opacity-0 delay-0 group-hover:opacity-100"
											points="5.33333333 0 10.8333333 5.5 5.33333333 11"
										/>
										<line
											className="transition-all duration-200 ease-out transform -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-hover:ml-0"
											x1="10.8333333"
											y1="5.5"
											x2="0.833333333"
											y2="5.16666667"
										/>
									</g>
								</g>
							</g>
						</svg>
					</a>
					<p className="text-sm text-neutral-600 dark:text-neutral-400">
						{description}
					</p>
					{technologies && technologies.length > 0 && (
						<div className="flex flex-wrap gap-1.5 mt-3">
							{technologies.map((tech) => (
								<span
									key={tech}
									className="px-2 py-0.5 text-[11px] font-medium border border-dashed rounded-md border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300"
								>
									{tech}
								</span>
							))}
						</div>
					)}
					<div className="flex items-center gap-4 pt-3 mt-auto text-xs font-medium text-neutral-700 dark:text-neutral-300">
						<a
							href={url}
							target="_blank"
							rel="noreferrer"
							className="underline underline-offset-4 hover:text-neutral-950 dark:hover:text-white"
						>
							Live Demo
						</a>
						{codeUrl && (
							<a
								href={codeUrl}
								target="_blank"
								rel="noreferrer"
								className="underline underline-offset-4 hover:text-neutral-950 dark:hover:text-white"
							>
								Source Code
							</a>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
