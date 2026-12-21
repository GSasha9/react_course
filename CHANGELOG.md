# Decision log — Character Catalog (Task 2)

## 2026-12-16 — Choice of router

- **Did:** Recorded the router choice for the project.
- **Options considered:** React Router versus TanStack Router. The criteria were route and parameter typing, the number of filters, the learning cost, and the value of mastering the fundamentals before moving to a more advanced router.
- **Decision & justification:** I’m using a simple React Router in my project rather than TanStack Router because the application doesn’t require strict typing of route parameters or routes, and it doesn’t have many filters. I want to learn the basics first by using a standard router, then explore more advanced routing solutions and learn TanStack Router in future projects.
- **Concepts explained:** React Router and TanStack Router are both valid choices for SPA routing; the choice should match the current app's complexity and learning goals.
- **TODO:** Use the selected router when route setup begins, and keep its implementation aligned with the later URL-schema decision.

## 2026-12-16 — React Router data mode

- **Did:** Recorded the choice to use React Router Data Mode; the dependency is installed, but the app is not configured yet.
- **Options considered:** Data Mode with route-level loaders/actions versus Declarative Mode with component-driven data loading. Criteria: app size, where loading and errors are handled, and testability. Reading: `docs/router.md` → Getting Started and data-router links.
- **Decision & justification:** Data Mode, because centralized route-level handling of data loading, errors, and user actions simplifies application state management and testing.
- **Concepts explained:** Installing the package alone does not configure a router mode; Data Mode organizes route data and actions at the route layer.
- **TODO:** Configure the data router in SPA mode; decide the URL schema.

## 2026-12-16 — Sass and style organization

- **Did:** Installed Sass and added a global style foundation plus Sass Module styles for the root layout.
- **Options considered:** One shared SCSS file versus Sass Modules per component. Criteria: how styles can be found and maintained as the app grows. Reading: `docs/TASK.md` has no specific visual-design requirement; `docs/README.md` has no Sass architecture guidance.
- **Decision & justification:** Sass — «легче описывать стили дочерних, использовать переменные»; Sass Modules — «расширяемость и поддерживаемость».
- **Concepts explained:** Sass Modules scope component class names; `global.scss` applies app-wide base styles, while the root layout module handles its own layout and navigation.
- **TODO:** Extend component styles as routes are implemented; no specific visual direction was chosen. The full `pnpm build` is currently blocked by the unused `router` variable in `src/app/router.tsx`, and `App.test.tsx` renders `App` without router context.

## 2026-12-16 — Character search bar styles

- **Did:** Added scoped Sass Module styles for the character search form, input, submit button, keyboard focus states, and narrow-screen layout.
- **Options considered:** A shared global search stylesheet versus component-local Sass Module styles. The existing app uses Sass Modules and a shared color palette, so the criteria were visual consistency and style isolation.
- **Decision & justification:** Sass Module styles were added for the search bar and aligned with the existing shared colors, layout spacing, borders, and focus behavior.
- **Concepts explained:** Component styles can reuse global Sass variables while remaining scoped to the component; the submit button type and accessible input label improve form semantics.
- **TODO:** Verify the styles in the running app and adjust the visual direction later if the project gains a specific design reference.

## 2026-12-19 — Character list and Home route styles

- **Did:** Added scoped Sass Module styles for an adaptive character list and the Home route page layout.
- **Options considered:** A fixed two-column grid, a vertical card list, or an adaptive 3-column/2-column/1-column grid. The criteria were readability, use of available width, and behavior on smaller screens.
- **Decision & justification:** The student chose an adaptive grid that uses three columns on wide screens and collapses to two or one column on narrower screens.
- **Concepts explained:** CSS Grid provides the responsive columns, while a shared Sass Module keeps list styles scoped and semantic list markup improves structure.
- **TODO:** Verify the grid at several viewport widths and adjust card internals if their content becomes cramped.

## 2026-12-19 — Character pagination styles

