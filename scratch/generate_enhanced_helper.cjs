const fs = require('fs');
const path = require('path');

const srcHelperPath = path.join(__dirname, '../wonderscore/public/cards_reference_helper.html');
const content = fs.readFileSync(srcHelperPath, 'utf-8');

// Extract CARDS array JSON
const cardsMatch = content.match(/const CARDS\s*=\s*(\[\s*\{[\s\S]*?\}\s*\]);/);
if (!cardsMatch) {
  console.error("Could not find CARDS array in helper!");
  process.exit(1);
}

const cardsJson = cardsMatch[1];
console.log(`Found CARDS array, length in chars: ${cardsJson.length}`);

// Available symbols list in cards-help-images
const AVAILABLE_SYMBOLS = [
  // Victory Points
  { name: '1VP.webp', category: 'VP', label: '1 VP' },
  { name: '2VP.webp', category: 'VP', label: '2 VP' },
  { name: '3VP.webp', category: 'VP', label: '3 VP' },
  { name: '4VP.webp', category: 'VP', label: '4 VP' },
  { name: '5VP.webp', category: 'VP', label: '5 VP' },
  { name: '6VP.webp', category: 'VP', label: '6 VP' },
  { name: '7VP.webp', category: 'VP', label: '7 VP' },
  { name: '8VP.webp', category: 'VP', label: '8 VP' },
  // Resources
  { name: 'Wood.webp', category: 'Resource', label: 'Wood' },
  { name: 'Stone.webp', category: 'Resource', label: 'Stone' },
  { name: 'Clay.webp', category: 'Resource', label: 'Clay' },
  { name: 'Ore.webp', category: 'Resource', label: 'Ore' },
  { name: 'Glass.webp', category: 'Resource', label: 'Glass' },
  { name: 'Papyrus.webp', category: 'Resource', label: 'Papyrus' },
  { name: 'Cloth.webp', category: 'Resource', label: 'Cloth' },
  // Science
  { name: 'Any_Science.png', category: 'Science', label: 'Any Science' },
  { name: 'Compass.webp', category: 'Science', label: 'Compass' },
  { name: 'Gear.webp', category: 'Science', label: 'Gear' },
  { name: 'Tablet.webp', category: 'Science', label: 'Tablet' },
  { name: 'Spy_Science.png', category: 'Science', label: 'Spy Science' },
  // Military & Tokens
  { name: 'Shield.webp', category: 'Military & Tokens', label: 'Shield' },
  { name: 'Dove.png', category: 'Military & Tokens', label: 'Peace / Dove' },
  { name: 'Defeat_Token.png', category: 'Military & Tokens', label: 'Defeat Token' },
  { name: 'Victory_Token.png', category: 'Military & Tokens', label: 'Victory Token' },
  { name: 'Debt_Token.png', category: 'Military & Tokens', label: 'Debt Token' },
  { name: 'Wonder_Stage.png', category: 'Military & Tokens', label: 'Wonder Stage' },
  { name: 'Discard_Free.png', category: 'Military & Tokens', label: 'Discard Free' },
  // Card Colors
  { name: 'Brown.png', category: 'Card Colors', label: 'Brown (Raw Material)' },
  { name: 'Gray.png', category: 'Card Colors', label: 'Gray (Manufactured)' },
  { name: 'Blue.png', category: 'Card Colors', label: 'Blue (Civic)' },
  { name: 'Yellow.png', category: 'Card Colors', label: 'Yellow (Commercial)' },
  { name: 'Green.png', category: 'Card Colors', label: 'Green (Scientific)' },
  { name: 'Red.png', category: 'Card Colors', label: 'Red (Military)' },
  { name: 'Purple.png', category: 'Card Colors', label: 'Purple (Guilds)' },
  { name: 'Black.png', category: 'Card Colors', label: 'Black (Cities)' },
  // Commercial
  { name: 'Arena.png', category: 'Commercial', label: 'Arena' },
  { name: 'Bazar.png', category: 'Commercial', label: 'Bazar' },
  { name: 'Car.png', category: 'Commercial', label: 'Caravansery' },
  { name: 'Forum.png', category: 'Commercial', label: 'Forum' },
  { name: 'Market.png', category: 'Commercial', label: 'Marketplace' },
  { name: 'Post.png', category: 'Commercial', label: 'Trading Post' },
  { name: 'Tavern.png', category: 'Commercial', label: 'Tavern' },
  { name: 'Vine.png', category: 'Commercial', label: 'Vineyard' },
  { name: 'East.png', category: 'Commercial', label: 'East Post' },
  { name: 'West.png', category: 'Commercial', label: 'West Post' },
  // Coins
  { name: 'Coin-1.webp', category: 'Coins', label: '1 Coin' },
  { name: 'Coin-2.webp', category: 'Coins', label: '2 Coins' },
  { name: 'Coin-3.webp', category: 'Coins', label: '3 Coins' },
  { name: 'Coin-4.webp', category: 'Coins', label: '4 Coins' },
  { name: 'Coin-5.webp', category: 'Coins', label: '5 Coins' },
  { name: 'Coin-6.webp', category: 'Coins', label: '6 Coins' },
  { name: 'Coin-A.webp', category: 'Coins', label: 'Coin Token' }
];

const newHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>7 Wonders - Cards, Costs & Effects Verifier</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800;900&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg: #0d1117;
      --surface: #161b22;
      --surface-card: #1c2128;
      --border: #30363d;
      --border-accent: #484f58;
      --text: #f0f6fc;
      --text-muted: #8b949e;
      --amber: #f59e0b;
      --purple: #a855f7;
      --purple-bg: rgba(168, 85, 247, 0.15);
      --purple-border: #7e22ce;
      --black-card-bg: rgba(30, 41, 59, 0.7);
      --black-card-border: #475569;
      --leader-gold-bg: rgba(245, 158, 11, 0.15);
      --leader-gold-border: #d97706;
      --emerald: #10b981;
      --emerald-bg: rgba(16, 185, 129, 0.15);
      --emerald-border: #059669;
      --blue: #3b82f6;
      --red: #ef4444;
      --red-bg: rgba(239, 68, 68, 0.15);
      --red-border: #dc2626;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Inter', -apple-system, sans-serif; }
    body { background-color: var(--bg); color: var(--text); min-height: 100vh; padding-bottom: 80px; }

    header {
      position: sticky;
      top: 0;
      z-index: 50;
      background: rgba(22, 27, 34, 0.95);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border);
      padding: 14px 24px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
    }

    .header-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .brand-icon {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background: linear-gradient(135deg, #f59e0b, #b45309);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
      box-shadow: 0 2px 8px rgba(245, 158, 11, 0.3);
    }

    .brand-title {
      font-family: 'Cinzel', serif;
      font-size: 1.25rem;
      font-weight: 800;
      color: #fbbf24;
      letter-spacing: 0.5px;
    }

    .brand-subtitle {
      font-size: 0.76rem;
      color: var(--text-muted);
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 7px 14px;
      border-radius: 8px;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      border: 1px solid transparent;
      transition: all 0.15s ease;
      color: white;
      white-space: nowrap;
    }

    .btn-sm {
      padding: 4px 10px;
      font-size: 0.72rem;
      border-radius: 6px;
    }

    .btn-primary { background: #d97706; }
    .btn-primary:hover { background: #b45309; }
    .btn-outline { background: var(--surface-card); border-color: var(--border); color: var(--text); }
    .btn-outline:hover { border-color: var(--border-accent); background: #262c36; }
    .btn-success { background: #059669; }
    .btn-success:hover { background: #047857; }
    .btn-blue { background: #2563eb; }
    .btn-blue:hover { background: #1d4ed8; }
    .btn-purple { background: #7c3aed; }
    .btn-purple:hover { background: #6d28d9; }
    .btn-danger { background: #dc2626; }
    .btn-danger:hover { background: #b91c1c; }

    .controls-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }

    .tabs {
      display: flex;
      background: var(--surface-card);
      padding: 4px;
      border-radius: 10px;
      border: 1px solid var(--border);
      gap: 3px;
    }

    .tab-btn {
      padding: 6px 13px;
      border-radius: 7px;
      border: none;
      background: transparent;
      color: var(--text-muted);
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.15s;
    }

    .tab-btn:hover { color: var(--text); }
    .tab-btn.active { background: #21262d; color: #fbbf24; box-shadow: 0 1px 4px rgba(0,0,0,0.3); font-weight: 700; }

    .sub-filters {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .select-dropdown {
      background: var(--surface-card);
      border: 1px solid var(--border);
      color: var(--text);
      padding: 6px 12px;
      border-radius: 8px;
      font-size: 0.78rem;
      outline: none;
      cursor: pointer;
    }

    .select-dropdown:hover { border-color: var(--border-accent); }

    .search-box {
      position: relative;
      display: flex;
      align-items: center;
    }

    .search-input {
      background: var(--surface-card);
      border: 1px solid var(--border);
      color: var(--text);
      padding: 6px 12px 6px 32px;
      border-radius: 8px;
      font-size: 0.78rem;
      width: 220px;
      outline: none;
      transition: all 0.2s;
    }

    .search-input:focus {
      border-color: #f59e0b;
      width: 260px;
      box-shadow: 0 0 0 2px rgba(245, 158, 11, 0.2);
    }

    .search-icon {
      position: absolute;
      left: 10px;
      font-size: 13px;
      color: var(--text-muted);
      pointer-events: none;
    }

    .stats-container {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 12px;
      padding: 16px 24px;
      max-width: 1500px;
      margin: 0 auto;
    }

    .stat-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 12px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .stat-label {
      font-size: 0.72rem;
      color: var(--text-muted);
      text-transform: uppercase;
      font-weight: 600;
      letter-spacing: 0.5px;
    }

    .stat-val {
      font-size: 1.3rem;
      font-weight: 800;
      margin-top: 2px;
    }

    .content-area {
      max-width: 1500px;
      margin: 0 auto;
      padding: 0 24px;
    }

    .section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
      padding-bottom: 8px;
      border-bottom: 1px solid var(--border);
    }

    .section-title {
      font-family: 'Cinzel', serif;
      font-size: 1.15rem;
      font-weight: 700;
      color: #fbbf24;
    }

    .cards-grid {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .table-header {
      display: grid;
      grid-template-columns: 210px 190px 1fr 105px 230px 100px;
      padding: 8px 16px;
      font-size: 0.7rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #64748b;
      font-weight: 700;
      gap: 14px;
    }

    .card-row {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 14px 16px;
      display: grid;
      grid-template-columns: 210px 190px 1fr 105px 230px 100px;
      gap: 14px;
      align-items: center;
      transition: all 0.2s ease;
      position: relative;
    }

    .card-row:hover {
      border-color: var(--border-accent);
      background: #181e26;
      box-shadow: 0 4px 12px rgba(0,0,0,0.25);
    }

    .card-row.verified {
      border-color: rgba(16, 185, 129, 0.4);
      background: rgba(16, 185, 129, 0.03);
    }

    .card-row.custom-cost {
      border-left: 3px solid #3b82f6;
    }

    .card-row.custom-effect {
      border-right: 3px solid #a855f7;
    }

    .col-name {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .card-title {
      font-family: 'Cinzel', serif;
      font-size: 0.95rem;
      font-weight: 700;
      color: #f1f5f9;
      line-height: 1.25;
    }

    .badges-line {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      padding: 2px 7px;
      border-radius: 5px;
      font-size: 0.68rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.4px;
    }

    .badge-guild { background: var(--purple-bg); color: #c084fc; border: 1px solid var(--purple-border); }
    .badge-city { background: var(--black-card-bg); color: #cbd5e1; border: 1px solid var(--black-card-border); }
    .badge-leader { background: var(--leader-gold-bg); color: #fbbf24; border: 1px solid var(--leader-gold-border); }
    .badge-age { background: #21262d; color: #8b949e; border: 1px solid #30363d; }
    .badge-custom-cost { background: rgba(59, 130, 246, 0.15); color: #60a5fa; border: 1px solid #2563eb; }

    .col-cost {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .cost-icons-box {
      display: flex;
      align-items: center;
      gap: 4px;
      flex-wrap: wrap;
      min-height: 28px;
    }

    .cost-img {
      width: 24px;
      height: 24px;
      object-fit: contain;
      filter: drop-shadow(0 1px 2px rgba(0,0,0,0.4));
    }

    .free-pill {
      font-size: 0.72rem;
      font-weight: 800;
      color: #10b981;
      background: rgba(16, 185, 129, 0.15);
      border: 1px solid rgba(16, 185, 129, 0.3);
      padding: 2px 8px;
      border-radius: 6px;
      letter-spacing: 0.5px;
    }

    .cost-text {
      font-size: 0.72rem;
      color: #94a3b8;
      line-height: 1.3;
    }

    .btn-edit-cost {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px 8px;
      font-size: 0.7rem;
      font-weight: 600;
      background: rgba(59, 130, 246, 0.12);
      border: 1px solid rgba(59, 130, 246, 0.3);
      color: #93c5fd;
      border-radius: 5px;
      cursor: pointer;
      width: fit-content;
      transition: all 0.15s;
    }

    .btn-edit-cost:hover {
      background: rgba(59, 130, 246, 0.25);
      color: #ffffff;
      border-color: #3b82f6;
    }

    .col-effect {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding-right: 8px;
    }

    .effect-desc {
      font-size: 0.8rem;
      color: #e2e8f0;
      line-height: 1.4;
    }

    .effect-target-pill {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 0.68rem;
      font-weight: 600;
      color: #fbbf24;
      background: rgba(245, 158, 11, 0.1);
      border: 1px solid rgba(245, 158, 11, 0.25);
      padding: 1px 6px;
      border-radius: 4px;
      width: fit-content;
    }

    .col-rulebook {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      text-align: center;
    }

    .rulebook-thumb-box {
      width: 58px;
      height: 58px;
      background: #ffffff;
      border: 1px solid var(--border);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      cursor: pointer;
      transition: transform 0.15s ease, box-shadow 0.15s ease;
    }

    .rulebook-thumb-box:hover {
      transform: scale(1.1);
      box-shadow: 0 4px 12px rgba(0,0,0,0.5);
      border-color: #f59e0b;
    }

    .rulebook-thumb {
      max-width: 92%;
      max-height: 92%;
      object-fit: contain;
    }

    .btn-use-tile {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      padding: 2px 6px;
      font-size: 0.66rem;
      font-weight: 600;
      background: rgba(168, 85, 247, 0.12);
      border: 1px solid rgba(168, 85, 247, 0.35);
      color: #d8b4fe;
      border-radius: 5px;
      cursor: pointer;
      transition: all 0.15s;
      white-space: nowrap;
    }

    .btn-use-tile:hover {
      background: rgba(168, 85, 247, 0.3);
      color: #ffffff;
      border-color: #a855f7;
    }

    .col-effect-status {
      display: flex;
      flex-direction: column;
      gap: 6px;
      align-items: center;
      text-align: center;
    }

    .icon-preview-box {
      width: 46px;
      height: 46px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px dashed var(--border);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      position: relative;
    }

    .icon-preview-box.has-icon {
      border: 1px solid rgba(255,255,255,0.15);
      background: rgba(255, 255, 255, 0.08);
    }

    .icon-preview-box.is-white-bg {
      background: #ffffff !important;
      border: 1px solid #cbd5e1;
    }

    .icon-thumb {
      max-width: 85%;
      max-height: 85%;
      object-fit: contain;
      filter: drop-shadow(0 1px 3px rgba(0,0,0,0.3));
    }

    .status-badge {
      font-size: 0.66rem;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 5px;
      letter-spacing: 0.3px;
      display: inline-flex;
      align-items: center;
      gap: 3px;
    }

    .status-ready { background: var(--emerald-bg); color: #34d399; border: 1px solid var(--emerald-border); }
    .status-tile { background: var(--purple-bg); color: #c084fc; border: 1px solid var(--purple-border); }
    .status-custom { background: rgba(59, 130, 246, 0.15); color: #60a5fa; border: 1px solid #2563eb; }
    .status-no-image { background: rgba(148, 163, 184, 0.15); color: #cbd5e1; border: 1px solid #64748b; }
    .status-needs { background: var(--red-bg); color: #f87171; border: 1px solid var(--red-border); }

    .effect-actions-bar {
      display: flex;
      align-items: center;
      gap: 4px;
      flex-wrap: wrap;
      justify-content: center;
    }

    .btn-act {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      padding: 2px 6px;
      font-size: 0.66rem;
      font-weight: 600;
      border-radius: 5px;
      border: 1px solid var(--border);
      background: var(--surface-card);
      color: var(--text-muted);
      cursor: pointer;
      transition: all 0.15s;
    }

    .btn-act:hover {
      background: #262c36;
      color: var(--text);
      border-color: var(--border-accent);
    }

    .col-verify {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }

    .verify-btn {
      width: 36px;
      height: 36px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--surface-card);
      color: var(--text-muted);
      font-size: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .verify-btn:hover {
      border-color: #10b981;
      color: #10b981;
      transform: scale(1.05);
    }

    .card-row.verified .verify-btn {
      background: #059669;
      border-color: #10b981;
      color: white;
      box-shadow: 0 0 10px rgba(16, 185, 129, 0.4);
    }

    /* Modal Styling */
    .modal-backdrop {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 100;
      background: rgba(0, 0, 0, 0.75);
      backdrop-filter: blur(6px);
      align-items: center;
      justify-content: center;
      padding: 16px;
    }

    .modal-card {
      background: #161b22;
      border: 1px solid var(--border);
      border-radius: 14px;
      max-width: 650px;
      width: 100%;
      max-height: 85vh;
      overflow-y: auto;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
      display: flex;
      flex-direction: column;
    }

    .modal-header {
      padding: 16px 20px;
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: sticky;
      top: 0;
      background: #161b22;
      z-index: 2;
    }

    .modal-body {
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .modal-footer {
      padding: 14px 20px;
      border-top: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 10px;
      background: #161b22;
      position: sticky;
      bottom: 0;
      z-index: 2;
    }

    /* Cost Editor Grid */
    .resource-counter-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
      gap: 10px;
    }

    .resource-counter-item {
      background: #1c2128;
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 8px 10px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
    }

    .resource-counter-item.active {
      border-color: #3b82f6;
      background: rgba(59, 130, 246, 0.08);
    }

    .counter-controls {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .btn-counter {
      width: 26px;
      height: 26px;
      border-radius: 6px;
      border: 1px solid var(--border);
      background: #21262d;
      color: var(--text);
      font-size: 14px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    .btn-counter:hover {
      background: #30363d;
      color: #fbbf24;
    }

    .counter-val {
      font-size: 0.95rem;
      font-weight: 800;
      min-width: 20px;
      text-align: center;
    }

    /* Symbol Grid */
    .symbols-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
      gap: 8px;
      max-height: 380px;
      overflow-y: auto;
      padding: 4px;
    }

    .symbol-card {
      background: #1c2128;
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 8px 4px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      transition: all 0.15s;
    }

    .symbol-card:hover {
      border-color: #f59e0b;
      transform: translateY(-2px);
      background: #21262d;
    }

    .symbol-card.selected {
      border-color: #10b981;
      background: rgba(16, 185, 129, 0.15);
    }

    .symbol-card-img {
      width: 38px;
      height: 38px;
      object-fit: contain;
      filter: drop-shadow(0 1px 3px rgba(0,0,0,0.5));
    }

    .symbol-card-name {
      font-size: 0.65rem;
      color: #94a3b8;
      text-align: center;
      word-break: break-all;
      max-width: 74px;
    }

    .symbol-categories {
      display: flex;
      gap: 4px;
      flex-wrap: wrap;
    }

    .symbol-cat-btn {
      padding: 4px 10px;
      font-size: 0.72rem;
      border-radius: 6px;
      border: 1px solid var(--border);
      background: var(--surface-card);
      color: var(--text-muted);
      cursor: pointer;
    }

    .symbol-cat-btn.active {
      background: #d97706;
      color: white;
      border-color: #d97706;
      font-weight: 700;
    }

    .code-export {
      width: 100%;
      height: 280px;
      background: #090d13;
      border: 1px solid var(--border);
      border-radius: 8px;
      color: #a5d6ff;
      font-family: monospace;
      font-size: 0.76rem;
      padding: 12px;
      resize: none;
    }
  </style>
</head>
<body>

  <header>
    <div class="header-top">
      <div class="brand">
        <div class="brand-icon">🏛️</div>
        <div>
          <h1 class="brand-title">7 Wonders — Cards, Costs & Effects Verifier</h1>
          <p class="brand-subtitle">Visual cost editor & effect image manager for Guilds, City cards, and Leaders</p>
        </div>
      </div>
      <div class="header-actions">
        <button class="btn btn-outline" id="btn-export-header" onclick="openExportModal()">📋 Export / Save Overrides</button>
        <button class="btn btn-success" id="btn-verify-all-header" onclick="toggleAllVerified()">✔️ Mark All Verified</button>
        <button class="btn btn-primary" id="btn-reset-all-header" onclick="resetAllOverrides()">↺ Reset All</button>
      </div>
    </div>

    <div class="controls-row">
      <div class="tabs">
        <button class="tab-btn active" onclick="setCategoryFilter('all', this)">All Cards (112)</button>
        <button class="tab-btn" onclick="setCategoryFilter('Guild', this)">Guilds (15)</button>
        <button class="tab-btn" onclick="setCategoryFilter('City Card', this)">City Cards (42)</button>
        <button class="tab-btn" onclick="setCategoryFilter('Leader', this)">Leaders (55)</button>
      </div>

      <div class="sub-filters">
        <select class="select-dropdown" id="status-filter" onchange="applyFilters()">
          <option value="all">All Image Statuses</option>
          <option value="verified">✅ Verified Cards</option>
          <option value="unverified">⏳ Unverified Cards</option>
          <option value="custom_cost">✏️ Modified Costs</option>
          <option value="tile">🖼️ Rulebook Tiles</option>
          <option value="custom_symbol">🎨 Custom Symbols</option>
          <option value="no_image">🚫 No Image (TBD)</option>
        </select>

        <select class="select-dropdown" id="age-filter" onchange="applyFilters()">
          <option value="all">All Ages / Stages</option>
          <option value="1">Age I (City)</option>
          <option value="2">Age II (City)</option>
          <option value="3">Age III (City / Guilds)</option>
        </select>

        <div class="search-box">
          <span class="search-icon">🔍</span>
          <input type="text" id="search-input" class="search-input" placeholder="Search card name or effect..." oninput="applyFilters()">
        </div>
      </div>
    </div>
  </header>

  <div class="stats-container">
    <div class="stat-card">
      <div>
        <div class="stat-label">Total Cards</div>
        <div class="stat-val" id="stat-total">112</div>
      </div>
      <div style="font-size: 26px;">🃏</div>
    </div>
    <div class="stat-card">
      <div>
        <div class="stat-label">Verified Checked</div>
        <div class="stat-val" id="stat-verified" style="color: #10b981;">0 / 112</div>
      </div>
      <div style="font-size: 26px;">✅</div>
    </div>
    <div class="stat-card">
      <div>
        <div class="stat-label">Effect Tiles Used</div>
        <div class="stat-val" id="stat-tiles" style="color: #c084fc;">0</div>
      </div>
      <div style="font-size: 26px;">🖼️</div>
    </div>
    <div class="stat-card">
      <div>
        <div class="stat-label">Custom Symbols</div>
        <div class="stat-val" id="stat-symbols" style="color: #60a5fa;">0</div>
      </div>
      <div style="font-size: 26px;">🎨</div>
    </div>
    <div class="stat-card">
      <div>
        <div class="stat-label">No Image (TBD)</div>
        <div class="stat-val" id="stat-no-image" style="color: #cbd5e1;">0</div>
      </div>
      <div style="font-size: 26px;">🚫</div>
    </div>
    <div class="stat-card">
      <div>
        <div class="stat-label">Modified Costs</div>
        <div class="stat-val" id="stat-custom-costs" style="color: #38bdf8;">0</div>
      </div>
      <div style="font-size: 26px;">🪙</div>
    </div>
  </div>

  <main class="content-area">
    <div class="section-header">
      <h2 class="section-title" id="section-title">All Cards (112)</h2>
      <div style="font-size: 0.8rem; color: var(--text-muted);" id="visible-count">Showing 112 cards</div>
    </div>

    <div class="table-header">
      <div>Card / Category</div>
      <div>Construction Cost</div>
      <div>Exact Specific Effect</div>
      <div style="text-align: center;">Rulebook Tile</div>
      <div style="text-align: center;">Effect Image Status</div>
      <div style="text-align: center;">Verify</div>
    </div>

    <div class="cards-grid" id="cards-container"></div>
  </main>

  <!-- Rulebook Tile Preview Modal -->
  <div class="modal-backdrop" id="img-modal" onclick="closeImgModal()">
    <div class="modal-card" onclick="event.stopPropagation()">
      <div class="modal-header">
        <h3 id="modal-card-name" style="font-family: 'Cinzel', serif; color: #fbbf24;">Card Effect</h3>
        <button onclick="closeImgModal()" style="border:none; background:none; color:#8b949e; font-size:1.4rem; cursor:pointer;">✕</button>
      </div>
      <div class="modal-body" style="align-items: center;">
        <img id="modal-img-src" src="" alt="Rulebook Tile" style="max-height: 260px; max-width: 100%; object-fit: contain; background: #fff; padding: 10px; border-radius: 8px;">
        <p id="modal-card-desc" style="font-size: 0.9rem; color: #e2e8f0; text-align: center; line-height: 1.5;"></p>
      </div>
      <div class="modal-footer">
        <button class="btn btn-outline" onclick="closeImgModal()">Close</button>
      </div>
    </div>
  </div>

  <!-- Cost Editor Modal -->
  <div class="modal-backdrop" id="cost-modal" onclick="closeCostModal()">
    <div class="modal-card" style="max-width: 680px;" onclick="event.stopPropagation()">
      <div class="modal-header">
        <div>
          <h3 id="cost-modal-title" style="font-family: 'Cinzel', serif; color: #fbbf24;">Edit Construction Cost</h3>
          <p id="cost-modal-subtitle" style="font-size: 0.76rem; color: var(--text-muted);"></p>
        </div>
        <button onclick="closeCostModal()" style="border:none; background:none; color:#8b949e; font-size:1.4rem; cursor:pointer;">✕</button>
      </div>
      <div class="modal-body">
        <!-- Live Preview -->
        <div style="background: #12161c; border: 1px solid var(--border); border-radius: 10px; padding: 14px; display: flex; flex-direction: column; gap: 8px;">
          <div style="font-size: 0.72rem; text-transform: uppercase; color: #94a3b8; font-weight: 700;">Live Cost Preview:</div>
          <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
            <div id="cost-modal-icons" style="display: flex; align-items: center; gap: 4px; min-height: 28px;"></div>
            <div id="cost-modal-text" style="font-size: 0.82rem; font-weight: 700; color: #fbbf24;"></div>
          </div>
        </div>

        <!-- Resources +/- Grid -->
        <div>
          <div style="font-size: 0.75rem; font-weight: 700; color: #cbd5e1; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;">
            <span>Add / Remove Resources:</span>
            <button class="btn btn-sm btn-outline" onclick="setCostModalFree()">🆓 Set Free (0 Cost)</button>
          </div>
          <div class="resource-counter-grid" id="cost-resource-grid"></div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-outline" id="btn-cost-reset-default" onclick="resetCostModalDefault()">↺ Reset to Default</button>
        <button class="btn btn-outline" id="btn-cost-cancel" onclick="closeCostModal()">Cancel</button>
        <button class="btn btn-blue" id="btn-save-cost" onclick="saveCostModal()">💾 Save Cost</button>
      </div>
    </div>
  </div>

  <!-- Symbol Gallery Modal -->
  <div class="modal-backdrop" id="symbol-modal" onclick="closeSymbolModal()">
    <div class="modal-card" style="max-width: 720px;" onclick="event.stopPropagation()">
      <div class="modal-header">
        <div>
          <h3 id="symbol-modal-title" style="font-family: 'Cinzel', serif; color: #fbbf24;">Choose Symbol Image</h3>
          <p style="font-size: 0.76rem; color: var(--text-muted);">Select from transparent icons in public/cards-help-images</p>
        </div>
        <button onclick="closeSymbolModal()" style="border:none; background:none; color:#8b949e; font-size:1.4rem; cursor:pointer;">✕</button>
      </div>
      <div class="modal-body">
        <!-- Search and Category Filters -->
        <div style="display: flex; gap: 8px; flex-direction: column;">
          <input type="text" id="symbol-search-input" class="search-input" style="width: 100%;" placeholder="Search symbol name (e.g. Shield, Wood, 3VP, Blue, Coin)..." oninput="filterSymbolGallery()">
          <div class="symbol-categories" id="symbol-category-bar"></div>
        </div>

        <!-- Symbols Grid -->
        <div class="symbols-grid" id="symbols-grid"></div>

        <!-- Custom Combo input -->
        <div style="border-top: 1px solid var(--border); padding-top: 10px; display: flex; align-items: center; gap: 10px;">
          <div style="font-size: 0.75rem; color: #94a3b8; white-space: nowrap;">Custom Symbol / Combo:</div>
          <input type="text" id="custom-symbol-text" class="search-input" style="flex: 1;" placeholder="e.g. Shield, Shield or Coin-4.webp">
          <button class="btn btn-sm btn-primary" onclick="applyCustomSymbolInput()">Apply Custom</button>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-outline" onclick="closeSymbolModal()">Cancel</button>
      </div>
    </div>
  </div>

  <!-- Export / Save Modal -->
  <div class="modal-backdrop" id="export-modal" onclick="closeExportModal()">
    <div class="modal-card" style="max-width: 780px;" onclick="event.stopPropagation()">
      <div class="modal-header">
        <h3 style="font-family: 'Cinzel', serif; color: #fbbf24;">Export & Apply Overrides</h3>
        <button onclick="closeExportModal()" style="border:none; background:none; color:#8b949e; font-size:1.4rem; cursor:pointer;">✕</button>
      </div>
      <div class="modal-body">
        <p style="font-size: 0.82rem; color: var(--text-muted);">
          All your verified cards, modified costs, effect tiles, and symbol choices are saved in browser storage.
          You can copy the updated TypeScript definition or click "Apply to Project Files" to automatically save into <code>cardCosts.ts</code> and <code>cardImages.ts</code>!
        </p>
        <textarea id="export-code-area" class="code-export" readonly></textarea>
        <div id="export-status-msg" style="font-size: 0.8rem; font-weight: 600; min-height: 18px;"></div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-outline" onclick="closeExportModal()">Close</button>
        <button class="btn btn-outline" onclick="copyExportCode()">📋 Copy TypeScript Code</button>
        <button class="btn btn-success" onclick="applyOverridesToProject()">💾 Apply to Project Files</button>
      </div>
    </div>
  </div>

  <script>
    const CARDS = ${cardsJson};
    const AVAILABLE_SYMBOLS = ${JSON.stringify(AVAILABLE_SYMBOLS, null, 2)};

    const STORAGE_KEY_VERIFIED = '7wonders_cards_verified_state_v1';
    const STORAGE_KEY_COSTS = '7wonders_cards_cost_overrides_v1';
    const STORAGE_KEY_EFFECTS = '7wonders_cards_effect_overrides_v1';

    const candidatePrefixes = [
      './wonderscore/public',
      './public',
      '.',
      '',
      '../public',
      '../../public'
    ];

    let workingPrefix = './wonderscore/public';
    let verifiedSet = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_VERIFIED) || '[]'));
    let costOverrides = JSON.parse(localStorage.getItem(STORAGE_KEY_COSTS) || '{}');
    let effectOverrides = JSON.parse(localStorage.getItem(STORAGE_KEY_EFFECTS) || '{}');
    let activeCategory = 'all';

    // Store original cards baseline for reset
    const DEFAULT_CARDS_MAP = {};
    CARDS.forEach(c => {
      DEFAULT_CARDS_MAP[c.name] = {
        cost: JSON.parse(JSON.stringify(c.cost || {})),
        costText: c.costText,
        costImages: [...(c.costImages || [])],
        smallIcon: c.smallIcon,
        smallIconName: c.smallIconName,
        status: c.status
      };
    });

    // Apply stored overrides on startup
    function applySavedOverridesToMemory() {
      CARDS.forEach(c => {
        if (costOverrides[c.name]) {
          const ov = costOverrides[c.name];
          c.cost = JSON.parse(JSON.stringify(ov.cost || {}));
          c.costText = ov.costText;
          c.costImages = [...(ov.costImages || [])];
          c.hasCustomCost = true;
        }
        if (effectOverrides[c.name]) {
          const ov = effectOverrides[c.name];
          c.effectOverrideType = ov.type; // 'tile' | 'custom_symbol' | 'no_image'
          c.smallIcon = ov.smallIcon;
          c.smallIconName = ov.smallIconName;
          c.status = ov.status || c.status;
          c.isWhiteBg = ov.isWhiteBg || false;
        }
      });
    }
    applySavedOverridesToMemory();

    function normalizePath(p) {
      if (!p) return '';
      let s = p.replace(/^[./]+/, '');
      if (s.indexOf('public/') === 0) s = s.substring(7);
      return s;
    }

    CARDS.forEach(c => {
      if (c.smallIcon && !c.smallIcon.match(/\.(webp|png|jpg|jpeg)$/i)) {
        c.smallIcon = c.smallIcon + '.webp';
        c.smallIconName = (c.smallIconName || 'Shield') + '.webp';
      }
    });

    function getImgUrl(rawPath) {
      if (!rawPath) return '';
      const norm = normalizePath(rawPath);
      return workingPrefix ? (workingPrefix + '/' + norm) : ('/' + norm);
    }

    function handleImgError(img, rawPath) {
      if (img.dataset.failed) return;
      img.dataset.failed = 'true';
      img.style.opacity = '0.35';
    }

    function detectWorkingPrefix(callback) {
      if (window.location.protocol.startsWith('http')) {
        workingPrefix = '';
        callback('');
        return;
      }
      const testFile = 'costs-help-images/Wood.webp';
      let idx = 0;

      function tryNext() {
        if (idx >= candidatePrefixes.length) {
          callback('./wonderscore/public');
          return;
        }
        const prefix = candidatePrefixes[idx++];
        const testImg = new Image();
        testImg.onload = () => callback(prefix);
        testImg.onerror = () => tryNext();
        testImg.src = prefix ? (prefix + '/' + testFile) : ('/' + testFile);
      }
      tryNext();
    }

    // --- VERIFICATION TOGGLE ---
    function toggleVerified(cardName) {
      if (verifiedSet.has(cardName)) {
        verifiedSet.delete(cardName);
      } else {
        verifiedSet.add(cardName);
      }
      localStorage.setItem(STORAGE_KEY_VERIFIED, JSON.stringify([...verifiedSet]));
      updateStats();
      applyFilters();
    }

    function toggleAllVerified() {
      CARDS.forEach(c => verifiedSet.add(c.name));
      localStorage.setItem(STORAGE_KEY_VERIFIED, JSON.stringify([...verifiedSet]));
      updateStats();
      applyFilters();
    }

    function resetAllOverrides() {
      if (confirm('Reset all verified checks, modified costs, and custom effect overrides?')) {
        verifiedSet.clear();
        costOverrides = {};
        effectOverrides = {};
        localStorage.removeItem(STORAGE_KEY_VERIFIED);
        localStorage.removeItem(STORAGE_KEY_COSTS);
        localStorage.removeItem(STORAGE_KEY_EFFECTS);

        CARDS.forEach(c => {
          const def = DEFAULT_CARDS_MAP[c.name];
          if (def) {
            c.cost = JSON.parse(JSON.stringify(def.cost));
            c.costText = def.costText;
            c.costImages = [...def.costImages];
            c.smallIcon = def.smallIcon;
            c.smallIconName = def.smallIconName;
            c.status = def.status;
            delete c.hasCustomCost;
            delete c.effectOverrideType;
            delete c.isWhiteBg;
          }
        });

        updateStats();
        applyFilters();
      }
    }

    // --- STATS UPDATE ---
    function updateStats() {
      document.getElementById('stat-total').innerText = CARDS.length;
      document.getElementById('stat-verified').innerText = verifiedSet.size + ' / ' + CARDS.length;

      let tilesCount = 0;
      let symbolsCount = 0;
      let noImgCount = 0;
      let customCostCount = 0;

      CARDS.forEach(c => {
        if (c.hasCustomCost) customCostCount++;
        if (c.effectOverrideType === 'tile') tilesCount++;
        else if (c.effectOverrideType === 'custom_symbol') symbolsCount++;
        else if (c.effectOverrideType === 'no_image') noImgCount++;
      });

      document.getElementById('stat-tiles').innerText = tilesCount;
      document.getElementById('stat-symbols').innerText = symbolsCount;
      document.getElementById('stat-no-image').innerText = noImgCount;
      document.getElementById('stat-custom-costs').innerText = customCostCount;
    }

    // --- FILTERS & RENDERING ---
    function setCategoryFilter(cat, btn) {
      activeCategory = cat;
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const titleMap = {
        'all': 'All Cards (112)',
        'Guild': 'Guild Cards (15) — Age III Purple Cards',
        'City Card': 'City Cards (42) — Black Cards (Ages I, II, III)',
        'Leader': 'Leader Cards (55) — White/Gold Recruitment Cards'
      };
      document.getElementById('section-title').innerText = titleMap[cat] || 'Cards';
      applyFilters();
    }

    function applyFilters() {
      const ageVal = document.getElementById('age-filter').value;
      const statusVal = document.getElementById('status-filter').value;
      const searchVal = document.getElementById('search-input').value.toLowerCase().trim();

      const filtered = CARDS.filter(c => {
        if (activeCategory !== 'all' && c.category !== activeCategory) return false;
        if (ageVal !== 'all' && c.age !== parseInt(ageVal)) return false;

        if (statusVal === 'verified' && !verifiedSet.has(c.name)) return false;
        if (statusVal === 'unverified' && verifiedSet.has(c.name)) return false;
        if (statusVal === 'custom_cost' && !c.hasCustomCost) return false;
        if (statusVal === 'tile' && c.effectOverrideType !== 'tile') return false;
        if (statusVal === 'custom_symbol' && c.effectOverrideType !== 'custom_symbol') return false;
        if (statusVal === 'no_image' && c.effectOverrideType !== 'no_image') return false;

        if (searchVal) {
          const matchName = c.name.toLowerCase().includes(searchVal);
          const matchEffect = c.exactEffect.toLowerCase().includes(searchVal);
          const matchCost = (c.costText || '').toLowerCase().includes(searchVal);
          if (!matchName && !matchEffect && !matchCost) return false;
        }
        return true;
      });

      renderCards(filtered);
    }

    function renderCards(list = CARDS) {
      const container = document.getElementById('cards-container');
      document.getElementById('visible-count').innerText = 'Showing ' + list.length + ' of ' + CARDS.length + ' cards';

      if (list.length === 0) {
        container.innerHTML = '<div style="text-align:center; padding: 60px 20px; color: var(--text-muted); background: var(--surface); border: 1px dashed var(--border); border-radius: 12px;"><div style="font-size: 32px; margin-bottom: 8px;">🔍</div><div style="font-size: 1rem; font-weight: 700;">No cards match the current filters</div><div style="font-size: 0.8rem; margin-top: 4px;">Try clearing filters or search query</div></div>';
        return;
      }

      container.innerHTML = list.map((c, idx) => {
        const isVerified = verifiedSet.has(c.name);

        let badgeClass = 'badge-guild';
        if (c.category === 'City Card') badgeClass = 'badge-city';
        else if (c.category === 'Leader') badgeClass = 'badge-leader';

        let ageLabel = c.age ? ('Age ' + (c.age === 1 ? 'I' : c.age === 2 ? 'II' : 'III')) : 'Leader';

        // Cost Images & Text
        let costIconsHtml = '';
        if (c.cost && c.cost.free) {
          costIconsHtml = '<span class="free-pill">FREE</span>';
        } else if (c.costImages && c.costImages.length > 0) {
          costIconsHtml = c.costImages.map(img => {
            const rawCostPath = 'costs-help-images/' + img;
            return '<img src="' + getImgUrl(rawCostPath) + '" data-raw="' + encodeURIComponent(rawCostPath) + '" onerror="handleImgError(this)" alt="cost" class="cost-img" title="' + img + '">';
          }).join('');
        } else {
          costIconsHtml = '<span class="cost-text">' + (c.costText || 'Free') + '</span>';
        }

        // Effect Icon Preview
        let effectIconHtml = '';
        let isWhiteBox = c.isWhiteBg || (c.effectOverrideType === 'tile');

        if (c.effectOverrideType === 'no_image') {
          effectIconHtml = '<div class="icon-preview-box" title="Marked as No Image for now">' +
            '<span style="font-size:18px; opacity:0.4;">🚫</span>' +
          '</div>' +
          '<span style="font-size:0.68rem; color:#94a3b8;">No Image (TBD)</span>';
        } else if (c.smallIcon) {
          effectIconHtml = '<div class="icon-preview-box has-icon ' + (isWhiteBox ? 'is-white-bg' : '') + '" title="' + (c.smallIconName || '') + '">' +
            '<img src="' + getImgUrl(c.smallIcon) + '" data-raw="' + encodeURIComponent(c.smallIcon) + '" onerror="handleImgError(this)" alt="' + c.name + '" class="icon-thumb">' +
          '</div>' +
          '<span style="font-size:0.68rem; color:#94a3b8; max-width:140px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">' + (c.smallIconName || '') + '</span>';
        } else {
          effectIconHtml = '<div class="icon-preview-box" title="Needs icon">' +
            '<span style="font-size:18px; opacity:0.4;">🖼️</span>' +
          '</div>' +
          '<span style="font-size:0.68rem; color:#f87171;">Needs Icon</span>';
        }

        // Effect Status Badge
        let statusBadge = '';
        if (c.effectOverrideType === 'tile') {
          statusBadge = '<span class="status-badge status-tile">🖼️ Rulebook Tile</span>';
        } else if (c.effectOverrideType === 'custom_symbol') {
          statusBadge = '<span class="status-badge status-custom">🎨 Custom Symbol</span>';
        } else if (c.effectOverrideType === 'no_image') {
          statusBadge = '<span class="status-badge status-no-image">🚫 No Image (TBD)</span>';
        } else if (c.status === 'ready') {
          statusBadge = '<span class="status-badge status-ready">🟢 Ready</span>';
        } else if (c.status === 'reusable') {
          statusBadge = '<span class="status-badge status-ready">🟡 Reusable</span>';
        } else {
          statusBadge = '<span class="status-badge status-needs">🔴 Needs Icon</span>';
        }

        const hasEffectOverride = !!c.effectOverrideType;
        const encodedName = encodeURIComponent(c.name);

        return '<div class="card-row ' + (isVerified ? 'verified' : '') + ' ' + (c.hasCustomCost ? 'custom-cost' : '') + ' ' + (hasEffectOverride ? 'custom-effect' : '') + '">' +
          // 1. Name & Category
          '<div class="col-name">' +
            '<span class="card-title">' + c.name + '</span>' +
            '<div class="badges-line">' +
              '<span class="badge ' + badgeClass + '">' + c.category + '</span>' +
              '<span class="badge badge-age">' + ageLabel + '</span>' +
              (c.hasCustomCost ? '<span class="badge badge-custom-cost">✏️ Custom Cost</span>' : '') +
            '</div>' +
          '</div>' +

          // 2. Construction Cost
          '<div class="col-cost">' +
            '<div class="cost-icons-box">' + costIconsHtml + '</div>' +
            '<span class="cost-text">' + (c.costText || 'Free') + '</span>' +
            '<button class="btn-edit-cost" id="btn-edit-cost-' + idx + '" data-card="' + encodedName + '" onclick="openCostModal(decodeURIComponent(this.dataset.card))">' +
              '✏️ Edit Cost' +
            '</button>' +
          '</div>' +

          // 3. Exact Specific Effect
          '<div class="col-effect">' +
            '<p class="effect-desc">' + c.exactEffect + '</p>' +
            (c.colorTarget ? '<div class="effect-target-pill">🎯 ' + c.colorTarget + '</div>' : '') +
          '</div>' +

          // 4. Rulebook Tile
          '<div class="col-rulebook">' +
            '<div class="rulebook-thumb-box" data-card="' + encodedName + '" data-img="' + encodeURIComponent(c.rulebookImage || '') + '" data-desc="' + encodeURIComponent(c.exactEffect || '') + '" onclick="openImgModal(decodeURIComponent(this.dataset.card), decodeURIComponent(this.dataset.img), decodeURIComponent(this.dataset.desc))" title="Click to view rulebook tile">' +
              '<img src="' + getImgUrl(c.rulebookImage) + '" data-raw="' + encodeURIComponent(c.rulebookImage || '') + '" onerror="handleImgError(this)" alt="' + c.name + '" class="rulebook-thumb">' +
            '</div>' +
            '<button class="btn-use-tile" id="btn-use-tile-' + idx + '" data-card="' + encodedName + '" onclick="replaceWithEffectTile(decodeURIComponent(this.dataset.card))">' +
              '🖼️ Use Tile' +
            '</button>' +
          '</div>' +

          // 5. Effect Image Status & Actions
          '<div class="col-effect-status">' +
            effectIconHtml +
            statusBadge +
            '<div class="effect-actions-bar">' +
              '<button class="btn-act" id="btn-pick-symbol-' + idx + '" data-card="' + encodedName + '" onclick="openSymbolModal(decodeURIComponent(this.dataset.card))" title="Pick transparent symbol from folder">🎨 Pick</button>' +
              '<button class="btn-act" id="btn-none-symbol-' + idx + '" data-card="' + encodedName + '" onclick="markNoImage(decodeURIComponent(this.dataset.card))" title="Mark as no image for now">🚫 None</button>' +
              (hasEffectOverride ? '<button class="btn-act" id="btn-reset-effect-' + idx + '" data-card="' + encodedName + '" onclick="resetCardEffect(decodeURIComponent(this.dataset.card))" title="Reset to default icon">↺</button>' : '') +
            '</div>' +
          '</div>' +

          // 6. Verify Action
          '<div class="col-verify">' +
            '<button class="verify-btn" id="btn-verify-' + idx + '" data-card="' + encodedName + '" onclick="toggleVerified(decodeURIComponent(this.dataset.card))" title="' + (isVerified ? 'Mark as Unverified' : 'Mark as Verified') + '">' +
              (isVerified ? '✓' : '○') +
            '</button>' +
            '<span style="font-size:0.65rem; color:' + (isVerified ? '#10b981' : '#64748b') + '; font-weight:700;">' +
              (isVerified ? 'VERIFIED' : 'CHECK') +
            '</span>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    // --- RULEBOOK TILE REPLACEMENT (ACTION 2) ---
    async function replaceWithEffectTile(cardName) {
      const card = CARDS.find(c => c.name === cardName);
      if (!card || !card.rulebookImage) return;

      const btn = document.getElementById('btn-tile-' + encodeURIComponent(cardName));
      if (btn) btn.innerHTML = '⏳ Processing...';

      try {
        // Send request to Next.js API route to copy and set background to white
        const res = await fetch('/api/helper/process-card-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            cardName: card.name,
            sourceImage: card.rulebookImage
          })
        });

        if (res.ok) {
          const data = await res.json();
          card.smallIcon = data.imagePath;
          card.smallIconName = data.imageName;
          card.effectOverrideType = 'tile';
          card.isWhiteBg = true;
          card.status = 'ready';

          effectOverrides[cardName] = {
            type: 'tile',
            smallIcon: data.imagePath,
            smallIconName: data.imageName,
            status: 'ready',
            isWhiteBg: true
          };
        } else {
          throw new Error('Server returned ' + res.status);
        }
      } catch (err) {
        console.warn('Backend process-card-image failed or offline, falling back to direct rulebook image:', err);
        card.smallIcon = card.rulebookImage;
        card.smallIconName = normalizePath(card.rulebookImage).split('/').pop();
        card.effectOverrideType = 'tile';
        card.isWhiteBg = true;
        card.status = 'ready';

        effectOverrides[cardName] = {
          type: 'tile',
          smallIcon: card.rulebookImage,
          smallIconName: card.smallIconName,
          status: 'ready',
          isWhiteBg: true
        };
      }

      localStorage.setItem(STORAGE_KEY_EFFECTS, JSON.stringify(effectOverrides));
      updateStats();
      applyFilters();
    }

    // --- MARK NO IMAGE (ACTION 4) ---
    function markNoImage(cardName) {
      const card = CARDS.find(c => c.name === cardName);
      if (!card) return;

      card.smallIcon = null;
      card.smallIconName = 'None';
      card.effectOverrideType = 'no_image';
      card.status = 'needs_icon';
      card.isWhiteBg = false;

      effectOverrides[cardName] = {
        type: 'no_image',
        smallIcon: null,
        smallIconName: 'None',
        status: 'needs_icon',
        isWhiteBg: false
      };

      localStorage.setItem(STORAGE_KEY_EFFECTS, JSON.stringify(effectOverrides));
      updateStats();
      applyFilters();
    }

    // --- RESET EFFECT TO DEFAULT ---
    function resetCardEffect(cardName) {
      const card = CARDS.find(c => c.name === cardName);
      const def = DEFAULT_CARDS_MAP[cardName];
      if (!card || !def) return;

      card.smallIcon = def.smallIcon;
      card.smallIconName = def.smallIconName;
      card.status = def.status;
      delete card.effectOverrideType;
      delete card.isWhiteBg;

      delete effectOverrides[cardName];
      localStorage.setItem(STORAGE_KEY_EFFECTS, JSON.stringify(effectOverrides));

      updateStats();
      applyFilters();
    }

    // --- COST EDITOR MODAL ---
    let currentCostEditCard = null;
    let tempCostState = {};

    const RESOURCE_DEF = [
      { key: 'wood', label: 'Wood', icon: 'costs-help-images/Wood.webp', file: 'Wood.webp' },
      { key: 'stone', label: 'Stone', icon: 'costs-help-images/Stone.webp', file: 'Stone.webp' },
      { key: 'clay', label: 'Clay', icon: 'costs-help-images/Clay.webp', file: 'Clay.webp' },
      { key: 'ore', label: 'Ore', icon: 'costs-help-images/Ore.webp', file: 'Ore.webp' },
      { key: 'glass', label: 'Glass', icon: 'costs-help-images/Glass.webp', file: 'Glass.webp' },
      { key: 'papyrus', label: 'Papyrus', icon: 'costs-help-images/Papyrus.webp', file: 'Papyrus.webp' },
      { key: 'cloth', label: 'Cloth', icon: 'costs-help-images/Cloth.webp', file: 'Cloth.webp' },
      { key: 'coins', label: 'Coins', icon: 'costs-help-images/Coin-1.webp', file: 'Coin-1.webp' },
      { key: 'defeatToken', label: 'Defeat Token', icon: 'cards-help-images/Defeat_Token.png', file: 'Defeat_Token.png' }
    ];

    function openCostModal(cardName) {
      const card = CARDS.find(c => c.name === cardName);
      if (!card) return;
      currentCostEditCard = card;

      tempCostState = {
        free: card.cost ? !!card.cost.free : false,
        wood: card.cost?.wood || 0,
        stone: card.cost?.stone || 0,
        clay: card.cost?.clay || 0,
        ore: card.cost?.ore || 0,
        glass: card.cost?.glass || 0,
        papyrus: card.cost?.papyrus || 0,
        cloth: card.cost?.cloth || 0,
        coins: card.cost?.coins || 0,
        defeatToken: card.cost?.defeatToken || 0
      };

      document.getElementById('cost-modal-title').innerText = 'Edit Cost: ' + card.name;
      document.getElementById('cost-modal-subtitle').innerText = card.category + ' — ' + (card.age ? 'Age ' + card.age : 'Leader Card');

      renderCostModalCounters();
      updateCostModalPreview();
      document.getElementById('cost-modal').style.display = 'flex';
    }

    function closeCostModal() {
      document.getElementById('cost-modal').style.display = 'none';
      currentCostEditCard = null;
    }

    function renderCostModalCounters() {
      const grid = document.getElementById('cost-resource-grid');
      grid.innerHTML = RESOURCE_DEF.map(res => {
        const val = tempCostState[res.key] || 0;
        return '<div class="resource-counter-item ' + (val > 0 ? 'active' : '') + '">' +
          '<div style="display:flex; align-items:center; gap:6px;">' +
            '<img src="' + getImgUrl(res.icon) + '" alt="' + res.label + '" style="width:24px; height:24px; object-fit:contain;">' +
            '<span style="font-size:0.75rem; font-weight:700;">' + res.label + '</span>' +
          '</div>' +
          '<div class="counter-controls">' +
            '<button class="btn-counter" id="btn-sub-' + res.key + '" data-key="' + res.key + '" onclick="changeCostResource(this.dataset.key, -1)">-</button>' +
            '<span class="counter-val" id="val-' + res.key + '">' + val + '</span>' +
            '<button class="btn-counter" id="btn-add-' + res.key + '" data-key="' + res.key + '" onclick="changeCostResource(this.dataset.key, 1)">+</button>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    function changeCostResource(key, delta) {
      tempCostState[key] = Math.max(0, (tempCostState[key] || 0) + delta);
      tempCostState.free = false;
      renderCostModalCounters();
      updateCostModalPreview();
    }

    function setCostModalFree() {
      RESOURCE_DEF.forEach(r => tempCostState[r.key] = 0);
      tempCostState.free = true;
      renderCostModalCounters();
      updateCostModalPreview();
    }

    function resetCostModalDefault() {
      if (!currentCostEditCard) return;
      const def = DEFAULT_CARDS_MAP[currentCostEditCard.name];
      if (def && def.cost) {
        tempCostState = {
          free: !!def.cost.free,
          wood: def.cost.wood || 0,
          stone: def.cost.stone || 0,
          clay: def.cost.clay || 0,
          ore: def.cost.ore || 0,
          glass: def.cost.glass || 0,
          papyrus: def.cost.papyrus || 0,
          cloth: def.cost.cloth || 0,
          coins: def.cost.coins || 0,
          defeatToken: def.cost.defeatToken || 0
        };
        renderCostModalCounters();
        updateCostModalPreview();
      }
    }

    function computeCostDetails(state) {
      if (state.free) {
        return { costImages: [], costText: 'Free' };
      }

      const images = [];
      const parts = [];

      RESOURCE_DEF.forEach(res => {
        const qty = state[res.key] || 0;
        if (qty > 0) {
          if (res.key === 'coins') {
            images.push(qty <= 6 ? ('Coin-' + qty + '.webp') : 'Coin-A.webp');
            parts.push(qty + ' ' + (qty === 1 ? 'Coin' : 'Coins'));
          } else if (res.key === 'defeatToken') {
            for (let i = 0; i < qty; i++) images.push('Defeat_Token.png');
            parts.push(qty + ' ' + (qty === 1 ? 'Defeat Token' : 'Defeat Tokens'));
          } else {
            for (let i = 0; i < qty; i++) images.push(res.file);
            parts.push(qty + ' ' + res.label);
          }
        }
      });

      if (images.length === 0) {
        return { costImages: [], costText: 'Free' };
      }

      return {
        costImages: images,
        costText: parts.join(', ')
      };
    }

    function updateCostModalPreview() {
      const details = computeCostDetails(tempCostState);
      const iconsContainer = document.getElementById('cost-modal-icons');
      const textContainer = document.getElementById('cost-modal-text');

      if (details.costImages.length === 0) {
        iconsContainer.innerHTML = '<span class="free-pill">FREE</span>';
      } else {
        iconsContainer.innerHTML = details.costImages.map(img => {
          const raw = img === 'Defeat_Token.png' ? ('cards-help-images/' + img) : ('costs-help-images/' + img);
          return '<img src="' + getImgUrl(raw) + '" alt="cost" class="cost-img">';
        }).join('');
      }

      textContainer.innerText = details.costText;
    }

    function saveCostModal() {
      if (!currentCostEditCard) return;

      const details = computeCostDetails(tempCostState);
      currentCostEditCard.cost = JSON.parse(JSON.stringify(tempCostState));
      currentCostEditCard.costText = details.costText;
      currentCostEditCard.costImages = details.costImages;
      currentCostEditCard.hasCustomCost = true;

      costOverrides[currentCostEditCard.name] = {
        cost: currentCostEditCard.cost,
        costText: details.costText,
        costImages: details.costImages
      };

      localStorage.setItem(STORAGE_KEY_COSTS, JSON.stringify(costOverrides));
      closeCostModal();
      updateStats();
      applyFilters();
    }

    // --- SYMBOL PICKER MODAL (ACTION 3) ---
    let currentSymbolEditCard = null;
    let selectedSymbolCategory = 'All';

    function openSymbolModal(cardName) {
      const card = CARDS.find(c => c.name === cardName);
      if (!card) return;
      currentSymbolEditCard = card;

      document.getElementById('symbol-modal-title').innerText = 'Choose Symbol: ' + card.name;
      document.getElementById('symbol-search-input').value = '';
      document.getElementById('custom-symbol-text').value = card.smallIconName || '';

      renderSymbolCategories();
      filterSymbolGallery();
      document.getElementById('symbol-modal').style.display = 'flex';
    }

    function closeSymbolModal() {
      document.getElementById('symbol-modal').style.display = 'none';
      currentSymbolEditCard = null;
    }

    function renderSymbolCategories() {
      const cats = ['All', 'VP', 'Resource', 'Science', 'Military & Tokens', 'Card Colors', 'Commercial', 'Coins'];
      const bar = document.getElementById('symbol-category-bar');
      bar.innerHTML = cats.map(cat => {
        return '<button class="symbol-cat-btn ' + (cat === selectedSymbolCategory ? 'active' : '') + '" data-cat="' + cat + '" onclick="setSymbolCategory(this.dataset.cat)">' + cat + '</button>';
      }).join('');
    }

    function setSymbolCategory(cat) {
      selectedSymbolCategory = cat;
      renderSymbolCategories();
      filterSymbolGallery();
    }

    function filterSymbolGallery() {
      const q = document.getElementById('symbol-search-input').value.toLowerCase().trim();
      const grid = document.getElementById('symbols-grid');

      const filtered = AVAILABLE_SYMBOLS.filter(s => {
        if (selectedSymbolCategory !== 'All' && s.category !== selectedSymbolCategory) return false;
        if (q && !s.name.toLowerCase().includes(q) && !s.label.toLowerCase().includes(q)) return false;
        return true;
      });

      if (filtered.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align:center; padding:30px; color:#8b949e;">No matching symbols found</div>';
        return;
      }

      grid.innerHTML = filtered.map(s => {
        const fullPath = 'cards-help-images/' + s.name;
        const isSelected = currentSymbolEditCard && currentSymbolEditCard.smallIconName === s.name;

        return '<div class="symbol-card ' + (isSelected ? 'selected' : '') + '" data-symbol="' + s.name + '" onclick="selectSymbol(this.dataset.symbol)">' +
          '<img src="' + getImgUrl(fullPath) + '" alt="' + s.name + '" class="symbol-card-img">' +
          '<span class="symbol-card-name">' + s.label + '</span>' +
        '</div>';
      }).join('');
    }

    function selectSymbol(symbolFileName) {
      if (!currentSymbolEditCard) return;

      currentSymbolEditCard.smallIcon = '/cards-help-images/' + symbolFileName;
      currentSymbolEditCard.smallIconName = symbolFileName;
      currentSymbolEditCard.effectOverrideType = 'custom_symbol';
      currentSymbolEditCard.status = 'ready';
      currentSymbolEditCard.isWhiteBg = false;

      effectOverrides[currentSymbolEditCard.name] = {
        type: 'custom_symbol',
        smallIcon: '/cards-help-images/' + symbolFileName,
        smallIconName: symbolFileName,
        status: 'ready',
        isWhiteBg: false
      };

      localStorage.setItem(STORAGE_KEY_EFFECTS, JSON.stringify(effectOverrides));
      closeSymbolModal();
      updateStats();
      applyFilters();
    }

    function applyCustomSymbolInput() {
      const text = document.getElementById('custom-symbol-text').value.trim();
      if (!text || !currentSymbolEditCard) return;

      let iconPath = text.startsWith('/') ? text : ('/cards-help-images/' + text);
      currentSymbolEditCard.smallIcon = iconPath;
      currentSymbolEditCard.smallIconName = text;
      currentSymbolEditCard.effectOverrideType = 'custom_symbol';
      currentSymbolEditCard.status = 'ready';
      currentSymbolEditCard.isWhiteBg = false;

      effectOverrides[currentSymbolEditCard.name] = {
        type: 'custom_symbol',
        smallIcon: iconPath,
        smallIconName: text,
        status: 'ready',
        isWhiteBg: false
      };

      localStorage.setItem(STORAGE_KEY_EFFECTS, JSON.stringify(effectOverrides));
      closeSymbolModal();
      updateStats();
      applyFilters();
    }

    // --- MODAL IMAGE VIEW ---
    function openImgModal(name, rawSrc, desc) {
      document.getElementById('modal-card-name').innerText = name;
      document.getElementById('modal-img-src').src = getImgUrl(rawSrc);
      document.getElementById('modal-card-desc').innerText = decodeURIComponent(desc);
      document.getElementById('img-modal').style.display = 'flex';
    }

    function closeImgModal() {
      document.getElementById('img-modal').style.display = 'none';
    }

    // --- EXPORT & SAVE OVERRIDES ---
    function openExportModal() {
      const exportObject = {
        verifiedCardCount: verifiedSet.size,
        verifiedCardNames: [...verifiedSet],
        costOverrides: costOverrides,
        effectOverrides: effectOverrides,
        fullCardsDatabase: CARDS
      };

      const codeArea = document.getElementById('export-code-area');
      codeArea.value = '// Verified Cards & Cost/Effect Overrides Dataset\\n' +
        'export const cardOverridesData = ' + JSON.stringify(exportObject, null, 2) + ';';
      
      document.getElementById('export-status-msg').innerText = '';
      document.getElementById('export-modal').style.display = 'flex';
    }

    function closeExportModal() {
      document.getElementById('export-modal').style.display = 'none';
    }

    function copyExportCode() {
      const codeArea = document.getElementById('export-code-area');
      codeArea.select();
      navigator.clipboard.writeText(codeArea.value);
      alert('TypeScript code copied to clipboard!');
    }

    async function applyOverridesToProject() {
      const statusMsg = document.getElementById('export-status-msg');
      statusMsg.style.color = '#38bdf8';
      statusMsg.innerText = '⏳ Saving overrides directly to project files...';

      try {
        const res = await fetch('/api/helper/save-all-overrides', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            costOverrides: costOverrides,
            effectOverrides: effectOverrides
          })
        });

        if (res.ok) {
          const data = await res.json();
          statusMsg.style.color = '#34d399';
          statusMsg.innerText = '✅ ' + (data.message || 'Changes successfully written to project files!');
        } else {
          throw new Error('Server returned status ' + res.status);
        }
      } catch (err) {
        statusMsg.style.color = '#f87171';
        statusMsg.innerText = '❌ Failed to connect to Next.js API. Use "Copy TypeScript Code" to apply manually.';
      }
    }

    // Initialize
    updateStats();
    renderCards();

    detectWorkingPrefix((detectedPrefix) => {
      workingPrefix = detectedPrefix;
      renderCards();
    });
  </script>
</body>
</html>
`;

// Target destination files
const targetPaths = [
  path.join(__dirname, '../wonderscore/public/cards_reference_helper.html'),
  path.join(__dirname, '../wonderscore/cards_reference_helper.html'),
  path.join(__dirname, '../cards_reference_helper.html')
];

targetPaths.forEach(p => {
  fs.writeFileSync(p, newHtml, 'utf-8');
  console.log(`Successfully written enhanced helper to: ${p} (${newHtml.length} bytes)`);
});
