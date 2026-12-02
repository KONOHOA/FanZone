# FanZone --- Collaborative JavaScript Project Blueprint

**Project type:** Beginner-friendly, full-stack web application\
**Team size:** 4--5 students\
**Starting level:** Beginners learning JavaScript\
**Suggested duration:** 10--12 weeks\
**Primary objective:** Learn practical software engineering by planning,
building, testing, integrating and deploying one product.

------------------------------------------------------------------------

## 1. Project overview

### Product name

**FanZone --- Your football. Your music. Your arena.**

### Product vision

FanZone is a small entertainment and community platform where users can:

-   Follow football fixtures and results.
-   Make predictions about match outcomes.
-   Browse and play a small collection of royalty-free audio tracks.
-   Create personal playlists.
-   Play a simple 2D drifting game.
-   Earn points and appear on a shared leaderboard.

The three original student ideas fit into one product:

  Original idea            FanZone module
  ------------------------ -----------------
  Football streaming app   Football Centre
  Music app                Music Lounge
  Car drifting game        Drift Arena

**Important scope decision:** Do not build actual football broadcasting
or a commercial music streaming service. Those introduce licensing,
infrastructure and bandwidth challenges that are outside this learning
project. Use football fixtures/results from a permitted data source or
sample data, and audio that is royalty-free or that the team has
permission to use.

### Why this is a good learning project

The modules are different enough for students to own separate features,
but they share users, accounts, points and a leaderboard. This gives the
team real integration work instead of producing three unrelated
mini-projects.

------------------------------------------------------------------------

## 2. Learning-first technology stack

Use **plain JavaScript**, not TypeScript.

  -----------------------------------------------------------------------
  Area                    Recommended technology  Why
  ----------------------- ----------------------- -----------------------
  Structure               HTML5                   Page structure and
                                                  forms

  Styling                 CSS3                    Layout, responsive
                                                  design and visual
                                                  presentation

  Frontend logic          Vanilla JavaScript      DOM, events, state and
                                                  browser APIs

  Backend                 Node.js + Express       Learn server-side
                                                  JavaScript and HTTP

  Database, first stage   SQLite                  Simple setup and
                                                  relational database
                                                  fundamentals

  Database, later stage   PostgreSQL (optional)   Learn a
                                                  production-style
                                                  relational database

  Database access         SQL first               Understand queries,
                                                  joins, keys and
                                                  constraints

  Game                    HTML Canvas +           Learn animation loops,
                          JavaScript              input and basic
                                                  collision

  Frontend/backend        Fetch API               HTTP requests and JSON
  communication                                   

  Version control         Git + GitHub            Team collaboration

  Testing                 Node.js built-in test   Introduce testing
                          runner; manual browser  without too much setup
                          testing initially       

  API documentation       README and endpoint     Document how the
                          table initially;        frontend uses the
                          Swagger later if ready  backend

  Deployment              A Node host with a      Publish one Express app
                          persistent disk (for    that serves the API and
                          SQLite)                 the frontend
  -----------------------------------------------------------------------

### Recommended learning progression

Do not introduce every tool in the first week.

1.  HTML and CSS fundamentals.
2.  JavaScript fundamentals.
3.  DOM manipulation and browser events.
4.  Arrays, objects, functions and modules.
5.  Fetch API, promises and `async`/`await`.
6.  Node.js and Express.
7.  HTTP methods, routes, status codes and JSON.
8.  SQL and relational database concepts.
9.  Frontend/backend integration.
10. Testing, security basics and deployment.

### When to introduce React

React is **not required** for the first version. Build the first MVP
with HTML, CSS and Vanilla JavaScript so students understand what the
browser is doing.

If the team becomes comfortable with JavaScript and finishes the MVP, a
later iteration can rebuild selected interface components with React. Do
not make learning React a dependency for completing FanZone.

### Why SQLite first?

