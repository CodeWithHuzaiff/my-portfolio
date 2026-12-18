import { useCallback, useEffect, useState } from "react";
import fallbackProjectsData from "../collections/projects.json";

export interface ProjectItem {
	id?: string;
	name: string;
	category: string;
	description: string;
	technologies: string[];
	image: string;
	url: string;
	codeUrl?: string;
	sortOrder: number;
	featured: boolean;
}

interface ProjectRow {
	id: string;
	name: string;
	category: string | null;
	description: string;
	technologies: string[] | null;
	image: string;
	url: string;
	code_url: string | null;
	sort_order: number | null;
	featured: boolean | null;
}

export const isSupabaseConfigured = Boolean(
	import.meta.env.VITE_SUPABASE_URL?.trim() &&
		import.meta.env.VITE_SUPABASE_ANON_KEY?.trim(),
);

export const fallbackProjects: ProjectItem[] = fallbackProjectsData.map(
	(project, index) => ({
		name: project.name,
		category: project.category ?? "Web App",
		description: project.description,
		technologies: project.technologies ?? [],
		image: project.image,
		url: project.url,
		codeUrl: project.codeUrl,
		sortOrder: index + 1,
		featured: true,
	}),
);

function mapRowToProject(row: ProjectRow): ProjectItem {
	return {
		id: row.id,
		name: row.name,
		category: row.category ?? "Web App",
		description: row.description,
		technologies: Array.isArray(row.technologies) ? row.technologies : [],
		image: row.image,
		url: row.url,
		codeUrl: row.code_url ?? undefined,
		sortOrder: row.sort_order ?? 0,
		featured: row.featured ?? true,
	};
}

function mapProjectToPayload(input: Omit<ProjectItem, "id">) {
	return {
		name: input.name.trim(),
		category: input.category.trim() || "Web App",
		description: input.description.trim(),
		technologies: input.technologies,
		image: input.image.trim(),
		url: input.url.trim(),
		code_url: input.codeUrl?.trim() || null,
		sort_order: input.sortOrder,
		featured: input.featured,
	};
}

let cachedProjects: ProjectItem[] | null = null;

export function invalidateProjectsCache() {
	cachedProjects = null;
}

export async function fetchProjects(
	forceRefresh = false,
): Promise<{ projects: ProjectItem[]; fromSupabase: boolean }> {
	if (!isSupabaseConfigured) {
		return { projects: fallbackProjects, fromSupabase: false };
	}

	if (!forceRefresh && cachedProjects !== null) {
		return { projects: cachedProjects, fromSupabase: true };
	}

	const { supabase } = await import("./supabase");
	if (!supabase) {
		return { projects: fallbackProjects, fromSupabase: false };
	}

	const { data, error } = await supabase
		.from("projects")
		.select(
			"id, name, category, description, technologies, image, url, code_url, sort_order, featured",
		)
		.order("sort_order", { ascending: true })
		.order("created_at", { ascending: false });

	if (error) {
		throw error;
	}

	const mapped = (data as ProjectRow[]).map(mapRowToProject);
	cachedProjects = mapped;
	return { projects: mapped, fromSupabase: true };
}

export async function createProject(
	input: Omit<ProjectItem, "id">,
): Promise<ProjectItem> {
	const { supabase } = await import("./supabase");
	if (!supabase) {
		throw new Error("Supabase is not configured.");
	}

	const { data, error } = await supabase
		.from("projects")
		.insert(mapProjectToPayload(input))
		.select(
			"id, name, category, description, technologies, image, url, code_url, sort_order, featured",
		)
		.single();

	if (error) {
		throw error;
	}

	invalidateProjectsCache();
	return mapRowToProject(data as ProjectRow);
}

export async function updateProject(
	id: string,
	input: Omit<ProjectItem, "id">,
): Promise<ProjectItem> {
	const { supabase } = await import("./supabase");
	if (!supabase) {
		throw new Error("Supabase is not configured.");
	}

	const { data, error } = await supabase
		.from("projects")
		.update(mapProjectToPayload(input))
		.eq("id", id)
		.select(
			"id, name, category, description, technologies, image, url, code_url, sort_order, featured",
		)
		.single();

	if (error) {
		throw error;
	}

	invalidateProjectsCache();
	return mapRowToProject(data as ProjectRow);
}

export async function deleteProject(id: string): Promise<void> {
	const { supabase } = await import("./supabase");
	if (!supabase) {
		throw new Error("Supabase is not configured.");
	}

	const { error } = await supabase.from("projects").delete().eq("id", id);
	if (error) {
		throw error;
	}

	invalidateProjectsCache();
}

export async function seedDefaultProjects(): Promise<void> {
	const { supabase } = await import("./supabase");
	if (!supabase) {
		throw new Error("Supabase is not configured.");
	}

	const { error } = await supabase
		.from("projects")
		.insert(fallbackProjects.map(mapProjectToPayload));
	if (error) {
		throw error;
	}

	invalidateProjectsCache();
}

export function useProjects() {
	const [projects, setProjects] = useState<ProjectItem[]>(
		() => cachedProjects ?? fallbackProjects,
	);
	const [loading, setLoading] = useState<boolean>(
		isSupabaseConfigured && cachedProjects === null,
	);
	const [error, setError] = useState<string | null>(null);
	const [fromSupabase, setFromSupabase] = useState<boolean>(
		cachedProjects !== null,
	);

	const load = useCallback(async (forceRefresh = false) => {
		if (!isSupabaseConfigured) {
			setProjects(fallbackProjects);
			setFromSupabase(false);
			setLoading(false);
			return;
		}

		setLoading(true);
		setError(null);
		try {
			const result = await fetchProjects(forceRefresh);
			setProjects(result.projects);
			setFromSupabase(result.fromSupabase);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to load projects.");
			setProjects((prev) => (prev.length > 0 ? prev : fallbackProjects));
			setFromSupabase(false);
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		void load(false);
	}, [load]);

	return {
		projects,
		loading,
		error,
		fromSupabase,
		refetch: () => load(true),
	};
}
