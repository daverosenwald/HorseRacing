# Bashert

Jewish date planning for people across the U.S.—matched by religious level, personality, time, spend, date number, kosher needs, and more.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What’s included

- Marketing site with a brand-first landing page
- Multi-step planner (`/plan`) for preferences + free-form story
- **AI planner** (`POST /api/plan`) — researches real venues/events via web search, returns specific tonight-aware plans with conversation prompts
- Curated date catalog + scoring matcher as fallback

## AI setup

Copy `.env.example` to `.env.local` and add:

```bash
AI_GATEWAY_API_KEY=your-key   # from Vercel AI Gateway
# optional:
TAVILY_API_KEY=your-key       # richer venue/event search
```

Or link to Vercel and run `vercel env pull .env.local` for OIDC auth.

Without AI keys, the catalog matcher still works when you add a city or story.

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS.
