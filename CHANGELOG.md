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
