import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import menus from "../collections/menu.json";
import Logo from "./Logo";

export default function Header() {
	const location = useLocation();
	const [isDark, setIsDark] = useState<boolean>(() => {
		if (typeof window !== "undefined") {
			return localStorage.getItem("dark_mode") === "true";
		}
		return false;
	});
	const [sunAnim, setSunAnim] = useState<"" | "setting" | "rising">("");
	const [moonAnim, setMoonAnim] = useState<"" | "setting" | "rising">("");
	const [isSticky, setIsSticky] = useState<boolean>(false);
	const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
	const [mobileBgOpaque, setMobileBgOpaque] = useState<boolean>(false);
	const darkTimerRef = useRef<number | null>(null);
	const bgTimerRef = useRef<number | null>(null);

	useEffect(() => {
		const handleScroll = () => {
			setIsSticky(window.scrollY > 16);
		};
		handleScroll();
		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	useEffect(() => {
		void location.pathname;
		setMobileMenuOpen(false);
		setMobileBgOpaque(false);
	}, [location.pathname]);

	useEffect(() => {
		return () => {
			if (darkTimerRef.current !== null) {
				window.clearTimeout(darkTimerRef.current);
			}
			if (bgTimerRef.current !== null) {
				window.clearTimeout(bgTimerRef.current);
			}
		};
	}, []);

	const toggleDarkMode = () => {
		document.documentElement.classList.add("duration-300");
		if (darkTimerRef.current !== null) {
			window.clearTimeout(darkTimerRef.current);
		}

		if (document.documentElement.classList.contains("dark")) {
			localStorage.removeItem("dark_mode");
			setSunAnim("");
			setMoonAnim("setting");
			darkTimerRef.current = window.setTimeout(() => {
				document.documentElement.classList.remove("dark");
				setIsDark(false);
				setMoonAnim("");
				setSunAnim("rising");
			}, 500);
		} else {
			localStorage.setItem("dark_mode", "true");
			setMoonAnim("");
			setSunAnim("setting");
			darkTimerRef.current = window.setTimeout(() => {
				document.documentElement.classList.add("dark");
				setIsDark(true);
				setSunAnim("");
				setMoonAnim("rising");
			}, 500);
		}
	};

	const openMobileMenu = () => {
		setMobileMenuOpen(true);
		setMobileBgOpaque(false);
		if (bgTimerRef.current !== null) {
			window.clearTimeout(bgTimerRef.current);
		}
		bgTimerRef.current = window.setTimeout(() => {
			setMobileBgOpaque(true);
		}, 1);
	};

	const closeMobileMenu = () => {
		setMobileMenuOpen(false);
		setMobileBgOpaque(false);
	};

	return (
		<>
			{/* This is an invisible div with relative position so that it takes up the height of the menu (because menu is absolute/fixed) */}
			<div className="relative w-full h-20 opacity-0 pointer-events-none" />
			<header
				id="header"
				className={`top-0 z-50 w-full ${
					isSticky ? "fixed h-14" : "absolute h-20"
				}`}
			>
				<div
					className={`flex items-center justify-between h-full max-w-5xl pl-6 pr-4 mx-auto border-b border-l-0 border-r-0 select-none lg:border-r lg:border-l lg:rounded-b-xl ${
						isSticky
							? "border-neutral-300/50 bg-white/80 dark:border-neutral-600/40 dark:bg-neutral-900/60 backdrop-blur-2xl"
							: "border-transparent"
					}`}
				>
					<Logo />
					<div
						id="mobileMenuBackground"
						aria-hidden="true"
						onClick={closeMobileMenu}
						onKeyDown={(e) => {
							if (e.key === "Escape") {
								closeMobileMenu();
							}
						}}
						className={`fixed inset-0 z-20 w-screen h-screen duration-300 ease-out bg-white/90 dark:bg-neutral-950/90 ${
							mobileMenuOpen ? "" : "hidden"
						} ${mobileBgOpaque ? "" : "opacity-0"}`}
					/>
					<nav className="relative z-30 flex flex-row-reverse justify-start w-full text-sm sm:justify-end text-neutral-500 dark:text-neutral-400 sm:flex-row">
						<button
							type="button"
							id="openMenu"
							aria-label="Open menu"
							onClick={openMobileMenu}
							className={`flex flex-col items-end justify-center w-6 h-6 ml-4 cursor-pointer sm:hidden ${
								mobileMenuOpen ? "hidden" : ""
							}`}
						>
							<svg
								aria-hidden="true"
								className="w-8 h-8 dark:text-neutral-200"
								fill="none"
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="2"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path d="M4 8h16M4 16h16" />
							</svg>
						</button>
						<button
							type="button"
							id="closeMenu"
							aria-label="Close menu"
							onClick={closeMobileMenu}
							className={`flex flex-col items-end justify-center w-6 h-6 ml-4 -translate-x-1 cursor-pointer sm:hidden ${
								mobileMenuOpen ? "" : "hidden"
							}`}
						>
							<svg
								aria-hidden="true"
								className="w-6 h-6 text-neutral-600 dark:text-neutral-200"
								fill="none"
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="2"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path d="M6 18L18 6M6 6l12 12" />
							</svg>
						</button>
						<div
							id="menu"
							className={`fixed ease-out duration-300 sm:top-0 w-full left-0 sm:py-0 pt-7 pb-4 z-40 flex-col items-end justify-start h-auto text-sm sm:text-base sm:h-auto sm:relative sm:flex-row sm:flex sm:text-sm sm:w-auto sm:pr-0 sm:pt-0 ${
								isSticky ? "top-[56px]" : "top-[75px]"
							} ${mobileMenuOpen ? "flex" : "hidden"}`}
						>
							<div className="absolute inset-0 top-0 right-0 block w-full h-full px-3 sm:hidden">
								<div className="relative w-full h-full bg-white border border-dashed border-neutral-300 dark:border-neutral-700 backdrop-blur-sm rounded-xl dark:bg-neutral-950" />
							</div>
							{menus.map((menu) => {
								const isActive = location.pathname === menu.url;
								return (
									<Link
										key={menu.url}
										to={menu.url}
										onClick={closeMobileMenu}
										className={`relative flex items-center justify-center w-full px-3 py-2 font-medium tracking-wide text-center duration-200 ease-out sm:py-0 sm:mb-0 md:w-auto hover:text-neutral-900 dark:hover:text-white ${
											isActive ? "text-neutral-900 dark:text-white" : ""
										}`}
									>
										{menu.name}
									</Link>
								);
							})}
						</div>
						<button
							type="button"
							id="darkToggle"
							onClick={toggleDarkMode}
							className="relative flex items-center pl-6 ml-4 font-medium tracking-wide cursor-pointer text-neutral-800 group dark:text-white"
						>
							<div className="absolute left-0 flex items-center justify-center w-6 h-6 overflow-hidden border-b border-transparent horizon group-hover:border-neutral-600">
								<svg
									aria-hidden="true"
									className={`absolute w-6 h-6 transition duration-700 transform ease ${
										isDark ? "hidden" : ""
									} ${sunAnim}`}
									id="sun"
									fill="none"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth="2"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
								</svg>
								<svg
									aria-hidden="true"
									className={`absolute w-6 h-6 transition duration-700 transform ease ${
										isDark ? "" : "hidden"
									} ${moonAnim}`}
									id="moon"
									fill="none"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth="2"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
								</svg>
							</div>
							<span className="hidden sm:inline-block">
								<span id="dayText" className={`ml-2 ${isDark ? "hidden" : ""}`}>
									Day mode
								</span>
								<span
									id="nightText"
									className={`ml-2 ${isDark ? "" : "hidden"}`}
								>
									Night mode
								</span>
							</span>
						</button>
					</nav>
				</div>
			</header>
		</>
	);
}
