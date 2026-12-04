# Football Centre — delivery plan (Design A: Matchday)

For the **Football module lead** and their AI assistant. Read this together with [football.md](football.md) (rules, endpoints, business rules) and `docs/database-design.md`. This file says **what to build, in what order, when, and how to know it is done**. The visual design is **Direction A · Matchday** (dark, lime accent), screen "A · Matchday · Football" on the design canvas.

## 1. Scope in one paragraph
Users see upcoming fixtures and results, enter a predicted score for a match before kickoff, and see their predictions and the points earned. An admin enters final scores, and the server awards points exactly once. Comments are optional and come last.

## 2. UI spec (from Design A)

### Tokens (put in `frontend/css/styles.css` as CSS variables; Student 5 owns the shared file)
| Token | Value | Use |
|---|---|---|
| `--bg` | `#0B0F0C` | page |
| `--surface` | `#151B17` | rows, cards |
| `--surface-2` | `#1E2620` | table headers, highlighted row |
| `--border` | `#2A342D` | 1px dividers |
| `--text` | `#F2F5F0` | main text |
| `--muted` | `#A3AEA5` | secondary text |
| `--accent` | `#C6F432` | buttons, points, active tab |
| `--alert` | `#FF5A3C` | errors, live |
| Fonts | Barlow Condensed 700/800 (headings, numbers), Inter 400–600 (body) | |
| Radius | 4px | everything |

### Screen layout (≥ 1000 px)
```text
[ shared header: logo | Home Football Music Drift | 1,240 PTS  SA ]
01 · FOOTBALL CENTRE                         [Upcoming][Results][My predictions]
CALL THE SCORE
+-------------------------------------------+  +---------------------------+
| SAT 15:00  Northbridge [0]-[0] Harbor [Lock in] |  | Points from predictions 140 |
| SAT 17:30  Eastvale    [2]-[1] Riverside [Locked]|  | Latest results           |
| SUN 14:00  Kingsmoor   [0]-[0] Westfield [Lock in]|  |  Riverside 2–1 … +20     |
| SUN 16:30  Oakhill     [0]-[0] St. Marlow [Lock in]|  | rules note               |
+-------------------------------------------+  +---------------------------+
```
On a phone the two columns stack, each fixture row wraps (time, teams and inputs, then button), and all buttons are at least 44 px tall.

### Components to build (one small JS function each)
| Function | Input | Output |
|---|---|---|
| `renderFixtureRow(match, myPrediction)` | match + optional prediction | one row (inputs disabled and button "Locked in" if predicted or kicked off) |
| `renderResultItem(prediction)` | prediction with match and points | one result line in the sidebar |
| `renderPointsCard(total, exact, outcome)` | numbers | the lime points card |
| `renderTabs(active)` | tab name | tab bar |
| `renderState(kind)` | `loading`, `empty`, `error` | a message block (every list needs all three) |

### States every list must handle
Loading (skeleton or "Loading fixtures…"), empty ("No upcoming matches"), error with a retry button, logged-out ("Log in to predict" instead of the button), kicked-off ("Predictions closed"), already predicted ("Locked in", inputs disabled), server error message shown under the row (for example 409 or 403).

### Accessibility checklist
Real `<input type="number">` with an `aria-label` such as "Northbridge FC predicted goals", real `<button>`s, visible focus ring in `--accent`, text contrast kept as in the design, results announced with `aria-live="polite"` after a prediction is saved.

## 3. Work plan

Weeks follow the blueprint (section 8). "Needs" lists what you wait for from teammates.

