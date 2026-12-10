// Pure logic: quantity per euro, Value 0-100, comparisons, auto pairs, import validation.
// Loaded by index.html as a script and by logic.test.js through module.exports.

function parsePrice(str) {
  const n = parseFloat(String(str).trim().replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : null;
}

// Grams (ml count as grams). Nuggets use declared grams, menus sum their components.
function gramsOf(p, byId) {
  if (p.category === "menu") {
    let sum = 0;
    for (const id of p.items || []) {
      const g = byId[id] ? gramsOf(byId[id], byId) : null;
      if (g == null) return null;
      sum += g;
    }
    return sum || null;
  }
  const g = p.unit === "pz" ? p.grams : p.qty;
  return g > 0 ? g : null;
}

function gramsPerEuro(p, byId) {
  const g = gramsOf(p, byId);
  return g != null && p.price > 0 ? g / p.price : null;
}

const indexById = products => Object.fromEntries(products.map(p => [p.id, p]));

function computeValues(products) {
  const byId = indexById(products);
  const yields = products.map(p => gramsPerEuro(p, byId));
  const best = Math.max(0, ...yields.filter(y => y != null));
  const out = {};
  products.forEach((p, i) => { out[p.id] = yields[i] != null && best > 0 ? Math.round(100 * yields[i] / best) : null; });
  return out;
}

// Returns {winner: id|null, mode, diffPct}. Higher yield wins; with mode "price" the cheaper wins.
function compare(a, b, products) {
  const byId = indexById(products);
  let mode = "value", ya, yb;
  if (a.category === "nuggets" && b.category === "nuggets" && a.qty > 0 && b.qty > 0 && a.price > 0 && b.price > 0) {
    mode = "pieces"; ya = a.qty / a.price; yb = b.qty / b.price;
  } else {
    ya = gramsPerEuro(a, byId); yb = gramsPerEuro(b, byId);
    if (ya == null || yb == null) {
      mode = "price";
      if (!(a.price > 0) || !(b.price > 0)) return { winner: null, mode, diffPct: 0 };
      ya = 1 / a.price; yb = 1 / b.price;
    }
  }
  if (Math.abs(ya - yb) < 1e-9) return { winner: null, mode, diffPct: 0 };
  const [w, hi, lo] = ya > yb ? [a, ya, yb] : [b, yb, ya];
  return { winner: w.id, mode, diffPct: (hi / lo - 1) * 100 };
}

function autoPairs(products) {
  const byId = indexById(products);
  // Nuggets by pieces, menus by price (same tier: Big Mac menu vs Big King menu), the rest by grams.
  const size = p => (p.category === "nuggets" ? p.qty : p.category === "menu" ? p.price : gramsOf(p, byId)) || 0;
  const pairs = [];
  for (const m of products.filter(p => p.brand === "mcd")) {
    let cands = products.filter(p => p.brand === "bk" && p.category === m.category);
    // Menus: prefer menus whose main item (first) has the same category, e.g. beef with beef.
    const mainCat = p => byId[(p.items || [])[0]]?.category;
    if (m.category === "menu" && cands.some(c => mainCat(c) === mainCat(m))) cands = cands.filter(c => mainCat(c) === mainCat(m));
    if (!cands.length) continue;
    const bk = cands.reduce((best, c) => (Math.abs(size(c) - size(m)) < Math.abs(size(best) - size(m)) ? c : best));
    pairs.push({ category: m.category, mcd: m, bk });
  }
  return pairs;
}

function menuSavings(menu, byId) {
  let sum = 0;
  for (const id of menu.items || []) {
    if (!byId[id] || !(byId[id].price > 0)) return null;
    sum += byId[id].price;
  }
  return Math.round((sum - menu.price) * 100) / 100;
}

const CATEGORIES = ["manzo", "pollo", "altri", "nuggets", "patatine", "contorni", "bevande", "dolci", "salse", "menu"];
const numOrNull = v => v == null || (typeof v === "number" && Number.isFinite(v));

// Validates everything the UI renders or computes on, so a bad file can never be saved.
function parseImport(text) {
  const data = JSON.parse(text);
  if (!Array.isArray(data) || !data.length) throw new Error("Il file non contiene un listino");
  const ids = new Set();
  for (const p of data) {
    const ok = p && typeof p.id === "string" && /^[\w-]{1,60}$/.test(p.id) && !ids.has(p.id)
      && ["mcd", "bk"].includes(p.brand) && typeof p.name === "string" && CATEGORIES.includes(p.category)
      && ["g", "ml", "pz"].includes(p.unit) && numOrNull(p.price) && numOrNull(p.qty) && numOrNull(p.grams);
    if (!ok) throw new Error("Prodotto non valido nel file");
    ids.add(p.id);
  }
  const byId = indexById(data);
  for (const m of data.filter(p => p.category === "menu")) {
    if (!Array.isArray(m.items) || !m.items.every(id => byId[id] && byId[id].category !== "menu"))
      throw new Error("Menu non valido nel file");
  }
  if (!data.some(p => p.brand === "mcd") || !data.some(p => p.brand === "bk"))
    throw new Error("Servono prodotti di entrambe le catene");
  return data;
}

if (typeof module !== "undefined")
  module.exports = { parsePrice, gramsOf, computeValues, compare, autoPairs, menuSavings, parseImport };
