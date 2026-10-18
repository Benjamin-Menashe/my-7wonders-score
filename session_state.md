# 7 Wonders Score App (wonderscore) - Session State & Context

## 1. Core Objective
Maintain and enhance the companion scoring and rules web application for the board game **7 Wonders** (`wonderscore`), supporting all official expansions (Cities, Edifices, Leaders, Team play), automated real-time score calculation, board persistence, user authentication, and a complete rules & effects dictionary.

## 2. Current Functional State & Verification

### Status: Fully Functional (0 Broken States)
- **Scoring Engine**:
  - Supports all standard boards and expansions: Base wonders, Cities wonders (Byzantium, Petra), and Leaders wonders:
    - **Roma**: Day [4, 6] VP & Night [0, 3, 3] VP.
    - **Abu Simbel**: Day [3, 5, Custom VP] & Night [Custom VP, Custom VP] with inline interactive input boxes for custom player-entered values (for buried leader calculations).
  - All categories operational: Wonder Stages, Coins, Military (victory/defeat/debt tokens), Culture (blue), Commerce (yellow), Guilds (purple), Cities (black), Edifices (pawns), and Leaders (👑 27 score-affecting cards + custom burial support).
  - Automatic science calculation supports full exponents up to 9 identical symbols (81 VP) and sets of 3 different symbols (7 VP each).
  - Fourth science shape added: "Any Symbol" (compass / gear / tablet wild card) with automatic global score maximization algorithm that partitions wild symbols across gears, tablets, and compasses to yield the highest possible VP, complete with an optimal assignment breakdown display.
- **Game Modes**:
  - `Freeplay`: Score multiple independent boards with custom player counts.
  - `Day & Night`: Score Day and Night variants side-by-side with locked board matching.
  - `Teams`: 2-board mode with cumulative team scoring, optional team name input window next to the total score, independent wonder board choices, and independent Day / Night side toggles.
- **Bug Fixes**:
  - `WonderBoard.tsx` category sub-counters and card selections now reliably reset when scores or boards are reset via `resetKey` and board switch listeners.
- **Help & Rules Reference**:
  - Interactive searchable rulebook for Base Game, Leaders, Cities, Edifices, and Team rules.
  - Distant trading house rule added (4 Coins for neighbor's neighbor, 6 Coins for neighbor's neighbor's neighbor, no market discounts) with styled callout box rendering.
  - Team play military rules updated to resolve wars against opposing neighbor and equidistant opponent directly across, with diplomacy transferring conflict between opponents.
  - Effects Dictionary organized into 3 clear groups: "Age cards" (including Cities), "Leader cards" (unified without subsections), and "Wonder stages", with search, jump-to navigation, and zero emojis.
  - Symbol chains and card distribution charts by player count (3–8).
- **Backend & Database**:
  - PostgreSQL (Neon serverless) with Prisma ORM.
  - `scoreLeaders` integrated into Prisma schema and game API endpoints (`/api/games`, `/api/games/[id]`).
- **Recent Build Logs**:
  ```
  > wonderscore@0.1.0 build
  > next build
  ▲ Next.js 16.2.6 (Turbopack)
  ✓ Compiled successfully in 6.2s
  ✓ Finished TypeScript in 4.0s
  ✓ Generating static pages (12/12) in 346ms
  ○ / (Static)
  ○ /help (Static)
  ○ /profile (Static)
  ƒ /api/games (Dynamic)
  ```

## 3. Finalized Architectural Decisions
1. **Leaders Expansion Implementation**:
   - **Board Stage VP**:
     - Roma Day: `[4, 6]`, Roma Night: `[0, 3, 3]`.
     - Abu Simbel Day: Stage 1 = `3`, Stage 2 = `5`, Stage 3 = `"custom"` (inline number input).
     - Abu Simbel Night: Stage 1 = `"custom"`, Stage 2 = `"custom"` (inline number inputs).
   - **Card Naming & Scoring**: Standardized to 7 Wonders Wiki conventions; 27 score-affecting leaders modeled in `src/components/scorer/category-details/LeadersDetails.tsx` with fixed and variable/step VP.
   - **Sub-menu Bar Styling & Ordering**: Leaders is placed after City and before Projects (`... -> Debt -> City -> Leaders -> Projects`), styled in white with a black outline (`bg-white border border-black rounded-lg`).
   - **Sub-menu Controls**: Mimics `CityDetails.tsx` with `Add Manually` and `Select Specific Card` (no emojis/crowns), a unified alphabetical dropdown (no separation of City leaders), showing points only for fixed cards, and full interactive step adjustment and explanations once selected.
   - **Effects Organization**: 37 high-res cropped symbols in `/public/leaders-effects-images/` mapped across Standard Leaders, Expert Leaders, Bonus Cities Leaders, and Wonder Effects in `src/data/effects.ts`.
2. **Sub-counter Reset Architecture**:
   - Reset propagation utilizes a numeric `resetKey` prop passed from parent tabs (`FreeplayTab`, `DayNightTab`) to `WonderBoard.tsx` to force local state re-initialization.
   - Wonder stages state (`boardStages`) automatically clears upon switching wonder board or side (`[board, wonderSide]`).
3. **Storage & Persistence**:
   - Board states and scores persist across reloads via `useLocalStorage`.
   - Dual-tier auth: Google OAuth + Credentials + Guest cookies (`7w_guest_token`).

## 4. Next 1-3 Immediate Subtasks
1. **End-to-End Game Flow Verification**: Run a full scoring flow with Roma wonder and leaders in the browser to confirm score tallying and history save to PostgreSQL.
2. **Production Deployment**: Follow `DEPLOY_INSTRUCTIONS.md` to deploy the app to Vercel and verify Neon database connection pooling in production.
3. **Armada Expansion Readiness**: If desired in the future, follow the modular pattern established by Cities and Leaders to add naval scoring and shipyard tracks.
