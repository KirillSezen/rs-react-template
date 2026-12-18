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
