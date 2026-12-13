// Pure logic: quantity per euro, Value 0-100, comparisons, auto pairs, import validation.
// Loaded by index.html as a script and by logic.test.js through module.exports.

function parsePrice(str) {
  let t = String(str).trim();
  t = t.lastIndexOf(",") > t.lastIndexOf(".") ? t.replace(/\./g, "").replace(",", ".") : t.replace(/,/g, ""); // the last separator is the decimal one
  const n = parseFloat(t);
  return Number.isFinite(n) && n > 0 ? n : null;
}

// Grams (for a drink on its own, ml). Nuggets use declared grams, menus sum their food: drinks are left out (see drinkMl),
// or a few bottles of water would beat any sandwich.
function gramsOf(p, byId) {
  if (p.category === "menu") {
    let sum = 0;
    for (const id of p.items || []) {
      if (byId[id] && isDrink(byId[id])) continue;
      const g = byId[id] ? gramsOf(byId[id], byId) : null;
      if (g == null) return null;
      sum += g;
    }
    return sum ? sum + (p.addGrams || 0) : null;
  }
  const g = p.unit === "pz" ? p.grams : p.qty;
  return g > 0 ? g + (p.addGrams || 0) : null;
}

// Ml of the drinks inside a menu or offer.
function drinkMl(p, byId) {
  return (p.items || []).reduce((s, id) => s + (!byId[id] ? 0 : isDrink(byId[id]) ? byId[id].qty || 0 : drinkMl(byId[id], byId)), p.addMl || 0);
}

// Copy of the product with toppings, side or drink changes: picks are [{price, grams, ml, n}].
function withExtras(p, picks) {
  const used = picks.filter(x => x.n > 0);
  if (!used.length || !(p.price > 0)) return p;
  const total = key => used.reduce((s, x) => s + (x[key] || 0) * x.n, 0);
  return { ...p, price: Math.round((p.price + total("price")) * 100) / 100, addPrice: total("price"), addGrams: total("grams"), addMl: total("ml"), extra: true };
}

function gramsPerEuro(p, byId) {
  const g = gramsOf(p, byId);
  return g != null && p.price > 0 ? g / p.price : null;
}

const indexById = products => Object.fromEntries(products.map(p => [p.id, p]));

// Drinks and food are scored separately, otherwise water (100) flattens every food score.
const isDrink = p => p.category === "bevande";

// others: offers and copies with extras, scored on the scale of the list without moving it (100 at most).
function computeValues(products, others = []) {
  const all = products.concat(others), byId = indexById(all);
  const yields = all.map(p => (p.hidden ? null : gramsPerEuro(p, byId))); // hidden = out of the ranking
  const best = drink => Math.max(0, ...yields.filter((y, i) => i < products.length && y != null && isDrink(all[i]) === drink));
  const bestDrink = best(true), bestFood = best(false);
  const out = {};
  all.forEach((p, i) => { out[p.id] = yields[i] != null ? Math.min(100, Math.round(100 * yields[i] / (isDrink(p) ? bestDrink : bestFood))) : null; });
  return out;
}

// The scores that share the scale of this product (used to rank its color).
// A row copy (id "bk-x~row") belongs to the scale of its product.
function sameScale(id, vals, products) {
  const byId = indexById(products), base = k => k.split("~")[0];
  const drink = isDrink(byId[base(id)]);
  return Object.fromEntries(Object.entries(vals).filter(([k]) => byId[base(k)] && isDrink(byId[base(k)]) === drink));
}

// Any number of products, best first; food and drinks ranked apart. behind = how much more (%) the first one gives.
// Only nuggets: pieces per euro. A product with no weight or price goes last, behind null.
// With fewer than two weights to compare, the group is ranked on price only.
function rankItems(items, byId) {
  return [false, true].map(drink => {
    const group = items.filter(p => isDrink(p) === drink);
    const mode = group.every(p => p.category === "nuggets" && p.qty > 0) ? "pieces" : group.filter(p => p.price > 0).length > 1 && group.filter(p => gramsPerEuro(p, byId) != null).length < 2 ? "price" : "value";
    const score = p => (!(p.price > 0) ? 0 : mode === "price" ? 1 / p.price : mode === "pieces" ? p.qty / p.price : gramsPerEuro(p, byId) || 0);
    const sorted = [...group].sort((a, b) => score(b) - score(a));
    return { drink, mode, rows: sorted.map(p => ({ p, behind: score(p) ? (score(sorted[0]) / score(p) - 1) * 100 : null })) };
  }).filter(g => g.rows.length);
}

function menuSavings(menu, byId) {
  let sum = 0;
  for (const id of menu.items || []) {
    if (!byId[id] || !(byId[id].price > 0)) return null;
    sum += byId[id].price;
  }
  return Math.round((sum + (menu.addPrice || 0) - menu.price) * 100) / 100;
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
// extrasOf(part, k) gives the extras of the k-th unit of a part, as withExtras picks: they add to the offer price.
function compose(offer, products, extrasOf = () => []) {
  const byId = indexById(products);
  if (!offer.parts.length || !offer.parts.every(x => byId[x.id])) return null;
  const items = offer.parts.flatMap(x => Array(x.n).fill(x.id));
  const name = offer.name.trim() || offer.parts.map(x => `${x.n}× ${byId[x.id].name}`).join(" + ");
  const base = { id: offer.id, brand: offer.brand, name, category: "menu", items, unit: "g", price: offer.price };
  const out = withExtras(base, offer.parts.flatMap(x => Array.from({ length: x.n }, (_, k) => extrasOf(x, k)).flat()));
  if (!items.every(id => isDrink(byId[id]))) return out;
  // Drinks only: they go on the drink scale, which reads the quantity instead of the items.
  const ml = items.map(id => gramsOf(byId[id], byId));
  return { ...out, category: "bevande", unit: "ml", qty: ml.every(g => g != null) ? ml.reduce((s, g) => s + g, 0) : null };
}

// What the components cost bought one by one, null if a price is missing.
function partsPrice(parts, byId) {
  if (!parts.every(x => byId[x.id]?.price > 0)) return null;
  return Math.round(parts.reduce((s, x) => s + byId[x.id].price * x.n, 0) * 100) / 100;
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
  module.exports = { drinkMl, rankItems, compose, partsPrice, sizeGroups, withExtras, parsePrice, gramsOf, computeValues, menuSavings, parseImport, makeProduct, sortProducts, valueHue, refreshWeights, setWeight, sameScale };