SQLite keeps the first backend/database setup manageable. Students can
learn tables, primary keys, foreign keys, `SELECT`, `INSERT`, `UPDATE`,
`DELETE`, joins and constraints without spending too much time
configuring a database server.

Move to PostgreSQL only after the team understands those fundamentals.
The project should not become a database-migration exercise before
students can build a basic API.

------------------------------------------------------------------------

## 3. Product modules and MVP requirements

The MVP is the smallest version that demonstrates the product's central
idea. Features below are deliberately limited.

### Module A --- Football Centre

**Goal:** Let users browse matches and make predictions.

MVP features:

-   Display a list of upcoming fixtures.
-   Display completed match results.
-   View match details.
-   Submit one prediction per user per match.
-   Display a user's predictions.
-   Display comments on a match (if time allows).

Use seeded/sample match data at first. Later, the team can connect a
football data provider, provided its terms and free-tier limits permit
the intended use.

Do not implement live video streaming.

### Module B --- Music Lounge

**Goal:** Let users browse audio and organise a small personal
collection.

MVP features:

-   Display a catalogue of permitted audio tracks.
-   Play and pause a track.
-   Seek through a track and adjust volume.
-   Create a playlist.
-   Add and remove tracks from a playlist.
-   View a user's playlists.

Use a small set of royalty-free tracks or audio files the team has
permission to distribute. The first version does not need
recommendations, subscriptions, downloads or a huge music catalogue.

### Module C --- Drift Arena

**Goal:** Build a small playable browser game.

MVP features:

-   Display a top-down 2D track.
-   Move a car using keyboard controls.
-   Implement basic steering and acceleration.
-   Add a simple drifting mechanic or drift-zone challenge.
-   Calculate a basic score.
-   Display the final score after a run.

Use HTML Canvas and plain JavaScript. Keep the physics simple. The first
objective is a playable game loop, not realistic vehicle simulation or
multiplayer racing.

The game can initially work without an account. Later, completed scores
can be submitted to the backend for the leaderboard.

### Module D --- Shared platform

**Goal:** Make the three modules feel like one product.

MVP features:

-   Register and log in.
-   View a basic user profile.
-   Navigate between Football, Music and Drift Arena.
-   Save user-specific predictions and playlists.
-   Submit game scores.
-   Display a shared leaderboard.

Achievements, notifications, friend systems and social feeds are later
enhancements, not MVP requirements.

------------------------------------------------------------------------

## 4. Example user journey

A successful MVP should support this journey:

1.  A visitor opens FanZone and creates an account.
2.  They log in and view their dashboard.
3.  They open Football Centre and browse upcoming fixtures.
4.  They submit a prediction for a match.
5.  They open Music Lounge and play a permitted track.
6.  They create a playlist and add a few tracks.
7.  They open Drift Arena and complete a game session.
8.  Their score is submitted to the backend.
9.  They open the leaderboard and see their position.

The modules are separate features, but they share one identity and one
application.

------------------------------------------------------------------------

## 5. Suggested architecture

Start with a **simple monolithic application**. Do not use
microservices.

``` text
fanzone/
│
├── frontend/
│   ├── index.html
│   ├── pages/
│   │   ├── football.html
│   │   ├── music.html
│   │   ├── game.html
│   │   └── profile.html
│   ├── css/
│   │   ├── styles.css
│   │   └── responsive.css
│   ├── js/
│   │   ├── main.js
│   │   ├── api.js
│   │   ├── auth.js
│   │   ├── football.js
│   │   ├── music.js
│   │   └── game.js
│   └── assets/
│       ├── images/
│       └── audio/
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── users.routes.js
│   │   │   ├── football.routes.js
│   │   │   ├── music.routes.js
│   │   │   ├── gaming.routes.js
│   │   │   └── leaderboard.routes.js
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── database/
│   │   │   ├── connection.js
│   │   │   └── schema.sql
│   │   └── app.js
│   └── package.json
│
├── docs/
│   ├── requirements.md
│   ├── architecture.md
│   ├── database-design.md
│   └── api-endpoints.md
│
├── .gitignore
└── README.md
```

