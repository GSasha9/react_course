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
