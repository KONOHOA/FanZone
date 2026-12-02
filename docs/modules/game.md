# Drift Arena — module guide

For the **Game module owner** and any AI assistant helping them.

## Rules for AI assistants (read first)
This is a **learning project for beginners**. The student must understand every line they commit.
- Explain what code does in plain language. Use small steps, one concept at a time.
- Use **plain JavaScript** and the **HTML Canvas 2D API**. No game engines, no libraries, no TypeScript.
- Keep the physics **simple**. The goal is a playable game loop, not a realistic simulation.
- Stay inside the MVP below: single-player, 2D, top-down, no multiplayer, no sound requirement, no level editor.
- The game must work **without a backend** first. Only add score submission at the end.
- Backend work (the `/api/gaming` routes) uses Express + SQLite with parameterised SQL. Validate everything on the server.
- Follow the task order; let the student run the game after each step.
- Related docs: `docs/requirements.md`, `docs/architecture.md`, `docs/database-design.md`, `docs/api-endpoints.md`. If this guide and those docs disagree, ask the student and the team.

## Goal
A top-down 2D car the player steers with the keyboard, with a simple drift mechanic and a score. At the end of a run the score is shown, and for logged-in users it is submitted to the leaderboard.

## What you will learn
Functions, the animation loop, Canvas drawing, keyboard events, coordinates and angles, basic game logic, simple collision, and submitting data to an API.

## Files you own
```text
frontend/pages/game.html
frontend/js/game.js            (split into modules as it grows: input.js, car.js, track.js, score.js)
backend/src/routes/gaming.routes.js
backend/src/controllers/gaming.controller.js   (add later)
```
Shared files (`api.js`, `auth.js`, `app.js`, `schema.sql`) belong to others: ask first and use a pull request.

## Database (tables you use)
`game_sessions` (`user_id`, `score`, `duration_seconds`, `created_at`). The leaderboard reads from it. Points for the overall leaderboard use `point_transactions`; ask the team how many points a run earns.

## API endpoints
| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | /api/gaming/sessions | yes | Submit a run: `{ "score": 1840, "durationSeconds": 62 }` |
| GET | /api/gaming/leaderboard | no | Top scores with usernames |

Response format: `{ "success": true, "data": ... }` or `{ "success": false, "message": "..." }`.

## Core concepts (in plain words)
- **Game loop:** a function that runs about 60 times per second using `requestAnimationFrame`. Each frame: *update* the state, then *draw* it.
- **State:** an object like `{ x, y, angle, speed }`. Update the state first; draw second. Don't mix them.
- **Delta time:** how many seconds passed since the last frame. Multiply movement by it so the game runs at the same speed on every computer.
- **Input:** on `keydown` set `keys[e.code] = true`; on `keyup` set it `false`. The loop reads `keys`; it doesn't react in the event handler.
- **Movement:** `x += Math.cos(angle) * speed * dt`, `y += Math.sin(angle) * speed * dt`.
- **Simple drift:** keep a separate *velocity direction* from the car's *facing angle*. When the car turns fast at speed, the velocity direction lags behind the facing angle. The angle between them is the **drift angle**.
- **Score idea:** every frame the drift angle is above a threshold and speed is above a minimum, add points × dt; a combo multiplier grows while drifting and resets after hitting a wall or stopping.

## Tasks, in order
1. **Canvas.** Draw a track background and a rectangle car at a fixed position. *Done when:* it shows on screen.
2. **Game loop.** `requestAnimationFrame` with delta time; make the car move in a straight line.
3. **Keyboard input.** Arrow keys or WASD: accelerate, brake, steer. Add friction so the car slows down.
4. **Track limits.** Keep the car on the canvas; then add walls or an off-track area that slows the car (circle/rectangle checks).
5. **Drift mechanic.** Separate facing angle and velocity direction; calculate the drift angle; show it on screen while testing.
6. **Score.** Put scoring in its own function `calculateScore(...)` that takes plain numbers and returns a number. Show score and timer on screen.
7. **Run structure.** Start, a fixed run length (e.g. 60 s) or laps, then a "Run finished" screen with the final score and a restart button.
8. **Polish (optional).** Skid marks, colours, simple sound.
9. **Backend: submit score.** `POST /api/gaming/sessions` with validation (below), then call it with `fetch` when the run ends if the user is logged in. Show success or error.
10. **Leaderboard.** `GET /api/gaming/leaderboard` (join `users`), shown on the game page.
11. **Tests.** See below.

## Server-side validation (never trust the browser)
- `score` and `durationSeconds` must be whole numbers; `score ≥ 0`; `durationSeconds > 0`.
- Reject a score above a maximum plausible value for the duration, e.g. `score <= durationSeconds * MAX_SCORE_PER_SECOND`. Work out `MAX_SCORE_PER_SECOND` by playing perfectly and adding a margin.
- The user comes from the session, never from the request body.
- Limit how often one user can submit (rate limiting).
- A determined cheater could still forge a plausible score. Write this down as a known limitation.

## Tests to write
- `calculateScore` with known inputs gives known outputs (no drifting = 0, drifting for 2 seconds = expected value, combo resets).
- API rejects negative, non-numeric and implausibly large scores (400).
- API rejects a logged-out user (401).
- Leaderboard returns scores highest first.
- Manual: the game runs at the same speed at 60 Hz and 144 Hz displays (delta time).

## Common mistakes
- Moving things inside event handlers instead of the loop.
- Forgetting delta time, so the game is faster on faster monitors.
- Mixing drawing and updating code in one big function.
- Using degrees where `Math.sin`/`Math.cos` expect radians.
- Starting with a complicated track. Begin with an empty rectangle.
- Sending the user id or the points to award from the browser.

## Definition of done
- The car steers, accelerates and drifts on a track; there is a score and a final screen.
- Logged-in runs are validated and stored; the leaderboard displays them.
- `calculateScore` has tests; the student can explain the loop, the drift mechanic and why scores are validated on the server.

## Questions the student should be able to answer
What is a game loop? Why do we use delta time? What is the difference between update and draw? How is drift detected? Why can't the server fully trust the score?
