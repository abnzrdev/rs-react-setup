# Decision log — Character Catalog (Task 2)

## 2026-12-21 — Router selection

- **Did:** Evaluated React Router and TanStack Router.
- **Options considered:** React Router and TanStack Router, considering their APIs, learning complexity, nested routing and URL handling.
- **Decision & justification:** Chose React Router because I want a familiar and manageable learning path.
- **Concepts explained:** Client-side routing, nested routes, route parameters and search parameters.
- **TODO:** Configure the selected router.

## 2026-12-21 — React Router mode

- **Did:** Compared Declarative Mode and Data Mode.
- **Options considered:** BrowserRouter with component-driven fetching versus createBrowserRouter with route loaders and actions.
- **Decision & justification:** Initially considered Data Mode, then chose Declarative Mode because I want the simplest learning path and a less steep introduction to routing.
- **Concepts explained:** BrowserRouter, RouterProvider, loaders, component-driven fetching and route configuration.
- **TODO:** Understand route configuration and data fetching in practice.

## 2026-12-21 — URL schema and pagination

- **Did:** Selected a URL structure and pagination interface.
- **Options considered:** Query-only URLs, dynamic path parameters and a hybrid approach; Previous/Next versus numbered pagination.
- **Decision & justification:** Chose a hybrid URL because I prefer dynamic character paths for sharing and bookmarking, while keeping pagination and search in query parameters. Chose combined numbered pagination with Previous and Next.
- **Concepts explained:** useParams, useSearchParams, URL as the source of truth, browser history and pagination synchronization.
- **TODO:** Preserve page and search parameters when opening and closing character details; reset page to 1 when search changes.

## 2026-12-21 — Nested layout architecture

- **Did:** Planned the application layout and master-detail layout.
- **Options considered:** A single layout Outlet versus nested layouts with two Outlets.
- **Decision & justification:** Chose nested layouts with two Outlets because I want the character list to remain visible while the selected character's details appear beside it.
- **Concepts explained:** Nested routes, parent layouts, child routes and Outlet rendering.
- **TODO:** Implement AppLayout, CharactersLayout and CharacterDetail.

## 2026-12-21 — Declarative route foundation

- **Did:** Implemented BrowserRouter-based declarative route configuration.
- **Structure:** AppLayout contains the shared navigation and Outlet. CharactersLayout contains the character-list area and a second Outlet for nested details.
- **Routes:** Root redirect, characters, dynamic character detail, About and 404.
- **Justification:** Nested layouts preserve shared navigation and keep the character list visible when a detail route is selected.
- **TODO:** Implement API fetching, actual character list, pagination, URL search, detail loading and close navigation, tests and deployment.

## 2026-12-21 — Unit testing setup

- **Decision:** Use a shared renderWithRouter helper.
- **Reasoning:** Reduce repetition and follow the DRY principle.
- **Concepts:** MemoryRouter, initialEntries and test isolation.
- **TODO:** Test routing, pagination and character details.

## 2026-12-21 — Character list, search and details

- **Options considered:** Component-based fetching versus custom hooks.
- **Decision:** Use custom hooks to separate fetching logic from UI components.
- **Search:** Search button or Enter instead of debouncing, to keep the implementation simple.
- **Details:** Fetch individual characters by ID to support direct URL visits without additional caching logic.
- **Pagination:** Combined numbered controls with Previous and Next.
- **URL:** Keep pagination and search in query parameters and character IDs in dynamic paths.
- **Reasoning:** Prefer a manageable implementation that is easier to understand, maintain and defend.
- **TODO:** Implement and verify Features 3, 4 and 5.

## 2026-12-21 — CharactersLayout component extraction

- **Did:** Selected component extraction to simplify CharactersLayout.
- **Options considered:** Extract smaller UI components with props versus extract URL logic into a custom hook.
- **Decision & justification:** Chose smaller components because moving JSX and passing required values through props feels easier and more straightforward to code.
- **Concepts explained:** Component composition, props and parent-to-child data flow.
- **TODO:** Identify the JSX boundary, extract the component, and preserve all nine task requirements.
