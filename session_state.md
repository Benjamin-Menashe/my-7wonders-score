# 7 Wonders Score App (wonderscore) - Session State & Context

## 1. Core Objective
Maintain and enhance the companion scoring and rules web application for the board game **7 Wonders** (`wonderscore`), supporting all official expansions (Cities, Edifices, Leaders, Team play), automated real-time score calculation, board persistence, user authentication, and a complete interactive rules, effects dictionary, symbol chains, and card cost reference.

---

## 2. Current Functional State & Verification

### Status: Fully Functional (0 Broken States)
- **Cards Reference & Cost Functionality (`/help` -> "Cards" tab)**:
  - Tab renamed to **Cards**.
  - Retains full player-count distribution matrix (3–8 players) across Ages I, II, and III.
  - Interactive connected cost bars: clicking any regular Age card smoothly expands a connected bar directly below it showing its construction cost (`/costs-help-images/` icons or green `FREE` badge) **aligned left directly following the "COST:" label**.
  - Section headers cleaned: parentheses removed from titles (**Guild Cards**, **City Cards**, **Leader Cards**).
  - Dynamic player-count fraction badges: displays used/total fraction dynamically based on player count selector (e.g. 3 players: Guilds `5/15 cards`, City `9/42 cards`, Leaders `12/55 cards`; 4 players: `6/15`, `12/42`, `16/55`).
  - All 18 card icons (*Architects Guild*, *Shadow Guild*, *Archimedes*, *Darius*, *Hammurabi*, *Hypatia*, *Justinian*, *Nebuchadnezzar*, *Pericles*, *Phidias*, *Phryne*, *Plato*, *Praxiteles*, *Theano*, *Varro*, *Arsinoe*, *Cornelia*, *Euryptyle*) converted to pixel-perfect transparent backgrounds with edge defringing.
- **Rules Reference & Formatting (`/help` -> "Rules" tab)**:
  - All rules sections and subsections default to **closed/collapsed** on page load.
  - Added explicit exception in Wonder stage construction rules for the **Great Wall** board (stages may be constructed in any order rather than strictly left to right).
- **Workspace Hygiene & Helpers Isolation**:
  - All scratchpad files (`scratch/` directory) completely removed.
  - Development and editorial tools isolated in `helpers/` (`cards_cost_editor.html`, `cards_reference_helper.html`, `effects_matcher.html`, `helpers/api-helper/`, and generation scripts).
  - Rulebook PDFs consolidated in `rules_pdf/`.
  - Historical CSVs and bootstrap scripts archived in `data_archive/`.
  - Root directory cleaned down to application files (`wonderscore/`), `rules_pdf/`, `helpers/`, `data_archive/`, and deployment docs.
- **Recent Build Logs**:
  ```
  > wonderscore@0.1.0 build
  > next build

  ▲ Next.js 16.2.6 (Turbopack)
    Creating an optimized production build ...
  ✓ Compiled successfully in 2.9s
    Running TypeScript ...
    Finished TypeScript in 3.0s ...
    Collecting page data using 11 workers ...
  ✓ Generating static pages using 11 workers (12/12) in 289ms
    Finalizing page optimization ...

  Route (app)
  ┌ ○ /
  ├ ○ /_not-found
  ├ ƒ /api/auth/[...nextauth]
  ├ ƒ /api/auth/register
  ├ ƒ /api/games
  ├ ƒ /api/games/[id]
  ├ ƒ /api/guest
  ├ ƒ /api/user
  ├ ○ /auth/login
  ├ ○ /auth/register
  ├ ○ /help
  └ ○ /profile

  ○  (Static)   prerendered as static content
  ƒ  (Dynamic)  server-rendered on demand
  ```

---

## 3. Finalized Architectural Decisions
1. **Repository Layout**:
   - `wonderscore/`: Core Next.js App Router application (Prisma, Tailwind v4, React 19).
   - `helpers/`: Self-contained editorial tools and local helper APIs for reviewing card costs, chains, and symbol matches.
   - `rules_pdf/`: Official PDF rulebooks for Base, Cities, Leaders, Edifices, and Guild effects.
   - `data_archive/`: Historical extraction CSVs and data generation scripts.
2. **Card Costs & Imagery**:
   - Costs centralized in [`src/data/cardCosts.ts`](file:///c:/Users/user/Documents/7Wonders/wonderscore/src/data/cardCosts.ts) typing `CardCost`.
   - Card images centralized in [`src/data/cardImages.ts`](file:///c:/Users/user/Documents/7Wonders/wonderscore/src/data/cardImages.ts) pointing to transparent webp/png assets in `/cards-help-images/*`.
   - Connected collapsible bar pattern: card element uses `rounded-t-lg rounded-b-none border-b-0` when open, seamlessly locking into the `rounded-b-lg border-x border-b -mt-[1px]` cost bar underneath.
3. **Rules & Variants**:
   - Rules data in [`src/data/rules.ts`](file:///c:/Users/user/Documents/7Wonders/wonderscore/src/data/rules.ts) structured into modular sections (`base`, `leaders`, `cities`, `edifices`, `team`, `house-rules`).
   - Default collapse state: all sections and subsections initialized closed on initial load.
4. **Execution & Platform**:
   - `wonderscore` builds must be executed via `cmd /c "npm run build"` due to Windows PowerShell script execution policy constraints.

---

## 4. Next 1-3 Immediate Subtasks
1. **Commit & Push**: Stage and commit the cleaned codebase to Git repository.
2. **Production Deployment**: Follow [`DEPLOY_INSTRUCTIONS.md`](file:///c:/Users/user/Documents/7Wonders/DEPLOY_INSTRUCTIONS.md) to deploy `wonderscore` to Vercel/production with Neon PostgreSQL database.
3. **Optional Post-Deploy Smoke Test**: Verify authentication (Google OAuth / credentials), game scoring persistence, and `/help` reference in production.
