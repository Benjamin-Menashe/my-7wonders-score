import json
import re

with open('scratch/all_cards.json', 'r', encoding='utf-8') as f:
    cards = json.load(f)

with open('scratch/symbols.json', 'r', encoding='utf-8') as f:
    symbols = json.load(f)

print(f"Cards count: {len(cards)}, Symbols count: {len(symbols)}")

cards_json_str = json.dumps(cards, indent=2)
symbols_json_str = json.dumps(symbols, indent=2)

html_template = """<!DOCTYPE html>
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
      --surface-card-hover: #22272e;
      --border: #30363d;
      --border-accent: #484f58;
      --text: #f0f6fc;
      --text-muted: #8b949e;
      --amber: #f59e0b;
      --amber-bg: rgba(245, 158, 11, 0.12);
      --amber-border: #d97706;
      --purple: #a855f7;
      --purple-bg: rgba(168, 85, 247, 0.15);
      --purple-border: #7e22ce;
      --emerald: #10b981;
      --emerald-bg: rgba(16, 185, 129, 0.15);
      --emerald-border: #059669;
      --blue: #3b82f6;
      --blue-bg: rgba(59, 130, 246, 0.15);
      --blue-border: #2563eb;
      --red: #ef4444;
      --red-bg: rgba(239, 68, 68, 0.15);
      --red-border: #dc2626;
      
      /* Card Deck colors */
      --c-brown: #8C5A3C;
      --c-gray: #6B7280;
      --c-blue: #2563EB;
      --c-yellow: #D97706;
      --c-red: #DC2626;
      --c-green: #16A34A;
      --c-purple: #9333EA;
      --c-black: #334155;
      --c-leader: #F59E0B;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Inter', -apple-system, sans-serif; }
    body { background-color: var(--bg); color: var(--text); min-height: 100vh; padding-bottom: 90px; }

    /* Header */
    header {
      position: sticky;
      top: 0;
      z-index: 50;
      background: rgba(22, 27, 34, 0.94);
      backdrop-filter: blur(14px);
      border-bottom: 1px solid var(--border);
      padding: 14px 24px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      box-shadow: 0 4px 24px rgba(0, 0, 0, 0.45);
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
      gap: 14px;
    }

    .brand-icon {
      width: 42px;
      height: 42px;
      border-radius: 12px;
      background: linear-gradient(135deg, #f59e0b, #b45309);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      box-shadow: 0 2px 10px rgba(245, 158, 11, 0.35);
    }

    .brand-title {
      font-family: 'Cinzel', serif;
      font-size: 1.3rem;
      font-weight: 800;
      color: #fbbf24;
      letter-spacing: 0.5px;
    }

    .brand-subtitle {
      font-size: 0.76rem;
      color: var(--text-muted);
      margin-top: 1px;
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 7px 14px;
      border-radius: 8px;
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
      border: 1px solid transparent;
      transition: all 0.15s ease;
      white-space: nowrap;
      user-select: none;
    }
    .btn:hover { transform: translateY(-1px); }
    .btn:active { transform: translateY(1px); }
    .btn-sm { padding: 4px 9px; font-size: 0.72rem; border-radius: 6px; }
    .btn-xs { padding: 2px 6px; font-size: 0.68rem; border-radius: 4px; }
    .btn-primary { background: linear-gradient(135deg, #f59e0b, #d97706); color: #000; font-weight: 700; box-shadow: 0 2px 8px rgba(245, 158, 11, 0.25); }
    .btn-primary:hover { background: linear-gradient(135deg, #fbbf24, #f59e0b); }
    .btn-success { background: #10b981; color: white; }
    .btn-success:hover { background: #059669; }
    .btn-blue { background: #3b82f6; color: white; }
    .btn-blue:hover { background: #2563eb; }
    .btn-outline { background: var(--surface); border-color: var(--border); color: var(--text); }
    .btn-outline:hover { background: var(--surface-card); border-color: var(--border-accent); }
    .btn-danger-outline { background: transparent; border-color: rgba(239, 68, 68, 0.4); color: #f87171; }
    .btn-danger-outline:hover { background: var(--red-bg); border-color: var(--red); }

    /* Stats Ribbon */
    .stats-ribbon {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      gap: 10px;
      padding: 12px 24px;
      background: var(--surface);
      border-bottom: 1px solid var(--border);
    }

    .stat-card {
      background: var(--surface-card);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 8px 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .stat-label { font-size: 0.7rem; color: var(--text-muted); font-weight: 500; }
    .stat-val { font-size: 1.15rem; font-weight: 800; font-family: 'Cinzel', serif; }

    /* Main Toolbar */
    .toolbar-section {
      padding: 16px 24px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      background: #0f141c;
      border-bottom: 1px solid var(--border);
    }

    .search-row {
      display: flex;
      gap: 12px;
      align-items: center;
      flex-wrap: wrap;
    }

    .search-box {
      flex: 1;
      min-width: 280px;
      position: relative;
    }

    .search-box input {
      width: 100%;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 9px 14px 9px 36px;
      color: var(--text);
      font-size: 0.85rem;
      outline: none;
      transition: all 0.15s;
    }
    .search-box input:focus {
      border-color: #fbbf24;
      box-shadow: 0 0 0 2px rgba(251, 191, 36, 0.15);
    }
    .search-icon {
      position: absolute;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      font-size: 0.85rem;
      color: var(--text-muted);
    }

    /* Tabs & Filters */
    .filter-pills {
      display: flex;
      gap: 6px;
      align-items: center;
      flex-wrap: wrap;
    }
    .filter-label {
      font-size: 0.72rem;
      font-weight: 700;
      color: var(--text-muted);
      margin-right: 4px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .pill {
      padding: 5px 12px;
      border-radius: 16px;
      font-size: 0.75rem;
      font-weight: 600;
      cursor: pointer;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text-muted);
      transition: all 0.12s;
    }
    .pill:hover {
      border-color: var(--border-accent);
      color: var(--text);
      transform: translateY(-1px);
    }
    .pill.active {
      background: #fbbf24;
      border-color: #fbbf24;
      color: #000;
      font-weight: 700;
    }

    /* Content Area & Table */
    .content-area {
      max-width: 1600px;
      margin: 0 auto;
      padding: 20px 24px;
    }

    .section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 14px;
    }
    .section-title {
      font-family: 'Cinzel', serif;
      font-size: 1.15rem;
      font-weight: 800;
      color: #fbbf24;
    }

    /* Cards Grid */
    .cards-grid {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .table-header {
      display: grid;
      grid-template-columns: 240px 180px 1fr 220px 90px 70px;
      gap: 12px;
      padding: 8px 14px;
      font-size: 0.72rem;
      font-weight: 700;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      border-bottom: 1px solid var(--border);
    }

    .card-row {
      display: grid;
      grid-template-columns: 240px 180px 1fr 220px 90px 70px;
      gap: 12px;
      align-items: center;
      padding: 10px 14px;
      background: var(--surface-card);
      border: 1px solid var(--border);
      border-radius: 10px;
      transition: all 0.15s ease;
      position: relative;
    }
    .card-row:hover {
      background: var(--surface-card-hover);
      border-color: var(--border-accent);
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
    }
    .card-row.is-verified {
      border-left: 4px solid #10b981;
    }
    .card-row.has-modified-cost {
      border-right: 3px solid #38bdf8;
    }

    /* Card Identity Column */
    .card-identity {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }
    .color-bar {
      width: 6px;
      height: 38px;
      border-radius: 3px;
      flex-shrink: 0;
    }
    .card-title-group {
      display: flex;
      flex-direction: column;
      gap: 2px;
      overflow: hidden;
    }
    .card-name-text {
      font-weight: 700;
      font-size: 0.9rem;
      color: #fff;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .card-meta-pills {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 0.68rem;
    }
    .category-tag {
      padding: 1px 6px;
      border-radius: 4px;
      background: rgba(255,255,255,0.06);
      color: #94a3b8;
      font-weight: 600;
    }
    .age-tag {
      font-weight: 700;
      color: #fbbf24;
    }

    /* Construction Cost Column */
    .cost-col {
      display: flex;
      align-items: center;
      cursor: pointer;
      border-radius: 8px;
      padding: 6px 8px;
      border: 1px solid transparent;
      transition: all 0.12s;
    }
    .cost-col:hover {
      background: rgba(255, 255, 255, 0.05);
      border-color: rgba(251, 191, 36, 0.3);
    }
    .cost-pill-wrap {
      display: flex;
      align-items: center;
      gap: 4px;
      flex-wrap: wrap;
    }
    .free-pill {
      font-size: 0.72rem;
      font-weight: 800;
      color: #10b981;
      background: var(--emerald-bg);
      border: 1px solid var(--emerald-border);
      padding: 2px 8px;
      border-radius: 6px;
    }
    .cost-img {
      width: 22px;
      height: 22px;
      object-fit: contain;
      filter: drop-shadow(0 1px 2px rgba(0,0,0,0.5));
    }
    .cost-btn-edit {
      font-size: 0.68rem;
      color: #fbbf24;
      margin-left: 6px;
      padding: 2px 5px;
      border-radius: 4px;
      background: rgba(251, 191, 36, 0.1);
      border: 1px solid rgba(251, 191, 36, 0.2);
    }

    /* Card Effect Description Column */
    .effect-desc {
      font-size: 0.8rem;
      line-height: 1.4;
      color: #cbd5e1;
    }

    /* Assigned Effect Icons Column */
    .effect-icons-col {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .icon-slot-badge {
      position: relative;
      background: rgba(0, 0, 0, 0.4);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 2px 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      min-width: 32px;
      height: 32px;
      cursor: pointer;
      transition: all 0.12s;
      /* Checkerboard backing for transparency preview */
      background-image: linear-gradient(45deg, #161b22 25%, transparent 25%), 
                        linear-gradient(-45deg, #161b22 25%, transparent 25%), 
                        linear-gradient(45deg, transparent 75%, #161b22 75%), 
                        linear-gradient(-45deg, transparent 75%, #161b22 75%);
      background-size: 8px 8px;
      background-position: 0 0, 0 4px, 4px -4px, -4px 0px;
    }
    .icon-slot-badge:hover {
      border-color: #fbbf24;
      transform: scale(1.08);
      z-index: 2;
    }
    .icon-slot-img {
      max-width: 26px;
      max-height: 26px;
      object-fit: contain;
    }
    .icon-slot-remove {
      position: absolute;
      top: -5px;
      right: -5px;
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: #ef4444;
      color: white;
      font-size: 9px;
      display: none;
      align-items: center;
      justify-content: center;
      line-height: 1;
      cursor: pointer;
    }
    .icon-slot-badge:hover .icon-slot-remove {
      display: flex;
    }
    .add-icon-btn {
      width: 28px;
      height: 28px;
      border-radius: 6px;
      border: 1px dashed var(--border-accent);
      background: transparent;
      color: var(--text-muted);
      font-size: 13px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.12s;
    }
    .add-icon-btn:hover {
      border-color: #fbbf24;
      color: #fbbf24;
      background: rgba(251, 191, 36, 0.08);
    }
    .needs-icon-pill {
      font-size: 0.72rem;
      font-weight: 700;
      color: #f59e0b;
      background: var(--amber-bg);
      border: 1px solid var(--amber-border);
      padding: 4px 10px;
      border-radius: 6px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .needs-icon-pill:hover {
      background: #f59e0b;
      color: #000;
    }

    /* Reference Tile Column */
    .tile-thumb-wrap {
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .tile-thumb {
      max-height: 32px;
      max-width: 60px;
      object-fit: contain;
      border-radius: 4px;
      border: 1px solid var(--border);
      cursor: pointer;
      background: #fff;
      padding: 1px;
      transition: all 0.12s;
    }
    .tile-thumb:hover {
      transform: scale(1.15);
      border-color: #fbbf24;
      box-shadow: 0 4px 10px rgba(0,0,0,0.5);
    }

    /* Verify Checkbox Column */
    .verify-col {
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .verify-checkbox {
      width: 22px;
      height: 22px;
      border-radius: 6px;
      border: 1.5px solid var(--border-accent);
      background: var(--surface);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: transparent;
      font-size: 14px;
      font-weight: 800;
      transition: all 0.12s;
    }
    .verify-checkbox:hover {
      border-color: #10b981;
    }
    .verify-checkbox.checked {
      background: #10b981;
      border-color: #10b981;
      color: white;
    }

    /* Modals */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.78);
      backdrop-filter: blur(8px);
      z-index: 100;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .modal-card {
      background: var(--surface);
      border: 1px solid var(--border-accent);
      border-radius: 14px;
      width: 100%;
      max-width: 840px;
      max-height: 90vh;
      display: flex;
      flex-direction: column;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
      overflow: hidden;
      animation: modalPop 0.18s cubic-bezier(0.16, 1, 0.3, 1);
    }
    @keyframes modalPop {
      from { transform: scale(0.96); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
    .modal-header {
      padding: 16px 22px;
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #12161d;
    }
    .modal-title {
      font-family: 'Cinzel', serif;
      font-size: 1.15rem;
      color: #fbbf24;
      font-weight: 800;
    }
    .modal-body {
      padding: 20px 22px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .modal-footer {
      padding: 14px 22px;
      border-top: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 10px;
      background: #12161d;
    }

    /* Symbol Picker Gallery in Modal */
    .symbol-categories {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      margin-top: 6px;
    }
    .symbol-cat-btn {
      padding: 5px 12px;
      border-radius: 6px;
      font-size: 0.72rem;
      font-weight: 600;
      cursor: pointer;
      border: 1px solid var(--border);
      background: var(--surface-card);
      color: var(--text-muted);
      transition: all 0.12s;
    }
    .symbol-cat-btn:hover {
      color: var(--text);
      border-color: var(--border-accent);
    }
    .symbol-cat-btn.active {
      background: #fbbf24;
      color: #000;
      border-color: #fbbf24;
      font-weight: 700;
    }

    .symbols-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
      gap: 8px;
      max-height: 420px;
      overflow-y: auto;
      padding: 6px 2px;
    }

    .symbol-item {
      background: var(--surface-card);
      border: 1.5px solid var(--border);
      border-radius: 8px;
      padding: 8px 6px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      transition: all 0.12s;
      position: relative;
    }
    .symbol-item:hover {
      border-color: #fbbf24;
      background: #232932;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    }
    .symbol-item.selected {
      border-color: #10b981;
      background: var(--emerald-bg);
      box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.4);
    }

    /* Checkerboard background for transparent preview */
    .symbol-img-wrap {
      width: 100%;
      height: 54px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 6px;
      background-image: linear-gradient(45deg, #161b22 25%, transparent 25%), 
                        linear-gradient(-45deg, #161b22 25%, transparent 25%), 
                        linear-gradient(45deg, transparent 75%, #161b22 75%), 
                        linear-gradient(-45deg, transparent 75%, #161b22 75%);
      background-size: 10px 10px;
      background-position: 0 0, 0 5px, 5px -5px, -5px 0px;
    }
    .symbol-item-img {
      max-width: 48px;
      max-height: 48px;
      object-fit: contain;
      filter: drop-shadow(0 2px 4px rgba(0,0,0,0.4));
    }
    .symbol-item-label {
      font-size: 0.68rem;
      font-weight: 600;
      color: #cbd5e1;
      text-align: center;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }

    /* Resource Counter Grid in Cost Modal */
    .resource-counter-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      gap: 10px;
    }
    .res-counter-card {
      background: var(--surface-card);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 8px 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .res-counter-label {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.76rem;
      font-weight: 600;
      color: #cbd5e1;
    }
    .res-counter-label img {
      width: 22px;
      height: 22px;
      object-fit: contain;
    }
    .res-counter-controls {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .res-btn-step {
      width: 24px;
      height: 24px;
      border-radius: 5px;
      border: 1px solid var(--border-accent);
      background: var(--surface);
      color: var(--text);
      font-size: 13px;
      font-weight: 800;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .res-btn-step:hover {
      background: #232932;
      border-color: #fbbf24;
      color: #fbbf24;
    }
    .res-counter-val {
      font-size: 0.85rem;
      font-weight: 800;
      min-width: 16px;
      text-align: center;
      color: #fbbf24;
    }

    /* Toast Notification */
    .toast {
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: #1f2937;
      color: white;
      padding: 10px 18px;
      border-radius: 8px;
      font-size: 0.82rem;
      font-weight: 600;
      box-shadow: 0 10px 25px rgba(0,0,0,0.5);
      border: 1px solid #374151;
      z-index: 1000;
      display: none;
      align-items: center;
      gap: 8px;
    }

    /* Responsive */
    @media (max-width: 1100px) {
      .table-header, .card-row {
        grid-template-columns: 200px 140px 1fr 180px 80px 60px;
      }
    }
  </style>
</head>
<body>

  <!-- Sticky Header -->
  <header>
    <div class="header-top">
      <div class="brand">
        <div class="brand-icon">🏛️</div>
        <div>
          <h1 class="brand-title">7 Wonders - Cards, Costs & Effects Verifier</h1>
          <p class="brand-subtitle">Unified Editor for All 183 Base Game, Guild, City, and Leader Cards</p>
        </div>
      </div>
      <div class="header-actions">
        <button class="btn btn-outline btn-sm" id="btn-open-export" onclick="openExportModal()">📥 Export / Import</button>
        <button class="btn btn-outline btn-sm" id="btn-copy-ts" onclick="copyTypeScriptCode()">📋 Copy TypeScript</button>
        <button class="btn btn-danger-outline btn-sm" id="btn-reset-all" onclick="confirmResetAll()">↺ Reset All</button>
        <button class="btn btn-primary btn-sm" id="btn-save-project" onclick="applyOverridesToProject()">💾 Save to Project Files</button>
      </div>
    </div>
  </header>

  <!-- Live Stats Ribbon -->
  <div class="stats-ribbon">
    <div class="stat-card">
      <div>
        <div class="stat-label">Total Cards</div>
        <div class="stat-val" id="stat-total" style="color: #fbbf24;">183</div>
      </div>
      <div style="font-size: 24px;">🗂️</div>
    </div>
    <div class="stat-card">
      <div>
        <div class="stat-label">Verified Checked</div>
        <div class="stat-val" id="stat-verified" style="color: #10b981;">0 / 183</div>
      </div>
      <div style="font-size: 24px;">✅</div>
    </div>
    <div class="stat-card">
      <div>
        <div class="stat-label">Ready With Effect Icons</div>
        <div class="stat-val" id="stat-ready" style="color: #c084fc;">0</div>
      </div>
      <div style="font-size: 24px;">🖼️</div>
    </div>
    <div class="stat-card">
      <div>
        <div class="stat-label">Needs Icon (Empty)</div>
        <div class="stat-val" id="stat-needs-icon" style="color: #f59e0b;">0</div>
      </div>
      <div style="font-size: 24px;">⚠️</div>
    </div>
    <div class="stat-card">
      <div>
        <div class="stat-label">Modified Costs</div>
        <div class="stat-val" id="stat-modified-costs" style="color: #38bdf8;">0</div>
      </div>
      <div style="font-size: 24px;">🪙</div>
    </div>
  </div>

  <!-- Main Filter Toolbar -->
  <div class="toolbar-section">
    <div class="search-row">
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input type="text" id="search-input" placeholder="Search card name or rule text (e.g. Workers Guild, Sawmill, Alexander, 100, 28, Shield, Wood)..." oninput="applyFilters()">
      </div>
      <div class="filter-pills" id="deck-tabs">
        <span class="filter-label">Deck:</span>
        <button class="pill active" data-deck="all" onclick="setDeckFilter('all', this)">All (183)</button>
        <button class="pill" data-deck="Age I" onclick="setDeckFilter('Age I', this)">Age I (28)</button>
        <button class="pill" data-deck="Age II" onclick="setDeckFilter('Age II', this)">Age II (23)</button>
        <button class="pill" data-deck="Age III" onclick="setDeckFilter('Age III', this)">Age III (20)</button>
        <button class="pill" data-deck="Guild" onclick="setDeckFilter('Guild', this)">Guilds (15)</button>
        <button class="pill" data-deck="City Card" onclick="setDeckFilter('City Card', this)">Cities (42)</button>
        <button class="pill" data-deck="Leader" onclick="setDeckFilter('Leader', this)">Leaders (55)</button>
      </div>
    </div>

    <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
      <div class="filter-pills" id="color-filters">
        <span class="filter-label">Color:</span>
        <button class="pill active" data-color="all" onclick="setColorFilter('all', this)">All</button>
        <button class="pill" data-color="brown" onclick="setColorFilter('brown', this)">Brown</button>
        <button class="pill" data-color="gray" onclick="setColorFilter('gray', this)">Grey</button>
        <button class="pill" data-color="blue" onclick="setColorFilter('blue', this)">Blue</button>
        <button class="pill" data-color="yellow" onclick="setColorFilter('yellow', this)">Yellow</button>
        <button class="pill" data-color="red" onclick="setColorFilter('red', this)">Red</button>
        <button class="pill" data-color="green" onclick="setColorFilter('green', this)">Green</button>
        <button class="pill" data-color="purple" onclick="setColorFilter('purple', this)">Purple</button>
        <button class="pill" data-color="black" onclick="setColorFilter('black', this)">Black</button>
        <button class="pill" data-color="leader" onclick="setColorFilter('leader', this)">Leaders</button>
      </div>

      <div class="filter-pills" id="status-filters">
        <span class="filter-label">Status:</span>
        <button class="pill active" data-status="all" onclick="setStatusFilter('all', this)">All</button>
        <button class="pill" data-status="needs_icon" onclick="setStatusFilter('needs_icon', this)">⚠️ Needs Icon</button>
        <button class="pill" data-status="ready" onclick="setStatusFilter('ready', this)">✓ Has Effects</button>
        <button class="pill" data-status="modified_cost" onclick="setStatusFilter('modified_cost', this)">🪙 Modified Cost</button>
        <button class="pill" data-status="verified" onclick="setStatusFilter('verified', this)">✅ Verified</button>
        <button class="pill" data-status="unverified" onclick="setStatusFilter('unverified', this)">⭕ Unverified</button>
      </div>
    </div>
  </div>

  <!-- Cards Table Content Area -->
  <main class="content-area">
    <div class="section-header">
      <h2 class="section-title" id="cards-count-heading">All Cards (183)</h2>
      <div style="font-size: 0.8rem; color: var(--text-muted);" id="cards-visible-sub">Showing 183 cards</div>
    </div>

    <div class="table-header">
      <div>Card / Deck</div>
      <div>Construction Cost</div>
      <div>Exact Card Effect</div>
      <div>Assigned Effect Icons</div>
      <div style="text-align: center;">Rulebook</div>
      <div style="text-align: center;">Verify</div>
    </div>

    <div class="cards-grid" id="cards-table-body">
      <!-- Populated dynamically via JS -->
    </div>
  </main>

  <!-- Construction Cost Editor Modal -->
  <div class="modal-backdrop" id="cost-modal" onclick="closeCostModal()">
    <div class="modal-card" style="max-width: 680px;" onclick="event.stopPropagation()">
      <div class="modal-header">
        <div>
          <h3 class="modal-title" id="cost-modal-title">Edit Construction Cost</h3>
          <p id="cost-modal-subtitle" style="font-size: 0.76rem; color: var(--text-muted);"></p>
        </div>
        <button onclick="closeCostModal()" style="border:none; background:none; color:#8b949e; font-size:1.4rem; cursor:pointer;">✕</button>
      </div>
      <div class="modal-body">
        <!-- Live Preview -->
        <div style="background: #10151c; border: 1px solid var(--border); border-radius: 10px; padding: 14px; display: flex; flex-direction: column; gap: 8px;">
          <div style="font-size: 0.72rem; text-transform: uppercase; color: #94a3b8; font-weight: 700;">Live Cost Preview:</div>
          <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
            <div id="cost-modal-icons" style="display: flex; align-items: center; gap: 4px; min-height: 26px;"></div>
            <div id="cost-modal-text" style="font-size: 0.85rem; font-weight: 700; color: #fbbf24;"></div>
          </div>
        </div>

        <!-- Quick Preset Buttons -->
        <div>
          <div style="font-size: 0.72rem; text-transform: uppercase; color: #94a3b8; font-weight: 700; margin-bottom: 6px;">Quick Cost Presets:</div>
          <div style="display: flex; gap: 6px; flex-wrap: wrap;">
            <button class="btn btn-xs btn-outline" onclick="setCostModalFree()">🆓 Set Free (0)</button>
            <button class="btn btn-xs btn-outline" onclick="setCostCoins(1)">🪙 1 Coin</button>
            <button class="btn btn-xs btn-outline" onclick="setCostCoins(2)">🪙 2 Coins</button>
            <button class="btn btn-xs btn-outline" onclick="setCostCoins(3)">🪙 3 Coins</button>
            <button class="btn btn-xs btn-outline" onclick="setCostCoins(4)">🪙 4 Coins</button>
            <button class="btn btn-xs btn-outline" onclick="setCostCoins(6)">🪙 6 Coins</button>
            <button class="btn btn-xs btn-outline" onclick="setCostAgeCoins()">⏳ Age Coins</button>
            <button class="btn btn-xs btn-outline" onclick="setCostDefeatToken(1)">💀 1 Defeat Token</button>
          </div>
        </div>

        <!-- Resource Counters Grid -->
        <div>
          <div style="font-size: 0.72rem; text-transform: uppercase; color: #94a3b8; font-weight: 700; margin-bottom: 8px;">Adjust Resource Quantities:</div>
          <div class="resource-counter-grid" id="cost-counters-grid"></div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-outline" onclick="resetCostModalDefault()">↺ Reset to Default</button>
        <button class="btn btn-outline" onclick="closeCostModal()">Cancel</button>
        <button class="btn btn-blue" id="btn-save-cost-modal" onclick="saveCostModal()">💾 Save Cost</button>
      </div>
    </div>
  </div>

  <!-- Symbol Gallery Modal (Multi-Effect, All 125 Transparent Icons) -->
  <div class="modal-backdrop" id="symbol-modal" onclick="closeSymbolModal()">
    <div class="modal-card" style="max-width: 840px;" onclick="event.stopPropagation()">
      <div class="modal-header">
        <div>
          <h3 class="modal-title" id="symbol-modal-title">Choose Effect Image</h3>
          <p id="symbol-modal-card-desc" style="font-size: 0.76rem; color: #fbbf24; margin-top: 2px;"></p>
        </div>
        <button onclick="closeSymbolModal()" style="border:none; background:none; color:#8b949e; font-size:1.4rem; cursor:pointer;">✕</button>
      </div>
      <div class="modal-body">
        <!-- Search and Categories -->
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <input type="text" id="symbol-search-input" class="search-input" style="width: 100%; background: #10151c; border: 1px solid var(--border); border-radius: 8px; padding: 8px 12px; color: white; font-size: 0.85rem;" placeholder="Search symbol name, number, or category (e.g. 100, 28, Shield, Wood, 3VP, Guild, Coin)..." oninput="filterSymbolGallery()">
          <div class="symbol-categories" id="symbol-categories-bar"></div>
        </div>

        <!-- Symbols Grid -->
        <div class="symbols-grid" id="symbols-grid"></div>

        <!-- Custom Combo / Text Input -->
        <div style="border-top: 1px solid var(--border); padding-top: 10px; display: flex; align-items: center; gap: 8px;">
          <div style="font-size: 0.74rem; color: #94a3b8; white-space: nowrap;">Custom Symbol / Combo:</div>
          <input type="text" id="custom-symbol-input" style="flex: 1; background: #10151c; border: 1px solid var(--border); border-radius: 6px; padding: 6px 10px; color: white; font-size: 0.8rem;" placeholder="e.g. Shield, Shield or Wood / Ore or 28.png">
          <button class="btn btn-sm btn-primary" onclick="applyCustomSymbolInput()">Apply Custom</button>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-outline" style="margin-right: auto;" onclick="markCurrentCardNoImage()">🚫 Mark No Image (TBD)</button>
        <button class="btn btn-outline" onclick="closeSymbolModal()">Cancel</button>
      </div>
    </div>
  </div>

  <!-- Rulebook Tile Preview Modal -->
  <div class="modal-backdrop" id="img-modal" onclick="closeImgModal()">
    <div class="modal-card" style="max-width: 540px;" onclick="event.stopPropagation()">
      <div class="modal-header">
        <h3 class="modal-title" id="img-modal-name">Card Reference Tile</h3>
        <button onclick="closeImgModal()" style="border:none; background:none; color:#8b949e; font-size:1.4rem; cursor:pointer;">✕</button>
      </div>
      <div class="modal-body" style="align-items: center; text-align: center;">
        <img id="img-modal-src" src="" alt="Tile" style="max-height: 280px; max-width: 100%; object-fit: contain; background: white; padding: 12px; border-radius: 8px;">
        <p id="img-modal-desc" style="font-size: 0.85rem; color: #e2e8f0; line-height: 1.5;"></p>
      </div>
      <div class="modal-footer">
        <button class="btn btn-outline" onclick="closeImgModal()">Close</button>
      </div>
    </div>
  </div>

  <!-- Export / Import Modal -->
  <div class="modal-backdrop" id="export-modal" onclick="closeExportModal()">
    <div class="modal-card" style="max-width: 780px;" onclick="event.stopPropagation()">
      <div class="modal-header">
        <h3 class="modal-title">Export / Import Overrides</h3>
        <button onclick="closeExportModal()" style="border:none; background:none; color:#8b949e; font-size:1.4rem; cursor:pointer;">✕</button>
      </div>
      <div class="modal-body">
        <p style="font-size: 0.82rem; color: var(--text-muted);">
          All verified cards, custom costs, and assigned effect icons are persisted in your browser's local storage.
          You can copy the dataset or apply directly to project files!
        </p>
        <textarea id="export-code-box" style="width: 100%; height: 260px; background: #0f141c; color: #cbd5e1; font-family: monospace; font-size: 0.78rem; padding: 12px; border-radius: 8px; border: 1px solid var(--border);" readonly></textarea>
        <div id="export-status-alert" style="font-size: 0.82rem; font-weight: 700; min-height: 20px;"></div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-outline" onclick="closeExportModal()">Close</button>
        <button class="btn btn-outline" onclick="downloadOverridesJSON()">📥 Download JSON</button>
        <button class="btn btn-outline" onclick="copyTypeScriptCode()">📋 Copy Code</button>
        <button class="btn btn-success" onclick="applyOverridesToProject()">💾 Save to Project Files</button>
      </div>
    </div>
  </div>

  <!-- Toast -->
  <div class="toast" id="toast"></div>

  <script>
    // --- COMPLETE CARDS & SYMBOLS DATASETS ---
    const CARDS = """ + cards_json_str + """;
    const AVAILABLE_SYMBOLS = """ + symbols_json_str + """;

    // Storage Keys
    const STORAGE_KEY_VERIFIED = '7wonders_cards_verified_state_v2';
    const STORAGE_KEY_COSTS = '7wonders_cards_cost_overrides_v2';
    const STORAGE_KEY_EFFECTS = '7wonders_cards_effect_overrides_v2';

    // Resource definitions for cost editor
    const RESOURCE_DEF = [
      { key: 'wood', label: 'Wood', file: 'Wood.webp' },
      { key: 'stone', label: 'Stone', file: 'Stone.webp' },
      { key: 'clay', label: 'Clay', file: 'Clay.webp' },
      { key: 'ore', label: 'Ore', file: 'Ore.webp' },
      { key: 'glass', label: 'Glass', file: 'Glass.webp' },
      { key: 'papyrus', label: 'Papyrus', file: 'Papyrus.webp' },
      { key: 'cloth', label: 'Cloth', file: 'Cloth.webp' },
      { key: 'coins', label: 'Coins', file: 'Coin-1.webp' },
      { key: 'defeatToken', label: 'Defeat Token', file: 'Defeat_Token.png' }
    ];

    // Card Colors mapping
    const CARD_COLORS = {
      'brown': 'var(--c-brown)',
      'gray': 'var(--c-gray)',
      'blue': 'var(--c-blue)',
      'yellow': 'var(--c-yellow)',
      'red': 'var(--c-red)',
      'green': 'var(--c-green)',
      'purple': 'var(--c-purple)',
      'black': 'var(--c-black)',
      'leader': 'var(--c-leader)'
    };

    // Candidate path prefixes for local file vs dev server
    const candidatePrefixes = [
      './wonderscore/public',
      './public',
      '.',
      '',
      '../public',
      '../../public'
    ];
    let workingPrefix = './wonderscore/public';

    function detectWorkingPrefix(callback) {
      let idx = 0;
      function tryNext() {
        if (idx >= candidatePrefixes.length) {
          callback('./wonderscore/public');
          return;
        }
        const testUrl = (candidatePrefixes[idx] ? (candidatePrefixes[idx] + '/') : '') + 'cards-help-images/1VP.webp';
        const img = new Image();
        img.onload = () => callback(candidatePrefixes[idx]);
        img.onerror = () => {
          idx++;
          tryNext();
        };
        img.src = testUrl;
      }
      tryNext();
    }

    function getImgUrl(rawPath) {
      if (!rawPath) return '';
      const clean = rawPath.replace(/^\\/+/, '').replace(/^public\\//, '');
      const prefix = workingPrefix ? (workingPrefix + '/') : '';
      return prefix + clean;
    }

    // Default Verified & Overrides State
    const DEFAULT_CARDS_MAP = {};
    CARDS.forEach(c => DEFAULT_CARDS_MAP[c.name] = JSON.parse(JSON.stringify(c)));
    const DEFAULT_VERIFIED = [
      "Traders Guild", "Craftsmens Guild", "Workers Guild", "Philosophers Guild",
      "Magistrates Guild", "Spies Guild", "Architects Guild", "Shadow Guild",
      "Shipowners Guild", "Scientists Guild", "Builders Guild", "Decorators Guild",
      "Forgers Guild", "Gamers Guild", "Mourners Guild"
    ];
    let storedVerified = localStorage.getItem(STORAGE_KEY_VERIFIED);
    let verifiedSet = new Set(storedVerified ? JSON.parse(storedVerified) : DEFAULT_VERIFIED);
    DEFAULT_VERIFIED.forEach(name => verifiedSet.add(name));
    let costOverrides = JSON.parse(localStorage.getItem(STORAGE_KEY_COSTS) || '{}');
    let effectOverrides = JSON.parse(localStorage.getItem(STORAGE_KEY_EFFECTS) || '{}');

    // Apply stored overrides to CARDS in-memory
    CARDS.forEach(card => {
      // Cost override
      if (costOverrides[card.name]) {
        card.cost = costOverrides[card.name].cost;
        card.costText = costOverrides[card.name].costText;
        card.costImages = costOverrides[card.name].costImages;
        card.hasCustomCost = true;
      }
      // Effect override
      if (effectOverrides[card.name]) {
        const ov = effectOverrides[card.name];
        card.effects = ov.effects || [];
        card.status = ov.status || 'ready';
        card.hasCustomEffect = true;
      }
    });

    // Active Filters State
    let activeDeckFilter = 'all';
    let activeColorFilter = 'all';
    let activeStatusFilter = 'all';

    function setDeckFilter(deck, btn) {
      activeDeckFilter = deck;
      document.querySelectorAll('#deck-tabs .pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilters();
    }

    function setColorFilter(color, btn) {
      activeColorFilter = color;
      document.querySelectorAll('#color-filters .pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilters();
    }

    function setStatusFilter(status, btn) {
      activeStatusFilter = status;
      document.querySelectorAll('#status-filters .pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilters();
    }

    // Render Table Rows
    function applyFilters() {
      const q = (document.getElementById('search-input').value || '').toLowerCase().trim();
      const container = document.getElementById('cards-table-body');

      const filtered = CARDS.filter(card => {
        // Deck filter
        if (activeDeckFilter !== 'all') {
          if (activeDeckFilter.startsWith('Age')) {
            if (card.category !== activeDeckFilter) return false;
          } else {
            if (card.category !== activeDeckFilter) return false;
          }
        }

        // Color filter
        if (activeColorFilter !== 'all') {
          if (card.cardType !== activeColorFilter) return false;
        }

        // Status filter
        if (activeStatusFilter !== 'all') {
          const isVerified = verifiedSet.has(card.name);
          const hasIcons = card.effects && card.effects.length > 0;
          const hasCustomCost = !!card.hasCustomCost;

          if (activeStatusFilter === 'needs_icon' && (hasIcons && card.status !== 'needs_icon')) return false;
          if (activeStatusFilter === 'ready' && (!hasIcons || card.status === 'needs_icon')) return false;
          if (activeStatusFilter === 'modified_cost' && !hasCustomCost) return false;
          if (activeStatusFilter === 'verified' && !isVerified) return false;
          if (activeStatusFilter === 'unverified' && isVerified) return false;
        }

        // Text query
        if (q) {
          const nameMatch = card.name.toLowerCase().includes(q);
          const effectMatch = (card.exactEffect || '').toLowerCase().includes(q);
          const costMatch = (card.costText || '').toLowerCase().includes(q);
          const iconsMatch = (card.effects || []).some(e => (e.name || '').toLowerCase().includes(q));
          if (!nameMatch && !effectMatch && !costMatch && !iconsMatch) return false;
        }

        return true;
      });

      // Update visible counts
      document.getElementById('cards-count-heading').innerText = `Cards (${filtered.length} of ${CARDS.length})`;
      document.getElementById('cards-visible-sub').innerText = `Showing ${filtered.length} cards`;

      if (filtered.length === 0) {
        container.innerHTML = '<div style="text-align:center; padding: 48px; color: var(--text-muted); font-size: 0.9rem;">No matching cards found. Try adjusting your filters.</div>';
        return;
      }

      container.innerHTML = filtered.map(card => {
        const isVerified = verifiedSet.has(card.name);
        const cardColorStyle = CARD_COLORS[card.cardType] || '#CBD5E1';
        const costPillsHtml = renderCostDisplay(card);
        const effectIconsHtml = renderEffectIconsDisplay(card);
        const tileThumbHtml = card.rulebookImage ? 
          `<img src="${getImgUrl(card.rulebookImage)}" alt="Tile" class="tile-thumb" data-card="${escapeAttr(card.name)}" data-src="${card.rulebookImage}" data-desc="${encodeURIComponent(card.exactEffect || '')}" onclick="openImgModal(this.dataset.card, this.dataset.src, this.dataset.desc)">` : 
          `<span style="font-size:0.7rem; color:#475569;">—</span>`;

        const slug = slugify(card.name);

        return `
          <div class="card-row ${isVerified ? 'is-verified' : ''} ${card.hasCustomCost ? 'has-modified-cost' : ''}" id="card-row-${slug}">
            <!-- Card Identity -->
            <div class="card-identity">
              <div class="color-bar" style="background: ${cardColorStyle};"></div>
              <div class="card-title-group">
                <div class="card-name-text" title="${card.name}">${card.name}</div>
                <div class="card-meta-pills">
                  <span class="category-tag">${card.category}</span>
                  ${card.age ? `<span class="age-tag">Age ${card.age}</span>` : ''}
                </div>
              </div>
            </div>

            <!-- Construction Cost -->
            <div class="cost-col" id="cost-btn-${slug}" data-card="${escapeAttr(card.name)}" onclick="openCostModal(this.dataset.card)" title="Click to edit cost">
              <div class="cost-pill-wrap">
                ${costPillsHtml}
                <span class="cost-btn-edit">✏️ Edit</span>
              </div>
            </div>

            <!-- Exact Effect Text -->
            <div class="effect-desc">
              ${card.exactEffect || '<span style="color:#64748b; font-style:italic;">No description recorded</span>'}
            </div>

            <!-- Assigned Effect Icons -->
            <div class="effect-icons-col" id="icons-col-${slug}">
              ${effectIconsHtml}
            </div>

            <!-- Rulebook Tile Thumbnail -->
            <div class="tile-thumb-wrap">
              ${tileThumbHtml}
            </div>

            <!-- Verify Checkbox -->
            <div class="verify-col">
              <div class="verify-checkbox ${isVerified ? 'checked' : ''}" id="verify-btn-${slug}" data-card="${escapeAttr(card.name)}" onclick="toggleVerifyCard(this.dataset.card)">
                ✓
              </div>
            </div>
          </div>
        `;
      }).join('');

      updateStats();
    }

    // Helper: Render Cost Display
    function renderCostDisplay(card) {
      if (card.cost && card.cost.free) {
        return '<span class="free-pill">FREE</span>';
      }
      if (card.cost && card.cost.ageCoins) {
        return '<span class="free-pill" style="background:#fef3c7; color:#b45309; border-color:#fde68a;">Age Coins</span>';
      }
      if (card.costImages && card.costImages.length > 0) {
        return card.costImages.map(img => {
          const raw = img.startsWith('Coin-') ? `costs-help-images/${img}` : 
                      (img === 'Defeat_Token.png' ? `cards-help-images/${img}` : `costs-help-images/${img}`);
          return `<img src="${getImgUrl(raw)}" alt="cost" class="cost-img" title="${img}">`;
        }).join('');
      }
      return '<span style="font-size:0.75rem; color:#94a3b8;">' + (card.costText || 'Free') + '</span>';
    }

    // Helper: Render Effect Icons Display
    function renderEffectIconsDisplay(card) {
      const effects = card.effects || [];
      const slug = slugify(card.name);

      if (effects.length === 0 || card.status === 'needs_icon') {
        return `<button class="needs-icon-pill" id="assign-icon-${slug}" data-card="${escapeAttr(card.name)}" onclick="openSymbolModal(this.dataset.card, 0)">➕ Assign Icon</button>`;
      }

      let html = effects.map((eff, idx) => {
        const iconSrc = eff.icon.startsWith('/') ? eff.icon : `/cards-help-images/${eff.name || eff.icon}`;
        return `
          <div class="icon-slot-badge" id="icon-slot-${slug}-${idx}" data-card="${escapeAttr(card.name)}" data-slot="${idx}" onclick="openSymbolModal(this.dataset.card, parseInt(this.dataset.slot))" title="${eff.name || 'Effect Icon'} (Click to change)">
            <img src="${getImgUrl(iconSrc)}" alt="effect" class="icon-slot-img">
            <span class="icon-slot-remove" data-card="${escapeAttr(card.name)}" data-slot="${idx}" onclick="event.stopPropagation(); removeEffectSlot(this.dataset.card, parseInt(this.dataset.slot))">✕</span>
          </div>
        `;
      }).join('');

      if (effects.length < 5) {
        html += `<button class="add-icon-btn" id="add-icon-slot-${slug}" data-card="${escapeAttr(card.name)}" onclick="openSymbolModal(this.dataset.card, -1)" title="Add another effect icon">+</button>`;
      }

      return html;
    }

    function toggleVerifyCard(cardName) {
      if (verifiedSet.has(cardName)) {
        verifiedSet.delete(cardName);
      } else {
        verifiedSet.add(cardName);
      }
      localStorage.setItem(STORAGE_KEY_VERIFIED, JSON.stringify([...verifiedSet]));
      applyFilters();
    }

    function updateStats() {
      const total = CARDS.length;
      const verified = verifiedSet.size;
      const ready = CARDS.filter(c => c.effects && c.effects.length > 0 && c.status !== 'needs_icon').length;
      const needs = CARDS.filter(c => !c.effects || c.effects.length === 0 || c.status === 'needs_icon').length;
      const modCosts = CARDS.filter(c => c.hasCustomCost).length;

      document.getElementById('stat-total').innerText = total;
      document.getElementById('stat-verified').innerText = `${verified} / ${total}`;
      document.getElementById('stat-ready').innerText = ready;
      document.getElementById('stat-needs-icon').innerText = needs;
      document.getElementById('stat-modified-costs').innerText = modCosts;
    }

    // --- CONSTRUCTION COST MODAL LOGIC ---
    let currentCostEditCard = null;
    let tempCostState = {};

    function openCostModal(cardName) {
      const card = CARDS.find(c => c.name === cardName);
      if (!card) return;
      currentCostEditCard = card;

      const current = card.cost || {};
      tempCostState = {
        free: !!current.free,
        ageCoins: !!current.ageCoins,
        wood: current.wood || 0,
        stone: current.stone || 0,
        clay: current.clay || 0,
        ore: current.ore || 0,
        glass: current.glass || 0,
        papyrus: current.papyrus || 0,
        cloth: current.cloth || 0,
        coins: current.coins || 0,
        defeatToken: current.defeatToken || 0
      };

      document.getElementById('cost-modal-title').innerText = 'Edit Construction Cost for: ' + card.name;
      document.getElementById('cost-modal-subtitle').innerText = `${card.category} • Current: ${card.costText || 'Free'}`;

      renderCostModalCounters();
      updateCostModalPreview();
      document.getElementById('cost-modal').style.display = 'flex';
    }

    function closeCostModal() {
      document.getElementById('cost-modal').style.display = 'none';
      currentCostEditCard = null;
    }

    function renderCostModalCounters() {
      const container = document.getElementById('cost-counters-grid');
      container.innerHTML = RESOURCE_DEF.map(res => {
        const val = tempCostState[res.key] || 0;
        const raw = res.key === 'defeatToken' ? `cards-help-images/${res.file}` : `costs-help-images/${res.file}`;
        return `
          <div class="res-counter-card">
            <div class="res-counter-label">
              <img src="${getImgUrl(raw)}" alt="${res.label}">
              <span>${res.label}</span>
            </div>
            <div class="res-counter-controls">
              <button class="res-btn-step" onclick="changeCostResource('${res.key}', -1)">-</button>
              <span class="res-counter-val" id="res-val-${res.key}">${val}</span>
              <button class="res-btn-step" onclick="changeCostResource('${res.key}', 1)">+</button>
            </div>
          </div>
        `;
      }).join('');
    }

    function changeCostResource(key, delta) {
      tempCostState[key] = Math.max(0, (tempCostState[key] || 0) + delta);
      tempCostState.free = false;
      tempCostState.ageCoins = false;
      renderCostModalCounters();
      updateCostModalPreview();
    }

    function setCostModalFree() {
      RESOURCE_DEF.forEach(r => tempCostState[r.key] = 0);
      tempCostState.free = true;
      tempCostState.ageCoins = false;
      renderCostModalCounters();
      updateCostModalPreview();
    }

    function setCostCoins(qty) {
      RESOURCE_DEF.forEach(r => tempCostState[r.key] = 0);
      tempCostState.coins = qty;
      tempCostState.free = false;
      tempCostState.ageCoins = false;
      renderCostModalCounters();
      updateCostModalPreview();
    }

    function setCostAgeCoins() {
      RESOURCE_DEF.forEach(r => tempCostState[r.key] = 0);
      tempCostState.free = false;
      tempCostState.ageCoins = true;
      renderCostModalCounters();
      updateCostModalPreview();
    }

    function setCostDefeatToken(qty) {
      RESOURCE_DEF.forEach(r => tempCostState[r.key] = 0);
      tempCostState.defeatToken = qty;
      tempCostState.free = false;
      tempCostState.ageCoins = false;
      renderCostModalCounters();
      updateCostModalPreview();
    }

    function resetCostModalDefault() {
      if (!currentCostEditCard) return;
      const def = DEFAULT_CARDS_MAP[currentCostEditCard.name];
      if (def && def.cost) {
        tempCostState = JSON.parse(JSON.stringify(def.cost));
        renderCostModalCounters();
        updateCostModalPreview();
      }
    }

    function computeCostDetails(state) {
      if (state.free) return { costImages: [], costText: 'Free' };
      if (state.ageCoins) return { costImages: ['Coin-A.webp'], costText: 'Coins equal to current Age' };

      const images = [];
      const parts = [];

      RESOURCE_DEF.forEach(res => {
        const qty = state[res.key] || 0;
        if (qty > 0) {
          if (res.key === 'coins') {
            images.push(qty <= 6 ? `Coin-${qty}.webp` : 'Coin-A.webp');
            parts.push(`${qty} ${qty === 1 ? 'Coin' : 'Coins'}`);
          } else if (res.key === 'defeatToken') {
            for (let i = 0; i < qty; i++) images.push('Defeat_Token.png');
            parts.push(`${qty} ${qty === 1 ? 'Defeat Token' : 'Defeat Tokens'}`);
          } else {
            for (let i = 0; i < qty; i++) images.push(res.file);
            parts.push(`${qty} ${res.label}`);
          }
        }
      });

      if (images.length === 0) return { costImages: [], costText: 'Free' };
      return { costImages: images, costText: parts.join(', ') };
    }

    function updateCostModalPreview() {
      const details = computeCostDetails(tempCostState);
      const iconsContainer = document.getElementById('cost-modal-icons');
      const textContainer = document.getElementById('cost-modal-text');

      if (details.costImages.length === 0) {
        iconsContainer.innerHTML = '<span class="free-pill">FREE</span>';
      } else {
        iconsContainer.innerHTML = details.costImages.map(img => {
          const raw = img === 'Defeat_Token.png' ? `cards-help-images/${img}` : `costs-help-images/${img}`;
          return `<img src="${getImgUrl(raw)}" alt="cost" class="cost-img">`;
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
      applyFilters();
      showToast(`✓ Updated construction cost for ${currentCostEditCard.name}!`);
    }

    // --- SYMBOL PICKER MODAL (ALL 125 ICONS) ---
    let currentSymbolEditCard = null;
    let currentSymbolSlotIndex = -1;
    let selectedSymbolCategory = 'All';

    function openSymbolModal(cardName, slotIndex = -1) {
      const card = CARDS.find(c => c.name === cardName);
      if (!card) return;
      currentSymbolEditCard = card;
      currentSymbolSlotIndex = slotIndex;

      if (!card.effects) card.effects = [];

      const isNew = slotIndex < 0 || slotIndex >= card.effects.length;
      const slotNum = isNew ? (card.effects.length + 1) : (slotIndex + 1);

      document.getElementById('symbol-modal-title').innerText =
        (isNew ? '➕ Add Effect Icon' : `✏️ Edit Effect Slot #${slotNum}`) + ` for: ${card.name}`;
      document.getElementById('symbol-modal-card-desc').innerText = 
        `Rule: "${card.exactEffect || card.name}"`;

      document.getElementById('symbol-search-input').value = '';
      document.getElementById('custom-symbol-input').value =
        (!isNew && card.effects[slotIndex]) ? (card.effects[slotIndex].name || '') : '';

      renderSymbolCategories();
      filterSymbolGallery();
      document.getElementById('symbol-modal').style.display = 'flex';
      setTimeout(() => document.getElementById('symbol-search-input').focus(), 50);
    }

    function closeSymbolModal() {
      document.getElementById('symbol-modal').style.display = 'none';
      currentSymbolEditCard = null;
      currentSymbolSlotIndex = -1;
    }

    function renderSymbolCategories() {
      const cats = [
        'All',
        'Numbered Cutouts',
        'Guilds Effects',
        'Leaders Effects',
        'Cities & Effects',
        'VP',
        'Resources',
        'Coins',
        'Science',
        'Military & Tokens',
        'Commercial',
        'Card Colors'
      ];

      const bar = document.getElementById('symbol-categories-bar');
      bar.innerHTML = cats.map(cat => `
        <button class="symbol-cat-btn ${cat === selectedSymbolCategory ? 'active' : ''}" data-cat="${cat}" onclick="setSymbolCategory(this.dataset.cat)">
          ${cat}
        </button>
      `).join('');
    }

    function setSymbolCategory(cat) {
      selectedSymbolCategory = cat;
      renderSymbolCategories();
      filterSymbolGallery();
    }

    function filterSymbolGallery() {
      const q = (document.getElementById('symbol-search-input').value || '').toLowerCase().trim();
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
        const fullPath = `cards-help-images/${s.name}`;
        const currentSlotName = (currentSymbolEditCard && currentSymbolSlotIndex >= 0 && currentSymbolEditCard.effects && currentSymbolEditCard.effects[currentSymbolSlotIndex]) ? currentSymbolEditCard.effects[currentSymbolSlotIndex].name : '';
        const isSelected = currentSlotName === s.name;

        return `
          <div class="symbol-item ${isSelected ? 'selected' : ''}" id="symbol-card-${slugify(s.name)}" data-symbol="${s.name}" onclick="selectSymbol(this.dataset.symbol)">
            <div class="symbol-img-wrap">
              <img src="${getImgUrl(fullPath)}" alt="${s.name}" class="symbol-item-img">
            </div>
            <span class="symbol-item-label" title="${s.label} (${s.name})">${s.label}</span>
          </div>
        `;
      }).join('');
    }

    function selectSymbol(symbolFileName) {
      if (!currentSymbolEditCard) return;
      if (!currentSymbolEditCard.effects) currentSymbolEditCard.effects = [];

      const slot = currentSymbolSlotIndex;
      const newSlotObj = {
        icon: `/cards-help-images/${symbolFileName}`,
        name: symbolFileName,
        isWhiteBg: false,
        type: 'custom_symbol'
      };

      if (slot >= 0 && slot < currentSymbolEditCard.effects.length) {
        currentSymbolEditCard.effects[slot] = newSlotObj;
      } else {
        if (currentSymbolEditCard.effects.length < 5) {
          currentSymbolEditCard.effects.push(newSlotObj);
        }
      }

      currentSymbolEditCard.status = 'ready';
      currentSymbolEditCard.hasCustomEffect = true;

      effectOverrides[currentSymbolEditCard.name] = {
        type: 'custom_symbols',
        effects: currentSymbolEditCard.effects,
        images: currentSymbolEditCard.effects.map(e => e.name),
        status: 'ready'
      };

      localStorage.setItem(STORAGE_KEY_EFFECTS, JSON.stringify(effectOverrides));
      closeSymbolModal();
      applyFilters();
      showToast(`✓ Assigned ${symbolFileName} to ${currentSymbolEditCard.name}!`);
    }

    function applyCustomSymbolInput() {
      const text = document.getElementById('custom-symbol-input').value.trim();
      if (!text || !currentSymbolEditCard) return;
      selectSymbol(text);
    }

    function removeEffectSlot(cardName, slotIndex) {
      const card = CARDS.find(c => c.name === cardName);
      if (!card || !card.effects) return;

      card.effects.splice(slotIndex, 1);
      if (card.effects.length === 0) {
        card.status = 'needs_icon';
      }

      effectOverrides[card.name] = {
        type: card.effects.length === 0 ? 'no_image' : 'custom_symbols',
        effects: card.effects,
        images: card.effects.map(e => e.name),
        status: card.effects.length === 0 ? 'needs_icon' : 'ready'
      };

      localStorage.setItem(STORAGE_KEY_EFFECTS, JSON.stringify(effectOverrides));
      applyFilters();
      showToast(`Removed slot from ${card.name}`);
    }

    function markCurrentCardNoImage() {
      if (!currentSymbolEditCard) return;
      currentSymbolEditCard.effects = [];
      currentSymbolEditCard.status = 'needs_icon';
      currentSymbolEditCard.hasCustomEffect = true;

      effectOverrides[currentSymbolEditCard.name] = {
        type: 'no_image',
        effects: [],
        images: [],
        status: 'needs_icon'
      };

      localStorage.setItem(STORAGE_KEY_EFFECTS, JSON.stringify(effectOverrides));
      closeSymbolModal();
      applyFilters();
      showToast(`Marked ${currentSymbolEditCard.name} as No Image (TBD)`);
    }

    // Modal Tile View
    function openImgModal(name, rawSrc, desc) {
      document.getElementById('img-modal-name').innerText = name;
      document.getElementById('img-modal-src').src = getImgUrl(rawSrc);
      document.getElementById('img-modal-desc').innerText = decodeURIComponent(desc);
      document.getElementById('img-modal').style.display = 'flex';
    }

    function closeImgModal() {
      document.getElementById('img-modal').style.display = 'none';
    }

    // Export Modal
    function openExportModal() {
      const exportObject = {
        verifiedCount: verifiedSet.size,
        verifiedCardNames: [...verifiedSet],
        costOverrides: costOverrides,
        effectOverrides: effectOverrides
      };

      document.getElementById('export-code-box').value = JSON.stringify(exportObject, null, 2);
      document.getElementById('export-status-alert').innerText = '';
      document.getElementById('export-modal').style.display = 'flex';
    }

    function closeExportModal() {
      document.getElementById('export-modal').style.display = 'none';
    }

    function copyTypeScriptCode() {
      const exportObject = {
        verifiedCount: verifiedSet.size,
        verifiedCardNames: [...verifiedSet],
        costOverrides: costOverrides,
        effectOverrides: effectOverrides
      };

      const tsText = '// 7 Wonders Verified Cards & Overrides Dataset\\n' +
        'export const cardOverridesData = ' + JSON.stringify(exportObject, null, 2) + ';\\n';

      navigator.clipboard.writeText(tsText).then(() => {
        showToast('📋 TypeScript dataset copied to clipboard!');
      });
    }

    function downloadOverridesJSON() {
      const exportObject = {
        verifiedCount: verifiedSet.size,
        verifiedCardNames: [...verifiedSet],
        costOverrides: costOverrides,
        effectOverrides: effectOverrides
      };
      const blob = new Blob([JSON.stringify(exportObject, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = '7wonders_cards_overrides.json';
      a.click();
      URL.revokeObjectURL(url);
    }

    async function applyOverridesToProject() {
      const statusAlert = document.getElementById('export-status-alert');
      if (statusAlert) {
        statusAlert.style.color = '#38bdf8';
        statusAlert.innerText = '⏳ Saving overrides directly to project files...';
      }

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
          showToast('✅ Overrides successfully saved to cardCosts.ts & cardImages.ts!');
          if (statusAlert) {
            statusAlert.style.color = '#10b981';
            statusAlert.innerText = '✅ Saved directly to cardCosts.ts & cardImages.ts!';
          }
        } else {
          throw new Error('API returned status ' + res.status);
        }
      } catch (err) {
        showToast('⚠️ Running standalone: Use "Copy TypeScript" to apply changes.');
        if (statusAlert) {
          statusAlert.style.color = '#f87171';
          statusAlert.innerText = '⚠️ Standalone mode: API not reached. Use "Copy Code" to paste into project.';
        }
      }
    }

    function confirmResetAll() {
      if (confirm('Reset all verified checkmarks, cost overrides, and effect assignments?')) {
        localStorage.removeItem(STORAGE_KEY_VERIFIED);
        localStorage.removeItem(STORAGE_KEY_COSTS);
        localStorage.removeItem(STORAGE_KEY_EFFECTS);
        verifiedSet.clear();
        costOverrides = {};
        effectOverrides = {};
        location.reload();
      }
    }

    function showToast(msg) {
      const toast = document.getElementById('toast');
      toast.innerText = msg;
      toast.style.display = 'flex';
      setTimeout(() => { toast.style.display = 'none'; }, 3000);
    }

    function escapeAttr(str) {
      return (str || '').replace(/"/g, '&quot;');
    }

    function slugify(text) {
      return text.toString().toLowerCase().replace(/\\s+/g, '-').replace(/[^\\w\\-]+/g, '');
    }

    // Init
    detectWorkingPrefix(prefix => {
      workingPrefix = prefix;
      applyFilters();
    });
  </script>
</body>
</html>
"""

# Write to all 4 locations
targets = [
    'cards_reference_helper.html',
    'wonderscore/cards_reference_helper.html',
    'wonderscore/public/cards_reference_helper.html',
    'wonderscore/public/cards_helper.html'
]

for t in targets:
    with open(t, 'w', encoding='utf-8') as f:
        f.write(html_template)
    print(f"Saved {t}")
