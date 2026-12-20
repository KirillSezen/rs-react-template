# Decision log — Character Catalog (Task 2)

## 2026-12-18 — Project setup verification

- **Did:** Verified that `routing_KirillSezen` starts at the same commit as `routing`. Installed dependencies from the frozen lockfile. TypeScript, the Vite production build, Oxlint, and Oxfmt passed. Found no `any` or `@ts-ignore` in the TypeScript files. Ran both Husky hooks locally and the Vitest smoke test passed through `pre-push`.
- **Options considered:** The setup uses the stack specified by Feature 1.
- **Decision & justification:** Unresolved (not student's call) — router choice, React Router mode if applicable, URL schema, unit testing strategy, and Playwright scope and structure were outside this setup check.
- **Concepts explained:** PowerShell can run `pnpm.cmd` when its execution policy blocks `pnpm.ps1`. Husky runs lint and format checks before commits and Vitest before pushes.
- **TODO:** Discuss the router choice before implementing routing.

## 2026-12-18 — Tailwind CSS for styling

- **Did:** The student installed Tailwind CSS, registered its Vite plugin, and imported the stylesheet from `src/main.tsx`. The production build emitted a CSS bundle. Formatted `src/index.css` with Oxfmt.
- **Options considered:** The student reported their Tailwind CSS choice and rationale. Other styling options were not discussed.
- **Decision & justification:** Use Tailwind CSS for styling because I find it convenient and have used it before.
- **Concepts explained:** The Vite plugin processes Tailwind CSS, and the entry-point import includes the stylesheet in the build.
- **TODO:** Apply styles as UI components are built.

## 2026-12-19 — Router choice

- **Did:** Recorded the router choice for Feature 2.
- **Options considered:** React Router and TanStack Router. Compared how each handles nested routes, path and search parameters, and data loading. Considered learning effort and how each fits with later state and query libraries. Reading: `docs/router.md` and `docs/TASK.md`.
- **Decision & justification:** I chose React Router because I have used it a little before and like how it defines routes and parameters.
- **Concepts explained:** An `Outlet` renders the active child route inside a shared layout.
- **TODO:** Choose between Declarative Mode and Data Mode before configuring the router.

## 2026-12-19 — React Router mode

- **Did:** Recorded the routing mode for Feature 2.
- **Options considered:** Declarative Mode and Data Mode. Compared where data loading and errors are handled and how each approach can be tested. Reading: `docs/router.md`, especially Installation Declarative Mode and Router Provider.
- **Decision & justification:** I chose Declarative Mode because I have used it before and find it more convenient and easier to follow.
- **Concepts explained:** Declarative Mode defines routes in JSX and can load data in components. Data Mode can load data through route loaders and handle errors at the route level. Both support nested routes and `Outlet`.
- **TODO:** Sketch the initial route tree and decide what belongs in the shared layout.

## 2026-12-19 — Shared layout and initial route plan

- **Did:** The student connected `BrowserRouter` in `main.tsx` and rendered a `NavBar` placeholder in `App`. The proposed routes are `/` for the initial character list, `/about` for the project description, a catch-all for the 404 page, and `/character/:name` as a candidate for character details. The student proposed showing six random characters on the home page. The build and format check passed. Oxlint warned about the empty fragment in `NavBar`.
- **Options considered:** A shared layout for every route or a layout scoped to selected pages. The criterion was which UI should stay visible during navigation. Reading: `docs/router.md`, Navigation and Outlet.
- **Decision & justification:** Put `NavBar` in the shared layout so the navigation menu is always visible.
- **Concepts explained:** The shared layout's `Outlet` displays the active page. The master-detail requirement calls for a nested detail view that keeps the list visible.
- **TODO:** Wire the shared layout and first route. Revisit the detail URL and character identifier when deciding the URL schema, and reconcile the six-character idea with URL-synced pagination.

## 2026-12-20 — Layout and nested routes

- **Did:** The student moved shared markup into `Layout` and kept the route declarations in `App`. The layout renders `NavBar`, the active child route through `Outlet`, and the footer. The index route displays the catalog placeholder, `/about` displays About, and `*` displays Not Found. The build and format check passed. Oxlint reported two redundant fragments.
- **Options considered:** This implements the previously recorded choice to share the layout across all pages.
- **Decision & justification:** Keep the navigation menu visible on every route.
- **Concepts explained:** An index route renders in its parent's `Outlet` at the parent URL. A catch-all route handles paths that do not match another route in the branch.
- **TODO:** Finish the catalog and decide on the URL schema before implementing pagination and details.

## 2026-12-20 — Router context for the smoke test

- **Did:** The student wrapped `App` in `MemoryRouter` in the existing smoke test. Vitest passed (1 test).
- **Options considered:** Restore the router context in the test setup.
- **Decision & justification:** Use `MemoryRouter` to provide the context required by `Routes` in the test.
- **Concepts explained:** `MemoryRouter` keeps navigation history in memory and starts at `/` by default.
- **TODO:** Revisit route coverage when planning the unit and integration tests.

## 2026-12-20 — Project structure review

- **Did:** Reviewed the separation between route declarations in `App`, route-level pages in `src/pages`, and shared UI in `src/components`. Identified an unused ref in `Layout`.
- **Concepts explained:** Route entries render pages. Shared UI can be composed by a layout or reused across pages. Components used only by the catalog can be kept alongside it as the feature grows.
- **Skills used:** /composition-review
