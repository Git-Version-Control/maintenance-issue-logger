# Maintenance Issue Logger with Status Tracker

A production-quality internal tool for logging and tracking maintenance issues across properties. Built for the Vibe Coder Assessment (Q5).

## Live Demo

**URL:** https://frontend-ten-alpha-37.vercel.app

## Features

- **Submit Issues** — Log maintenance issues with property, category, urgency, description, and optional photo upload
- **Unique Ticket Numbers** — Auto-generated sequential ticket numbers (MNT-0001, MNT-0002, etc.)
- **Issue Dashboard** — View all submitted issues in a sortable table
- **Status Tracking** — Change status between Open, In Progress, and Resolved (persists on refresh)
- **Color-Coded Urgency** — Visual distinction: High (red), Medium (yellow), Low (green)
- **Filters** — Filter by Property or Urgency with URL-synced parameters
- **Stats Counters** — Total, Open, In Progress, Resolved counts at a glance
- **CSV Export** — Download all issues as a CSV file
- **Dark Mode** — Toggle between light and dark themes
- **Mobile Responsive** — Fully usable on phone screens
- **Photo Upload** — Drag-and-drop image upload with preview

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS 4 |
| Routing | React Router 7 |
| Forms | react-hook-form + Zod validation |
| Database | Supabase (PostgreSQL) |
| File Storage | Supabase Storage |
| Icons | Lucide React |
| Notifications | React Hot Toast |
| Deployment | Vercel |

## Project Structure

```
├── frontend/          # React + Vite application
│   └── src/
│       ├── components/  # UI components (layout, submit, dashboard)
│       ├── hooks/       # Custom hooks (useIssueForm, useIssues, useTheme)
│       ├── lib/         # Supabase client, validation, API layer
│       ├── config/      # Constants (properties, categories, etc.)
│       ├── types/       # TypeScript type definitions
│       └── utils/       # Helpers (date formatting, CSV export)
└── backend/           # Database migration scripts
    └── migrations/    # SQL files for Supabase setup
```

## Setup

### 1. Database Setup
Run the SQL files in `backend/migrations/` in your Supabase SQL Editor:
1. `001_create_maintenance_issues.sql` — Creates the table, sequence, RPC function, and RLS policies
2. `002_create_storage_bucket.sql` — Creates the photo storage bucket

### 2. Frontend Setup
```bash
cd frontend
cp .env.example .env.local
# Add your Supabase URL and anon key to .env.local
npm install
npm run dev
```

### 3. Deploy
```bash
# Vercel deployment (set root directory to "frontend")
vercel --prod
```

## Author

Built as part of the Vibe Coder Candidate Assessment.
