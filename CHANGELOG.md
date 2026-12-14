# Decision log — Weather Dashboard (Task 1)

## 2026-12-11 — Prop drilling for the current project

- **Did:** Chose a simple props-based component architecture for the current project.
- **Options considered:** Passing props directly between nearby components versus introducing a shared state or context abstraction.
- **Decision & justification:** The project is small and its component hierarchy is shallow, so limited prop drilling is acceptable and does not add unnecessary architectural complexity.
- **Concepts explained:** Prop drilling means passing data through intermediate components that do not use it themselves; it can remain maintainable for small, localized component trees.
- **TODO:** Revisit this approach if the hierarchy becomes deeper or the same props need to be passed through many unrelated components.

## 2026-12-11 — Shared Sass color variables

- **Did:** Moved repeated style colors into `src/styles/_variables.scss` and updated the existing component styles to import them.
- **Options considered:** Keeping duplicated local variables versus sharing a central variables module.
- **Decision & justification:** The user requested a shared color source, so repeated palette values now live together and remain easier to update consistently.
- **Concepts explained:** Sass partials and `@use` provide reusable variables without making the existing CSS output a separate Sass layer.
- **TODO:** Extend the shared palette to future weather components when they are added.

## 2026-12-12 — Separate search input from submitted city

- **Did:** Added a separate submitted-city state, so WeatherCard updates only after the search completes.
- **Options considered:** Reusing the controlled input state versus keeping a separate value for the last successful result.
- **Decision & justification:** The card should reflect a completed search rather than the text currently being typed, so the application now keeps the two states separate.
- **Concepts explained:** Controlled inputs and result state serve different purposes and may need separate React state values.
- **TODO:** Consider handling and testing search failures as loading and error behavior is expanded.

## 2026-12-12 — Choosing how to display search errors

- **Did:** Chose a reusable error-message component for errors surfaced by the search flow.
- **Options considered:** Render the message inline near the form/field or extract a separate component; consider whether errors belong to one field or the whole search and whether the display will be reused. Read `docs/TASK.md` → Features 3 and 7, and `docs/hooks.md` → `useState`.
- **Decision & justification:** “да, пусть переиспользуется”.
- **Concepts explained:** Expected validation and request failures should be handled and shown as UI state; ErrorBoundary is for render errors, not errors thrown from `onSearch`.
- **TODO:** Implement the error state and reusable message component, then test the visible behavior.

## 2026-12-12 — Using interfaces for component props

- **Did:** Established interfaces as the preferred representation for component prop objects.
- **Options considered:** `interface` for a named object shape or `type` for prop objects, also useful for unions and intersections.
- **Decision & justification:** The project has no complex unions or intersections for component props, so interfaces are a clear and consistent choice.
- **Concepts explained:** Both interfaces and type aliases can describe React props; interfaces are especially suitable for object-shaped public contracts.
- **TODO:** Use interfaces for existing and future component props, while keeping a consistent naming style such as `ComponentNameProps`.

## 2026-12-12 — AI assistance with dialog styling

- **Did:** The AI assistant wrote the SCSS for the centered dialog overlay and backdrop, and updated the component to open the dialog modally with `showModal()`.
- **Options considered:** Use a CSS-only `dialog::before` layer or the native `dialog::backdrop`; use fixed positioning and stacking to center the dialog above the page. MDN references for `<dialog>` and `::backdrop` were provided.
- **Decision & justification:** The user requested a centered overlay and chose `dialog::backdrop`.
- **Concepts explained:** The native backdrop is available for modal dialogs opened with `showModal()`; fixed positioning and `z-index` control the dialog's placement and stacking.
- **TODO:** None.

## 2026-12-14 — Triggering an individual refetch

- **Did:** Chose to trigger an item's refetch effect from its `loading` status.
- **Options considered:** Have the effect react to the item's `loading` status or to a separate request id/counter. Weighed repeat refetches, duplicate requests, and stale responses. Read `docs/hooks.md` → `useReducer` and `useEffect`.
- **Decision & justification:** Chose the `loading` status to prevent a lot of parallel requests.
- **Concepts explained:** The reducer changes per-item state; the effect performs the network request; success and error actions need the item `id` so concurrent results update the correct item.
- **TODO:** Implement the reducer transitions and effect with per-item success/error actions and stale-response cleanup.

