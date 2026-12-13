# CLAUDE.md

Personal website. It starts as a static Astro site. Later it will fetch articles from a Go API.

Folder-specific instructions live next to the code:
- `frontend/CLAUDE.md`: Astro conventions, frontend commands and the Windows 7 "Aero" design theme.

## How to respond

- Be brief. Lead with the answer or the change, then stop.
- Don't restate my question or summarize what you're about to do.
- No preamble ("Great question!", "Sure, I'll...") and no closing recap.
- Show only the code that changed, not whole files, unless I ask.
- Use plain language. Skip caveats and alternatives unless they matter.
- If something is unclear, ask one short question instead of guessing at length.
- Explanations: 2–3 sentences max unless I ask for more detail.

## Project status

- **Stage 1 (current):** Static Astro site. Articles are Markdown files in a content collection. There is no backend yet.
- **Stage 2 (planned):** A Go backend serves articles from Postgres, and Astro fetches them from the API.

Keep stage 1 code simple, but don't make choices that block stage 2. For example, keep article data access in one place (`frontend/src/lib/articles.ts`) so it can be switched from local files to API calls later.

## Repository layout

```
design/            Design references (screenshots of the mockups)
frontend/          Astro site (see frontend/CLAUDE.md)
backend/           Go API (stage 2)
  cmd/server/      main package
  internal/        Handlers, database, business logic
  db/migrations/   goose migrations
  db/queries/      SQL for sqlc
```

## Tech stack

- **Frontend:** Astro, TypeScript, Tailwind CSS
- **Backend:** Go, standard library `net/http` (move to chi only if needed)
- **Database:** Postgres with pgx, sqlc for queries, goose for migrations
- **Hosting:** Frontend on Netlify or Cloudflare Pages; backend on Fly.io or Cloud Run

## General conventions

- Keep things simple. Don't add a dependency when the standard library or a few lines of code will do.
- Make small, focused changes, and explain any new dependency before adding it.

## Backend

### Commands (run from `backend/`)

```bash
go run ./cmd/server     # start API at http://localhost:8080
go test ./...           # run tests
go vet ./...            # static checks
gofmt -w .              # format code
sqlc generate           # regenerate query code after editing db/queries
goose -dir db/migrations postgres "$DATABASE_URL" up   # run migrations
```

### Conventions

- Follow standard Go style: run `gofmt`, handle every error, and don't panic in handlers.
- Pass `context.Context` through to database calls.
- Write SQL in `db/queries/` and use the code that sqlc generates. Don't build SQL strings by hand.
- Return JSON with proper status codes. Errors look like `{"error": "message"}`.
- Read configuration from environment variables (`DATABASE_URL`, `PORT`, `ALLOWED_ORIGINS`).
- Write table-driven tests for handlers and logic.

## API (planned)

| Method | Path                   | Description                |
|--------|------------------------|----------------------------|
| GET    | `/api/articles`        | List published articles    |
| GET    | `/api/articles/{slug}` | Get a single article       |
| GET    | `/healthz`             | Health check               |

Article shape:

```json
{
  "slug": "my-first-post",
  "title": "My First Post",
  "summary": "Short description",
  "body": "Markdown content",
  "publishedAt": "2026-12-09T00:00:00Z",
  "tags": ["go", "astro"]
}
```

Article frontmatter in `frontend/src/content/` should use the same fields, so moving to the API is a drop-in change.

## Don't

- Commit `.env` files or secrets.
- Edit generated sqlc code by hand.
- Add a backend dependency to the frontend while the project is in stage 1.
