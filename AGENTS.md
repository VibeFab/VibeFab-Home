# Repository Guidelines

## Project Structure

VibeFab Home is a React and TypeScript single-page app built with Vite. The entry point is `src/main.tsx`, and `src/App.tsx` defines the React Router routes. Use `src/layouts/` for shared page structure, `src/pages/` for route components, and `src/components/ui/` for shared shadcn/ui primitives. Keep site configuration in `src/config/`, hooks in `src/hooks/`, shared types in `src/types/`, and content processing and queries in `src/lib/`. Global Tailwind styles and theme tokens live in `src/index.css`. App-specific styles live in `src/App.css`. Put imported images in `src/assets/` and files served by URL, such as the favicon, in `public/`. Cloudflare Wrangler serves the generated `dist/` directory with SPA fallback.

## Content

- Add posts to `src/content/blog/` as flat Markdown files named with lowercase letters, digits, and hyphens. The filename is the public slug, so preserve it when a title changes.
- Post frontmatter requires `title`, `date` in `YYYY-MM-DD`, `description`, `category`, and a `tags` array. Use the page title as the only level-one heading and start Markdown sections at level two. Level-two and level-three headings appear in the table of contents. Specify a language on fenced code blocks when possible.
- Add project Markdown to `src/content/projects/` with `title` and `description`. Set `featured: true` for Home and use optional `links` entries with `label` and an HTTP(S) `url`. Keep verified biography details in `src/content/profile.ts`.
- Keep content separate from UI. Publish only information cleared for public use. Label examples, avoid inventing personal claims, and keep confidential manufacturing details, secrets, and API keys out of frontend code and content.

## Build, Test, and Development Commands

- `npm ci` installs dependencies from `package-lock.json`.
- `npm run dev` starts Vite with hot reload on port 3000 by default.
- `npm run lint` runs ESLint with TypeScript, React Hooks, and React Refresh rules.
- `npm run build` checks TypeScript project references and bundles the app into `dist/`.
- `npm run preview` serves the production build locally. Build first.

## Coding Style and Naming

Use two-space indentation, PascalCase for React component names, and camelCase for functions and variables. Follow the surrounding file's quote and semicolon style. Use `.tsx` for files containing JSX and `.ts` for utilities. Keep shared UI primitive filenames lowercase, such as `card.tsx`. Use the `@/` alias for imports from `src/` and reuse existing UI primitives and theme tokens. Validate content at the loader boundary and let page components work with typed data. Add dependencies for specific needs and keep deployment static until a backend or database is requested.

## Testing Guidelines

The project has no automated test runner or coverage threshold configured. Before opening a pull request, run lint and build, then exercise the changed behavior in the browser. For UI changes, check narrow and wide viewports, both themes, keyboard interaction, and visible focus. For routing or content changes, check direct navigation, refresh, unknown routes, and the affected search, filters, or article links.

## Commits and Pull Requests

Use a short, descriptive subject such as `Add a homepage navigation menu`. In pull requests, summarize the change, record the checks you ran, link the relevant issue when available, and include screenshots for visible changes. Preserve `wrangler.jsonc` and the existing GitHub-to-Cloudflare deployment setup. Obtain explicit user approval before pushing to GitHub or deploying to production.
