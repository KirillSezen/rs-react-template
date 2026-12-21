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

## 2026-12-20 — Catalog URL schema

- **Did:** Agreed on `/?page=2&q=a&race=humans` for the catalog and `/characters/:id?page=2&q=a&race=humans` for the catalog with character details open.
- **Options considered:** Store the page number in the query string or in the path. Compared how each format restores the list and selected character from a shared URL and behaves with browser history. Reading in `docs/router.md` covered URL values and router hooks.
- **Decision & justification:** Keep `page`, `q`, and `race` in the query string and the character ID in the path. I think this is the most convenient and practical option.
- **Concepts explained:** Query parameters preserve the list state across navigation. The character ID identifies the detail view, which is rendered through a nested `Outlet` alongside the list.
- **TODO:** Keep the page number explicit in the URL, reset it to `1` when the search changes, and preserve the query string when opening or closing the detail view.

## 2026-12-21 — Character details and catalog components

- **Did:** The student added the character detail view, extracted `Card`, `ErrorMessage`, `Portrait`, `Spinner`, and `Status`, moved the character and race types to `src/types/Character.ts`, and added `useDebounce` for search. The production build passed. Oxlint reported three errors, Oxfmt flagged two files, and the smoke test failed because the catalog heading is absent during the initial loading state.
- **Concepts explained:** Sibling routes replace one another in the same outlet. A nested detail route can render alongside its parent list. Router state can carry navigation context, while query parameters preserve it in a copied URL.
- **TODO:** Render details beside the list through a nested outlet, carry `page`, `q`, and `race` when opening and closing details, and keep `page=1` explicit. Keep search controls available while results load and use the debounced value consistently in the request. Address lint, formatting, and the smoke test before marking the features complete.
- **Skills used:** /routing-review

## 2026-12-21 — Catalog routing follow-up

- **Did:** Verified that `characters/:id` is now nested under `Catalog`, detail links carry the current query string, and the return link reads it from the URL. The catalog adds `page=1` when missing and resets it on search changes. The request and local filtering both use the debounced query.
- **TODO:** Position the detail panel beside the list on wide screens. Keep search controls mounted during loading and reconcile out-of-range page values with the URL. Remove the unused `from` prop that blocks the build, and address the remaining lint and formatting failures.
- **Skills used:** /routing-review

## 2026-12-21 — Catalog regression check

- **Did:** Rechecked the detail route, URL synchronization, and search loading state. The catalog keeps the search controls mounted and normalizes the page parameter after loading. The unused `from` prop was removed. The production build, format check, and smoke test passed.
- **TODO:** Place the detail outlet beside the results on wide screens. Verify that Back and Forward restore the page when the search or race changes, since page normalization can still see the previous result count. Fix the four Oxlint errors in `Catalog`, `CharacterDetail`, `Spinner`, and `Portrait`.
- **Skills used:** /routing-review

## 2026-12-21 — Detail panel placement

- **Did:** The student kept the nested detail outlet below the character list. The latest pre-commit check, production build, and smoke test passed.
- **Options considered:** Keep the panel below the list at all widths, or place it beside the list on wide screens and below it on narrow screens. Considered the space needed for character information and the wording of Feature 4 in `docs/TASK.md`.
- **Decision & justification:** I chose to keep the panel below the list because the layout looks cleaner and gives me room for all the character information I want to show.
- **TODO:** The panel is below the list, while Feature 4 asks for details beside it. The grading interpretation remains unconfirmed. Verify Back and Forward across changes to search or race filters.

## 2026-12-21 — Playwright coverage for the catalog

