# CLAUDE.md — Vapi Server

## Project Overview

This is a minimal serverless backend for handling [Vapi](https://vapi.ai/) (Voice API) webhooks. It exposes a single API endpoint that receives event messages from Vapi and responds accordingly.

The project follows a **Vercel / Next.js serverless function** convention, where files inside `api/` are automatically deployed as HTTP endpoints.

---

## Repository Structure

```
vapi-server/
└── api/
    └── vapi.js      # Main webhook handler for Vapi events
```

There is no `package.json`, build tooling, or framework configuration committed yet. The project is intentionally minimal.

---

## Key File: `api/vapi.js`

**Path:** `api/vapi.js`
**Purpose:** Serverless function that acts as the Vapi webhook receiver.

### What it does

| Condition | Response |
|---|---|
| `message.type === "function-call"` | Returns `{ result: "Funktion erfolgreich ausgeführt." }` with HTTP 200 |
| Any other message type | Returns `{ result: "OK" }` with HTTP 200 |

### Handler signature

```js
export default async function handler(req, res)
```

This is a **Next.js API route** style handler (compatible with Vercel serverless functions). It uses ES module syntax (`export default`).

### Key observations

- The handler reads `req.body.message` — the request body must be pre-parsed (JSON middleware required in the runtime environment).
- Comments and log messages are in **German** (`"Nachricht von Vapi:"` = "Message from Vapi:"). Follow this convention when adding new log messages or comments, unless a specific language is requested.
- The function-call branch currently returns a static response. Real implementations will extend this to dispatch to named functions.

---

## Development Conventions

### Language
- Code comments and `console.log` messages are written in **German**.
- Variable names and identifiers are in **English**.

### Code Style
- ES module syntax (`export default`, `import`) — do **not** use CommonJS (`module.exports`, `require`).
- `async/await` is preferred over `.then()` chains.
- Keep handlers concise. Business logic for specific Vapi event types should be extracted into separate helper modules as the project grows.

### Vapi Message Types
When extending `api/vapi.js`, handle Vapi message types using the `message.type` field. Common types include:
- `"function-call"` — Vapi is calling a server-side function defined in your assistant config.
- `"end-of-call-report"` — sent when a call ends; contains transcript and summary.
- `"status-update"` — lifecycle updates during a call.
- `"assistant-request"` — Vapi requests dynamic assistant configuration.

Each type should get its own `if`/`else if` branch or be dispatched to a dedicated handler function.

---

## Deployment

The `api/` directory structure is compatible with:
- **Vercel** (auto-detects Next.js API routes)
- **Next.js** (`pages/api/` or `app/api/` route convention)

To deploy on Vercel: push to the linked branch and Vercel will build and expose `api/vapi.js` at the `/api/vapi` path.

### Environment Variables
No environment variables are currently defined. As the project grows, add secrets (e.g., Vapi webhook secret for request validation) to `.env.local` and document them here.

---

## Git Workflow

- Default development branch: `master`
- Feature/AI work branches: `claude/<description>-<session-id>` (e.g., `claude/claude-md-mmhybyu3a1ffrzp9-TgPYc`)
- Push with: `git push -u origin <branch-name>`
- Open PRs against `master`.

---

## Extending the Project

When adding new functionality:

1. **New Vapi event types** — add a new `else if (message?.type === "...")` branch in `api/vapi.js` and extract logic into `api/lib/` helpers.
2. **Authentication** — validate the `x-vapi-secret` header against an environment variable before processing any request.
3. **Dependencies** — initialize with `npm init -y` and install packages as needed (e.g., `npm install @vapi-ai/server-sdk`).
4. **Testing** — add a `tests/` directory with unit tests for each handler branch. A testing framework like Vitest or Jest works well for serverless functions.
