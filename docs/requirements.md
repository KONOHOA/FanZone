# FanZone — Requirements

Starter document derived from the project blueprint. The team should review and rewrite it in its own words.

## Goal
A small web app where users follow football fixtures and predict results, play royalty-free music and manage playlists, play a 2D drifting game, and compete on a shared leaderboard.

## Out of scope (MVP)
Live video streaming, a commercial music service, multiplayer, friends, notifications, achievements.

## User stories

### Platform
- As a visitor, I can register with a username, email and password.
- As a user, I can log in, log out and view my profile.
- As a user, I can navigate between Football, Music and Drift Arena.
- As a user, I can see the leaderboard and my position on it.

### Football Centre
- As a user, I can see upcoming fixtures and completed results.
- As a user, I can open a match to see its details.
- As a user, I can submit one prediction per match, until kickoff.
- As a user, I can see my predictions and the points I earned.
- (If time allows) As a user, I can comment on a match.

### Music Lounge
- As a user, I can browse tracks and play, pause, seek and change the volume.
- As a user, I can create, view and delete playlists.
- As a user, I can add and remove tracks in my own playlists.

### Drift Arena
- As a player, I can drive a car on a top-down track with the keyboard.
- As a player, I get a score based on my drifting, shown at the end of a run.
- As a logged-in player, my score is submitted and can appear on the leaderboard.

## Business rules
1. One prediction per user per match; predictions lock at kickoff.
2. Match results are entered by an admin (endpoint or script) or come from seed data.
3. Points are stored as transactions; the same event can never award points twice.
4. Users can only read and modify their own predictions and playlists.
5. The server validates every request and every submitted game score.

## Non-functional requirements
- Passwords hashed with bcrypt or argon2; secrets in environment variables.
- Parameterised SQL only.
- Responsive layout that works on a phone.
- Audio only from royalty-free or permitted sources.

## Acceptance (definition of success)
The nine criteria in section 18 of the blueprint.
