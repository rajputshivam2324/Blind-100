# Blind 100 - LeetCode Tracker

A production-ready LeetCode tracker with curated Vardaan articles for interview preparation.

## Tech Stack
- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Auth:** NextAuth.js with Google OAuth
- **Database:** Cloudflare D1 (for production)
- **Deployment:** Cloudflare Pages

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment variables
```bash
cp .env.example .env.local
```

Edit `.env.local` with your credentials:
- `GOOGLE_CLIENT_ID` - Get from Google Cloud Console
- `GOOGLE_CLIENT_SECRET` - Get from Google Cloud Console
- `NEXTAUTH_SECRET` - Generate with: `openssl rand -base64 32`
- `NEXTAUTH_URL` - `http://localhost:3000` (dev)

### 3. Run development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Cloudflare Deployment

### 1. Create D1 Database
```bash
wrangler d1 create blind100
```

### 2. Apply schema
```bash
wrangler d1 execute blind100 --local --file=./schema.sql
```

### 3. Deploy to Cloudflare Pages
```bash
npm run deploy
```

## Project Structure

```
blind100/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Landing page
│   │   ├── tracker/page.tsx      # Problem tracker
│   │   ├── api/auth/             # NextAuth routes
│   │   ├── layout.tsx            # Root layout
│   │   └── globals.css           # Global styles
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── AuthCta.tsx
│   │   ├── Footer.tsx
│   │   ├── ProgressRing.tsx
│   │   ├── SearchFilters.tsx
│   │   ├── ProblemTable.tsx
│   │   ├── ArticleModal.tsx
│   │   └── Toast.tsx
│   ├── lib/
│   │   ├── problems.ts           # Problem data + Vardaan links
│   │   └── db.ts                 # Database utilities
│   ├── types/
│   │   └── index.ts
│   └── problems.json             # 100 problems with articles
├── .env.example
├── next.config.ts
└── package.json
```

## Features

- **100 LeetCode Problems** - Curated list from Blind 75 extended
- **Vardaan Articles** - Each problem has curated learning resources
- **Progress Tracking** - Solve problems and track your progress
- **Topic Grouping** - Problems organized by category
- **Search & Filters** - Find problems quickly
- **Google OAuth** - Secure sign-in without passwords

## License

MIT
