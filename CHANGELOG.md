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

- **Did:** Planned the search request flow and wired `SearchBar` callbacks for submitted city and selected units through `App` to `WeatherCard`; the API requests and loading/error states are still pending.
- **Options considered:** Keep search values in `SearchBar` and pass a submit callback upward, or lift the values into `App`; use Open-Meteo, another key-free API, or a local mock; abort an outdated request or ignore its stale response. Reviewed `docs/TASK.md` → Features 3 and 6 and `docs/hooks.md` → Basic Hooks (`useEffect`).
- **Decision & justification:** Keep input and units state in `SearchBar` and pass submission to its parent to keep `App.tsx` clean and the search state near its controls. Use Open-Meteo, first looking up city coordinates and then requesting weather for those coordinates to provide data to the weather display components. Declined — chose to abort an in-flight request but gave no reason; justification still owed.
- **Concepts explained:** Fetch failures should be caught in the request flow and represented as user-facing error state. Error Boundaries catch rendering errors; they do not catch rejected fetch promises or event-handler errors.
- **TODO:** Implement the request lifecycle in small steps, including loading feedback, readable errors, and abort cleanup; abort-choice justification still owed.
