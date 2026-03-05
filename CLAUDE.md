# Blind 100 — LeetCode Tracker

## Project Overview
- **Type:** Full-stack web application
- **Core functionality:** Track LeetCode problem solving progress with curated Vardaan articles for each problem
- **Target users:** Developers preparing for technical interviews

## Tech Stack
- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend:** Cloudflare Workers
- **Database:** Cloudflare D1
- **Auth:** Google OAuth

## UI/UX Specification

### Color Palette
```
--cream:    #F5EFE6
--hazel:    #C8A97E
--hazel-dk: #A07850
--hazel-lt: #E8D5B8
--hazel-xs: #F0E4CF
--ink:      #1C1A18
--ink-soft: #6B6360
--ink-mute: #9C9390
--white:    #FDFAF6
--border:   #DDD0BC
--easy:     #7FA67A
--med:      #C8A97E
--hard:     #C47A6A
```

### Typography
- Display: Playfair Display (serif)
- Body: DM Sans
- Mono: DM Mono

### Pages
1. **Landing Page** (`/`) - Hero, features, Google OAuth sign-in
2. **Tracker Page** (`/tracker`) - Problem list with progress tracking
3. **Article Modal** - Vardaan article content for each problem

### Components
- Navbar (fixed, blur backdrop)
- Hero (split layout with floating card preview)
- Progress Ring (animated SVG)
- Problem Table (grouped by topic)
- Search & Filters
- Article Modal (slide-in panel)
- Toast notifications

## Database Schema (D1)

### Tables
```sql
-- Users table
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  avatar_url TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Problem progress
CREATE TABLE progress (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  problem_id INTEGER NOT NULL,
  solved BOOLEAN DEFAULT FALSE,
  solved_at DATETIME,
  FOREIGN KEY (user_id) REFERENCES users(id),
  UNIQUE(user_id, problem_id)
);
```

## API Routes
- `GET /api/auth/login` - Google OAuth redirect
- `GET /api/auth/callback` - OAuth callback
- `GET /api/auth/me` - Get current user
- `GET /api/problems` - Get all problems
- `GET /api/problems/:id` - Get problem with article
- `GET /api/progress` - Get user progress
- `POST /api/progress` - Toggle problem solved status

## Vardaan Surprise Words
Each problem has a surprise word assigned from:
- ✦ mind = blown
- ⚡ neetcode way
- 🎲 trust the algo
- 🌀 back to roots
- 🔥 sneaky patterns
- 🪄 draw the tree
- 🎯 grind 75
- 💡 mock it live
- 🧠 big-o at glance
- 🎪 12k stars repo
- 🔭 graph editor
- 🏔 next level
- 💎 hidden gem
- 🎋 striver sheet
- 🚀 peer mock
- 🎠 bari explains
- 🧩 community gold
- 🌊 gfg deep dive
- 🫧 watch bst live
- 🎭 the legend
- 🌸 structured
- 🌙 kattis grind
- ⏱ time it
- 🔬 complexity viz
- 🪩 system design

## Environment Variables
```
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
NEXTAUTH_SECRET=
NEXTAUTH_URL=
CF_ACCOUNT_ID=
CF_D1_DATABASE_ID=
```

## Project Structure
```
blind100/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Landing page
│   │   ├── tracker/page.tsx      # Problem tracker
│   │   ├── layout.tsx            # Root layout
│   │   ├── globals.css           # Global styles
│   │   └── api/                  # API routes
│   │       ├── auth/[...nextauth]/
│   │       └── problems/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── ProgressRing.tsx
│   │   ├── ProblemTable.tsx
│   │   ├── ProblemRow.tsx
│   │   ├── ArticleModal.tsx
│   │   ├── SearchFilters.tsx
│   │   └── Toast.tsx
│   ├── lib/
│   │   ├── auth.ts               # NextAuth config
│   │   ├── db.ts                 # D1 database
│   │   └── problems.ts           # Problem data
│   └── types/
│       └── index.ts
├── problems.json                 # 100 problems with articles
├── backend/                      # Cloudflare Workers
└── wrangler.toml                 # Cloudflare config
```
