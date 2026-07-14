# Scriptor AI — Frontend

Next.js 16 (App Router) + React 19 + TypeScript frontend for Scriptor AI, an AI-assisted book writing platform.

## Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **UI:** Tailwind CSS, custom component primitives (button, input, card, badge), Framer Motion
- **State:** Zustand (`lib/store`) for auth session and editor status
- **Data fetching:** TanStack Query + Axios (`lib/api.ts`), with automatic access-token refresh on 401
- **Forms:** React Hook Form + Zod
- **Editor:** TipTap (headings, bold/italic/underline, lists, tables, images, links, quotes, code blocks, undo/redo, word/char count)

## Getting started

```bash
cp .env.local.example .env.local   # point NEXT_PUBLIC_API_URL at the backend
npm install
npm run dev
```

The app expects a backend at `NEXT_PUBLIC_API_URL` (default `http://localhost:4000/api`) — this is the NestJS service we'll build next. Until then, pages that call `useBooks`, `useBook`, `useChapters`, etc. will show their loading/error states.

## Structure

```
app/
  page.tsx                 Landing page
  (auth)/login, register   Auth screens (shared centered layout)
  dashboard/                Library: stats + book grid
  books/[id]/                Book editor: chapters, TipTap editor, AI panel
  settings/                  Profile, password, appearance
components/
  ui/        Button, Input, Label, Card, Badge — no external UI kit dependency
  layout/    Public navbar, dashboard sidebar
  dashboard/ Stat cards
  books/     Book card, book grid, new-book dialog
  editor/    TipTap toolbar, chapter editor, chapters sidebar, autosave indicator, book header
  ai/        AI assistant panel + action buttons (10 writing actions)
  marketing/ Landing page hero animation
lib/
  api.ts             Axios instance with JWT + refresh-token interceptors
  store/              auth-store.ts, editor-store.ts (Zustand)
  types/              Shared types mirroring backend Mongoose schemas
  validation/         Zod schemas for auth forms
hooks/
  use-auth.ts, use-books.ts, use-chapters.ts, use-ai.ts, use-export.ts
  use-auto-save.ts     Debounced (5s) autosave
  use-chapter-editor.ts TipTap instance shared between the editor pane and AI panel
middleware.ts          Route protection for /dashboard, /books, /settings
```

## Design notes

- Palette: warm paper background (`#FAFAF8`), deep ink-blue accent (`#1E3A8A`/`#3457D5`), true-black dark mode (`#09090B`) as specified in the brief.
- Type: Fraunces (display/editor serif) paired with Inter (UI sans) and JetBrains Mono (word counts, stats, timestamps).
- The landing hero shows a live "AI suggestion" typing animation rather than a generic stats block, to demonstrate the actual product loop.

## What's next

The backend (NestJS + MongoDB + Gemini + PDF export) is being built next — see the root `docs/` folder once it lands for the API contract this frontend already assumes (`/auth`, `/books`, `/books/:id/chapters`, `/ai/generate`, `/exports/:bookId`).
