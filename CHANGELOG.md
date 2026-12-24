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
