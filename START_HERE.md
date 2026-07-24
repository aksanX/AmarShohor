# AmarShohor — Start Here

This is your literal, no-skip checklist. Follow it in order. Do steps 1–9 together
(on a call or in person) before anyone splits off to write feature code.

---

## PART 1: SETUP (do this together, today)

### Step 1 — Confirm Supabase access
Whoever created the Supabase project goes to **Settings → Database → Connection String → URI**
and copies it. Share it privately with the other two (Discord/WhatsApp DM, NOT in GitHub).

### Step 2 — Create the GitHub repo
One person:
1. Create a **private** repo, e.g. `amarshohor`.
2. Add the other two as collaborators (Settings → Collaborators).
3. Clone it locally: `git clone <repo-url>`

### Step 3 — Set git line-ending config (every machine, one-time)
- **Mac (you):** `git config --global core.autocrlf input`
- **Windows (teammates):** `git config --global core.autocrlf true`

### Step 4 — Drop in this starter code
Copy everything from this `amarshohor-starter` folder into your repo, keeping the
`backend/` and `frontend/` structure. Commit and push this skeleton immediately
(the `.gitignore` is already set up so `node_modules` and `.env` never get committed).

### Step 5 — Everyone installs dependencies locally
Each person, on their own machine:
```
cd backend
npm install
```
Then for frontend — **note:** the `frontend/` folder here only has `src/` sample files.
You still need to actually generate the Vite project structure:
```
cd frontend
npm create vite@latest . -- --template react
```
When it asks to overwrite files, say no to `src/` — then manually copy `api.js`,
`Login.jsx`, `Feed.jsx` from this starter into your generated `src/` and `src/pages/`.
Then:
```
npm install
npm install axios react-router-dom react-leaflet leaflet
```

### Step 6 — Set up your own .env (every machine)
In `backend/`, copy `.env.example` to `.env`:
```
cp .env.example .env
```
Paste the real Supabase connection string into `DATABASE_URL`, and agree as a team
on ONE shared `JWT_SECRET` string (any random long text) — paste the same value
into everyone's `.env`. This file is git-ignored, so you each keep your own copy.

### Step 7 — Run the first migration (ONE person only)
Whoever does this first:
```
cd backend
npx prisma migrate dev --name init
```
This creates all the tables (User, Report, Vote, Comment, Task, Rating, Notification...)
inside your shared Supabase database. Commit and push the generated `prisma/migrations`
folder immediately.

### Step 8 — Everyone else syncs (the other two)
```
git pull
cd backend
npx prisma generate
```
This does NOT re-run the migration (already done in step 7) — it just generates the
Prisma Client code locally so your imports work.

### Step 9 — Test that everything is connected
One person runs the backend:
```
cd backend
npx nodemon server.js
```
Visit `http://localhost:5000` in a browser — you should see:
```json
{ "success": true, "message": "AmarShohor backend is running" }
```
Then run the frontend in another terminal:
```
cd frontend
npm run dev
```
Visit the URL it gives you (usually `http://localhost:5173`). If you see the default
Vite/React page, both sides are working. **Everyone confirms this works on their own
machine before moving to feature work.**

### Step 10 — Verify Supabase directly (optional but reassuring)
Open your Supabase project → Table Editor. You should see empty tables: `User`,
`Report`, `Vote`, `Comment`, `Task`, `Rating`, `Notification`. If they're there,
your whole pipeline (React → Express → Prisma → Supabase Postgres) is proven to work.

---

## PART 2: DETAILED 2-WEEK WORK DIVISION

Rule for both weeks: **each person owns the Express route(s) AND the matching React
page for their own feature.** Nobody is purely frontend or purely backend — this
prevents anyone from blocking anyone else.

Branch naming: `feature/<name>-<short-desc>`, e.g. `feature/rafi-auth`.
Pull from `main` every morning. Open a PR when a feature is working; one teammate
reviews before merging.

### WEEK 1 — Core loop: register → submit report → see it in feed

**Days 1** — Part 1 setup above, all together.

**Days 2–3**

| Person | Backend task | Frontend task |
|---|---|---|
| **A** | Finish/extend `routes/auth.js` (already started for you) — add a `GET /api/auth/me` route using `requireAuth` to fetch current user | Build Register page (same pattern as `Login.jsx`) + store token on success + basic protected-route wrapper so `/feed` requires login |
| **B** | Extend `POST /api/reports` — add image upload via Multer, wire up Supabase Storage bucket for the image URL | Build "Create Report" form: title, description, category dropdown, image file input, React Leaflet map to pick lat/lng by clicking |
| **C** | `routes/reports.js` `GET /` already started — add a `GET /api/reports/:id` for single report detail | Build Feed page (`Feed.jsx` given as starting point) + a Report Detail page |

