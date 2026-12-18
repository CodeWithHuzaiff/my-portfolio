import Button from "../components/Button";
import PageHeading from "../components/PageHeading";
import MainLayout from "../layouts/MainLayout";

const contactLinks = [
	{ label: "GitHub", href: "https://github.com/CodeWithHuzaiff" },
	{ label: "LinkedIn", href: "https://www.linkedin.com/in/mohammad-huzaif/" },
	{ label: "X", href: "https://x.com/CodeWithHuzaif" },
	{ label: "Instagram", href: "https://www.instagram.com/_huzaiff07/" },
];

export default function ContactPage() {
	return (
		<MainLayout title="Contact · Huzaif">
			<section className="relative z-20 max-w-2xl mx-auto my-12 px-7 lg:px-0">
				<PageHeading
					title="Let's build something together."
					description="Have an interesting idea, an opportunity, or just want to talk about technology and development? I'm always open to meaningful conversations, collaborations, and learning opportunities."
				/>

				<div className="p-7 mt-8 bg-white border border-dashed rounded-2xl dark:bg-neutral-950 border-neutral-300 dark:border-neutral-700">
					<p className="text-xs font-medium tracking-widest uppercase text-neutral-500 dark:text-neutral-400">
						Email
					</p>
					<a
						href="mailto:mohammadhuzaiff@gmail.com"
						className="block mt-2 text-lg font-semibold text-neutral-900 dark:text-neutral-100 hover:underline underline-offset-4"
					>
						mohammadhuzaiff@gmail.com
					</a>

					<div className="mt-2">
						<Button text="Say Hello" link="mailto:mohammadhuzaiff@gmail.com" />
					</div>

					<div className="pt-6 mt-8 border-t border-dashed border-neutral-200 dark:border-neutral-800">
						<p className="mb-3 text-xs font-medium tracking-widest uppercase text-neutral-500 dark:text-neutral-400">
							Socials
						</p>
						<div className="flex flex-wrap gap-4 text-sm font-medium text-neutral-700 dark:text-neutral-300">
							{contactLinks.map((item) => (
								<a
									key={item.label}
									href={item.href}
									target="_blank"
									rel="noreferrer"
									className="underline underline-offset-4 hover:text-neutral-950 dark:hover:text-white"
								>
									{item.label}
								</a>
							))}
						</div>
					</div>
				</div>
			</section>
		</MainLayout>
	);
}