## 2026-12-14 — Mapping API weather data for the reducer

- **Did:** Chose a separate pure mapper to convert API weather data and location details into the reducer's saved-location model.
- **Options considered:** Build the object inline in `App.tsx`, extract a mapper, or form the model in the API layer. Weighed reuse by search/refetch, separation of API and app models, and testability.
- **Decision & justification:** Chose a mapper — “не нагружать app компонент и не вмешивать api”.
- **Concepts explained:** A mapper is a regular function, not a custom hook; `WeatherResponse` alone does not provide the full saved-location shape expected by the reducer.
- **TODO:** Define the mapper input/output types and use it at the relevant reducer dispatches.

## 2026-12-14 — Defining saved-result identity

- **Did:** Chose to distinguish saved entries by city, units, weather values, and observation time.
- **Options considered:** Treat city + units as one saved entry, or allow distinct weather results to have separate entries; considered whether temperature/code alone or also observation time should distinguish results, and whether different cities can share weather values.
- **Decision & justification:** Distinguish by city, units, temperature, weather code, and observation time — “может нужно сохранить погоду на определенное время”.
- **Concepts explained:** The `id` determines whether the reducer treats an entry as already saved.
- **TODO:** Align ID creation and duplicate checks with the chosen identity criteria.

## 2026-12-14 — State and hook boundaries

- **Did:** Use `useReducer` for saved locations and custom hooks for reusable logic.
- **Options considered:** `useState` or `useReducer`; inline state/effects or custom hooks. Reading: `docs/hooks.md` → Basic and Advanced Hooks, Custom Hooks.
- **Decision & justification:** `useReducer` gives one place for add/delete/refetch/success/error transitions. Custom hooks isolate reusable search, persistence, and collection logic; UI components stay focused on rendering.
- **Concepts explained:** Hooks extract state and side effects; reducers centralize related state transitions; components remain mostly presentational.
- **TODO:** Keep hooks focused and add tests for reducer transitions and hook behavior.

## 2026-12-14 — Test strategy

- **Did:** Choose a behavioral testing strategy for components and app integration.
- **Options considered:** Component-only smoke tests, implementation-detail assertions, or user-visible component interaction/async/integration tests.
- **Decision & justification:** Chose component, interaction, async, and integration tests, asserting visible behavior and user outcomes rather than internal implementation.
- **Concepts explained:** RTL tests the rendered UI and user interactions; Vitest mocks external calls and async boundaries.
- **TODO:** Add tests for every component and cover loading, error, success, and interaction states.

## 2026-12-14 — Applying units only after Search

- **Did:** Chose to hide/block the current weather result and saving when the selected units differ from the last successful search, until Search is pressed.
- **Options considered:** Keep the prior result visible and associate it with the units of its successful search, or hide/block it until a new search applies the changed units. Read `docs/hooks.md` → Basic Hooks (`useState`).
- **Decision & justification:** Declined — chose to hide/block until Search; justification still owed.
- **Concepts explained:** The selector's current choice and the units used by an already-fetched result are separate state concepts.
- **TODO:** Revisit the rationale for this behavior.

## 2026-12-14 — Deploying with GitHub Pages

- **Did:** Chose GitHub Actions Pages artifact deployment after pushes to the project branch.
- **Options considered:** A GitHub Actions workflow uploading a Pages artifact or the `gh-pages` package publishing `dist` to a branch. Compared CI automation, required GitHub Actions permissions, and where published files are stored. Read `docs/TASK.md` → Technical Requirements and the Vite static deployment and GitHub Pages custom workflow guides.
- **Decision & justification:** Chose GitHub Actions Pages artifact — “Автоматический деплой — после push в нужную ветку GitHub Actions собирает проект и публикует его. Официальный механизм GitHub Pages — публикация через Actions.”
- **Concepts explained:** Project Pages needs a Vite base path matching the repository name; Pages publishing uses the Actions artifact and deploy permissions.
- **TODO:** Configure Pages to use GitHub Actions in repository settings and add the resulting URL to the PR description.
