# Decision log — Mini-shop (Task 3)

## 2026-12-24 — Choosing the global state library

- **Did:** Chose Redux Toolkit for global state management and installed `@reduxjs/toolkit` and `react-redux`.
- **Options considered:** Redux Toolkit and Zustand; weighed their role in global state management, Zustand's possible simplicity for a small app, and the goal of learning Redux as a foundation and widely used technology. Reading: [docs/state-management.md](./docs/state-management.md) — Theory (both paths) and Questions to weigh; [docs/TASK.md](./docs/TASK.md) — State library decision and FAQ.
- **Decision & justification:** I choose Redux because I want to learn it as a foundation and a more popular technology, although Zustand may be a little simpler and better suited to a small app; both are for managing global state.
- **Concepts explained:** Redux Toolkit and Zustand both manage global state.
- **TODO:** Set up the Redux store and provider.

## 2026-12-24 — Initializing React Router

- **Did:** Set the routing choice to React Router and prepared it for integration in the Mini-shop.
- **Options considered:** React Router, TanStack Router, or no router; weighed known stack, navigation needs for the cart, and setup cost. Reading: [docs/router.md](./docs/router.md) — basic routing and navigation sections.
- **Decision & justification:** React Router — буду использовать уже изученную технологию.
- **Concepts explained:** Client-side routing lets the Mini-shop keep store state while navigating, and cart persistence is independent from remounting a route.
- **TODO:** Install `react-router-dom`, add the provider, and define app routes.

## 2026-12-24 — Choosing catalog card content and layout

- **Did:** Decided the card will show product information and an add-to-cart button in a tile layout; implementation is pending the cart-store interface.
- **Options considered:** Information-only or add-to-cart cards; tile or compact-row layout. Weighed which product details help customers choose, available card space, and narrow-screen layout. Reading: `docs/TASK.md` — Features 3–4; `docs/state-management.md` — Redux Toolkit guide.
- **Decision & justification:** «Пользователь должен видеть название, картинку, цену и кнопку добавить в корзину».
- **Concepts explained:** The add-to-cart control needs to connect to the shared cart state.
- **TODO:** Choose the cart item shape and define how the card dispatches the add action.

## 2026-12-24 — Deferring cart integration for CatalogCard

- **Did:** Deferred cart item shape and add-action wiring; for now, `CatalogCard` will render a non-functional button.
- **Options considered:** Cart item as `id + quantity` or as a `Product` copy plus quantity; action dispatched in `CatalogCard` or passed through an `onAdd` callback. Weighed cart data needs, duplication, component coupling, and testability. Reading: `docs/state-management.md` — Redux Toolkit guide, state shape and selectors.
- **Decision & justification:** Deferred by student — implement the visual card first and revisit cart state/action integration later.
- **Concepts explained:** Cart integration depends on the state shape and the component-to-store boundary.
- **TODO:** Revisit cart item shape and add-action wiring when implementing cart state.

## 2026-12-24 — Choosing CatalogCard placeholder behavior

- **Did:** Chose to keep the add-to-cart button enabled while its cart action is not yet connected.
- **Options considered:** Disabled placeholder or enabled button with no action; weighed clarity about unavailable functionality. Reading: `docs/TASK.md` — Features 3–4.
- **Decision & justification:** «пусть будет активная кнопка, действия добавлю позже».
- **Concepts explained:** The button is visual-only until cart integration is implemented.
- **TODO:** Connect the button to the cart when the cart state decision is revisited.

## 2026-12-24 — Choosing Sass for CatalogCard styles

- **Did:** Installed Sass as a development dependency and converted the catalog card stylesheet to SCSS.
- **Options considered:** Keep plain CSS or use Sass; weighed nested rules and variables against adding a preprocessor dependency. Reading: Sass documentation.
- **Decision & justification:** Sass — «удобнее».
- **Concepts explained:** Vite supports Sass stylesheets when the Sass package is installed.
- **TODO:** None.

## 2026-12-24 — Adding catalog card quantity and two-column layout

- **Did:** Changed the catalog list to a two-column grid, added a one-or-more quantity stepper to each card, and kept the add-to-cart action visually separate.
- **Options considered:** Local card state for the quantity control, a quantity value passed through `onAdd`, or immediate Redux cart integration; weighed implementation scope and whether the existing cart state decision was ready. Reading: `docs/TASK.md` — Features 3–4; `docs/state-management.md` — cart shape and selectors.
- **Decision & justification:** Deferred by student — пока просто реализуй интерфейс.
- **Concepts explained:** A card-local quantity state can provide the control now; it must later be connected to Redux or passed to the cart action if the quantity is meant to persist in the shared cart.
- **TODO:** Connect the quantity value to the cart action and Redux store when cart item shape and integration are implemented.

## 2026-12-24 — Choosing Context for the theme

