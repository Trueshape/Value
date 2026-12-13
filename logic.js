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
    return sum ? sum + (p.addGrams || 0) : null;
  }
  const g = p.unit === "pz" ? p.grams : p.qty;
  return g > 0 ? g + (p.addGrams || 0) : null;
}

// Copy of the product with toppings, side or drink changes: picks are [{price, grams, n}].
function withExtras(p, picks) {
  const used = picks.filter(x => x.n > 0);
  if (!used.length || !(p.price > 0)) return p;
  const total = key => used.reduce((s, x) => s + x[key] * x.n, 0);
  return { ...p, price: Math.round((p.price + total("price")) * 100) / 100, addGrams: total("grams"), extra: true };
}

// Several products bought together: totals, and a Value weighted by what each one costs.
function basketTotal(items, vals, byId) {
  const sum = f => items.reduce((s, p) => s + f(p), 0);
  const priced = items.every(p => p.price > 0);
  const price = priced ? Math.round(sum(p => p.price) * 100) / 100 : null;
  const grams = items.every(p => gramsOf(p, byId) != null) ? sum(p => gramsOf(p, byId)) : null;
  const value = priced && items.every(p => vals[p.id] != null) ? Math.round(sum(p => vals[p.id] * p.price) / price) : null;
  return { price, grams, value };
}

function gramsPerEuro(p, byId) {
  const g = gramsOf(p, byId);
  return g != null && p.price > 0 ? g / p.price : null;
}

const indexById = products => Object.fromEntries(products.map(p => [p.id, p]));

// Drinks and food are scored separately, otherwise water (100) flattens every food score.
const isDrink = p => p.category === "bevande";

function computeValues(products) {
  const byId = indexById(products);
  const yields = products.map(p => (p.hidden ? null : gramsPerEuro(p, byId))); // hidden = out of the ranking
  const best = drink => Math.max(0, ...yields.filter((y, i) => y != null && isDrink(products[i]) === drink));
  const bestDrink = best(true), bestFood = best(false);
  const out = {};
  products.forEach((p, i) => { out[p.id] = yields[i] != null ? Math.round(100 * yields[i] / (isDrink(p) ? bestDrink : bestFood)) : null; });
  return out;
}

// The scores that share the scale of this product (used to rank its color).
// A row copy (id "bk-x~row") belongs to the scale of its product.
function sameScale(id, vals, products) {
  const byId = indexById(products), base = k => k.split("~")[0];
  const drink = isDrink(byId[base(id)]);
  return Object.fromEntries(Object.entries(vals).filter(([k]) => byId[base(k)] && isDrink(byId[base(k)]) === drink));
}

