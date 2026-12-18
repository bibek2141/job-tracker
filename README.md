# Job Application Tracker

Multi-user job application tracker with email/password auth and
per-user data isolation. Dashboard status stats, add/edit/delete
applications, salary ranges, location, posting URL, and notes.

**Live:** https://bibek-job-tracker.vercel.app
**Demo login:** demo@bibekadhikari.dev / 12345678

## Run locally

​```bash
git clone 
cd job-tracker
npm install
npm run dev
​```

Requires `DATABASE_URL`, `BETTER_AUTH_SECRET`, and `BETTER_AUTH_URL`
in `.env.local`.

## Tech

Next.js · TypeScript · Tailwind CSS · Neon Postgres · Better Auth · Vercel