- **Did:** Added a header theme toggle using React Context, provided the context around the routed app, and applied dark-theme styles through an HTML data attribute.
- **Options considered:** React Context or the global store; weighed theme state complexity, number of values, and how frequently consumers need updates. Reading: `docs/context-api.md` — Understanding Context API; `docs/TASK.md` — Features 5–6.
- **Decision & justification:** «для установки темы я использую useContext потому что у меня нет сложного обновления состояния, есть только два значения темная и светлая тема».
- **Concepts explained:** Context shares theme state with the routed header; the `useEffect` syncs the selected theme to an HTML data attribute for app-wide styles.
- **TODO:** Add focused tests for theme context and toggle behavior.

## 2026-12-27 — Switching catalog cards to cart quantity controls

- **Did:** Replaced the separate in-cart count and local add-quantity stepper with an add button for products outside the cart and immediate Redux-backed quantity controls for products already in it; decreasing from 1 removes the product.
- **Options considered:** Update the store immediately on each quantity click or stage changes for a separate confirmation; remove the item when decreasing from 1 or keep a minimum quantity of 1. Weighed immediate cart-summary updates and the behavior of the last decrement. Reading: [docs/TASK.md](./docs/TASK.md) — Feature 3; [docs/state-management.md](./docs/state-management.md) — Redux Toolkit guide.
- **Decision & justification:** Immediate Redux updates and remove at 1 — «так легче управлять состоянием».
- **Concepts explained:** `itemQuantityChanged` sets the cart quantity; `itemDeleted` handles removing the last unit.
- **TODO:** Manually verify add, increment, decrement, and removal transitions in the app.

## 2026-12-28 — Choosing the RTL component-test approach

- **Did:** Chose a mixed strategy and added RTL coverage for catalog rendering/cart actions, `CatalogRout` with a stabilized product response, `CartRout` behaviors, `RootLayout` navigation/theme/cart summary, and `App` theme propagation to the document root. Verified 8 tests pass; coverage is 93.06% statements, 77.14% branches, 95.12% functions, and 95.4% lines.
- **Options considered:** Isolated component tests with mocked providers, tests using real providers/store with stabilized network responses, or a combination by component. Weighed fast diagnosis and isolation against checking real provider interactions and setup cost. Reading: [docs/README.md](./docs/README.md) — Vitest and React Testing Library; [docs/TASK.md](./docs/TASK.md) — Feature 8.
- **Decision & justification:** «простые компоненты тестировать изолированно для быстрой диагностики, а компоненты, зависящие от Redux, router или context, — с настоящими провайдерами и стабилизированными сетевыми запросами, чтобы проверить их реальное взаимодействие».
- **Concepts explained:** Isolated tests narrow failures; real providers exercise component integration. API-module and Playwright tests are outside the requested scope.
- **TODO:** No remaining work in the requested scope. API-module and Playwright tests remain excluded as requested.

## 2026-12-28 — Choosing the deployment platform

- **Did:** Selected GitHub Pages for automatic deployment from `state-management_GSasha9`; added the branch-specific deployment workflow and Vite's project-site base path. First deploy remains pending.
- **Options considered:** GitHub Pages via Actions, Netlify, or Vercel; weighed where deployment configuration lives, account/secrets needs, Vite base path, and branch production-versus-preview behavior. Reading: `docs/TASK.md` — deployment requirement; Vite static deployment guide.
- **Decision & justification:** Declined by student — chose GitHub Pages but gave no reason. Justification still owed.
- **Concepts explained:** Deployment can be configured to publish updates only from the selected branch.
- **TODO:** Enable GitHub Pages with GitHub Actions in repository settings and provide a one-line platform justification.

## 2026-12-28 — Allowing the Sass watcher build script

- **Did:** Allowed the `@parcel/watcher` build script in `pnpm-workspace.yaml`; `pnpm install --frozen-lockfile` completed successfully.
- **Options considered:** Allow only `@parcel/watcher` to run its install/build script or keep scripts blocked and remove/replace the dependency chain; weighed trust in the script, Sass usage, and scope of dependency changes. Reading: pnpm `approve-builds` and `allowBuilds` documentation.
- **Decision & justification:** Declined by student — chose to allow `@parcel/watcher` but gave no reason. Justification still owed.
- **Concepts explained:** pnpm blocks dependency build scripts unless explicitly allowed; CI follows the committed policy.
- **TODO:** Provide a one-line reason for allowing this dependency script.

## 2026-12-28 — Preserving browser routes on GitHub Pages

- **Did:** Kept browser-style URLs, added a Pages `404.html` redirect that restores the requested path before React Router initializes, and set the router basename from Vite's base URL. A direct `/react_course/cart?probe=1` smoke check passed against a Pages-style static server.
- **Options considered:** Hash-based routes or browser URLs with a static-host fallback; weighed URL appearance, direct navigation/refresh behavior, setup complexity, and compatibility with React Router. Reading: `docs/router.md`; Vite guide to GitHub Pages.
- **Decision & justification:** Declined by student — chose browser URLs with fallback but gave no reason. Justification still owed.
- **Concepts explained:** GitHub Pages serves static files and does not automatically rewrite unknown nested paths to the SPA entry point.
- **TODO:** Provide a one-line reason for retaining browser URLs with the Pages fallback.