In this layout the Express app serves the `frontend/` folder as static
files and exposes the API under `/api`, so the browser talks to a single
origin. This keeps cookie-based authentication simple (no CORS setup).

This is a suggested structure, not something to copy before
understanding it. Begin with fewer files and introduce folders as the
application grows.

### How the parts communicate

``` text
Browser
  |
  | HTML, CSS and JavaScript
  |
  | Fetch API (HTTP + JSON)
  v
Node.js + Express server
  |
  | Routes and application logic
  v
SQLite database
```

The browser must not connect directly to the database. It sends HTTP
requests to the backend. The backend validates the request, performs the
required operation and returns a response.

### Important architectural principles

-   Keep frontend code separate from backend code.
-   Keep route handling separate from business logic as the project
    grows.
-   Validate incoming data on the backend.
-   Do not trust values just because they came from the team's own
    frontend.
-   Keep secrets and database credentials out of frontend JavaScript and
    Git.
-   Use environment variables for configuration.
-   Avoid adding abstractions before students understand the simpler
    version.

------------------------------------------------------------------------

## 6. Initial database design

Start by drawing an entity relationship diagram (ERD) together. The
following tables are a starting point, not a requirement to create all
of them on day one.

  -----------------------------------------------------------------------
  Table                               Example columns
  ----------------------------------- -----------------------------------
  `users`                             `id`, `username`, `email`,
                                      `password_hash`, `created_at`

  `matches`                           `id`, `home_team`, `away_team`,
                                      `kickoff_at`, `status`,
                                      `home_score`, `away_score`

  `predictions`                       `id`, `user_id`, `match_id`,
                                      `predicted_home_score`,
                                      `predicted_away_score`

  `comments`                          `id`, `user_id`, `match_id`,
                                      `body`, `created_at`

  `tracks`                            `id`, `title`, `artist`,
                                      `audio_path`, `genre`

  `playlists`                         `id`, `user_id`, `name`,
                                      `created_at`

  `playlist_tracks`                   `id`, `playlist_id`, `track_id`,
                                      `position`

  `game_sessions`                     `id`, `user_id`, `score`,
                                      `duration_seconds`, `created_at`

  `point_transactions`                `id`, `user_id`, `points`,
                                      `reason`, `reference_id`,
                                      `created_at`
  -----------------------------------------------------------------------

### Relationships to understand

-   One user can create many predictions.
-   One match can have many predictions.
-   One user can create many playlists.
-   One playlist can contain many tracks.
-   A track can appear in many playlists.
-   One user can have many game sessions.
-   One user can have many point transactions.

### Database concepts students should practise

-   Primary keys and foreign keys.
-   One-to-many relationships.
-   Many-to-many relationships.
-   `NOT NULL`, `UNIQUE` and other constraints.
-   Basic `SELECT`, `INSERT`, `UPDATE` and `DELETE`.
-   Joins.
-   Indexes (after they understand basic queries).

### A useful shared feature: points

If points are included, store each award as a transaction instead of
only keeping a number on the user record.

For example:

  Activity                                Example points
  ----------------------------- ------------------------
  Correct football prediction                         20
  Complete a game challenge       Based on the challenge

Weekly challenges (worth 50 points) are a later enhancement, listed in
section 15, not part of the MVP.

### Prediction and settlement rules (MVP)

Agree on these before building the football module:

-   **One prediction per user per match.** Enforce it in the database
    with `UNIQUE (user_id, match_id)` and handle the error in the API.
-   **Predictions lock at kickoff.** The backend rejects a new or edited
    prediction once `kickoff_at` has passed, no matter what the frontend
    shows.
-   **Who enters results?** For the MVP, results come from the seed data
    or from an admin-only endpoint/script
    (`POST /api/admin/matches/:id/result`). A real data provider is a
    later enhancement.
