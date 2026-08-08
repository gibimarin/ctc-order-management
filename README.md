# CTC Dashboard

A responsive admin dashboard for managing Certified True Copy (CTC) order requests, built with Next.js 16, Ant Design 6, and Zustand. All data is mocked client-side so the UI is fully interactive without a backend.

## Tech Stack

- **Next.js 16** (App Router, Turbopack) — React 19
- **Ant Design 6** — components, light/dark themes via `ConfigProvider` + algorithm
- **Zustand 5** — global state (orders, tags, clerks, filters, pagination, theme)
- **TypeScript** — strict, typed domain models
- **CSS Modules** — scoped styling with a shared design-token system (`globals.css` CSS variables)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.


## 🎥 Demo

<a href="https://youtu.be/sC_jLwy0uHE">
  <img src="https://img.youtube.com/vi/sC_jLwy0uHE/hqdefault.jpg" alt="Watch Demo">
</a>
The video demonstrates the main features, interactions, and responsive UI of the Certified True Copy Order Management application.

## Scripts

| Command            | Description                              |
| ------------------ | ---------------------------------------- |
| `npm run dev`      | Start the development server             |
| `npm run build`    | Create an optimized production build     |
| `npm start`        | Serve the production build               |
| `npm run lint`     | Run ESLint                               |
| `npx tsc --noEmit` | Type-check without emitting              |

## Features

- **Dashboard layout** — dark collapsible sidebar (drawer on mobile), header with search and type filter, status tab bar with live entity counts
- **Orders table** — 10 columns with expandable rows, custom pagination with "Go to page", copy-address action, optimistic status updates
- **Tags** — choose-tag popover, create-tag modal with color palette, quick tag filter, note indicators
- **Order details** — drawer with summary timeline and tabs for case/customer, address, products, and Digio e-sign
- **Clerks** — assign authorized personnel, add/edit/delete clerks, clerk management panel
- **Filters** — Filter Users drawer (district, court establishment, product, test users)
- **E-copy upload** — simulated upload per order
- **Dark mode** — sidebar toggle, persisted to `localStorage`, respects system preference by default

## Project Structure

```
src/
├── app/            # App Router entry, layout, theme tokens, globals.css
├── components/     # Feature components (layout, orders, tags, clerks, order-details, filters, dashboard panels)
├── constants/      # App constants (products, page size, etc.)
├── data/           # Mock data generators (orders, users, courts, clerks, tags)
├── hooks/          # useOrders: filtering + pagination
├── lib/            # Utilities (formatters, clipboard)
├── store/          # Zustand stores (app state, theme)
└── types/          # Domain types
```

## Design Reference

The UI was built against static design captures used as a visual reference while implementing the dashboard. The implementation is fully functional and interactive.
