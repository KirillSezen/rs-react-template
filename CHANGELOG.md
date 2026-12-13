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
