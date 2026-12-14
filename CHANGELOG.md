# Decision log — Weather Dashboard (Task 1)

## 2026-12-12 — Search layout and controls plan

- **Did:** Planned a distinct search area and results area. Chose a controlled city input and units control in a search-controls component; selected a button-based metric/imperial control. No implementation yet.
- **Options considered:** Put search controls in `App` or a separate component; use `useState` for the controlled input; use a select or buttons for units. Considered clarity, keyboard access, and fitting the controls beside Search. Read `docs/TASK.md` → Feature 2 and `docs/hooks.md` → Basic Hooks (`useState`).
- **Decision & justification:** Chose `useState` because it is simple and convenient to start with; a separate component because it looks better and avoids a god component; buttons for units because they seem like a better-looking UI.
- **Concepts explained:** A controlled input gets its displayed value from React state; form submission should prevent the browser's default page reload. Loading feedback belongs with the later fetch behavior.
- **TODO:** Implement the layout and controls in small steps; decide the fetch/loading behavior when reaching the fetch feature.

## 2026-12-12 — Styling approach for the layout

- **Did:** Chose to style the layout while building it; implementation is still pending.
- **Options considered:** Build semantic structure first and style afterward, or add styling alongside each component. Weighed how easily the result can be compared with the sketch, adjusted, and checked at narrow widths; reviewed `docs/TASK.md` → Technical Requirements and Feature 2.
- **Decision & justification:** Style as I build because it's convenient and I can see how it looks with styles.
- **Concepts explained:** None.
- **TODO:** Replace the WeekSchedule forecast placeholder and decide whether the map button belongs in the finished layout.

## 2026-12-13 — Weather and weekly forecast layout