-   **Settlement.** When a match becomes `finished`, one function
    compares every prediction with the final score and inserts a
    `point_transactions` row (reason `prediction_correct`,
    `reference_id` = prediction id) for each correct one. Define
    "correct" up front: exact score, or just the correct outcome
    (home win/draw/away win), and document the points for each.
-   **Idempotency.** Add `UNIQUE (user_id, reason, reference_id)` on
    `point_transactions` so re-running settlement cannot award the same
    points twice.

For the first version, keep the scoring rules simple. Prevent duplicate
rewards by ensuring the same event cannot be processed more than once.
The backend, not the browser, should decide whether a reward is valid.

------------------------------------------------------------------------

## 7. Team responsibilities

For a team of five:

### Student 1 --- Football module owner

Responsibilities:

- Build the football fixtures interface.
- Implement match listing and match details.
- Implement prediction forms.
- Build the corresponding backend endpoints with support from the backend owner.
- Test prediction submission and validation.

Learning focus: DOM manipulation, forms, Fetch API, HTTP, SQL
relationships and business rules.

### Student 2 --- Music module owner

Responsibilities:

- Build the music catalogue interface.
- Implement audio playback controls.
- Build playlist creation and management.
- Build the corresponding backend endpoints with support from the backend owner.
- Test playlist operations.

Learning focus: browser audio, events, arrays, DOM updates, Fetch API
and many-to-many database relationships.

### Student 3 --- Game module owner

Responsibilities:

- Draw the game using HTML Canvas.
- Implement keyboard input.
- Implement movement and basic drifting behaviour.
- Calculate a score.
- Submit completed scores to the backend with support from the backend owner.

Learning focus: JavaScript functions, animation loops, Canvas, keyboard
events, coordinate systems and basic game logic.

### Student 4 --- Backend and database owner

Responsibilities:

- Set up Node.js and Express.
- Set up SQLite and database tables.
- Implement registration and login with secure password hashing.
- Create and maintain API endpoints.
- Validate requests and handle errors.
- Help module owners connect their features to the database.

Learning focus: Node.js, Express, HTTP, REST APIs, SQL, authentication
and backend validation.

### Student 5 --- Shared frontend and integration owner

Responsibilities:

- Build the shared navigation and dashboard.
- Establish common layout and styling.
- Help integrate module interfaces.
- Create shared frontend API helper functions.
- Test the complete user journey.
- Coordinate integration issues and documentation.

Learning focus: HTML, CSS, JavaScript modules, Fetch API, responsive
design and integration testing.

### If there are four students

Combine the backend/database and shared frontend/integration
responsibilities. Each module owner should still learn enough backend
fundamentals to understand and contribute to their own feature.

### Avoiding a backend bottleneck

Student 4 sits on the critical path for every module. To reduce that
risk, each module owner writes the routes and SQL for their own feature
(pairing with Student 4 in review), while Student 4 owns the shared
foundations: app setup, database connection, authentication, error
handling and the response format. Rotate the pairing every couple of
weeks.

### Important team rule

These are ownership areas, not silos. Every student should understand
the overall application and contribute to code reviews, testing and
integration. Where practical, rotate small tasks so that nobody becomes
permanently limited to one part of the stack.

------------------------------------------------------------------------

## 8. Development roadmap

For beginners, I recommend **10--12 weeks**, rather than expecting a
polished full-stack application in eight weeks. The schedule can be
adjusted to the number of teaching sessions per week.

### Phase 1 --- Foundations (Weeks 1--2)

**Week 1: Product and web foundations**

- Introduce the FanZone problem and target users.
- Review HTML structure and CSS basics.
- Practise JavaScript variables, data types, conditions and loops.
- Practise functions, arrays and objects.
- Create a simple static FanZone page.

Deliverable: A static homepage with navigation and module sections.

**Week 2: Browser JavaScript**