- **Did:** Added a scoped Sass Module for the character pagination, including prev/next controls, page states, ellipsis styling, disabled controls, keyboard focus, and a narrow-screen layout.
- **Options considered:** Compact pills, a card-style toolbar, or text prev/next controls. The criteria were consistency with existing cards and the global palette, readability, mobile behavior, and accessible focus states.
- **Decision & justification:** Declined by student — chose Text prev/next but did not provide a reason. Justification still owed.
- **Concepts explained:** A pagination nav can combine textual prev/next controls with a separate page list; SCSS Modules keep the styles scoped, and `disabled` communicates unavailable navigation.
- **TODO:** Add the student's one-line justification for this choice, and connect prev/next controls to URL pagination behavior during routing implementation.

## 2026-12-20 — About page styles

- **Did:** Added a scoped Sass Module for the About route and restyled the author information and course link.
- **Options considered:** A simple card, a split hero block, or an unframed compact section. The criteria were visual consistency with existing surfaces, readability, responsive behavior, and focused attention on the course link.
- **Decision & justification:** Declined by student — chose a simple card with text and a button-style course link but gave no reason. Justification still owed.
- **Concepts explained:** A local SCSS Module scopes page styles, shared color variables keep the palette consistent, and an external course link should use an anchor instead of router navigation.
- **TODO:** Add the student's one-line justification for the simple-card style and verify the page across desktop and mobile widths.

## 2026-12-20 — Unit test strategy

- **Did:** Selected the RTL test scope and prepared to add component and route-level unit tests.
- **Options considered:** Isolated component tests, integration tests of routing and components together, or a hybrid. The criteria were route context, real navigation behavior, mock complexity, and coverage.
- **Decision & justification:** The student chose integration RTL tests of routing and components together to check real transitions and how components work inside routes.
- **Concepts explained:** RTL tests focus on accessible roles and visible behavior; MemoryRouter or createMemoryRouter supplies route context without changing the browser URL.
- **TODO:** Add simple component tests and route integration coverage; exclude API and Playwright test suites.

## 2026-12-21 — 404 page styles

- **Did:** Added a scoped Sass Module for the 404 route and styled the error message as a full-screen page hero with a link to the catalog.
- **Options considered:** A centered card, a full-screen error hero, or a compact page panel. The criteria were readability, consistency with the rest of the app, and responsive behavior.
- **Decision & justification:** The student chose a full-screen error hero because “it is clearer and better matches the overall style of the app.”
- **Concepts explained:** A route-local Sass Module can scope a distinct page layout, while React Router's `Link` keeps the return navigation inside the SPA.
- **TODO:** Verify the 404 layout at desktop and mobile widths and check it in Playwright navigation tests.

## 2026-12-21 — 404 page test

- **Did:** Added an RTL component test for the 404 route.
- **Options considered:** A text-only render test or a focused behavioral test covering the heading, description, and return link. The criteria were route component behavior and accessible markup.
- **Decision & justification:** The test is integration-aligned within the existing RTL strategy and checks the user-visible 404 content plus the SPA return link.
- **Concepts explained:** `MemoryRouter` supplies routing context for `Link`, and RTL role queries verify the accessible heading and navigation link.
- **TODO:** Add a route-level or Playwright test later to verify that unknown URLs render this component.

## 2026-12-21 — GitHub Pages deployment method

- **Did:** Added a GitHub Actions Pages workflow and a dedicated Pages build mode with a matching React Router basename.
- **Options considered:** A GitHub Actions workflow that publishes after push, or a local `gh-pages` package command. Criteria: automation, repeatability, and setup overhead. Reading: `docs/TASK.md` → Technical Requirements and GitHub Pages publishing-source documentation.
- **Decision & justification:** Declined by student — chose a GitHub Actions workflow but gave no reason. Justification still owed.
- **Concepts explained:** GitHub Pages needs a static build output; its project-site URL includes the repository name, so Vite's asset base and React Router's basename must use the same prefix.
- **TODO:** Add the student's one-line justification, enable GitHub Actions as the Pages source, push the branch, confirm the deployment, and resolve the existing E2E smoke-test heading mismatch.

## 2026-12-21 — GitHub Pages SPA fallback

