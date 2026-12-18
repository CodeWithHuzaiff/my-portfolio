import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { type Plugin, defineConfig } from "vite";

const VIRTUAL_POSTS_META_ID = "virtual:posts-meta";
const RESOLVED_VIRTUAL_ID = `\0${VIRTUAL_POSTS_META_ID}`;

function parseFrontmatter(raw: string): Record<string, string> {
	const normalized = raw.replace(/\r\n/g, "\n");
	const match = normalized.match(/^---\n([\s\S]*?)\n---/);
	if (!match) return {};

	const data: Record<string, string> = {};
	for (const line of match[1].split("\n")) {
		const colonIndex = line.indexOf(":");
		if (colonIndex === -1) continue;
		const key = line.slice(0, colonIndex).trim();
		let value = line.slice(colonIndex + 1).trim();
		if (
			(value.startsWith('"') && value.endsWith('"')) ||
			(value.startsWith("'") && value.endsWith("'"))
		) {
			value = value.slice(1, -1);
		}
		data[key] = value;
	}
	return data;
}

function parseDateMs(dateStr: string): number {
	const [month, day, year] = dateStr.split(" ");
	return new Date(`${month} ${Number.parseInt(day, 10)}, ${year}`).getTime();
}

function postsMetaPlugin(): Plugin {
	const postsDir = fileURLToPath(
		new URL("./src/content/post", import.meta.url),
	);

	const buildMetaModule = () => {
		const files = fs.existsSync(postsDir)
			? fs.readdirSync(postsDir).filter((file) => file.endsWith(".md"))
			: [];

		const posts = files
			.map((file) => {
				const slug = file.replace(/\.md$/, "");
				const raw = fs.readFileSync(path.join(postsDir, file), "utf8");
				const data = parseFrontmatter(raw);
				const dateFormatted = data.dateFormatted ?? "";

				return {
					slug,
					title: data.title ?? slug,
					description: data.description ?? "",
					dateFormatted,
					link: `/post/${slug}`,
					timestamp: parseDateMs(dateFormatted),
				};
			})
			.sort((a, b) => b.timestamp - a.timestamp)
			.map(({ timestamp: _timestamp, ...meta }) => meta);

		return `export const postsMeta = ${JSON.stringify(posts)};`;
	};

	return {
		name: "posts-meta-plugin",
		resolveId(id) {
			if (id === VIRTUAL_POSTS_META_ID) {
				return RESOLVED_VIRTUAL_ID;
			}
		},
		load(id) {
			if (id === RESOLVED_VIRTUAL_ID) {
				return buildMetaModule();
			}
		},
		configureServer(server) {
			server.watcher.add(postsDir);
			const invalidate = (filePath: string) => {
				if (filePath.startsWith(postsDir) && filePath.endsWith(".md")) {
					const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_ID);
					if (mod) {
						server.moduleGraph.invalidateModule(mod);
						server.ws.send({ type: "full-reload" });
					}
				}
			};
			server.watcher.on("add", invalidate);
			server.watcher.on("change", invalidate);
			server.watcher.on("unlink", invalidate);
		},
	};
}

export default defineConfig({
	plugins: [react(), postsMetaPlugin()],
});
