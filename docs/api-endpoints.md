# FanZone — API endpoints

Base path `/api`. All bodies are JSON. Authentication uses a session cookie set by login.

Success: `{ "success": true, "data": ... }`
Error: `{ "success": false, "message": "..." }`

Never return `password_hash` or other secrets. Status codes: 200 OK, 201 Created, 400 invalid input, 401 not logged in, 403 not allowed, 404 not found, 409 conflict (duplicate), 429 too many requests.

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | /auth/register | no | Register |
| POST | /auth/login | no | Log in (sets cookie) |
| POST | /auth/logout | yes | Log out |
| GET | /users/me | yes | Current user |
| GET | /users/me/points | yes | Points total and history |
| GET | /football/matches | no | List matches (`?status=scheduled\|finished`) |
| GET | /football/matches/:id | no | Match details |
| POST | /football/predictions | yes | Submit a prediction (before kickoff, one per match) |
| GET | /football/predictions/me | yes | My predictions |
| GET | /football/matches/:id/comments | no | List comments (optional) |
| POST | /football/matches/:id/comments | yes | Add a comment (optional) |
| GET | /music/tracks | no | List tracks |
| GET | /music/playlists | yes | My playlists |
| POST | /music/playlists | yes | Create a playlist |
| GET | /music/playlists/:id | yes | One of my playlists with tracks |
| DELETE | /music/playlists/:id | yes | Delete my playlist |
| POST | /music/playlists/:id/tracks | yes | Add a track |
| DELETE | /music/playlists/:id/tracks/:trackId | yes | Remove a track |
| POST | /gaming/sessions | yes | Submit a game session |
| GET | /gaming/leaderboard | no | Top game scores |
| GET | /leaderboard | no | Overall ranking by total points |
| POST | /admin/matches/:id/result | admin | Enter final score and settle predictions |

## Details to complete (one per endpoint)
For each endpoint the owner adds: request body, validation rules, example response, error cases. Example for the first one:

### POST /auth/register
Request: `{ "username": "fan123", "email": "fan@example.com", "password": "..." }`
Validation: username 3–20 chars, unique; valid email, unique; password at least 8 characters.
201: `{ "success": true, "data": { "id": 12, "username": "fan123" } }`
400: missing or invalid field. 409: username or email already used.

### POST /football/predictions
Request: `{ "matchId": 5, "predictedHomeScore": 2, "predictedAwayScore": 1 }`
Rules: match exists and `kickoff_at` is in the future; scores are integers ≥ 0; one prediction per user per match.
201 on success; 400 invalid; 403 after kickoff; 409 duplicate.

### POST /gaming/sessions
Request: `{ "score": 1840, "durationSeconds": 62 }`
Rules: integers, score ≥ 0, duration > 0, score ≤ plausible maximum for the duration; rate-limited per user.
