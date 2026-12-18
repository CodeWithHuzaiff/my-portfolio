# Huzaif — Developer Portfolio

A personal developer portfolio built with React, TypeScript, Vite, and Tailwind CSS, showcasing my skills, projects, and development journey.

**Live Website:** [https://mohammadhuzaif.me](https://mohammadhuzaif.me)

## Tech Stack

- **Frontend:** React 18, TypeScript, React Router
- **Styling:** Tailwind CSS (with class-based dark/light mode)
- **Build & Tooling:** Vite, Biome
- **Dynamic Projects Backend:** Supabase (Postgres + Row Level Security + Auth)

## Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/CodeWithHuzaiff/my-portfolio.git
cd my-portfolio
pnpm install
```

### 2. Configure Environment & Supabase (Optional)

By default, projects fall back to `src/collections/projects.json`. To manage projects live in production via Supabase:

1. Copy `.env.example` to `.env` and fill in your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
2. Run `supabase/schema.sql` in the **Supabase SQL Editor** to create the `public.projects` table, Row Level Security (RLS) policies, and initial projects.
3. Create your admin user in **Supabase Authentication -> Users** and disable public signups so only you can sign into `/admin`.

### 3. Run Locally & Build

```bash
pnpm dev      # Start the Vite development server
pnpm build    # Type-check with TypeScript and build into dist/
pnpm preview  # Preview the production build locally
pnpm check    # Run Biome lint and formatting checks
```