| Week | Goal | Tasks | Needs | Demo at end of week |
|---|---|---|---|---|
| 1 | Static page | Shared header from Student 5; build `football.html` with hard-coded rows and the sidebar in Design A | Student 5: header and `styles.css` tokens | Static page matches the design |
| 2 | Render with JS | Sample matches as a JS array; `renderFixtureRow`; tabs switch between Upcoming and Results; inputs read their values on click | none | Click "Lock in" and see a message in the page |
| 3 | Async data | Move matches to `sample-matches.json`; `fetch` with `async`/`await`; loading, empty and error states | none | Page loads from JSON; breaking the URL shows the error state |
| 4 | Backend routes | Express route `GET /api/football/matches` (+ `?status=`) and `GET /matches/:id` returning hard-coded data in the agreed response format | Student 4: Express app skeleton | Postman/Bruno requests return the right JSON and a 404 |
| 5 | Database | `matches` table and `seed-matches.sql`; routes read from SQLite with parameterised SQL | Student 4: DB connection | Same page, now fed by the database |
| 6 | Auth and predictions | `POST /predictions` with validation, duplicate (409) and kickoff (403) rules; `GET /predictions/me` with a join; logged-out state in the UI | Student 4: login, session middleware (`req.user`) | A logged-in user predicts once; duplicate shows an error |
| 7 | Points | `settleMatch(matchId)` service; admin endpoint `POST /api/admin/matches/:id/result`; sidebar shows real points | Student 4: `point_transactions` table, `is_admin` | Enter a result, see points appear, run it twice, points do not double |
| 8 | Integration | Use the shared `api.js`; match the final header and navigation; fix API mismatches; points feed the overall leaderboard | Student 5; leaderboard endpoint | Full user journey steps 3–4 work end to end |
| 9 | Tests and security | Tests in section 5; check ownership and validation; review a teammate's module | none | Test run output; list of known limitations |
| 10 | Deployment | Seed production matches; verify data survives a redeploy | Student 4 | Football works on the deployed URL |
| 11 | Polish | Phone layout, accessibility checklist, feedback fixes; **optional** comments | none | Release candidate |
| 12 | Presentation | Explain the flow from click to database row | | Final demo |

**If you fall behind:** protect weeks 6–7 (predictions and settlement). Drop in this order: comments, "My predictions" tab styling, the Results tab polish. Never drop the kickoff and duplicate rules.

## 4. Pull requests and Git
One branch per task, small PRs, reviewed by another student before merging to `main`. Suggested sequence:

1. `feature/football-static-page`
2. `feature/football-render-js`
3. `feature/football-fetch-json`
4. `feature/football-matches-api`
5. `feature/football-matches-db`
6. `feature/football-predictions`
7. `feature/football-settlement`
8. `feature/football-integration`
9. `test/football`
10. `feature/football-comments` (optional)

Commit messages: `feat: add fixture row component`, `fix: reject prediction after kickoff`, `test: settlement awards points once`.

Create one GitHub issue per row of the work plan with its acceptance criteria copied from the "Demo" column.

## 5. Tests (required before week 9 ends)
| Level | Test |
|---|---|
| Unit | `settleMatch` outcome logic: exact score, correct outcome, wrong, draw |
| Unit | validation helper: negatives, decimals, text, missing fields |
| API | Prediction after kickoff returns 403; duplicate returns 409; logged out returns 401 |
| API | Running settlement twice leaves points unchanged |
| API | Normal user calling the admin endpoint returns 403 |
| Manual | Phone-width layout; keyboard-only use; error and empty states |
| End to end | Register, log in, predict, admin enters result, points show on profile and leaderboard |

## 6. Contracts with other people
- **Student 4 (backend and database):** session middleware that sets `req.user`; `users.is_admin`; `point_transactions` table with `UNIQUE (user_id, reason, reference_id)`; the response helper for `{ success, data }`.
- **Student 5 (shared frontend):** shared header and nav, `styles.css` tokens, `api.js` with a `get`/`post` helper that handles errors and 401.
- **Music and Game leads:** nothing blocks you. Agree with them how points are shown on the profile and leaderboard.

Agree these in week 2 and write them in `docs/api-endpoints.md`.

## 7. Decisions to make in week 1 (write the answer in the issue)
1. Points rule: exact score 20, correct outcome 5 (default in the guide). Change it?
2. Timezone: store kickoff as UTC ISO 8601 and show in the user's local time.
3. Who is the admin account, and how is it created (seed script)?
4. How many sample matches (suggest 8: 4 upcoming, 4 finished)?
5. Do we want comments at all?

## 8. Risks
| Risk | Mitigation |
|---|---|
| Waiting for auth | Build with a fake `req.user` (test user id 1) until login lands; remove it before merging week 6 |
| Time comparison bugs | One helper `isBeforeKickoff(match, now)` with unit tests |
| Double points | Database `UNIQUE` constraint plus a test |
| Design drift | Use the CSS variables, never hard-coded colours |
| Large PRs | Maximum one task per PR |

## 9. Definition of done
- Fixtures and results come from the database and match Design A on laptop and phone.
- A logged-in user can predict once per match until kickoff and sees their predictions and points.
- Admin can enter a result, and each correct prediction earns points exactly once.
- Tests in section 5 pass; known limitations are written down.
- The lead can explain the full path from clicking "Lock in" to the database row, and one other module of their choice.

## 10. First steps for this week
1. Create the issues from section 3 and the decisions list from section 7.
2. Copy the Design A tokens into `styles.css` with Student 5.
3. Build `football.html` as a static page (week 1 task) on `feature/football-static-page`.
4. Open the pull request and ask a teammate to review it.
