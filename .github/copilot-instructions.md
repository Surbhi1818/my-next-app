# Copilot Instructions for AI Coding Agents

## Project Overview
- This is a Next.js app (TypeScript, App Router) bootstrapped with `create-next-app`.
- Main app code is in the `app/` directory, using file-based routing. Nested folders (e.g., `[state]/[city]/page.tsx`) represent dynamic routes.
- Each route can have its own `globals.css` for local styles, in addition to the global `app/globals.css`.
- Static assets are in `public/`.

## Key Files & Structure
- `app/layout.tsx`: Root layout for all pages.
- `app/page.tsx`: Main landing page.
- `app/[state]/[city]/page.tsx`: Example of dynamic nested routing.
- `next.config.ts`, `tsconfig.json`: Project configuration.
- `package.json`: Scripts and dependencies.

## Developer Workflows
- **Start dev server:** `npm run dev` (or `yarn dev`, `pnpm dev`, `bun dev`)
- **Edit pages:** Modify files in `app/` (e.g., `app/page.tsx`). Changes auto-refresh.
- **Styling:** Use CSS Modules or global CSS. Each route can have its own `globals.css`.
- **Deployment:** Deploy to Vercel for best integration.

## Project-Specific Patterns
- **Routing:** Uses Next.js App Router. Dynamic segments use `[param]` syntax.
- **Local CSS:** Each route folder may include a `globals.css` for scoped styles.
- **No custom server or API routes** detected in this codebase.
- **Font loading:** Uses `next/font` for optimized font loading (see README).

## Integration & Dependencies
- Relies on Next.js, React, and PostCSS (see `postcss.config.mjs`).
- No custom backend or external API integration found.

## Conventions
- Keep route logic and styles colocated in their respective folders.
- Use TypeScript for all components.
- Follow Next.js best practices for file structure and configuration.

## Examples
- To add a new city page: create `app/[state]/[city]/page.tsx`.
- To add route-specific styles: add `globals.css` in the route folder.

Refer to `README.md` for more details and links to Next.js documentation.
