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
- **Table Setup Companion (`/setup`)**:
  - Added dedicated **Setup** page accessible directly from the header navigation (to the left of Rules).
  - Aligned UI theme and background with main page (`bg-gradient-to-b from-[#FDF5F0] via-[#F8E8E0] to-[#FDF5F0]`, warm parchment aesthetic, dark stone/brown `#5D4037` headers and accents).
  - Matched all category icons to the scoring sub-menus (🪙 Wealth, 🎴 Cards, 👥 Guilds, 🏰 Cities, 👑 Leaders, 🏗️ Edifices/Projects, 🔶 Wonder Boards).
  - Streamlined configuration controls: compact multi-button per line player count selector (3–8), mode toggle (Single vs Team), expansion toggles (Cities w/ or w/o diplomacy, Leaders w/ or w/o experts, Edifices 3 or 4 coins), and house rules (remove aggressive cards, 5-card draft).
  - Compact at-a-glance KPI dashboard (Starting Money, Hand / Turns, Age III Guilds; board pool size removed).
  - Shortened, concise 3-step setup instructions:
    - **Step 1: Build Decks & Deal**: Base cards up to player count; Guilds (N+2, or 9 for 8p; Gamers Guild removed in Team); Black City cards (N per Age, or 7 for 8p; diplomacy/aggressive removals); Leaders (conditional sorting tips: crown for experts when w/o experts, knife for city leaders when w/o cities; removals; draft rules); Deal cards (7 or 8 per player, passing directions); Edifice projects (1 per Age, Project side up, pawns: N-1 for 3-4p, N-2 for 5-7p, 5 for 8p).
    - **Step 2: Wonder Boards: Build & Deal**: Eligible boards pool (Base includes 7 base + Carthage; Cities adds Petra, Byzantium, Great Wall; Leaders adds Roma, Abu Simbel; Edifices adds Ur; remove Byzantium and Great Wall if no diplomacy); deal 1 per player, Day or Night side.
    - **Step 3: Give Out Money**: 3 or 6 coins per player (or 4 if Edifices beginner); bank reserves and tokens.
    - Interactive checkoff system for tracking setup progress at the table.
- **Recent Build Logs**:
  ```
  > wonderscore@0.1.0 build
  > next build

  ▲ Next.js 16.2.6 (Turbopack)
    Creating an optimized production build ...
  ✓ Compiled successfully in 3.5s
    Running TypeScript ...
    Finished TypeScript in 4.6s ...
    Collecting page data using 11 workers ...
  ✓ Generating static pages using 11 workers (13/13) in 301ms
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
  ├ ○ /profile
  └ ○ /setup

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
