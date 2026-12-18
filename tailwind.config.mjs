/** @type {import('tailwindcss').Config} */
export default {
	darkMode: "class",
	content: ["./index.html", "./src/**/*.{html,js,jsx,md,mdx,ts,tsx}"],
	theme: {
		extend: {},
	},
	plugins: [require("@tailwindcss/typography")],
};
