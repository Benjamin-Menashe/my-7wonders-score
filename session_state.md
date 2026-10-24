# 7 Wonders Score App (wonderscore) - Session State & Context

## 1. Core Objective
Maintain and enhance the companion scoring, rules, and game setup web application for the board game **7 Wonders** (`wonderscore`), supporting all official expansions (Cities, Edifices, Leaders, Team play), automated real-time score calculation, board persistence, user authentication, a complete interactive rules & effects reference, and a table setup companion.

---

## 2. Current Functional State & Verification

### Status: Fully Functional (0 Broken States)
- **Table Setup Companion (`/setup`)**:
  - Dedicated **Setup** page accessible directly from the header navigation (to the left of Rules).
  - Page header: `Quick Setup Guide`, subtitle `Quick step-by-step setup instructions`, and `Reset` configuration button.
  - Aligned UI theme and background with main page (`bg-gradient-to-b from-[#FDF5F0] via-[#F8E8E0] to-[#FDF5F0]`, warm parchment aesthetic, dark stone/brown `#5D4037` headers and accents).
  - Consistent emojis matching scoring sub-menus: `🏰 Cities`, `👑 Leaders`, `🏗️ Edifices`.
  - Streamlined configuration controls: edge-to-edge player count buttons (`3`–`8`), play mode (`Single` / `Team`), expansion toggles in a 3-column row with persistent column-aligned sub-sliders directly below each (`Diplomacy: With / Without`, `Experts: With / Without`, `Mode: Easy / Hard`), and persistent house rules.
  - Default configuration: 3 players, single mode, Cities ON with diplomacy, Leaders OFF (default with experts), Edifices OFF (default easy mode), remove cards OFF.
  - Edifices Easy Mode (+1 extra coin: 4 without leaders, 7 with leaders) integrated into Setup calculation and documented with a dedicated callout box under Edifices Setup in the Rules tab (`/help`).
  - Compact at-a-glance KPI dashboard: `Starting Money`, `Cards per Hand` (only starting cards), and `Age III Guilds`.
  - Concise 3-step setup instructions:
    - **Step 1. Cards**: Step titles unified in monospace font and pure black color (`Step 1. Cards`). Oval deal badges removed. Consistent card structure across Black City cards and Leaders: *First remove [cards]. Then [randomly draw / deal]... Return remaining cards to the box.* Removed `(Aggressive cards)` label and purple star leader recruitment reminder text.
    - **Step 2. Boards**: Step title unified in black monospace (`Step 2. Boards`). Always renders both **Boards to include** and **Boards to remove** across all 14 official boards (8 Base, 3 Cities, 2 Leaders, 1 Edifices), ensuring boards like Ur appear in the remove list when Edifices is inactive.
    - **Step 3. Coins**: Step title unified in black monospace (`Step 3. Coins`). Oval coins badge removed. Second bullet simplified to *"Put remaining coins in the center bank"*.
    - Interactive checkoff system for tracking setup progress at the table.
- **Cards Reference & Cost Functionality (`/help` -> "Cards" tab)**:
  - Full player-count distribution matrix (3–8 players) across Ages I, II, and III.
  - Interactive connected cost bars: clicking any regular Age card smoothly expands a connected bar directly below it showing construction costs (`/cards-help-images/` icons or green `FREE` badge).
  - Clean section headers without parentheses (**Guild Cards**, **City Cards**, **Leader Cards**).
  - Dynamic player-count fraction badges (e.g. 3 players: Guilds `5/15 cards`, City `9/42 cards`, Leaders `12/55 cards`).
  - All 18 card icons defringed with transparent backgrounds.
- **Rules Reference (`/help` -> "Rules" tab)**:
  - All sections and subsections default closed on load.
  - Includes explicit exception in Wonder stage construction rules for the **Great Wall** board (stages constructed in any order).
  - Includes Edifices Easy Mode (+1 coin) setup option documentation.
- **Workspace Hygiene**:
  - Development and editorial tools isolated in `helpers/`.
  - Rulebook PDFs consolidated in `rules_pdf/`.
  - Historical CSVs and bootstrap scripts archived in `data_archive/`.
- **Latest Production Build Verification**:
  ```
  ▲ Next.js 16.2.6 (Turbopack)
    Creating an optimized production build ...
  ✓ Compiled successfully in 3.7s
    Running TypeScript ...
    Finished TypeScript in 3.7s ...
    Collecting page data using 11 workers ...
  ✓ Generating static pages using 11 workers (13/13) in 277ms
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
  ```

---

## 3. Finalized Architectural Decisions
1. **Next.js App Router Structure**:
   - `src/app/setup/page.tsx`: Interactive table setup guide with dynamic calculations for player count, expansions, and house rules.
   - `src/app/help/page.tsx`: Rules, card costs, chains, and symbol effects reference.
   - `src/app/page.tsx`: Game scoring calculator and board state tracker.
2. **Game Saving & Persistence Resilience**:
   - Self-healing guest authentication via `ensureGuestUser`: automatically retrieves or recreates missing database guest records, setting the guest cookie on responses and eliminating 401 save errors.
   - Resilient update fallback (`PUT` -> `POST`): if updating an existing game returns 404 (e.g. deleted game or session migration), the app automatically creates a fresh game and syncs `savedGameId`.
   - Payload sanitization with `sanitizeScore`: guards all scores, board identifiers, and winner booleans against `NaN`/`undefined`/floats that cause Prisma database crashes.
   - Complete board & category score retrieval: `GET /api/games` selects all score fields (including `scoreWonder`, `scoreCommerce`, `scoreGuilds`, `scoreProjects`, `scoreDebt`, `scoreCity`, `scoreLeaders`).
   - Profile page strict player nickname isolation: only boards where the player name matches the user's nickname (displayName) are factored into personal stats (wins, average, top score, favorite board, history), allowing users to count scores for other players without contaminating personal stats.
3. **Execution Environment**:
   - Windows PowerShell environment requires running build/scripts via `cmd /c "npm run <script>"`.

---

## 4. Next 1-3 Immediate Subtasks
1. **Git Commit & Push**: Commit working tree changes across save endpoints, guest recovery, and profile stats.
2. **Production Deployment**: Deploy update to Vercel/production with Neon PostgreSQL database.
3. **Smoke Test**: Verify saving in Freeplay, Day & Night, and Teams tabs, followed by Profile stats check.
