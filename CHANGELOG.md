# Decision log — Mini-shop (Task 3)

## 2026-12-27 — Feature 1 setup review

- **Did:** Verified the Vite React + TypeScript setup, the frozen lockfile, the production build, Oxlint, Oxfmt, and both Husky hooks. The unit smoke test passed through the pre-push hook.
- **Options considered:** Feature 1 in `docs/TASK.md` specifies the setup stack.
- **Decision & justification:** Unresolved (not student's call) — state library, store shape, Context vs store, persistence, routing, unit testing strategy, and E2E scope were outside this setup review.
- **Concepts explained:** The production build checks TypeScript before bundling. Git runs the registered Husky hooks.
- **TODO:** Revisit the open decisions as their features come up.
- **Skills used:** /review

## 2026-12-27 — Feature 2 state library choice

- **Did:** Confirmed that Zustand 5.1.1 is installed and recorded the library choice.
- **Options considered:** Redux Toolkit and Zustand. The comparison covered setup, selective subscriptions, immutability, persistence, and testing using `docs/state-management.md`.
- **Decision & justification:** “I chose Zustand because it suits small and medium-sized projects and quick prototypes, has a small bundle, and keeps TypeScript code compact.”
- **Concepts explained:** Zustand pairs with TanStack Query in Task 4.
- **TODO:** Decide on the cart state shape and connect the store to the app.
- **Skills used:** /options, /log-decision

## 2026-12-27 — Theme and Header review

- **Did:** Reviewed the theme store, the Header toggle, and the app wrapper. The lint, build, and format checks reported issues.
- **Options considered:** Compared the current Zustand theme setup with the React Context requirement in Feature 5. See the Understanding Context API section in `docs/context-api.md`.
- **Decision & justification:** Unresolved (not student's call) — the review did not establish the student's Context vs store rationale.
- **Concepts explained:** Components read theme state during render and invoke the action from the click handler. Theme styles must respond to the `data-theme` attribute.
- **TODO:** Connect the toggle to React Context, define theme styles, fix the build and lint errors, and rerun the checks.
- **Skills used:** /review

## 2026-12-27 — Product and theme store review

- **Did:** Verified that the built app renders three products from Zustand and switches between light and dark themes. Adding a product did not update the bag count. Build and format checks passed, lint reported warnings, and the unit smoke test failed because it expects the starter heading.
- **Options considered:** Reviewed shared catalogue and cart state using `docs/state-management.md` and checked the theme store against the React Context requirement in `docs/TASK.md`.
- **Decision & justification:** Unresolved (not student's call) — the review did not establish the cart state shape or the student's Context vs store rationale.
- **Concepts explained:** Separate `useState` calls own independent values. The theme handler calls a selected action, and the action updates state from the previous value.
- **TODO:** Decide how to model shared cart quantities, provide the theme through React Context, and update the smoke test for the current UI.
- **Skills used:** /review

## 2026-12-27 — React Context theme toggle review

- **Did:** Verified that the production build uses React Context for the theme and that clicking the Header button switches from light to dark and back. The app wrapper and button state updated together. Build and format checks passed. Lint reported component length warnings. The unit smoke test failed because it renders App without the provider.
- **Options considered:** Checked the new provider against Feature 5 and the Understanding Context API section in `docs/context-api.md`.
- **Decision & justification:** Unresolved (not student's call) — the student's rationale for Feature 6 was outside this review.
- **Concepts explained:** The production entry point supplies the provider. A test that renders App directly must also supply the context.
- **TODO:** Update the smoke test to render with the provider and assert against the current UI.
- **Skills used:** /review
