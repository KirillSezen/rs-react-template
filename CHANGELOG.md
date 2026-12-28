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

## 2026-12-27 — Shared cart state review

- **Did:** Verified in the built app with jsdom that adding, increasing, decreasing, and removing a product kept the Header count and both subtotals in sync. Build and format checks passed. Lint reported component length warnings, and the unit smoke test still failed because App was rendered without ThemeProvider.
- **Options considered:** The earlier review discussed storing product IDs with quantities or storing product copies with quantities. See the Zustand and Selective subscriptions sections in `docs/state-management.md`.
- **Decision & justification:** Unresolved (not student's call) — the implementation uses a map from product ID to quantity. The student's reason for this choice has not been recorded.
- **Concepts explained:** Cart actions replace the quantities map and preserve the products array. The catalogue only subscribes to the products and the increment action. Programmatic clicks in jsdom do not verify browser visibility of controls inside a closed details element.
- **TODO:** Make the quantity controls discoverable, review the cart's imperative DOM calls against the technical requirements, and update the smoke test.
- **Skills used:** /review

## 2026-12-27 — Cart state shape decision

- **Did:** Recorded the rationale for the cart's existing product ID to quantity map.
- **Options considered:** Product IDs with quantities or copies of product details with quantities. Compared data consistency, quantity lookup and update costs, and storage size.
- **Decision & justification:** “I chose a map from product ID to quantity because it keeps product data consistent, makes quantity lookups and updates faster, and avoids duplicating product fields in the store or in localStorage when the cart is persisted.”
- **Concepts explained:** The cart can look up quantities by ID and read product details from the catalogue.
- **TODO:** Decide how to persist the cart for Feature 7.

## 2026-12-27 — Cart summary and theme status

- **Did:** Verified in jsdom that the built app keeps the cart at three items and $114.00 through the Shop, Our story, and Back to top fragment links. Rechecked the light to dark to light toggle and the button's pressed state. The build passed. The unit smoke test still renders App without ThemeProvider.
- **Options considered:** Single-page navigation with anchors, React Router, or TanStack Router. Compare the navigation journey the app needs, implementation effort, and familiarity with the tools. See `docs/router.md` and Features 4 and 9 in `docs/TASK.md`.
- **Decision & justification:** Unresolved (not student's call) — the current app uses anchors. The student's navigation choice and rationale are pending.
- **Concepts explained:** Fragment navigation keeps the current app instance and in-memory cart. Persistence across reloads is a separate requirement.
- **TODO:** Confirm the navigation approach, address the cart controls' direct DOM calls, and update the smoke test to include ThemeProvider.
- **Skills used:** /review, /options

## 2026-12-27 — Cart controls recheck and remaining features

- **Did:** Confirmed that the cart no longer calls `focus()` or `showModal()`. In jsdom, the bag review opened and closed via its button, Escape, and the backdrop. Anchor navigation kept the cart at three items and $114.00. The Header count no longer acts as a navigation control. Build and format passed. Lint reported component length warnings. The Vitest coverage run failed because the smoke test renders App without ThemeProvider. The Playwright smoke spec failed on the old Mini-shop heading.
- **Options considered:** Revisited Context and a dedicated store for Feature 6. Compared update frequency, the number of consumers, and whether consumers need selective subscriptions.
- **Decision & justification:** Unresolved (not student's call) — the Feature 6 rationale is pending. Persistence and test strategy decisions are upcoming.
- **Concepts explained:** Clicking a fragment link keeps the current cart in memory. Reload persistence and the resulting user-visible behavior can be verified separately.
- **TODO:** Record the Feature 6 rationale, decide on cart persistence, and review the Vitest and Playwright coverage for Features 8 and 9.
- **Skills used:** /review, /options

## 2026-12-27 — Feature 6 Context and store rationale

- **Did:** Recorded why the app uses React Context for the theme and Zustand for the cart and catalogue.
- **Options considered:** React Context and a dedicated store. Considered update frequency, how many components use the state, and whether they need selective subscriptions. See `docs/context-api.md` and `docs/state-management.md`.
- **Decision & justification:** The theme consists of a `dark` boolean and a `toggle` action. It changes infrequently and applies to the whole app, so React Context shares it with little boilerplate. Several components read the catalogue and cart quantities, and several update quantities. Zustand provides one source of truth, avoids duplicating product objects, and lets each component select only the state or action it needs.
- **Concepts explained:** React Context consumers receive changes to the shared provider value. Zustand selectors let components subscribe to specific values.
- **TODO:** Choose how the cart will be saved and restored for Feature 7.

## 2026-12-28 — Feature 7 cart persistence

- **Did:** Reviewed the Zustand persistence setup. In fresh jsdom instances of the built app, a saved cart restored three items and a $114.00 subtotal, the bag dialog started closed, and an emptied cart restored as empty. The saved state contained only `quantities`. Build and format passed. Lint reported component length warnings, and the Vitest smoke test still failed because it renders App without ThemeProvider.
- **Options considered:** Zustand `persist` middleware, a manual store subscription, or a React hook. Compared where persistence lives, how state is restored, and what needs to be stored. See `docs/state-management.md`.
- **Decision & justification:** I chose Zustand's `persist` middleware because persistence lives next to the data in the product store and works even when the store is updated outside React components. It handles serialization and loading. With `partialize`, I can save only `quantities` and leave transient UI state and static catalogue data out of storage.
- **Concepts explained:** A fresh app instance restores the saved quantities and uses the store defaults for transient UI state.
- **TODO:** Decide which cart behavior to test at the store and component levels. Verify a real page reload in Playwright.
- **Skills used:** /options, /review

## 2026-12-28 — Unit and Playwright test review

- **Did:** Ran Vitest with coverage and headless Chromium against the production build. Vitest passed 9 tests and reported 100% statements, functions, and lines and 94.28% branches. Playwright passed 4 tests without retries using an independently started Vite preview after the runner stalled during its managed server shutdown on Windows. Build and format checks passed, and lint reported warnings.
- **Options considered:** Reviewed store and component coverage and Playwright scenarios against Features 8 and 9. See the Vitest, React Testing Library, and Playwright resources in `docs/README.md`.
- **Decision & justification:** Unresolved (not student's call) — the student has not recorded their rationale for the unit and E2E test strategies.
- **Concepts explained:** Coverage measures execution. Assertions establish behavior. Reload persistence and navigation through the app should each have an observable assertion.
- **TODO:** Verify the cart after a real navigation link, make the setup import independent of the checkout name, remove duplicate theme tests, and add assertions for the image behavior. Review selectors that currently have only test callers and the storage state created by the test reset.
- **Skills used:** /review, /e2e-review

## 2026-12-28 — Full assignment audit

- **Did:** Reviewed all nine feature criteria and the listed penalties. The build, formatter, pre-commit hook, 9 Vitest tests, and 4 headless Playwright tests passed. Vitest reported 100% statements, functions, and lines and 94.28% branches. Lint reported warnings. Confirmed the portable Vitest import and Playwright navigation through the `#about` link. In fresh jsdom instances of the production build, the saved cart and the emptied cart both restored correctly.
- **Options considered:** Reviewed the submission against the feature, technical, and penalty criteria in `docs/TASK.md`.
- **Decision & justification:** The student asked to retain the existing test structure covered by the third finding in the previous review. The local branch starts from `state-management`. The remote PR and deployment could not be verified because GitHub was unreachable.
- **Concepts explained:** The current Playwright spec verifies in-page navigation. A fresh app instance tests storage restoration independently of the anchor change.
- **TODO:** Verify the PR base and live deployment link. The current Playwright suite no longer exercises a browser reload.
- **Skills used:** /review, /e2e-review
