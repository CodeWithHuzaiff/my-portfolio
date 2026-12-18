import type { Session } from "@supabase/supabase-js";
import { type FormEvent, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageHeading from "../components/PageHeading";
import MainLayout from "../layouts/MainLayout";
import {
	type ProjectItem,
	createProject,
	deleteProject,
	isSupabaseConfigured,
	seedDefaultProjects,
	updateProject,
	useProjects,
} from "../lib/projects";

interface ProjectFormState {
	name: string;
	category: string;
	description: string;
	technologies: string;
	image: string;
	url: string;
	codeUrl: string;
	sortOrder: string;
	featured: boolean;
}

const emptyForm: ProjectFormState = {
	name: "",
	category: "Web App",
	description: "",
	technologies: "",
	image: "",
	url: "",
	codeUrl: "",
	sortOrder: "0",
	featured: true,
};

const inputClassName =
	"w-full px-3 py-2 text-sm bg-white border border-dashed rounded-lg dark:bg-neutral-900 border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:border-neutral-900 dark:focus:border-neutral-200";

const primaryButtonClassName =
	"inline-flex items-center justify-center px-4 py-2 text-xs font-semibold duration-300 ease-out border rounded-full bg-neutral-900 dark:bg-white dark:text-neutral-900 text-neutral-100 hover:border-neutral-700 border-neutral-900 dark:hover:border-neutral-300 hover:bg-white dark:hover:bg-black dark:hover:text-white hover:text-neutral-900 disabled:opacity-50";

const secondaryButtonClassName =
	"inline-flex items-center justify-center px-4 py-2 text-xs font-semibold duration-300 ease-out border rounded-full bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 border-neutral-300 dark:border-neutral-700 hover:border-neutral-900 dark:hover:border-white disabled:opacity-50";

function toFormState(project: ProjectItem): ProjectFormState {
	return {
		name: project.name,
		category: project.category,
		description: project.description,
		technologies: project.technologies.join(", "),
		image: project.image,
		url: project.url,
		codeUrl: project.codeUrl ?? "",
		sortOrder: String(project.sortOrder),
		featured: project.featured,
	};
}

function toProjectPayload(form: ProjectFormState): Omit<ProjectItem, "id"> {
	return {
		name: form.name,
		category: form.category,
		description: form.description,
		technologies: form.technologies
			.split(",")
			.map((tech) => tech.trim())
			.filter(Boolean),
		image: form.image,
		url: form.url,
		codeUrl: form.codeUrl || undefined,
		sortOrder: Number.parseInt(form.sortOrder, 10) || 0,
		featured: form.featured,
	};
}

export default function AdminPage() {
	const [session, setSession] = useState<Session | null>(null);
	const [authReady, setAuthReady] = useState<boolean>(!isSupabaseConfigured);
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [authError, setAuthError] = useState<string | null>(null);
	const [authSubmitting, setAuthSubmitting] = useState(false);

	const { projects, loading, error: loadError, refetch } = useProjects();
	const [editingId, setEditingId] = useState<string | null>(null);
	const [form, setForm] = useState<ProjectFormState>(emptyForm);
	const [saving, setSaving] = useState(false);
	const [statusMessage, setStatusMessage] = useState<string | null>(null);
	const [formError, setFormError] = useState<string | null>(null);

	useEffect(() => {
		if (!isSupabaseConfigured) {
			return;
		}

		let active = true;
		let unsubscribe: (() => void) | undefined;

		import("../lib/supabase").then(async ({ supabase }) => {
			if (!supabase || !active) {
				setAuthReady(true);
				return;
			}

			const { data } = await supabase.auth.getSession();
			if (active) {
				setSession(data.session);
				setAuthReady(true);
			}

			const { data: listener } = supabase.auth.onAuthStateChange(
				(_event, nextSession) => {
					setSession(nextSession);
				},
			);
			unsubscribe = () => listener.subscription.unsubscribe();
		});

		return () => {
			active = false;
			unsubscribe?.();
		};
	}, []);

	const handleLogin = async (e: FormEvent) => {
		e.preventDefault();
		setAuthError(null);
		setAuthSubmitting(true);

		try {
			const { supabase } = await import("../lib/supabase");
			if (!supabase) {
				throw new Error("Supabase is not configured.");
			}
			const { error } = await supabase.auth.signInWithPassword({
				email: email.trim(),
				password,
			});
			if (error) {
				throw error;
			}
			setPassword("");
			await refetch();
		} catch (err) {
			setAuthError(
				err instanceof Error ? err.message : "Unable to sign in right now.",
			);
		} finally {
			setAuthSubmitting(false);
		}
	};

	const handleLogout = async () => {
		const { supabase } = await import("../lib/supabase");
		if (supabase) {
			await supabase.auth.signOut();
		}
		setEditingId(null);
		setForm(emptyForm);
		setStatusMessage(null);
	};

	const handleSaveProject = async (e: FormEvent) => {
		e.preventDefault();
		setFormError(null);
		setStatusMessage(null);
		setSaving(true);

		try {
			const payload = toProjectPayload(form);
			if (editingId) {
				await updateProject(editingId, payload);
				setStatusMessage(`Updated "${payload.name}".`);
			} else {
				await createProject(payload);
				setStatusMessage(`Added "${payload.name}".`);
			}
			setEditingId(null);
			setForm(emptyForm);
			await refetch();
		} catch (err) {
			setFormError(
				err instanceof Error ? err.message : "Failed to save project.",
			);
		} finally {
			setSaving(false);
		}
	};

	const handleDelete = async (project: ProjectItem) => {
		if (!project.id) return;
		setFormError(null);
		setStatusMessage(null);

		try {
			await deleteProject(project.id);
			if (editingId === project.id) {
				setEditingId(null);
				setForm(emptyForm);
			}
			setStatusMessage(`Deleted "${project.name}".`);
			await refetch();
		} catch (err) {
			setFormError(
				err instanceof Error ? err.message : "Failed to delete project.",
			);
		}
	};

	const handleSeedDefaults = async () => {
		setFormError(null);
		setStatusMessage(null);
		setSaving(true);
		try {
			await seedDefaultProjects();
			setStatusMessage("Imported starter projects into Supabase.");
			await refetch();
		} catch (err) {
			setFormError(
				err instanceof Error ? err.message : "Failed to import projects.",
			);
		} finally {
			setSaving(false);
		}
	};

	return (
		<MainLayout title="Manage Projects · Huzaif">
			<section className="relative z-20 max-w-2xl mx-auto my-12 px-7 lg:px-0">
				<PageHeading
					title="Manage Projects"
					description="Add, edit, reorder, or remove portfolio projects directly in production via Supabase."
				/>

				{!isSupabaseConfigured ? (
					<div className="p-6 mt-8 bg-white border border-dashed rounded-2xl dark:bg-neutral-950 border-neutral-300 dark:border-neutral-700">
						<h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
							Supabase setup required
						</h3>
						<p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
							Add{" "}
							<code className="px-1.5 py-0.5 text-xs rounded bg-neutral-100 dark:bg-neutral-900">
								VITE_SUPABASE_URL
							</code>{" "}
							and{" "}
							<code className="px-1.5 py-0.5 text-xs rounded bg-neutral-100 dark:bg-neutral-900">
								VITE_SUPABASE_ANON_KEY
							</code>{" "}
							to your environment (see{" "}
							<code className="px-1.5 py-0.5 text-xs rounded bg-neutral-100 dark:bg-neutral-900">
								.env.example
							</code>
							) and run{" "}
							<code className="px-1.5 py-0.5 text-xs rounded bg-neutral-100 dark:bg-neutral-900">
								supabase/schema.sql
							</code>{" "}
							in the Supabase SQL Editor. Until then, your site serves the local{" "}
							<code className="px-1.5 py-0.5 text-xs rounded bg-neutral-100 dark:bg-neutral-900">
								projects.json
							</code>{" "}
							fallback.
						</p>
					</div>
				) : !authReady ? (
					<div className="p-6 mt-8 text-sm border border-dashed rounded-2xl border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400">
						Checking session...
					</div>
				) : !session ? (
					<form
						onSubmit={handleLogin}
						className="p-6 mt-8 space-y-4 bg-white border border-dashed rounded-2xl dark:bg-neutral-950 border-neutral-300 dark:border-neutral-700"
					>
						<h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
							Admin Sign In
						</h3>
						<div>
							<label
								htmlFor="admin-email"
								className="block mb-1 text-xs font-medium text-neutral-600 dark:text-neutral-400"
							>
								Email
							</label>
							<input
								id="admin-email"
								type="email"
								required
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								placeholder="mohammadhuzaiff@gmail.com"
								className={inputClassName}
							/>
						</div>
						<div>
							<label
								htmlFor="admin-password"
								className="block mb-1 text-xs font-medium text-neutral-600 dark:text-neutral-400"
							>
								Password
							</label>
							<input
								id="admin-password"
								type="password"
								required
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								className={inputClassName}
							/>
						</div>
						{authError && (
							<p className="text-xs text-red-600 dark:text-red-400">
								{authError}
							</p>
						)}
						<button
							type="submit"
							disabled={authSubmitting}
							className={primaryButtonClassName}
						>
							{authSubmitting ? "Signing in..." : "Sign In"}
						</button>
					</form>
				) : (
					<div className="mt-8 space-y-8">
						<div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-white border border-dashed rounded-2xl dark:bg-neutral-950 border-neutral-300 dark:border-neutral-700">
							<p className="text-xs text-neutral-600 dark:text-neutral-400">
								Signed in as{" "}
								<span className="font-semibold text-neutral-900 dark:text-neutral-100">
									{session.user.email}
								</span>
							</p>
							<div className="flex items-center gap-2">
								<Link to="/projects" className={secondaryButtonClassName}>
									View Live Page
								</Link>
								<button
									type="button"
									onClick={handleLogout}
									className={secondaryButtonClassName}
								>
									Sign Out
								</button>
							</div>
						</div>

						<form
							onSubmit={handleSaveProject}
							className="p-6 space-y-4 bg-white border border-dashed rounded-2xl dark:bg-neutral-950 border-neutral-300 dark:border-neutral-700"
						>
							<div className="flex items-center justify-between">
								<h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
									{editingId ? "Edit Project" : "Add New Project"}
								</h3>
								{editingId && (
									<button
										type="button"
										onClick={() => {
											setEditingId(null);
											setForm(emptyForm);
										}}
										className="text-xs underline text-neutral-600 dark:text-neutral-400"
									>
										Cancel edit
									</button>
								)}
							</div>

							<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
								<div>
									<label
										htmlFor="project-name"
										className="block mb-1 text-xs font-medium text-neutral-600 dark:text-neutral-400"
									>
										Project Name
									</label>
									<input
										id="project-name"
										type="text"
										required
										value={form.name}
										onChange={(e) => setForm({ ...form, name: e.target.value })}
										placeholder="StayNest"
										className={inputClassName}
									/>
								</div>
								<div>
									<label
										htmlFor="project-category"
										className="block mb-1 text-xs font-medium text-neutral-600 dark:text-neutral-400"
									>
										Category
									</label>
									<input
										id="project-category"
										type="text"
										required
										value={form.category}
										onChange={(e) =>
											setForm({ ...form, category: e.target.value })
										}
										placeholder="Full-Stack Web Development"
										className={inputClassName}
									/>
								</div>
							</div>

							<div>
								<label
									htmlFor="project-description"
									className="block mb-1 text-xs font-medium text-neutral-600 dark:text-neutral-400"
								>
									Description
								</label>
								<textarea
									id="project-description"
									required
									rows={3}
									value={form.description}
									onChange={(e) =>
										setForm({ ...form, description: e.target.value })
									}
									className={inputClassName}
								/>
							</div>

							<div>
								<label
									htmlFor="project-technologies"
									className="block mb-1 text-xs font-medium text-neutral-600 dark:text-neutral-400"
								>
									Technologies (comma-separated)
								</label>
								<input
									id="project-technologies"
									type="text"
									value={form.technologies}
									onChange={(e) =>
										setForm({ ...form, technologies: e.target.value })
									}
									placeholder="React.js, Node.js, MongoDB"
									className={inputClassName}
								/>
							</div>

							<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
								<div>
									<label
										htmlFor="project-url"
										className="block mb-1 text-xs font-medium text-neutral-600 dark:text-neutral-400"
									>
										Live Demo URL
									</label>
									<input
										id="project-url"
										type="url"
										required
										value={form.url}
										onChange={(e) => setForm({ ...form, url: e.target.value })}
										placeholder="https://example.com"
										className={inputClassName}
									/>
								</div>
								<div>
									<label
										htmlFor="project-code-url"
										className="block mb-1 text-xs font-medium text-neutral-600 dark:text-neutral-400"
									>
										Source Code URL
									</label>
									<input
										id="project-code-url"
										type="url"
										value={form.codeUrl}
										onChange={(e) =>
											setForm({ ...form, codeUrl: e.target.value })
										}
										placeholder="https://github.com/CodeWithHuzaiff/..."
										className={inputClassName}
									/>
								</div>
							</div>

							<div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
								<div className="sm:col-span-2">
									<label
										htmlFor="project-image"
										className="block mb-1 text-xs font-medium text-neutral-600 dark:text-neutral-400"
									>
										Image URL
									</label>
									<input
										id="project-image"
										type="url"
										required
										value={form.image}
										onChange={(e) =>
											setForm({ ...form, image: e.target.value })
										}
										placeholder="https://opengraph.githubassets.com/1/CodeWithHuzaiff/Repo"
										className={inputClassName}
									/>
								</div>
								<div>
									<label
										htmlFor="project-order"
										className="block mb-1 text-xs font-medium text-neutral-600 dark:text-neutral-400"
									>
										Sort Order
									</label>
									<input
										id="project-order"
										type="number"
										value={form.sortOrder}
										onChange={(e) =>
											setForm({ ...form, sortOrder: e.target.value })
										}
										className={inputClassName}
									/>
								</div>
							</div>

							<label className="flex items-center gap-2 text-xs text-neutral-700 dark:text-neutral-300">
								<input
									type="checkbox"
									checked={form.featured}
									onChange={(e) =>
										setForm({ ...form, featured: e.target.checked })
									}
									className="rounded border-neutral-300 dark:border-neutral-700"
								/>
								Show on Home page
							</label>

							{formError && (
								<p className="text-xs text-red-600 dark:text-red-400">
									{formError}
								</p>
							)}
							{statusMessage && (
								<p className="text-xs text-emerald-600 dark:text-emerald-400">
									{statusMessage}
								</p>
							)}

							<button
								type="submit"
								disabled={saving}
								className={primaryButtonClassName}
							>
								{saving
									? "Saving..."
									: editingId
										? "Update Project"
										: "Add Project"}
							</button>
						</form>

						<div className="space-y-4">
							<div className="flex items-center justify-between">
								<h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
									Current Projects ({projects.length})
								</h3>
								{projects.length === 0 && !loading && (
									<button
										type="button"
										onClick={handleSeedDefaults}
										disabled={saving}
										className={secondaryButtonClassName}
									>
										Import Starter Projects
									</button>
								)}
							</div>

							{loadError && (
								<p className="text-xs text-red-600 dark:text-red-400">
									{loadError}
								</p>
							)}

							{loading ? (
								<p className="text-sm text-neutral-500 dark:text-neutral-400">
									Loading projects...
								</p>
							) : (
								<div className="space-y-3">
									{projects.map((project) => (
										<div
											key={project.id ?? project.name}
											className="flex flex-col justify-between gap-3 p-4 bg-white border border-dashed sm:flex-row sm:items-center rounded-2xl dark:bg-neutral-950 border-neutral-300 dark:border-neutral-700"
										>
											<div className="min-w-0">
												<p className="text-sm font-semibold truncate text-neutral-900 dark:text-neutral-100">
													{project.name}
												</p>
												<p className="text-xs text-neutral-500 dark:text-neutral-400">
													#{project.sortOrder} · {project.category}
													{project.featured ? " · Featured" : ""}
												</p>
											</div>
											{project.id && (
												<div className="flex items-center gap-2 shrink-0">
													<button
														type="button"
														onClick={() => {
															setEditingId(project.id ?? null);
															setForm(toFormState(project));
															window.scrollTo({ top: 0, behavior: "smooth" });
														}}
														className={secondaryButtonClassName}
													>
														Edit
													</button>
													<button
														type="button"
														onClick={() => handleDelete(project)}
														className="inline-flex items-center justify-center px-3 py-2 text-xs font-semibold text-red-600 duration-200 border border-red-200 rounded-full dark:text-red-400 dark:border-red-900/60 hover:bg-red-50 dark:hover:bg-red-950/40"
													>
														Delete
													</button>
												</div>
											)}
										</div>
									))}
								</div>
							)}
						</div>
					</div>
				)}
			</section>
		</MainLayout>
	);
}
