# Running the app locally (without touching Supabase)

This uses a throwaway local SQLite file as the database instead of the shared
Supabase Postgres in `backend/.env`. Your real `.env` and Supabase are never
touched — the local DB URL is only ever passed inline per-command.

Run these from the project root in PowerShell, in two separate terminals
(one for backend, one for frontend).

## 1. One-time setup

```powershell
cd backend
npm install
$env:DATABASE_URL = "file:./prisma-local/dev-local.db"
npx prisma migrate dev --schema=prisma-local/schema.prisma --name init
```

This creates `backend/prisma-local/dev-local.db` and generates a Prisma
Client pointed at it. It does not run against Supabase.

## 2. Start the backend (every time)

Same terminal (so `$env:DATABASE_URL` is still set):

```powershell
npm run dev
```

Backend runs at http://localhost:5000. Visit it in a browser — you should see
`{"success":true,"message":"AmarShohor backend is running"}`.

**Important:** if you open a *new* terminal window/tab to run the backend,
re-set the env var first, or it'll try to use the real Supabase URL from `.env`:

```powershell
cd backend
$env:DATABASE_URL = "file:./prisma-local/dev-local.db"
npm run dev
```

## 3. Start the frontend (in a second terminal)

```powershell
cd frontend
npm run dev
```

Visit the URL it prints (usually http://localhost:5173). Register as a
Citizen or Volunteer, log in, try "Become a Volunteer" from the citizen
dashboard.

## 4. Switching back to the real Supabase-backed setup later

Migrating the real `isVolunteer` field into Supabase, and regenerating the
client for the real (Postgres) schema, only happens when you explicitly run:

```powershell
cd backend
npx prisma migrate dev --name add_is_volunteer
```

(No `DATABASE_URL` override → uses `.env` → your real Supabase.) Do this
whenever *you're* ready, not before.

If you ran the local SQLite steps above, your generated Prisma Client is
currently pointed at SQLite. To switch it back to Postgres/Supabase without
running a migration (e.g. just to keep coding against the real DB):

```powershell
cd backend
npx prisma generate
```

## Cleaning up the local DB

Just delete the file/folder — it's git-ignored and isolated from everything else:

```powershell
Remove-Item -Recurse -Force backend/prisma-local/dev-local.db, backend/prisma-local/migrations
```