- Learn DOM selection and manipulation.
- Learn events and form handling.
- Practise array methods.
- Introduce JavaScript modules.
- Build simple interactions for the football, music and game pages.
- Introduce Git and GitHub collaboration.

Deliverable: A frontend prototype with working navigation and basic
interactions. No backend is required yet.

### Phase 2 --- JavaScript and backend fundamentals (Weeks 3--4)

**Week 3: Asynchronous JavaScript and APIs**

- Understand JSON.
- Learn promises and `async`/`await`.
- Use `fetch()` to retrieve sample data.
- Understand HTTP requests and responses.
- Practise loading, error and empty states.

Deliverable: Frontend pages that load sample data asynchronously.

**Parallel game track (Weeks 3--6):** the game owner does not depend on
the backend, so they start the Canvas prototype now: a game loop, keyboard
input, a car that moves and turns (Week 3--4), then drift behaviour and a
local score (Week 5--6). The backend is only needed at the end, to submit
the score.

**Week 4: Node.js and Express**

- Understand what Node.js does.
- Set up an Express server.
- Create routes and controllers.
- Understand GET, POST, PATCH and DELETE.
- Return JSON and appropriate HTTP status codes.
- Test endpoints with Postman or Bruno.

Deliverable: A working backend with a few sample API endpoints.

### Phase 3 --- Database and application features (Weeks 5--7)

**Week 5: SQL and database fundamentals**

- Create SQLite database tables.
- Learn primary and foreign keys.
- Insert and retrieve records.
- Practise joins.
- Connect Express to SQLite.
- Understand database constraints.

Deliverable: A database-backed API.

**Week 6: Authentication and first features**

- Implement registration and login using server-side sessions and a
  cookie (see section 12).
- Hash passwords using `bcrypt` or `argon2`.
- Learn authentication versus authorization.
- Add user-specific data access.
- Start integrating football and music features.

Deliverable: Users can log in and work with persistent data.

**Week 7: Module development**

- Complete football predictions.
- Complete music playlists and playback.
- Finish and polish the drifting game (the prototype should already
  exist, see the parallel game track in Phases 2 and 3).
- Store completed game sessions, with server-side score checks.
- Start the shared leaderboard.

Deliverable: Each module has its core functionality working.

### Phase 4 --- Integration and quality (Weeks 8--9)

**Week 8: Full application integration**

- Connect all frontend modules to the backend.
- Integrate shared authentication.
- Integrate the leaderboard.
- Fix mismatched API expectations.
- Test the main user journey.

Deliverable: One unified FanZone application.

**Week 9: Testing and security**

- Test important functions.
- Test API endpoints.
- Validate incoming data.
- Check access permissions.
- Handle errors and invalid inputs.
- Fix bugs found during team testing.

Deliverable: A tested application with documented known limitations.

### Phase 5 --- Deployment and presentation (Weeks 10--12)

**Week 10: Deployment**

- Configure production environment variables.
- Deploy the single Express app (it serves both the API and the frontend).
- Configure production database and permitted media assets. SQLite is a
  file, and many free hosts have an ephemeral disk that is wiped on every
  redeploy. Choose a host with a persistent volume, or move to PostgreSQL
  at this point, and test that data survives a redeploy.
- Test the deployed application.
- Write local setup instructions.

Deliverable: A publicly accessible application.

**Week 11: Improvements**

- Fix feedback from test users.
- Improve responsive layouts.
- Improve accessibility and usability.
- Add one or two carefully selected enhancements.

Deliverable: A more polished release candidate.

**Week 12: Final demonstration**

- Present the product.
- Explain the architecture.
- Demonstrate each module.
- Explain database relationships and API design.
- Show GitHub contribution history and tests.
- Give individual technical explanations.

Deliverable: Final application, documentation and presentation.

------------------------------------------------------------------------

## 9. API endpoint plan

