import { Suspense, lazy, useEffect } from "react";
import {
	BrowserRouter,
	Navigate,
	Outlet,
	Route,
	Routes,
	useLocation,
} from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import SquareLines from "./components/SquareLines";
import HomePage from "./pages/HomePage";

const PostsPage = lazy(() => import("./pages/PostsPage"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const AdminPage = lazy(() => import("./pages/AdminPage"));
const PostPage = lazy(() => import("./pages/PostPage"));

function ScrollToTop() {
	const { pathname } = useLocation();

	useEffect(() => {
		void pathname;
		window.scrollTo(0, 0);
	}, [pathname]);

	return null;
}

function AppShell() {
	return (
		<>
			<SquareLines />
			<Header />
			<Suspense fallback={<div className="min-h-screen" />}>
				<Outlet />
			</Suspense>
			<Footer />
		</>
	);
}

export default function App() {
	return (
		<BrowserRouter>
			<ScrollToTop />
			<Routes>
				<Route element={<AppShell />}>
					<Route path="/" element={<HomePage />} />
					<Route path="/posts" element={<PostsPage />} />
					<Route path="/projects" element={<ProjectsPage />} />
					<Route path="/about" element={<AboutPage />} />
					<Route path="/contact" element={<ContactPage />} />
					<Route path="/admin" element={<AdminPage />} />
					<Route path="/post/:slug" element={<PostPage />} />
					<Route path="*" element={<Navigate to="/" replace />} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
}
