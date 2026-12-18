import type { ReactNode } from "react";
import { useEffect } from "react";

interface MainLayoutProps {
	title: string;
	children: ReactNode;
}

export default function MainLayout({ title, children }: MainLayoutProps) {
	useEffect(() => {
		document.title = title;
	}, [title]);

	return <>{children}</>;
}
