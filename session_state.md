# 7 Wonders Score App (wonderscore) - Session State & Context

## 1. Core Objective
Maintain and enhance the companion scoring and rules web application for the board game **7 Wonders** (`wonderscore`), supporting all official expansions (Cities, Edifices, Leaders, Team play), automated real-time score calculation, board persistence, user authentication, and a complete interactive rules, effects dictionary, symbol chains, and card cost reference.

---

## 2. Current Functional State & Verification

### Status: Fully Functional (0 Broken States)
- **Cards Reference & Cost Functionality (`/help` -> "Cards" tab)**:
  - Tab renamed from "Card Distributions" to **Cards**.
  - Retains full player-count distribution matrix (3–8 players) across Ages I, II, and III.
  - Interactive connected cost bars: clicking any regular Age card smoothly expands a connected bar directly below it showing its construction cost (`/costs-help-images/` icons for Wood, Stone, Clay, Ore, Glass, Papyrus, Cloth, Coins 1–6) or a green `FREE` badge. Clicking again collapses the bar.
  - Multi-age cards (*Glassworks*, *Loom*, *Press*) maintain independent expand/collapse states via `${card.name}-${age}` keys.
  - Non-card distribution placeholders (*Black City Card* and *Purple Guild card*) remain non-clickable count rows.
  - All 71 regular Age cards verified in-browser across Ages I, II, and III via browser subagent.
  - Standalone card costs reviewer/editor tool maintained at [`cards_cost_editor.html`](file:///c:/Users/user/Documents/7Wonders/cards_cost_editor.html) and [`wonderscore/public/cards_cost_editor.html`](file:///c:/Users/user/Documents/7Wonders/wonderscore/public/cards_cost_editor.html).
- **Rules Reference & Formatting (`/help` -> "Rules" tab)**:
  - All rules sections and subsections default to **closed/collapsed** on page load.
  - Science scoring calculation callout box formatted with multiline support (`\n`) to prevent text overflowing the container.
  - Leaders endgame rules streamlined by removing the self-evident extended science squared list.
  - Leaders setup includes the **5-Card Leader Draft** house rule (start with 5 cards, last draft between 2 leaders: one drafted, one discarded).
  - Team play mandatory removals updated to include **Archimedes** (alongside *Gamers Guild*, *Midas*, *Makeda*, *Hatshepsut*).
  - Dedicated **House Rules & Variants** section added at the end of the rules (covering general game rules: *Optional Excluded Cards* and *Diplomacy-Free Variant*) with custom rose-amber styling and integrated search/sidebar nav.
- **Scoring Engine**:
  - Full support for Base game, Cities (Byzantium, Petra), Leaders (Roma, Abu Simbel with custom buried leader VP inputs), Edifices, and Team Play (2-board cumulative scoring).
  - Automatic science calculation with wild card / "Any Symbol" optimal partitioning algorithm.
- **Recent Build Logs**:
  ```
  > wonderscore@0.1.0 build
  > next build
  ▲ Next.js 16.2.6 (Turbopack)
  ✓ Compiled successfully in 18.2s
    Running TypeScript ...
    Finished TypeScript in 6.5s ...
  ✓ Generating static pages using 11 workers (12/12) in 389ms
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
1. **Card Costs Schema & Integration**:
   - Costs centralized in [`src/data/cardCosts.ts`](file:///c:/Users/user/Documents/7Wonders/wonderscore/src/data/cardCosts.ts) typing `CardCost` with individual counts (`coins`, `wood`, `stone`, `clay`, `ore`, `glass`, `papyrus`, `cloth`), `free` boolean, and `images` array referencing `/costs-help-images/*`.
   - Connected collapsible bar pattern: card element uses `rounded-t-lg rounded-b-none border-b-0` when open, seamlessly locking into the `rounded-b-lg border-x border-b -mt-[1px]` cost bar underneath.
   - Guilds, Cities, and Leaders cards intentionally omitted from cost bars in the Cards tab per design decision.
2. **Rules Organization & House Rules Isolation**:
   - Rules data in [`src/data/rules.ts`](file:///c:/Users/user/Documents/7Wonders/wonderscore/src/data/rules.ts) structured into modular sections (`base`, `leaders`, `cities`, `edifices`, `team`, `house-rules`).
   - General game house rules (*Optional Excluded Cards* and *Diplomacy-Free Variant*) are isolated from team-specific rules and housed in their own section at the bottom of the page.
   - Default collapse state: all sections and subsections initialized closed to avoid visual clutter and permit easy search exploration.
3. **Storage & Verification**:
   - `wonderscore` builds must be executed via `cmd /c "npm run build"` due to Windows PowerShell script execution policy constraints.

---

## 4. Next 1-3 Immediate Subtasks
1. **Commit & Push**: Stage and commit the validated changes (`cardCosts.ts`, `rules.ts`, `page.tsx`, and editor tools) to Git.
2. **Mobile Viewport Polish**: Test the Cards tab cost bar wrap behavior on narrow mobile viewports (360px–420px) to ensure icons and badges maintain neat alignment.
3. **Optional Deck Filters**: If desired, add quick category filters (Raw Materials, Manufactured Goods, Civilian, Scientific, Commercial, Military) to the Cards tab.
