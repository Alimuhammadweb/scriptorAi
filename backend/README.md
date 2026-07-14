# Scriptor AI — Backend

NestJS + MongoDB (Mongoose) API for Scriptor AI, matching the REST contract the frontend already calls.

## Stack

- **Framework:** NestJS 10, TypeScript
- **Database:** MongoDB via Mongoose — **all data lives in one MongoDB instance**, including uploaded images (avatars, book covers) and generated PDF exports, stored as binary via **GridFS**. No separate file/object storage service is needed.
- **Auth:** JWT access + refresh tokens (Passport), bcrypt password hashing, refresh token hash stored per user for rotation/revocation.
- **AI:** Google Gemini (`@google/generative-ai`) — 10 writing actions (continue writing, fix grammar, improve style, etc.) matching the frontend's `AiAction` union.
- **Export:** PDFKit renders a book + its chapters into a PDF, stored in GridFS, with an `ExportHistory` record.
- **Docs:** Swagger/OpenAPI at `/api/docs`.

## Getting started

```bash
cp .env.example .env      # fill in secrets, especially GEMINI_API_KEY
npm install
npm run start:dev
```

Requires a running MongoDB instance (`MONGODB_URI` in `.env`, default `mongodb://localhost:27017/scriptor-ai`). Easiest way: `docker run -p 27017:27017 mongo:7`, or use the root `docker-compose.yml` to run Mongo + backend + frontend together.

## Modules (`src/modules`)

| Module      | Routes                                                    | Notes |
|-------------|-------------------------------------------------------------|-------|
| `auth`      | `POST /auth/register`, `/login`, `/refresh`, `/logout`, `/change-password` | JWT access (15m) + refresh (7d), refresh hash stored on the user doc |
| `users`     | `GET/PATCH /users/me`, `POST /users/me/avatar`             | Avatar image saved to GridFS, user doc only stores the file reference |
| `books`     | `GET/POST /books`, `GET /books/stats`, `GET/PATCH/DELETE /books/:id`, `POST /books/:id/duplicate`, `POST /books/:id/cover` | Ownership-scoped to the authenticated user |
| `chapters`  | `GET/POST /books/:bookId/chapters`, `PATCH/DELETE /books/:bookId/chapters/:chapterId` | Word count + book `totalWords` recalculated on content update |
| `ai`        | `POST /ai/generate`                                        | Builds a task-specific prompt per `AiAction`, calls Gemini, logs to `AiHistory` |
| `uploads`   | `POST /uploads`, `GET /uploads/:id`                         | Generic image upload to GridFS; `GET` streams the file back (used as `coverImage`/`avatar` URLs) |
| `exports`   | `POST /exports/:bookId`                                     | Renders the book to PDF with PDFKit, stores it in GridFS, returns `{ fileUrl }` |

All routes except `auth/register`, `auth/login`, `auth/refresh` and `GET /uploads/:id` (needed for `<img src>`) require a Bearer access token.

## Why GridFS instead of a second database/S3

Images and exported PDFs are stored as binary chunks inside MongoDB via GridFS (`uploads.files` / `uploads.chunks` collections). This keeps everything in a single database — no S3/MinIO/Cloudinary account to provision for this stage. If storage needs grow later (huge files, CDN delivery), swapping `UploadsService` for an S3-backed implementation is a contained change — every consumer (`users`, `books`, `exports`) only depends on the `{ id, url }` shape it returns.

## What's left

- Wire the frontend's TipTap "Insert image" button and settings-page avatar picker to `POST /uploads` (currently the editor only accepts an image URL via prompt).
- Add e2e tests (`test/`) and CI.
- Rate limiting is enabled globally (120 req/min) — tune per-route if needed (e.g. stricter on `/auth/login`).
