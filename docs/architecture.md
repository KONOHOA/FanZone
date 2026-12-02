# FanZone — Architecture

## Overview
One monolithic Node.js + Express application. It serves the static frontend and the JSON API from the same origin, and stores data in SQLite.

```text
Browser (HTML, CSS, vanilla JS)
   |  Fetch API (HTTP + JSON, session cookie)
   v
Express server
   |-- express.static(frontend/)      pages, CSS, JS, audio
   |-- /api/auth, /api/users          accounts and sessions
   |-- /api/football                  matches, predictions, comments
   |-- /api/music                     tracks, playlists
   |-- /api/gaming                    game sessions, game leaderboard
   |-- /api/leaderboard               overall ranking
   |-- /api/admin                     match results (admin only)
   v
SQLite (file on a persistent disk)
```

The browser never talks to the database.

## Decisions
| Decision | Choice | Reason |
|---|---|---|
| Frontend | HTML, CSS, vanilla JS | Learn what the browser does; no framework dependency |
| Backend | Node.js + Express | Server-side JavaScript, simple HTTP model |
| Database | SQLite, plain SQL | Easy setup; learn keys, joins, constraints |
| Authentication | Server-side sessions + HTTP-only cookie | One approach, taught properly; no JWT |
| Password hashing | bcrypt or argon2 | Never write your own |
| Hosting | One Express app on a host with a persistent disk | Same-origin cookies, no CORS; SQLite file survives redeploys |
| Response format | `{ "success": true, "data": ... }` / `{ "success": false, "message": ... }` | Consistent for the frontend |

## Layers (as the project grows)
`routes` (URL → handler) → `controllers` (read request, send response) → `services` (business rules, e.g. prediction settlement) → `database` (SQL). Start with fewer files and split when a file becomes hard to read.

## Security measures
Backend validation, parameterised queries, ownership checks, `SameSite=Lax` and `HttpOnly` cookies, `Secure` in production, request-size limits, rate limiting on login and score submission, plausibility checks on game scores.

## Known limitations
- Game scores come from the browser, so a determined user could forge one; the server only enforces plausibility limits.
- SQLite supports one writer at a time, which is fine for this project's scale.