Agree on endpoint names and request/response formats before students
build the frontend integration.

  --------------------------------------------------------------------------------------------
  Method                  Endpoint                                     Purpose
  ----------------------- -------------------------------------------- -----------------------
  `POST`                  `/api/auth/register`                         Register an account

  `POST`                  `/api/auth/login`                            Log in

  `POST`                  `/api/auth/logout`                           Log out

  `GET`                   `/api/users/me`                              Get current user

  `GET`                   `/api/football/matches`                      List matches

  `GET`                   `/api/football/matches/:id`                  Get match details

  `POST`                  `/api/football/predictions`                  Submit a prediction

  `GET`                   `/api/football/predictions/me`               List current user's
                                                                       predictions

  `GET`                   `/api/music/tracks`                          List tracks

  `GET`                   `/api/music/playlists`                       List current user's
                                                                       playlists

  `POST`                  `/api/music/playlists`                       Create a playlist

  `POST`                  `/api/music/playlists/:id/tracks`            Add a track

  `DELETE`                `/api/music/playlists/:id/tracks/:trackId`   Remove a track

  `POST`                  `/api/gaming/sessions`                       Submit a game session

  `GET`                   `/api/gaming/leaderboard`                    Get game rankings

  `GET`                   `/api/leaderboard`                           Get overall rankings
                                                                       (total points from
                                                                       `point_transactions`)

  `GET`                   `/api/users/me/points`                       Current user's points
                                                                       and history

  `GET`                   `/api/football/matches/:id/comments`         List comments (if time
                                                                       allows)

  `POST`                  `/api/football/matches/:id/comments`         Add a comment (if time
                                                                       allows)

  `GET`                   `/api/music/playlists/:id`                   Get one playlist with
                                                                       its tracks

  `DELETE`                `/api/music/playlists/:id`                   Delete a playlist

  `POST`                  `/api/admin/matches/:id/result`              Enter a final score and
                                                                       settle predictions
                                                                       (admin only, or a
                                                                       script)
  --------------------------------------------------------------------------------------------

The endpoint list is a starting contract. Students should document
request bodies, response examples, validation rules and error cases in
`docs/api-endpoints.md`.

Use a consistent response format. For example:

``` json
{
  "success": true,
  "data": {
    "id": 12,
    "username": "fan123"
  }
}
```

And an error:

``` json
{
  "success": false,
  "message": "Invalid request"
}
```

Do not return password hashes or secrets in API responses.

------------------------------------------------------------------------

## 10. Git and GitHub collaboration workflow

Use one shared repository (a monorepo) to make collaboration and
integration easier.

### Basic branch workflow

``` text
main
  |
  |-- feature/football-fixtures
  |-- feature/music-playlists
  |-- feature/drifting-game
  |-- feature/authentication
  |-- feature/shared-dashboard
  |
  +-- Pull requests reviewed and merged into main
```

Rules:

1.  Do not push directly to `main`.
2.  Create a branch for each task or feature.
3.  Make small, meaningful commits.
4.  Open a pull request when work is ready.
5.  Ask another student to review the pull request.
6.  Test the changes before merging.
7.  Resolve conflicts with the team rather than overwriting someone
    else's work.
8.  Keep the README and relevant documentation updated.

Example commit messages:

``` text
feat: add football fixtures page
feat: create playlist endpoint
fix: validate prediction submission
test: add tests for user registration
docs: document music endpoints
style: improve mobile navigation
```

### Suggested GitHub Project board

-   Backlog --- all planned work.
-   Ready --- tasks that are clear and can be started.
-   In Progress --- currently being developed.
-   In Review --- pull request opened.
-   Testing --- being checked.
-   Done --- reviewed, tested and merged.

Each task should have:

- A clear description.
- An owner.
- Acceptance criteria (what must work for the task to be considered complete).

### Weekly collaboration routine

-   Planning: agree on the week's tasks.
-   Short check-ins: discuss progress and blockers.
-   Code review: review teammates' work.
-   Demonstration: show working functionality.
-   Retrospective: identify what went well and what to improve.

