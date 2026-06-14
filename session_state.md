# 7 Wonders Score App (wonderscore) - Session State & Context

## Project Overview
This is a companion scoring app for the board game **7 Wonders**, designed with a modern, responsive UI using Next.js, Tailwind CSS, and shadcn/ui. The app allows users to input their scores, manage multiple boards, and record their game history.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom theme configurations (`tailwind-merge`, `clsx`, `tailwindcss-animate`)
- **Components**: Radix UI primitives via Shadcn UI (Tabs, Dropdown Menu, Dialogs, Toasts, etc.)
- **Database**: PostgreSQL (via Neon serverless)
- **ORM**: Prisma (`@prisma/client`, `@prisma/adapter-neon`)
- **Authentication**: NextAuth.js (Google Provider, Credentials Provider, and a custom Guest Session implementation)

## Core Features & Architecture
- **Authentication**: Supports Google OAuth, traditional email/password, and a seamless Guest login via cookies. Guest sessions allow users to try the app and later link or lose their transient state securely. Guest tokens are stored in `7w_guest_token`.
- **Game Modes**:
  - `FreeplayTab`: Users can score multiple generic boards at once.
  - `DayNightTab`: A specialized mode for scoring Day and Night variants of the boards side-by-side.
- **Scoring Component (`WonderBoard`)**: An advanced, highly interactive component that breaks down score categories (military, science, coins, guilds, etc.) and calculates the total score in real-time. It uses subcomponents like `CategoryDetails` and `ScoreCategories`.
- **State Management**: Form state in `FreeplayTab` and `DayNightTab` is persisted locally using a custom `useLocalStorage` hook to ensure scores survive page refreshes, tab switching, and temporary disconnects or session expiration.

## Directory Structure
- `/src/app`: Next.js App Router endpoints (pages, layouts, api).
- `/src/components`: Reusable UI (`/ui`), Layout elements (`/layout`), Game Modes (`/game`), and Scoring logic (`/scorer`).
- `/src/hooks`: Custom React hooks, including `useLocalStorage`.
- `/src/lib`: Core utilities (Auth config, Prisma instance, Guest logic).
- `/src/types`: TypeScript definitions for the game scoring and rules.
- `/src/utils`: Helper functions like `scoreCalculator.ts`.
- `/prisma`: Database schemas and migrations.

## Important Notes for Future Agents
- **Secrets & Env**: Never hardcode secrets. Ensure `.env.local` contains `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `NEXTAUTH_SECRET`, and `DATABASE_URL`.
- **UI Guidelines**: Keep styling consistent with the game's theme (e.g., stone colors, premium gradients, distinct Day/Night visual indicators). Use `lucide-react` icons.
- **Client Persistence**: Rely on `useLocalStorage` rather than plain React state (`useState`) for game boards so that user progress is protected against random unmounts or browser closures.

