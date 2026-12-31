# Repository Guidelines

## Project Structure

VibeFab Home is a React and TypeScript single-page app built with Vite. The entry point is `src/main.tsx`, and `src/App.tsx` contains the main UI. Use `src/components/ui/` for shared shadcn/ui primitives such as `button.tsx` and `card.tsx`, and `src/lib/` for shared utilities. Global Tailwind styles and theme tokens live in `src/index.css`. App-specific styles live in `src/App.css`. Put imported images in `src/assets/` and files served by URL, such as the favicon, in `public/`. Cloudflare Wrangler serves the generated `dist/` directory with SPA fallback.

## Build, Test, and Development Commands

- `npm ci` installs dependencies from `package-lock.json`.
- `npm run dev` starts Vite with hot reload on port 3000 by default.
- `npm run lint` runs ESLint with TypeScript, React Hooks, and React Refresh rules.
- `npm run build` checks TypeScript project references and bundles the app into `dist/`.
- `npm run preview` serves the production build locally. Build first.

## Coding Style and Naming

Use two-space indentation, PascalCase for React component names, and camelCase for functions and variables. Follow the surrounding file's quote and semicolon style. Use `.tsx` for files containing JSX and `.ts` for utilities. Keep shared UI primitive filenames lowercase, such as `card.tsx`. Use the `@/` alias for imports from `src/` and reuse existing UI primitives and theme tokens.

## Testing Guidelines

The project has no automated test runner or coverage threshold configured. Before opening a pull request, run lint and build, then exercise the changed behavior in the browser. For UI changes, check narrow and wide viewports and keyboard interaction where applicable.

## Commits and Pull Requests

Git history currently contains only `Initial commit`. Use a short, descriptive subject such as `Add a homepage navigation menu`. In pull requests, summarize the change, record the checks you ran, link the relevant issue when available, and include screenshots for visible changes.
