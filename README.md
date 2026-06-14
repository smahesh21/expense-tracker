# Expense Tracker

A production-ready offline-first expense tracker built with React, TypeScript, Vite, MUI, React Hook Form, Zustand, Recharts, IndexedDB, and localStorage fallback.

## Features

- Expense CRUD with validation, notes, category tagging, and confirmation before delete.
- Dashboard cards for total, monthly, weekly, highest expense, recent activity, and spending charts.
- Responsive desktop table with sticky headers plus mobile card view.
- Search, date range filtering, category filtering, sorting, and pagination.
- Category management with colors and optional budgets.
- IndexedDB persistence with localStorage fallback.
- JSON backup download and import.
- Light and dark themes.
- PWA manifest and service worker for offline app-shell support.

## Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production Build

```bash
npm run build
npm run preview
```

## Architecture

```text
src/
  charts/       Recharts visualizations
  components/   Reusable UI widgets and forms
  hooks/        Derived data hooks
  layouts/      Responsive app shell
  pages/        Dashboard, expenses, and settings pages
  services/     IndexedDB/localStorage persistence
  store/        Zustand state management
  types/        Shared TypeScript domain models
  utils/        Formatting and analytics helpers
```

The app is backend-ready: replace `services/storage.ts` with an API client and keep the store/page contracts intact.
