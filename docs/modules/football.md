# Football Centre — module guide

For the **Football module owner** and any AI assistant helping them.

## Rules for AI assistants (read first)
This is a **learning project for beginners**. The student must understand every line they commit.
- Explain what code does in plain language before or after giving it. Use small steps, one concept at a time.
- Use **plain JavaScript** (no TypeScript, no React, no ORM). Frontend: HTML, CSS, vanilla JS, `fetch`. Backend: Node.js + Express + SQLite with plain SQL.
- Always use **parameterised SQL** (`?` placeholders), never string concatenation.
- Validate every input **on the backend**, even if the frontend already checks it.
- Stay inside the MVP below. Do not add features, libraries or abstractions that are not requested.
- Don't write the whole module at once. Follow the task order below and let the student run and test after each step.
- Never put secrets in frontend code or Git. Never return `password_hash`.
- Related docs: `docs/requirements.md`, `docs/architecture.md`, `docs/database-design.md`, `docs/api-endpoints.md`. If this guide and those docs disagree, ask the student and the team.

## Goal
Users browse fixtures and results, open a match, and submit **one prediction per match** before kickoff. Correct predictions earn points.

## Out of scope
Live video, real-time scores, a paid football data API (start with seeded sample data), comments (only if time allows at the end).

## What you will learn
DOM manipulation, forms, `fetch` and `async`/`await`, HTTP methods and status codes, SQL joins, constraints, business rules.

## Files you own
```text
frontend/pages/football.html
frontend/js/football.js
frontend/css/            (module styles, keep the shared look)
backend/src/routes/football.routes.js
backend/src/controllers/football.controller.js   (add when routes get long)
backend/src/services/prediction.service.js        (settlement logic)
backend/src/database/seed-matches.sql              (sample matches)
```
Shared files (`api.js`, `auth.js`, `app.js`, `schema.sql`) are owned by others: ask before changing them, and open a pull request.

## Database (tables you use)
`matches`, `predictions`, `comments` (optional), `point_transactions`. Schema is in `docs/database-design.md`. Key constraints:
- `UNIQUE (user_id, match_id)` on `predictions` — one prediction per match.
- `UNIQUE (user_id, reason, reference_id)` on `point_transactions` — no double awards.

## API endpoints
| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| GET | /api/football/matches | no | List matches (`?status=scheduled` or `finished`) |
| GET | /api/football/matches/:id | no | Match details |
| POST | /api/football/predictions | yes | Submit a prediction |
| GET | /api/football/predictions/me | yes | My predictions |
| POST | /api/admin/matches/:id/result | admin | Enter final score, settle predictions |

Response format: `{ "success": true, "data": ... }` or `{ "success": false, "message": "..." }`.

## Business rules
1. One prediction per user per match (database enforces it; API returns **409** on a duplicate).
2. The backend rejects predictions once `kickoff_at` has passed (**403**), whatever the frontend shows.
3. Scores must be whole numbers ≥ 0 (**400** otherwise).
4. The user comes from the session, never from the request body.
5. **Settlement:** when a match is marked `finished`, one function checks each prediction and inserts a `point_transactions` row (`reason = 'prediction_correct'`, `reference_id = prediction id`).
   Suggested default (the team may change it): exact score = 20 points, correct outcome only (home win / draw / away win) = 5 points. Running settlement twice must not award points twice.

## Tasks, in order
Each task ends with something the student can run and show.

1. **Static page.** Build `football.html` with hard-coded fixture cards and a result list. *Done when:* it looks right on a phone and a laptop.
2. **Render from an array.** Put sample matches in a JS array and render them with a function (`createElement` or template strings). *Done when:* adding a match to the array adds a card.
3. **Load from JSON.** Fetch a local JSON file with `async`/`await`; show loading, error and empty states.
4. **Backend list endpoints.** `GET /matches` and `GET /matches/:id` returning seeded data. Test with Postman or Bruno. Return 404 for an unknown id.
5. **Connect frontend to API.** Replace the JSON file with `fetch('/api/football/matches')`.
6. **Match details view.** Click a match to see details.
7. **Prediction form.** Two number inputs and a submit button; frontend checks are for user-friendliness only.
8. **Prediction endpoint.** `POST /predictions` with validation, kickoff check and duplicate handling. Show clear error messages in the page.
9. **My predictions.** `GET /predictions/me` with a join to `matches` (show teams, my guess, the result, points earned).
10. **Settlement.** Write `settleMatch(matchId)` as a small function, test it with known inputs, then call it from the admin endpoint.
11. **Tests.** See below.
12. *(Only if time allows)* comments.

## Tests to write
- Prediction rejected after kickoff.
- Duplicate prediction rejected (409).
- Negative or non-numeric scores rejected (400).
- Logged-out user cannot predict (401).
- `settleMatch`: exact score, correct outcome, wrong guess, and running it twice.
Use the Node built-in test runner (`node --test`) for the settlement function first; it needs no setup.

## Common mistakes
- Trusting `userId` sent from the browser.
- Comparing kickoff times as strings in different formats; store ISO 8601 UTC and compare as dates.
- Forgetting loading and error states.
- Building SQL with template strings (SQL injection).
- Mixing route handling and business logic in one huge function.

## Definition of done
- Fixtures and results display from the database.
- A logged-in user can predict once per match before kickoff and sees their predictions.
- Settlement awards points exactly once.
- Tests above pass; the student can explain the whole flow from button click to database row.

## Questions the student should be able to answer
What happens when I click "Submit prediction"? What status code does a duplicate return and why? Why does the backend check kickoff again? What does the `UNIQUE` constraint do? How do `predictions` and `matches` connect?
