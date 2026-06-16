# Admin Process Inventory

Fresh React 19 admin project generated from `business-process-inventory.md` and `admin-boilerplate-spec.md`.

## Stack

- React 19 + Vite + TypeScript
- Tailwind CSS v4
- React Router 6 route guards
- TanStack Query v5
- Axios mock API client
- Zustand persisted UI/auth/tab state
- Lucide React icons
- Sonner toasts

## Scripts

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Included modules

- Dashboard KPIs, charts, recent activities
- Auth pages: login, register, forgot password, reset password
- Business process inventory: master data, transaction, approval, reporting, audit, notification, integration, future roadmap modules
- Generic CRUD list/detail/create/edit/delete flow
- Export hooks for CSV/PDF-style actions
- App shell with responsive sidebar, header, command palette, config drawer, visited tabs

## Accessibility

WCAG 2.1 AA-oriented defaults: semantic regions, visible focus rings, keyboard command palette, non-color-only statuses, readable compact density, accessible form labels.
