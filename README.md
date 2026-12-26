# Nurture Doula Website

Postpartum doula care website built with React, TypeScript, Vite, Tailwind CSS, and Supabase.

## Local Development

**Prerequisites:** Node.js 20+

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env.local` file in the project root with your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
3. Start the development server (runs on port `5174` by default):
   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` — Start local Vite dev server
- `npm run build` — Build production bundle to `dist/`
- `npm run preview` — Preview production build locally
- `npm run typecheck` — Run TypeScript type checks
