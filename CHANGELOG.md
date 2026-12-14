# Decision log — Weather Dashboard (Task 1)

## 2026-12-13 — Initial UI design and component hierarchy

### What I did

- Designed the initial Weather Dashboard layout.
- Identified the main UI components.

### Decisions

- App is the root React component.
- SearchBar contains the city input, units selector and Search button.
- WeatherCard displays the current city and its weather information.
- SavedLocations manages the collection of saved cities.
- SavedLocationItem represents an individual saved city.
- Metric/Imperial selection uses a segmented control, not a dropdown.
- The page title will use a regular HTML h1 element inside App.

### Reasoning

- Each component has a clear responsibility.
- SavedLocationItem is separate because every saved city has the same structure and individual refresh/remove actions.
- SavedLocations manages the collection, while SavedLocationItem represents one entry.

### Concepts learned

- Function components and class components.
- React Hooks.
- Component hierarchy and component composition.
- HTML elements versus React components.
- Error Boundaries.

![Weather Dashboard design](docs/images/weather-dashboard-design.webp)

### Decision: City input state ownership

- Choice: App owns the city input state.
- Reason: App needs the city for searching and fetching weather.
- SearchBar receives the current city and an update function through props.
- This avoids maintaining duplicate state in multiple components.

Concepts: Single Source of Truth, Lifting State Up, Props.

## 2026-12-14 — Controlled input and component communication

- **Did:** Implemented SearchBar, controlled city input and a temporary Search button alert.
- **Options considered:** Keeping state inside SearchBar or lifting it into App.
- **Decision & justification:** App owns the city state to avoid duplication and make it available to other components through props.
- **Concepts explained:** useState, destructuring, variable scope, callbacks, event handling, controlled inputs and TypeScript prop types.
- **TODO:** Units selector, static results layout and weather API integration.

## 2026-12-14 — Temperature unit selector

- **Did:** Implemented Metric and Imperial unit selection.
- **Decision:** Metric is the default unit.
- **Reasoning:** App owns the unit state because weather results will depend on the selected unit.
- **UI decision:** Display Celsius and Fahrenheit symbols for clarity.
- **Concepts learned:** TypeScript union types, void return types, multiple states and typed callback props.
- **TODO:** Weather API integration and selector styling.

## 2026-12-14 — WeatherCard component

- Implemented the weather results component using sample data.
- Grouped weather properties into a reusable TypeScript type.
- Passed the weather object from App to WeatherCard through props.
- TODO: API integration, dynamic units and saving locations.

## 2026-12-14 — Saved locations and custom hook refactoring

- Implemented saving, removing and duplicate prevention.
- Chose useState with pure update functions for simpler state management.
- Extracted weather search and saved location logic into custom hooks.
- Reason: Reduce component complexity and satisfy the maximum function length rule.
- Concepts: Custom hooks, separation of concerns and immutable array updates.
- TODO: Individual refresh and localStorage persistence.

## Weather API integration — earlier implementation

- Integrated Open-Meteo geocoding and weather APIs.
- Implemented loading, validation, error handling and effect cleanup.
- Kept temperatures in Celsius internally and converted for display.

## Saved location persistence

- Implemented reusable useLocalStorage custom hook.
- Chose a custom hook instead of inline persistence logic for reusability and separation of concerns.
- Concepts: TypeScript generics, lazy state initialization, JSON serialization and browser storage.
- TODO: Individual location refresh and tests.

## 2026-12-14 — Individual location refresh

- Implemented independent refresh requests for saved locations.
- Extracted refresh logic into useLocationRefresh.
- Used AbortController for effect cleanup.
- Used useCallback to prevent unnecessary requests.
- Added individual loading states and error handling.
- Added last-updated timestamps.

## Error Boundary implementation

- Implemented a class-based Error Boundary.
- Added fallback UI and recovery button.
- Implemented an intentional error trigger.
- Added error logging through componentDidCatch.

## 2026-12-15 — SCSS dashboard design

- **Did:** Redesigned the weather dashboard using SCSS.
- **Options considered:** Plain CSS, Tailwind CSS, CSS Modules and SCSS.
- **Decision & justification:** Selected SCSS. Personal justification still to be recorded.
- **Concepts explained:** SCSS variables, nested selectors, Flexbox, CSS Grid, responsive design and design tokens.
- **TODO:** Automated testing.

## 2026-12-15 — Visual assets and typography

- **Did:** Added mountain background, Meteocons weather icons and Lucide interface icons.
- **Did:** Added locally bundled Inter and Space Grotesk fonts.
- **Decision:** Selected rectangular panels, translucent backgrounds and blue borders instead of rounded cards.
- **Concepts explained:** SVG assets, weather code mapping, local asset management, CSS filters and typography.
- **TODO:** Verify the production deployment.

## 2026-12-15 — Unit testing preparation

- **Did:** Created test files for saved locations, weather API, weather icons and useLocalStorage.
- **Options considered:** Behavior-based testing versus implementation-detail testing.
- **Decision & justification:** Deferred pending personal justification.
- **Concepts explained:** Arrange-Act-Assert, unit testing, mocking, statement coverage, branch coverage, function coverage and line coverage.
- **TODO:** Implement tests and achieve required coverage thresholds.
- **Skills used:** /log-decision

## 2026-12-15 — Component refactoring and automated testing

- **Did:** Extracted a reusable WeatherMetric component to reduce JSX duplication and improve maintainability.
- **Did:** Added unit, hook, API and component interaction tests using Vitest and React Testing Library.
- **Decision:** Used behavior-based testing and mocked external API requests.
- **Concepts explained:** Arrange-Act-Assert, renderHook, state updates, API mocking, asynchronous assertions, error recovery and code coverage.
- **Verification:** 32 automated tests passed across five test files.
- **Coverage:** Statements 89.80%, branches 71.02%, functions 96.49%, lines 92.18%.
- **Result:** All configured coverage thresholds exceeded.
- **TODO:** Production deployment and pull request submission.

## 2026-12-15 — Production deployment

- **Did:** Deployed the Weather Dashboard to Vercel.
- **Issue:** Dependency installation failed because pnpm required build-script approval for @parcel/watcher.
- **Resolution:** Approved the required dependency and committed pnpm-workspace.yaml.
- **Verification:** 32 tests passed, zero lint warnings and errors, and harness integrity passed.
- **Deployment:** https://wthrdshbrd.vercel.app
- **TODO:** Production smoke testing and pull request submission.