// Returns {winner: id|null, mode, diffPct}. Higher yield wins; with mode "price" the cheaper wins.
function compare(a, b, products) {
  const byId = indexById(products);
  if (isDrink(a) !== isDrink(b)) return { winner: null, mode: "mixed", diffPct: 0 };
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

// Any number of products, best first; food and drinks ranked apart. behind = how much more (%) the first one gives.
// As in compare(): one missing weight and the group is ranked on price only. No price = last, behind null.
function rankItems(items, byId) {
  return [false, true].map(drink => {
    const group = items.filter(p => isDrink(p) === drink);
    const mode = group.some(p => p.price > 0 && gramsOf(p, byId) == null) ? "price" : "value";
    const score = p => (!(p.price > 0) ? 0 : mode === "price" ? 1 / p.price : gramsPerEuro(p, byId));
    const sorted = [...group].sort((a, b) => score(b) - score(a));
    return { drink, mode, rows: sorted.map(p => ({ p, behind: score(p) ? (score(sorted[0]) / score(p) - 1) * 100 : null })) };
  }).filter(g => g.rows.length);
}

function autoPairs(products) {
  const byId = indexById(products);
  // Nuggets by pieces, menus by price (same tier: Big Mac menu vs Big King menu), the rest by grams.
  const size = p => (p.category === "nuggets" ? p.qty : p.category === "menu" ? p.price : gramsOf(p, byId)) || 0;
  const pairs = [];
  const shown = products.filter(p => !p.hidden); // hidden = no longer available
  for (const m of shown.filter(p => p.brand === "mcd")) {
    let cands = shown.filter(p => p.brand === "bk" && p.category === m.category);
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
const numOrNull = v => v == null || (typeof v === "number" && Number.isFinite(v) && v > 0);

// Validates everything the UI renders or computes on, so a bad file can never be saved.
function parseImport(text) {
  const data = JSON.parse(text);
  if (!Array.isArray(data) || !data.length) throw new Error("Il file non contiene un listino");
  const ids = new Set();
  for (const p of data) {
    const ok = p && typeof p.id === "string" && /^[\w-]{1,60}$/.test(p.id) && !ids.has(p.id)
      && ["mcd", "bk"].includes(p.brand) && typeof p.name === "string" && CATEGORIES.includes(p.category)
      && ["g", "ml", "pz"].includes(p.unit) && numOrNull(p.price) && numOrNull(p.qty) && numOrNull(p.grams)
      && (p.addGrams === undefined || Number.isFinite(p.addGrams)) && (p.extra === undefined || typeof p.extra === "boolean");
    if (!ok) throw new Error("Prodotto non valido nel file");
    ids.add(p.id);
  }
  const byId = indexById(data);
  for (const m of data.filter(p => p.category === "menu")) {
    if (!Array.isArray(m.items) || !m.items.length || !m.items.every(id => Object.hasOwn(byId, id) && byId[id].category !== "menu"))
      throw new Error("Menu non valido nel file");
  }
  if (!data.some(p => p.brand === "mcd") || !data.some(p => p.brand === "bk"))
    throw new Error("Servono prodotti di entrambe le catene");
  return data;
}

// Builds a product from the "add" form (all fields are strings). Throws a message for the user.
function makeProduct(f, id) {
  const name = String(f.name).trim();
  if (!name) throw new Error("Scrivi il nome del prodotto");
  const price = parsePrice(f.price);
  if (price == null) throw new Error("Scrivi un prezzo valido");
  const optional = v => {
    if (!String(v ?? "").trim()) return null;
    const n = parsePrice(v);
    if (n == null) throw new Error("Scrivi una quantità valida o lasciala vuota");
    return n;
  };
  const p = { id, brand: f.brand, name, category: f.category };
  if (f.category === "menu") {
    const items = (f.items || []).filter(Boolean);
    if (!items.length) throw new Error("Scegli almeno un prodotto del menu");
    return { ...p, items, unit: "g", price };
  }
  if (f.category === "nuggets") return { ...p, qty: optional(f.qty), grams: optional(f.grams), unit: "pz", price };
  return { ...p, qty: optional(f.qty), unit: f.unit, price };
}

// Copy of the list with temporary prices {id: price|null}; null keeps the list price.
const withPrices = (products, prices) => products.map(p => (prices[p.id] ? { ...p, price: prices[p.id] } : p));

// "name": A to Z; "value": highest first; "price": cheapest first; reverse flips it; any other key keeps the list order. Missing data goes last.
function sortProducts(items, key, vals, reverse = false) {
  const dir = reverse ? -1 : 1;
  if (key === "name") return [...items].sort((a, b) => dir * a.name.localeCompare(b.name, "it", { numeric: true }));
  if (key !== "value" && key !== "price") return items;
  const rank = p => (key === "value" ? (vals[p.id] != null ? -vals[p.id] * dir : Infinity) : p.price > 0 ? p.price * dir : Infinity);
  return [...items].sort((a, b) => (rank(a) === rank(b) ? 0 : rank(a) < rank(b) ? -1 : 1));
}

// Hue 0 (red, least convenient) to 120 (green, most). By rank, so one outlier doesn't turn everything else red.
function valueHue(v, vals) {
  const all = Object.values(vals).filter(x => x != null);
  const below = all.filter(x => x < v).length, above = all.filter(x => x > v).length;
  return below + above ? Math.round(120 * below / (below + above)) : 120;
}

// Copy of the product with a weight typed by the user (nuggets: total grams, not pieces).
const setWeight = (p, value) => ({ ...p, [p.unit === "pz" ? "grams" : "qty"]: value, ownQty: true });

// Saved lists take the current weights from the seed, except the ones the user changed, and gain the products added since.
function refreshWeights(saved, seed) {
  const fresh = indexById(seed);
  const have = indexById(saved);
  return saved.map(p => {
    const s = fresh[p.id];
    if (!s || p.ownQty) return p;
    const out = { ...p, name: s.name, unit: s.unit };
    if ("qty" in s) out.qty = s.qty;
    if ("grams" in s) out.grams = s.grams;
    return out;
  }).concat(seed.filter(s => !have[s.id]).map(s => ({ ...s })));
}

// A hand-built offer {id, name, brand, price, parts: [{id, n}]} as a product, scored like a menu.
// null when it has no components or one of them is no longer in the list.
function compose(offer, products) {
  const byId = indexById(products);
  if (!offer.parts.length || !offer.parts.every(x => byId[x.id])) return null;
  const items = offer.parts.flatMap(x => Array(x.n).fill(x.id));
  const name = offer.name.trim() || offer.parts.map(x => `${x.n}× ${byId[x.id].name}`).join(" + ");
  const out = { id: offer.id, brand: offer.brand, name, category: "menu", items, unit: "g", price: offer.price };
  if (!items.every(id => isDrink(byId[id]))) return out;
  // Drinks only: they go on the drink scale, which reads the quantity instead of the items.
  const ml = items.map(id => gramsOf(byId[id], byId));
  return { ...out, category: "bevande", unit: "ml", qty: ml.every(g => g != null) ? ml.reduce((s, g) => s + g, 0) : null };
}

// Products that differ only in the size at the end of the name: [{base, variants: [{id, size}]}].
const SIZED = ["patatine", "contorni", "bevande", "nuggets", "menu"]; // elsewhere "King" is part of the name
function sizeGroups(products) {
  const groups = new Map();
  for (const p of products) {
    const m = SIZED.includes(p.category) && p.name.match(/^(.*?) (piccol[aei]|regolari|medi[aoe]?|grand[ei]|large|king|\d+ pz)$/i);
    const base = m ? m[1] : p.name;
    if (!groups.has(base)) groups.set(base, { base, variants: [] });
    groups.get(base).variants.push({ id: p.id, size: m ? m[2] : "normale" });
  }
  return [...groups.values()];
}

if (typeof module !== "undefined")
  module.exports = { rankItems, compose, sizeGroups, basketTotal, withExtras, parsePrice, gramsOf, computeValues, compare, autoPairs, menuSavings, parseImport, makeProduct, withPrices, sortProducts, valueHue, refreshWeights, setWeight, sameScale };