- **Did:** Added a current-weather panel in `WeatherCard` and moved the weekly forecast panel into `WeekSchedule`, styling both as part of the page layout.
- **Options considered:** Keep both panels in one component or separate the weekly schedule into its own component. The sketch listed `WeatherCard` and `WeekShedule` separately; the student implemented them as separate components.
- **Decision & justification:** Unresolved (not student's call) — a reason for the component split was not elicited before implementation.
- **Concepts explained:** A component can compose a separately defined child component to keep distinct UI sections separate.
- **TODO:** Replace the `forecast` placeholder and decide whether the map button belongs in the finished layout.

## 2026-12-13 — Next-hours layout

- **Did:** Added a separate `NextHours` section below the main weather and weekly forecast panels, with a heading, summary line, and hourly forecast area.
- **Options considered:** Keep the hourly section in `WeatherCard` or give it a separate component, following the sketch's separate `NextHours` section. For the forecast layout, account for the current hour plus the next five hours.
- **Decision & justification:** Chose a separate `NextHours` component to match the sketch; it will show the current hour plus five upcoming hours.
- **Concepts explained:** The current hour plus five upcoming hours requires six slots.
- **TODO:** Replace the `hours forecast` placeholder and adjust the five-column grid to represent all six planned slots.

## 2026-12-13 — Search weather fetch plan

- **Did:** Wired `SearchBar` callbacks for submitted city and selected units through `App` to `WeatherCard`. Added Open-Meteo geocoding and weather requests, response parsing, abort cleanup, loading spinner, and user-facing error state.
- **Options considered:** Keep search values in `SearchBar` and pass a submit callback upward, or lift the values into `App`; use Open-Meteo, another key-free API, or a local mock; abort an outdated request or ignore its stale response. Reviewed `docs/TASK.md` → Features 3 and 6 and `docs/hooks.md` → Basic Hooks (`useEffect`).
- **Decision & justification:** Keep input and units state in `SearchBar` and pass submission to its parent to keep `App.tsx` clean and the search state near its controls. Use Open-Meteo, first looking up city coordinates and then requesting weather for those coordinates to provide data to the weather display components. Declined — chose to abort an in-flight request but gave no reason; justification still owed.
- **Concepts explained:** Fetch failures should be caught in the request flow and represented as user-facing error state. Error Boundaries catch rendering errors; they do not catch rejected fetch promises or event-handler errors. Response arrays are checked for non-empty values before reading their first item.
- **TODO:** Add mocked tests for request success, errors, loading, and abort cleanup; abort-choice justification still owed.

## 2026-12-13 — Saved locations design

- **Did:** Replaced the weekly schedule panel with a saved-locations list. Added save, remove, and per-item refetch handlers using `useState`; moved units to a single state value in `App`, and moved item refetch into a cleanup-aware effect with response parsing.
- **Options considered:** Repurpose the `WeekSchedule` area for saved locations or keep the forecast and add a separate saved-locations section. For collection state, use `useState` or `useReducer`; considered add/remove/refetch lifecycle updates and isolated testability. Read `docs/TASK.md` → Feature 4 and `docs/hooks.md` → Basic Hooks (`useState`) and Advanced Hooks (`useReducer`).
- **Decision & justification:** Replace the weekly schedule with saved locations so the list is near the main weather card and because `NextHours` still shows forecast information. Use `useState` because it feels more familiar and keeps the project consistent with its existing state usage.
- **Concepts explained:** None.
- **TODO:** Add tests for pure update logic and visible behavior; consider the coordinate-based ID precision.
- **Skills used:** /review

## 2026-12-14 — Saved-list heading and icon

- **Did:** Removed the repeated small heading and changed the inert map button into a decorative icon container.
- **Options considered:** Keep both heading labels or use one; make the map icon interactive or decorative. Considered repeated text and whether the icon has an action.
- **Decision & justification:** Keep one heading to remove repetition; use a `div` for the icon because it is decorative and has no action.
- **Concepts explained:** None.
- **TODO:** Decide coordinate precision for saved-location IDs.
- **Skills used:** /review

## 2026-12-14 — Saved-location ID precision

- **Did:** Set both saved-location ID calculations to four decimal places.
- **Options considered:** Use four or five decimal places; compared their approximate geographic precision and considered what counts as a duplicate city location.
- **Decision & justification:** Declined — chose four decimal places but gave no reason. Justification still owed.
- **Concepts explained:** Four decimal places represent roughly 11 m of latitude; longitude spacing varies by latitude.
- **TODO:** Student to provide a one-line reason for using four decimal places.
- **Skills used:** /review

## 2026-12-14 — Error Boundary and render-error trigger

- **Did:** Added a class-based `ErrorBoundary` with fallback and retry UI, plus a `BuggyWidget` button that triggers a render error. Confirmed page-wide boundary scope and updated the trigger label to “Demo Error Button”.
- **Options considered:** Boundary placement depends on which subtree should be isolated and what recovery the fallback should offer. Reviewed `docs/README.md` → Error Boundary link.
- **Decision & justification:** Keep page-wide recovery because it looks better; keep both `hasError` and `error` because they serve different purposes; change the trigger label to “Demo Error Button” because it feels clearer.
- **Concepts explained:** Error Boundaries catch render errors in descendants, not errors from fetch promises or event handlers.
- **TODO:** Add behavior-focused tests for the fallback and recovery.
- **Skills used:** /review

## 2026-12-14 — NextHours removal

- **Did:** Removed `NextHours.tsx` and its use from `App.tsx`; student confirmed the removal was intentional.
- **Options considered:** Keep or remove the forecast section; the reason for the removal was not asked in this review.
- **Decision & justification:** Unresolved (not student's call) — intentional removal confirmed, but the reason was not elicited.
- **Concepts explained:** None.
- **TODO:** None.

## 2026-12-14 — Saved-locations persistence hook

- **Did:** Added a generic `useLocalStorage` hook with lazy initialization, write-back effect, and an optional sanitizer; used it for the saved-locations array.
- **Options considered:** A generic state-like hook returning value/setter or a saved-list-specific hook; accept parsed JSON directly or sanitize it before use. Read `docs/TASK.md` → Feature 5 and `docs/hooks.md` → Custom Hooks.
- **Decision & justification:** Declined — implemented the generic value/setter hook with an optional sanitizer but did not provide a reason for the interface or invalid-data behavior.
- **Concepts explained:** None.
- **TODO:** Validate the full `SavedLocation` shape in the sanitizer and add tests for the hook and stored-data handling.
- **Skills used:** /review

## 2026-12-14 — Saved-location storage validation

- **Did:** Added `isValidSavedLocation` to validate required fields, status, optional cached weather, and optional error before stored entries enter state. The sanitizer filters `unknown` entries and resets interrupted `loading` items to a stable status.
- **Options considered:** Accept parsed JSON directly or validate entries against the stored shape before using them; read `docs/TASK.md` → Features 4 and 5.
- **Decision & justification:** Implemented validation and filtering in a reusable predicate; reason for this validation approach was not stated.
- **Concepts explained:** Stored JSON is untrusted input and needs runtime validation because TypeScript types do not validate parsed values.
- **TODO:** Add tests for the validator, custom hook, and invalid stored values.
- **Skills used:** /review

## 2026-12-14 — Unit tests and coverage check

- **Did:** Reviewed and ran the Vitest suite: 14 tests passed across 4 files. Ran coverage: statements 82.91%, branches 71.75%, functions 86.2%, lines 85.39%.
- **Options considered:** None.
- **Decision & justification:** No design decision was made in this test-review step.
- **Concepts explained:** Total coverage meets the task thresholds, while the Error Boundary fallback and recovery still need direct behavior tests.
- **TODO:** Add tests for Error Boundary fallback/retry and consider renaming the misspelled test filenames for clarity.

## 2026-12-14 — Error Boundary tests and test filenames

- **Did:** Added Error Boundary fallback/retry and custom-fallback tests; corrected the test filenames. Ran the suite: 16 tests passed across 5 files.
- **Options considered:** None.
- **Decision & justification:** No design decision was made in this test-review step.
- **Concepts explained:** Tests exercise the fallback and recovery through user-visible UI; coverage thresholds remain met.
- **TODO:** Review remaining uncovered branches and add any tests needed for final task coverage.
