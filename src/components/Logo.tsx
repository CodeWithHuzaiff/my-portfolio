import { Link } from "react-router-dom";

export default function Logo() {
	return (
		<Link
			to="/"
			className="h-5 text-base group relative z-30 flex items-center space-x-1.5 text-black dark:text-white font-semibold"
		>
			<span className="text-xl -translate-y-0.5 group-hover:-rotate-12 group-hover:scale-[1.2] ease-in-out duration-300">
				✦
			</span>
			{/* Logo Text */}
			<span className="-translate-y-0.5">Huzaif</span>
		</Link>
	);
}
