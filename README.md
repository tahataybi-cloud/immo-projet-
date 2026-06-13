# RealEstate Agent CRM

Monorepo with:
- `frontend`: Next.js + Tailwind dashboard and public pages
- `backend`: Express + PostgreSQL + JWT API
- `database`: SQL schema and seed scripts

## Quick start
1. Install dependencies:
   `npm install`
2. Configure env files:
   - `backend/.env` from `backend/.env.example`
   - `frontend/.env.local` from `frontend/.env.example`
3. Prepare database:
   - Run SQL from `database/schema.sql`
   - Optional seed: `database/seed.sql`
4. Run app:
   `npm run dev`

Frontend: http://localhost:3000
Backend: http://localhost:5000
