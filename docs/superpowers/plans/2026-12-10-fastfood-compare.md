# Fastfood compare Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Static web app comparing McDonald's and Burger King Italy products by quantity per euro, with a 0-100 Value score.

**Architecture:** `index.html` (UI + CSS) loads `data.js` (seed price list) and `logic.js` (pure functions). `logic.js` also exports for Node so `node --test` can test it. Data lives in localStorage; export/import JSON.

**Tech Stack:** HTML, CSS, vanilla JS, Node built-in test runner. GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-10-fastfood-compare-design.md`

## Global Constraints

- Value = `round(100 × grams/€ ÷ best grams/€ of the whole list)`; ml count as grams.
- Nuggets: Value and mixed comparisons use declared grams; nuggets vs nuggets uses pieces/€.
- Missing quantity or price ≤ 0 → Value `null` ("n.d."), comparison "solo prezzo".
- Seed prices are marked as indicative in the UI ("Prezzi indicativi: verificali nell'app").
- No logos; chain names in text only. UI in Italian, mobile-first.
- No scraping, no network calls.

## Review Focus

- Price typed with a comma ("5,49") → parsed as 5.49 (test in Task 1: `parsePrice`).
- Empty or zero price → Value null, no Infinity/NaN shown (test in Task 1).
- Malformed import JSON → error message, current data unchanged (test in Task 1: `parseImport` throws).
- Menu with a component missing its quantity → menu Value null (test in Task 1).
- Two products with equal yield → "Pari", no winner (test in Task 1).

---

### Task 1: Logic

**Files:**
- Create: `logic.js`, `logic.test.js`

**Interfaces:**
- Product: `{id, brand: "mcd"|"bk", name, category, qty, unit: "g"|"ml"|"pz", grams?, price, items?: [id]}`. Categories: `manzo, pollo, nuggets, patatine, bevande, dolci, salse, menu`.
- Produces:
  - `parsePrice(str) -> number|null`
  - `gramsOf(p, byId) -> number|null` (g/ml: qty; pz: grams; menu: sum of components' gramsOf, null if any null)
  - `computeValues(products) -> {[id]: number|null}`
  - `compare(a, b, products) -> {winner: id|null, mode: "value"|"pieces"|"price", diffPct: number}`
  - `autoPairs(products) -> [{category, mcd, bk}]` (each mcd product with the bk product of the same category and nearest quantity, by gramsOf, by pieces for nuggets)
  - `menuSavings(menu, byId) -> number|null` (sum of component prices − menu price)
  - `parseImport(text) -> products` (throws Error on invalid JSON or missing fields)

- [ ] **Step 1: Write failing tests** in `logic.test.js` with `node:test`: `parsePrice("5,49") === 5.49`, `parsePrice("") === null`; with best 400 g/€ and another at 300 g/€ → Values 100 and 75; nuggets 6 pz/100 g at 5 € vs drink 400 ml at 2 € → compare mode "value"; nuggets vs nuggets → mode "pieces"; price 0 → Value null; menu with a null component → gramsOf null; equal yields → winner null; `parseImport("{")` throws; `menuSavings` = 1.5 for components 3+2+2 and menu 5.5.
- [ ] **Step 2:** Run `node --test`, expected FAIL.
- [ ] **Step 3:** Implement the functions; end of file: `if (typeof module !== "undefined") module.exports = {...}`.
- [ ] **Step 4:** Run `node --test`, expected PASS.
- [ ] **Step 5:** Commit.

### Task 2: Seed price list

**Files:**
- Create: `data.js` (`const SEED_PRODUCTS = [...]`)

- [ ] **Step 1:** About 12 products per chain covering every category, plus 2 menus per chain, with declared weights from public nutrition tables (estimates where missing, `qty: null` if unknown).
- [ ] **Step 2:** Add a test in `logic.test.js`: every seed id is unique, every menu item id exists. Run `node --test`, expected PASS.
- [ ] **Step 3:** Commit.

### Task 3: UI

**Files:**
- Create: `index.html`

- [ ] **Step 1:** Three tabs: Confronti (autoPairs cards: names, price, yield, Value, winner, diff %), Confronto libero (two selects over all products, result via `compare`), Listino (grouped by category, Value badge, price input saved on change via `parsePrice`, Esporta/Importa/Ripristina).
- [ ] **Step 2:** Open in the browser at 375 px and on desktop; change a price → Values and cards update; export → reset → import restores the prices.
- [ ] **Step 3:** Commit.

### Task 4: Repo and publishing

- [ ] **Step 1:** `README.md`, `CLAUDE.md`, `overview.md`, `decisions.md`, `.gitignore`, a launch file `Avvia Fastfood compare.bat`.
- [ ] **Step 2:** Public GitHub repo (needed for Pages), push, enable Pages.
- [ ] **Step 3:** Add the entry to `stato-progetti.html` and the artifact, commit and push Home.