- **Did:** Configured the workflow to copy the Pages build's `index.html` to `404.html`; browser-checked a deep link under a simulated GitHub Pages project path.
- **Options considered:** Copy `index.html` to `404.html`, or use a redirect shim to preserve the requested path. Criteria: setup simplicity and preserving the original URL without an intermediate redirect. Reading: `docs/TASK.md` → Technical Requirements and GitHub Pages custom 404 documentation.
- **Decision & justification:** Copy `index.html` to `404.html` because “Проще реализовать”.
- **Concepts explained:** A custom `404.html` lets GitHub Pages return the SPA entry point for unknown static paths; React Router can then interpret the unchanged path even though Pages returns an HTTP 404 response.
- **TODO:** Verify direct route loading on the published GitHub Pages site.

## 2026-12-21 — Error component styles

- **Did:** Added scoped Sass Module styles for the error dialog and connected the component to the module.
- **Options considered:** A centered modal card, a compact top panel, or a full-screen information block. Criteria: error visibility and how much of the interface the error state should block.
- **Decision & justification:** The student chose a compact top panel because “заметность ошибки без полного блокирования интерфейса”.
- **Concepts explained:** A native `<dialog>` can be styled as a top-overlay panel with Sass Module classes, while `::backdrop` controls the dimming behind it.
- **TODO:** Verify dialog positioning and mobile layout in the running app.

## 2026-12-21 — E2E URL schema

- **Did:** Recorded the decision to defer the URL schema for list state and selected details.
- **Options considered:** Query parameters (for example, `?page=2&details=1`) versus path parameters (for example, `/:page/:id`). Criteria: shareable links, back/forward behavior, and keeping the visible state aligned with the URL. Reading: `docs/router.md` → Basic Routing and Hooks (`useSearchParams`, `useParams`).
- **Decision & justification:** Deferred by student because the URL schema should be chosen after clarifying how list state and selected details will be represented. This avoids committing to route-dependent E2E assertions before deciding between query parameters and path parameters. The choice should prioritize shareable URLs, predictable browser back/forward navigation, and synchronization between the URL and visible application state.
- **Concepts explained:** URL values can make the current page, search, and selected detail addressable and navigable with browser history.
- **TODO:** Choose the URL schema before writing assertions that depend on detail routing.

## 2026-12-21 — E2E test plan and structure

- **Did:** Outlined the four required E2E journeys; no Playwright specs were added because the detail route and interactions are not implemented yet.
- **Options considered:** Inline role-based locators in separate tests versus a reusable page-object/helper. Criteria: readability, reuse, and locator maintenance. Required journeys: pagination, opening/closing a detail, search, and 404. Reading: `docs/README.md` → Playwright.
- **Decision & justification:** Deferred by student — choose the test structure after the detail page is implemented.
- **Concepts explained:** E2E tests should assert user-visible behavior; pagination should update the URL to `?page=2`; the tests should check visible results for search and 404 rather than internal implementation details.
- **TODO:** Implement the detail route and interactions; then choose inline locators or a page-object/helper and add the four Playwright scenarios.
  **2026-12-21 — Note:** `CHANGELOG.md` was edited directly by the student (not through the AI-maintained record).

## 2026-12-21 — Fix 404 route import casing

- **Did:** Identified the mismatch between the lowercase router import and uppercase tracked directory; the interim import edit was superseded by standardizing the tracked directory to lowercase.
- **Options considered:** Match the import to the tracked `Page404` directory, or rename the directory to lowercase. Criteria: consistency with Git-tracked paths and reliable module resolution on case-sensitive systems.
- **Decision & justification:** Declined by student — chose to update the import casing but gave no reason. Justification still owed.
- **Concepts explained:** macOS filesystems can resolve paths despite casing mismatches that fail on Linux CI.
- **TODO:** Superseded by the directory-casing decision below.

## 2026-12-21 — Normalize 404 directory casing

- **Did:** Standardized the 404 directory, tracked paths, and imports to lowercase after finding the checkout and Git index used different casing.
- **Options considered:** Standardize all 404 paths as `Page404` or as `page404`. Criteria: consistent resolution in the current checkout, Git, and case-sensitive CI.
- **Decision & justification:** Declined by student — chose lowercase `page404` but gave no reason. Justification still owed.
- **Concepts explained:** TypeScript can include one file twice under differently-cased paths, producing TS1261 on case-insensitive filesystems.
- **TODO:** None; the production build and test suite pass.
