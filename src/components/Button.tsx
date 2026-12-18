import { Link } from "react-router-dom";

interface ButtonProps {
	link: string;
	text: string;
	variant?: "primary" | "secondary";
}

const primaryClasses =
	"inline-flex w-auto px-4 py-2 mt-5 text-xs font-semibold duration-300 ease-out border rounded-full bg-neutral-900 dark:bg-white dark:text-neutral-900 text-neutral-100 hover:border-neutral-700 border-neutral-900 dark:hover:border-neutral-300 hover:bg-white dark:hover:bg-black dark:hover:text-white hover:text-neutral-900";

const secondaryClasses =
	"inline-flex w-auto px-4 py-2 mt-5 text-xs font-semibold duration-300 ease-out border rounded-full bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 border-neutral-300 dark:border-neutral-700 hover:border-neutral-900 dark:hover:border-white";

export default function Button({
	link,
	text,
	variant = "primary",
}: ButtonProps) {
	const className = variant === "secondary" ? secondaryClasses : primaryClasses;

	if (link.startsWith("http") || link.startsWith("mailto:")) {
		return (
			<a href={link} className={className}>
				{text}
			</a>
		);
	}

	return (
		<Link to={link} className={className}>
			{text}
		</Link>
	);
}