- **Did:** The student added four end-to-end scenarios covering pagination, opening and closing character details with the list still visible, search, and the 404 page. The spec uses inline locators and a shared API mock. All four tests passed in headless Chromium against a fresh production build served by Vite Preview.
- **Decision & justification:** Unresolved (not student's call) — the suite was reviewed after implementation. The rationale for its organization has not been discussed.
- **TODO:** The detail test starts on an unfiltered first page, so it does not verify that `page`, `q`, and `race` survive opening or closing a detail. The search test also starts on page one, so it does not verify the reset from page two.
- **Skills used:** /e2e-review

## 2026-12-21 — Vitest and React Testing Library coverage

- **Did:** The student added nine tests using `MemoryRouter` and a mocked `fetch`. The suite covers routing, pagination, opening and closing details, direct detail URLs, search, error states, and the portrait fallback. All nine tests passed. V8 reported 90.78% statements, 72.85% branches, 93.18% functions, and 91.60% lines. All configured thresholds passed.
- **Decision & justification:** Unresolved (not student's call) — the suite was reviewed after implementation. The rationale for the division between RTL and E2E coverage has not been discussed.
- **TODO:** Format `src/App.test.tsx`. Strengthen the race filter assertion with mixed-race data and distinguish catalog errors from detail errors in the test name or assertions.

## 2026-12-21 — Penalty audit

- **Did:** Checked the source and dependencies against the penalty list. Found no explicit `any`, `@ts-ignore`, class components, or component libraries. The production build and lint passed. The decision log and four Playwright scenarios are present. The app and Playwright spec are unchanged since the successful end-to-end run.
- **Findings:** The two retry buttons trigger a full page reload. No public deployment URL was found in the repository. The previous coverage run passed at 90.78% statements, but two audit runs failed in the search test. Oxfmt flagged `src/App.test.tsx`.
- **TODO:** Stabilize the search test, format the spec, and verify the public deployment link and SPA fallback. Consider retrying the failed request in place to avoid a full page reload.
- **Skills used:** /review

## 2026-12-21 — Retry and search follow-up

- **Did:** The student changed both Retry actions to repeat the failed request in place and reduced the search debounce from 900 ms to 500 ms. The production build, lint, and formatting passed. All nine Vitest tests passed in both runs, with 89.74% statement coverage and all thresholds met. All four Playwright tests passed in headless Chromium against a fresh production build.
- **TODO:** Verify the public deployment URL, the production SPA fallback, and the live link in the PR description.

## 2026-12-21 — Scroll to character details

- **Did:** The student added automatic scrolling after opening a character from the catalog. The card passes the scroll intent through router state. The detail view scrolls to its own ref and checks the reduced-motion preference. The production build, lint, and all four existing Playwright tests passed.
- **Findings:** The RTL detail-navigation test failed because jsdom does not provide `window.matchMedia`. Oxfmt flagged `CharacterDetail.tsx`. The current Playwright spec does not assert the detail panel's position in the viewport.
- **TODO:** Provide a `matchMedia` stub in the test environment, format `CharacterDetail.tsx`, and check switching between characters while the panel stays mounted.

## 2026-12-21 — Scroll test follow-up

- **Did:** The student added a `matchMedia` stub and formatted `CharacterDetail.tsx`. The production build and pre-commit check passed. All nine Vitest tests passed with and without coverage. Statement coverage reached 90.18%, and all configured thresholds passed.
- **TODO:** Check rapid switching between characters. The scroll effect can still see the previous character before the next request enters its loading state.

## 2026-12-21 — Full feature and penalty audit

- **Did:** Reviewed all nine features and the penalty list. The local branch descends from `routing`. Husky pre-commit and the production build passed. All nine Vitest tests passed with 90.18% statement coverage and all thresholds met. All four Playwright scenarios passed in Chromium against a fresh Vite Preview build. The public list and detail API endpoints returned HTTP 200.
- **Findings:** The main flows for Features 1, 2, and 5–9 are present. For Feature 3, page normalization can use the previous result count when browser history restores a different filter and page. For Feature 4, the chosen detail panel remains below the list, and the close link is only shown after a successful detail request. No code-level penalty was confirmed.
- **TODO:** Verify the deployment URL, the production SPA fallback, and the PR target and description. The rationale for the RTL and E2E split and the E2E spec organization remains open from the earlier reviews.
- **Skills used:** /review
