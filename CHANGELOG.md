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