------------------------------------------------------------------------

## 11. Testing expectations

Do not wait until the final week to test.

Start with manual testing and simple function tests. Introduce more
formal automated tests as the students become comfortable.

Examples:

  Feature        Test
  -------------- ------------------------------------------------------
  Registration   Reject invalid email and missing required fields
  Login          Reject incorrect credentials
  Predictions    Prevent duplicate predictions for the same match
  Playlists      Prevent users from modifying another user's playlist
  Music player   Check play, pause and seek behaviour
  Game           Check that score calculation works for known inputs
  Leaderboard    Check that users are ranked correctly

Students should learn the difference between:

-   **Unit testing:** Testing one function or small unit.
-   **Integration testing:** Testing multiple parts working together,
    such as an API route and database.
-   **End-to-end testing:** Testing a complete user journey through the
    application.

------------------------------------------------------------------------

## 12. Security fundamentals

Introduce security gradually and explain why each measure exists.

Minimum expectations:

-   Hash passwords; never store plain-text passwords.
-   Validate all incoming data on the backend.
-   Use parameterized SQL queries to avoid SQL injection.
-   Check that users can only access their own private resources.
-   Keep secrets in environment variables.
-   Do not expose private credentials in frontend code or GitHub.
-   Use HTTPS in production.
-   Apply sensible request-size limits and basic rate limiting.
-   Do not trust game scores submitted by the browser. At minimum, the
    server should reject scores above a maximum plausible value for the
    reported `duration_seconds`, reject non-numeric or negative values,
    and rate-limit submissions per user. Document that a determined
    cheater could still forge a score; this is a known, accepted
    limitation of a client-side game.
-   Avoid storing authentication tokens in insecure locations. Use a
    server-side session identified by a secure, HTTP-only cookie (see
    the authentication decision below).
-   Protect state-changing requests from CSRF: set `SameSite=Lax` on the
    session cookie and, as a stretch goal, check the `Origin` header on
    `POST`/`PATCH`/`DELETE` requests.

### Authentication decision

Use **server-side sessions with a cookie** (for example
`express-session` with an SQLite-backed session store) and a
well-known password-hashing library (`bcrypt` or `argon2`). Do not
implement your own password hashing or cryptography. Do not also
introduce JWTs; teach one approach properly.

To avoid cross-origin cookie problems (CORS, `SameSite=None`, third-party
cookie blocking), **serve the frontend from the same Express server as the
API** (`express.static`). Treat a separately hosted static frontend as a
later enhancement, and only after the team understands CORS and
cross-site cookies.

------------------------------------------------------------------------

## 13. Assessment rubric

Assess both the team product and individual understanding.

  Assessment area                               Weight
  ----------------------------------------- ----------
  Working features and implementation              25%
  JavaScript and engineering fundamentals          20%
  Database and API design                          15%
  Testing and security                             15%
  Git workflow and collaboration                   10%
  Deployment and documentation                     10%
  Individual explanation and reflection             5%
  **Total**                                   **100%**

### Individual assessment questions

Every student should be able to explain:

1.  What happens when a user clicks a button on the frontend?
2.  How does the browser send a request to the backend?
3.  What is an HTTP request and response?
4.  What is JSON and why is it used?
5.  What is the difference between frontend and backend validation?
6.  What is a primary key and a foreign key?
7.  How are two related database tables connected?
8.  What is asynchronous JavaScript?
9.  What does `async`/`await` do?
10. Why should passwords be hashed?
11. What happens when an API request fails?
12. How did they use Git branches and pull requests?

Students should also explain a feature they did not personally build.
This encourages shared understanding.

------------------------------------------------------------------------

