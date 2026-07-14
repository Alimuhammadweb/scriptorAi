# Scriptor AI

An AI-powered book writing platform — not a social network, not a reader. A focused desk for drafting, organizing, and exporting full-length books with an AI co-writer built into the page.

> **Ishga tushirish (o'zbekcha qo'llanma):** backend va frontendni birga o'rnatish/ishga
> tushirish bo'yicha to'liq qadamlar uchun **[ISHGA-TUSHIRISH.md](./ISHGA-TUSHIRISH.md)**
> faylini ko'ring. Qisqacha: `npm run setup` so'ng `npm run dev` — ikkalasi birga ishga tushadi.

## Monorepo layout

```
scriptor-ai/
  frontend/   Next.js 16 app — DONE (this pass)
  backend/    NestJS API — next up
  docs/       API contracts, architecture notes
  docker-compose.yml
```

## Status

- [x] Frontend: landing, auth, dashboard, book/chapter editor (TipTap), AI assistant panel, autosave, PDF export trigger, settings
- [x] Backend: NestJS modules (auth, users, books, chapters, ai, uploads, exports), MongoDB (Mongoose) schemas, Gemini integration, PDFKit export, Swagger docs, images/PDFs stored in MongoDB via GridFS (no separate storage service)
- [x] docker-compose wiring frontend + backend + MongoDB

See `frontend/README.md` and `backend/README.md` for how to run each part. The full REST contract the frontend calls (`/auth/*`, `/users/me`, `/books`, `/books/:id/chapters`, `/ai/generate`, `/exports/:bookId`, `/uploads/*`) is implemented in `backend/src/modules`.
