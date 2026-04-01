# Maintenance Issue Logger

## Project Structure
- `frontend/` — React + TypeScript + Vite + Tailwind CSS
- `backend/` — Migration scripts for Supabase PostgreSQL

## Tech Stack
- React 19, TypeScript 5, Vite, Tailwind CSS 4, React Router 7
- Supabase (PostgreSQL + Storage)
- react-hook-form + Zod for validation
- lucide-react for icons, react-hot-toast for notifications, date-fns for formatting

## Coding Standards
- Use TypeScript strict mode; never use `any`
- File organization: types/, config/, lib/, hooks/, components/
- Components: named exports, PascalCase filenames
- Database columns: snake_case; Frontend types: camelCase; conversion at API boundary in lib/api/
- Validation: Zod schemas in lib/validation.ts
- Styles: Tailwind utility classes only, no CSS modules
- Constants (dropdown options, limits) go in config/constants.ts
- Custom hooks handle all async state (loading, error, data pattern)
- Error handling: try/catch with typed errors, toast for user feedback

## Environment Variables
- VITE_SUPABASE_URL — Supabase project URL
- VITE_SUPABASE_ANON_KEY — Supabase anonymous/public key

## Running Locally
```
cd frontend && npm install && npm run dev
```

## Deploying
- Frontend: Vercel (root: frontend/, framework: Vite)
- Database: Run backend/migrations/*.sql in Supabase SQL Editor
