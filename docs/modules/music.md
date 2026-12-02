# Music Lounge — module guide

For the **Music module owner** and any AI assistant helping them.

## Rules for AI assistants (read first)
This is a **learning project for beginners**. The student must understand every line they commit.
- Explain what code does in plain language. Use small steps, one concept at a time.
- Use **plain JavaScript** (no TypeScript, no React, no ORM). Frontend: HTML, CSS, vanilla JS, `fetch`, the browser `Audio` API. Backend: Node.js + Express + SQLite with plain SQL.
- Always use **parameterised SQL** (`?` placeholders).
- Validate every input **on the backend**. Check that a playlist belongs to the logged-in user on every playlist request.
- Stay inside the MVP below: no recommendations, subscriptions, downloads, uploads or big catalogue.
- Only use audio that is **royalty-free or that the team has permission to use**. Record the licence for each track. Never download copyrighted songs.
- Follow the task order; let the student run and test after each step.
- Never put secrets in frontend code or Git. Never return `password_hash`.
- Related docs: `docs/requirements.md`, `docs/architecture.md`, `docs/database-design.md`, `docs/api-endpoints.md`. If this guide and those docs disagree, ask the student and the team.

## Goal
Users browse a small catalogue, play audio, and organise tracks into personal playlists.

## What you will learn
Browser audio, events, arrays, DOM updates, `fetch`, many-to-many relationships in SQL, authorisation (who owns what).

## Files you own
```text
frontend/pages/music.html
frontend/js/music.js
frontend/assets/audio/                      (permitted audio files only)
backend/src/routes/music.routes.js
backend/src/controllers/music.controller.js  (add when routes get long)
backend/src/database/seed-tracks.sql
```
Shared files (`api.js`, `auth.js`, `app.js`, `schema.sql`) belong to others: ask first and use a pull request.

## Database (tables you use)
`tracks`, `playlists`, `playlist_tracks`. See `docs/database-design.md`. Key points:
- `playlist_tracks` is the **join table** for the many-to-many relationship between playlists and tracks.
- `UNIQUE (playlist_id, track_id)` stops the same track being added twice.
- Deleting a playlist deletes its `playlist_tracks` rows (`ON DELETE CASCADE`; SQLite needs `PRAGMA foreign_keys = ON`).

## API endpoints
| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| GET | /api/music/tracks | no | List tracks |
| GET | /api/music/playlists | yes | My playlists |
| POST | /api/music/playlists | yes | Create a playlist (`{ "name": "Gym" }`) |
| GET | /api/music/playlists/:id | yes | One of my playlists, with tracks in order |
| DELETE | /api/music/playlists/:id | yes | Delete my playlist |
| POST | /api/music/playlists/:id/tracks | yes | Add a track (`{ "trackId": 3 }`) |
| DELETE | /api/music/playlists/:id/tracks/:trackId | yes | Remove a track |

Response format: `{ "success": true, "data": ... }` or `{ "success": false, "message": "..." }`.

## Business rules
1. Playlists are private. Accessing someone else's playlist returns **404** (or 403); never their data.
2. The playlist owner comes from the session, never from the request body.
3. Playlist name: required, trimmed, 1–50 characters.
4. Adding a track that does not exist returns **404**; adding it twice returns **409**.
5. New tracks go to the end of the playlist (`position = highest + 1`).

## Tasks, in order
1. **Static page.** Catalogue list and a player bar in HTML/CSS with hard-coded tracks.
2. **Play and pause.** Create one `Audio` object, play/pause button, show which track is playing.
3. **Seek and volume.** `<input type="range">` for progress (update on the `timeupdate` event, jump on `input`) and volume. Show the time as `m:ss`. Handle the `ended` event.
4. **Render from an array.** Put tracks in a JS array and build the list with a function.
5. **Backend: tracks.** Create `tracks` and seed 5–8 permitted tracks (record title, artist and licence). `GET /tracks`.
6. **Connect to API.** Load the catalogue with `fetch`; add loading, error and empty states.
7. **Playlists backend.** Create, list, get one, delete. Test with Postman or Bruno, including trying to read another user's playlist.
8. **Playlists frontend.** Create form, list, view a playlist.
9. **Add/remove tracks.** Add backend endpoints, then "Add to playlist" and "Remove" buttons.
10. **Play a playlist.** Next track on `ended`.
11. **Tests.** See below.

## Tests to write
- Creating a playlist without a name fails (400).
- User B cannot read, change or delete user A's playlist.
- Adding the same track twice fails (409).
- Removing a track updates the playlist.
- Manual browser test: play, pause, seek, volume, track ends.

## Common mistakes
- Creating a new `Audio` object on every click, so several tracks play at once.
- Forgetting autoplay restrictions: audio only starts after a user click.
- Forgetting to check playlist ownership on `/:id/tracks` routes, not only on `/:id`.
- Committing large or copyrighted audio files. Keep files small and licensed.
- Using the playlist's `id` from the URL without checking it is a number.

## Definition of done
- Catalogue loads from the database; play, pause, seek, volume work.
- A logged-in user can create playlists, add and remove tracks, view and delete playlists.
- No user can touch another user's playlist.
- Tests pass; the student can explain the whole flow and the join table.

## Questions the student should be able to answer
Why do we need `playlist_tracks`? How does the browser play audio? How does the server know whose playlist this is? What happens when a user clicks "Add to playlist"? What does a 404 vs 403 tell the client?
