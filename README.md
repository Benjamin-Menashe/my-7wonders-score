# WonderScore — Full-Stack 7 Wonders Companion & Scoring Platform

A production full-stack web application for **7 Wonders** players (~15 active users) featuring automated multi-expansion scoring, a dynamic game-setup calculator, a structured card/chain/effect encyclopedia, and persistent user game history.

**Live App:** [my-7wonders-score.vercel.app](https://my-7wonders-score.vercel.app)

## Features
- **Complete Scoring Engine (`wonderscore/src/utils/scoreCalculator.ts`):** Supports all 11 scoring categories (Military, Wealth, Wonder Boards, Culture, Science set optimization, Commerce, Guilds, Cities, Leaders, Edifices/Projects, and Debt) across **Freeplay**, **Day/Night**, and **Team** modes.
- **Dynamic Quick Setup Guide (`/setup`):** Computes starting coins, hand sizes, deck removals, and board pools across **3–8 players**, Single/Team play, all **14 official Wonder boards**, and **Cities / Leaders / Edifices** expansion toggles (with Diplomacy, Experts, and Easy/Hard sub-options).
- **Structured Rules & Card Reference (`/help`):** Searchable card distributions, building chains, costs, and effect icons compiled via Python ETL scripts (`data_archive/`, `helpers/`).
- **Authentication & Persistent History (`/profile`, `/api/games`):** Supports **Google OAuth**, **email/password** (`bcryptjs`), and seamless **Guest sessions** backed by PostgreSQL.

## Tech Stack
- **Frontend:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Radix UI
- **Backend & Data:** Next.js API Routes · Prisma 7 (`@prisma/adapter-neon`) · Neon Serverless PostgreSQL
- **Auth & Hosting:** NextAuth.js (`@auth/prisma-adapter`) · Vercel

## Repository Structure

```text
├── wonderscore/           # Next.js 16 + Prisma full-stack application
│   ├── prisma/            # PostgreSQL schema (User, Account, Session, Game)
│   └── src/
│       ├── app/           # App Router pages (/setup, /help, /profile, /auth) & REST API routes
│       ├── components/    # Scoring UI, game modes, & Radix UI components
│       ├── data/          # Structured TypeScript datasets (cards, chains, costs, effects, boards, rules)
│       └── utils/         # Score calculation logic
├── data_archive/          # Python ETL scripts that compiled structured card/chain/effect datasets
└── helpers/               # Verification datasets and reference tooling
```

## Run Locally

```bash
cd wonderscore
npm install
npx prisma generate
npm run dev
```