## 14. Risks and how to manage them

  -----------------------------------------------------------------------
  Risk                                Mitigation
  ----------------------------------- -----------------------------------
  Project is too ambitious            Enforce the MVP and defer extras

  Students lack JavaScript            Use the first two weeks for
  fundamentals                        foundations

  One person does all backend work    Module owners should contribute to
                                      their feature's API

  Game development consumes too much  Keep it 2D, single-player and
  time                                simple

  External football API is difficult  Begin with seeded sample data

  Music licensing becomes an issue    Use permitted royalty-free audio

  Integration happens too late        Agree on API contracts early and
                                      integrate weekly

  Git conflicts become overwhelming   Use small branches and frequent
                                      pull requests

  Students rely on copied code they   Require demonstrations and
  cannot explain                      individual explanations

  Deployment becomes a last-minute    Deploy a basic version before the
  problem                             final phase if possible
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 15. Features for a later version

Only consider these once the MVP is stable.

  Enhancement             What it teaches
  ----------------------- ----------------------------------------------
  Real-time match chat    WebSockets and real-time communication
  Live multiplayer game   Networking and synchronisation
  Friend system           Database relationships and permissions
  Weekly challenges (+50  Scheduling and background jobs
  points)
  Notifications           Event-driven concepts
  Caching                 Redis and performance
  React frontend          Component-based UI development
  PostgreSQL migration    Database server configuration and migrations
  Automated deployment    CI/CD
  Analytics dashboard     Aggregation and data visualisation

Do not add all of these. Select one or two based on what the students
have learned and how much time remains.

------------------------------------------------------------------------

## 16. Final submission checklist

The team should submit:

-   [ ] Deployed FanZone application.
-   [ ] GitHub repository with meaningful commit history.
-   [ ] Frontend source code.
-   [ ] Backend source code.
-   [ ] Database schema and ERD.
-   [ ] Product requirements and user stories.
-   [ ] System architecture diagram.
-   [ ] API endpoint documentation.
-   [ ] Tests and test results.
-   [ ] README with local setup instructions.
-   [ ] Deployment instructions.
-   [ ] Individual contribution reports.
-   [ ] Final product demonstration.

------------------------------------------------------------------------

## 17. Guidance for the project supervisor

The most important objective is not to produce a perfect commercial
product. It is to help beginners experience the process of turning an
idea into working software.

### Give them the problem, not every solution

Share the product vision and MVP requirements first. Ask the students to
propose:

-   Their own page layouts.
-   Their own task breakdown.
-   Their own database diagram.
-   Their own API contracts.
-   Their own division of work.

Review their proposals and guide them where necessary. Avoid giving them
an architecture they simply copy without understanding.

### Prioritise learning over speed

If the students do not understand DOM events, do not rush them into
React. If they do not understand HTTP, do not rush them into complex
backend frameworks. If they do not understand SQL relationships, do not
hide everything behind an ORM.

### Require working demonstrations

Every week, ask each student to demonstrate something that works. A
small working feature is better evidence of progress than a large list
of unfinished tasks.

### Watch for unequal contributions

Check GitHub activity, pull requests, task ownership and individual
explanations. Commit counts alone are not a fair measure of
contribution.

### Keep the scope under control

The first release should be deliberately small:

-   Football: fixtures and predictions.
-   Music: a small permitted audio library and playlists.
-   Gaming: a basic playable 2D drifting game.
-   Shared platform: accounts and a leaderboard.

Everything else is optional.

------------------------------------------------------------------------

## 18. Definition of success

FanZone is successful when:

1.  A user can register and log in.
2.  The user can browse football fixtures and submit a prediction.
3.  The user can play permitted audio and manage playlists.
4.  The user can play the drifting game and submit a score.
5.  The application can display a shared leaderboard.
6.  The frontend and backend communicate through documented APIs.
7.  Data is stored persistently in a relational database.
8.  The team can demonstrate basic tests, security measures, Git
    collaboration and deployment.
9.  Every student can explain the fundamentals and their own
    contribution.

**Final principle:** Build a small application properly before
attempting to build a large application impressively.