**Days 4–5**
- **A**: Add `POST /api/reports/:id/scam` (mirrors upvote logic) + wire the auto-hide-if-too-many-scam-reports rule.
- **B**: Polish the create-report form, handle validation errors, loading states.
- **C**: Add category filter + basic pagination to the feed.

**Days 6–7 — integration day (all together)**
- Merge all three branches into `main`.
- Test full loop live: Register → Login → Submit report with photo + map pin → See it in feed → Upvote it.
- Fix whatever breaks. This always takes longer than expected — don't skip budgeting time for it.

**End of Week 1 checkpoint:** a user can register, log in, submit a report with an
image and location, see it in the feed, and upvote/scam-report it.

---

### WEEK 2 — Community validation + map visualization + comments

| Person | Backend task | Frontend task |
|---|---|---|
| **A** | Confirm validation-threshold logic (already scaffolded in `reports.js` upvote route) fully matches the priority table from the spec; add status transition logging | Build a small "status badge" component (Pending/Validated/etc.) reused across feed + detail pages |
| **B** | Build `routes/comments.js`: `POST /api/reports/:id/comments`, `GET /api/reports/:id/comments` | Build comment section on Report Detail page: list + add comment form |
| **C** | Add `GET /api/reports/validated` (only VALIDATED status, for the map) | Build the Map page: React Leaflet, pull validated reports, custom markers colored by category, click marker → popup with summary + link to detail page |

**Days 4–5**
- **A**: Add simple in-app notification creation (a `Notification` row) whenever: someone comments on your report, or your report becomes validated. Just insert rows — UI comes later.
- **B**: Add edit/delete for a report, only allowed while status is still `PENDING` (per spec).
- **C**: Add category filter buttons on the map page.

**Days 6–7 — integration day (all together)**
- Merge branches, test full loop: report gets enough upvotes → auto-validates →
  appears on the map → someone comments on it → notification row created.
- Write down bugs as GitHub issues so nothing is forgotten going into week 3
  (volunteer flow, resolution, ratings, leaderboard).

**End of Week 2 checkpoint:** the entire citizen-side of your workflow diagram works
end-to-end — report → community validation → map visualization → comments — which is
the hardest, most foundational half of the app. Weeks 3–4 (volunteer flow, resolution,
ratings, leaderboard, notification UI, polish) follow the same pattern and go faster
because your patterns (auth, API shape, page structure) are already established.

---

## PART 3: HOW THE PIECES CONNECT (keep this open while you code)

```
 Browser (React, localhost:5173)
        │
        │  api.post('/reports', formData)   <-- frontend/src/api.js
        ▼
 Express server (localhost:5000)             <-- backend/server.js
        │
        │  routes/reports.js receives it
        ▼
 Prisma Client                                <-- backend/prismaClient.js
        │
        │  prisma.report.create({ data: {...} })
        ▼
 Supabase PostgreSQL (hosted, shared by all 3 of you)
        │
        │  row inserted, sent back
        ▼
 Express sends JSON: { success: true, data: report }
        │
        ▼
 React updates the screen (setReports([...]))
```

Every single feature in this app — upvote, comment, accept task, rate a volunteer —
is just this same loop with a different route and a different Prisma call. Once
`Login.jsx` and `Feed.jsx` make sense to you, you already understand the whole
architecture; the rest is repetition.

**Two things that trip people up, now you're warned:**
1. **CORS** is already handled (`app.use(cors())` in `server.js`) — if you ever see
   a "CORS blocked" error in the browser console, it means you started a *second*
   backend somewhere without that line, not a real problem with your setup.
2. **The token**: after login, `Login.jsx` saves the JWT to `localStorage`. Every
   future request through `api.js` auto-attaches it as a header. If a protected
   route (anything using `requireAuth`) returns 401, it means the user isn't logged
   in (no token) or the token expired (7 days) — not a bug in your route.

---

## Daily habit checklist (put this somewhere visible)
- [ ] `git pull` before starting work
- [ ] Work on your own `feature/...` branch
- [ ] Test your route with Postman/Thunder Client BEFORE wiring it to React
- [ ] Small commits, clear messages
- [ ] Open a PR when a feature works; get one teammate's eyes on it before merging
- [ ] If stuck >1 hour on a setup/integration issue (not a logic bug), flag it to the
      group immediately — don't silently lose a day
