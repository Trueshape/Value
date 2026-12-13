// Tests for logic.js (run: node --test)
const test = require("node:test");
const assert = require("node:assert");
const L = require("./logic.js");

const p = (id, o) => ({ id, brand: "mcd", name: id, category: "bevande", qty: 100, unit: "g", price: 1, ...o });

test("parsePrice accepts comma and rejects empty", () => {
  assert.strictEqual(L.parsePrice("5,49"), 5.49);
  assert.strictEqual(L.parsePrice("5.49"), 5.49);
  assert.strictEqual(L.parsePrice(""), null);
  assert.strictEqual(L.parsePrice("abc"), null);
});

test("Value is relative to best grams per euro of the whole list", () => {
  const v = L.computeValues([p("a", { qty: 400, price: 1 }), p("b", { qty: 300, price: 1 })]);
  assert.strictEqual(v.a, 100);
  assert.strictEqual(v.b, 75);
});

test("price 0 or missing qty gives null Value", () => {
  const v = L.computeValues([p("a"), p("b", { price: 0 }), p("c", { qty: null })]);
  assert.strictEqual(v.b, null);
  assert.strictEqual(v.c, null);
  assert.strictEqual(v.a, 100);
});

test("nuggets use grams in mixed comparisons and pieces between nuggets", () => {
  const n1 = p("n1", { category: "nuggets", unit: "pz", qty: 6, grams: 100, price: 5 });
  const n2 = p("n2", { brand: "bk", category: "nuggets", unit: "pz", qty: 9, grams: 140, price: 6 });
  const d = p("d", { category: "manzo", unit: "g", qty: 400, price: 2 }); // food, so the scales match
  const all = [n1, n2, d];
  const mixed = L.compare(n1, d, all);
  assert.strictEqual(mixed.mode, "value");
  assert.strictEqual(mixed.winner, "d");
  const nug = L.compare(n1, n2, all);
  assert.strictEqual(nug.mode, "pieces");
  assert.strictEqual(nug.winner, "n2");
  assert.strictEqual(Math.round(nug.diffPct), 25); // 1.5 vs 1.2 pz/€
});

test("equal yields give no winner", () => {
  const r = L.compare(p("a"), p("b", { brand: "bk" }), [p("a"), p("b")]);
  assert.strictEqual(r.winner, null);
});

test("missing quantity falls back to price", () => {
  const a = p("a", { qty: null, price: 2 }), b = p("b", { price: 3 });
  const r = L.compare(a, b, [a, b]);
  assert.strictEqual(r.mode, "price");
  assert.strictEqual(r.winner, "a");
});

test("menu grams sum components and are null if one is missing", () => {
  const items = [p("x", { qty: 200 }), p("y", { qty: null })];
  const byId = Object.fromEntries(items.map(i => [i.id, i]));
  assert.strictEqual(L.gramsOf({ category: "menu", items: ["x", "x"] }, byId), 400);
  assert.strictEqual(L.gramsOf({ category: "menu", items: ["x", "y"] }, byId), null);
});

test("menuSavings is components total minus menu price", () => {
  const items = [p("x", { price: 3 }), p("y", { price: 2 }), p("z", { price: 2 })];
  const byId = Object.fromEntries(items.map(i => [i.id, i]));
  assert.strictEqual(L.menuSavings({ category: "menu", items: ["x", "y", "z"], price: 5.5 }, byId), 1.5);
});

test("autoPairs matches each mcd product with nearest bk of same category", () => {
  const list = [
    p("m1", { category: "manzo", qty: 200 }),
    p("b1", { brand: "bk", category: "manzo", qty: 150 }),
    p("b2", { brand: "bk", category: "manzo", qty: 280 }),
    p("b3", { brand: "bk", category: "pollo", qty: 200 }),
  ];
  const pairs = L.autoPairs(list);
  assert.strictEqual(pairs.length, 1);
  assert.strictEqual(pairs[0].mcd.id, "m1");
  assert.strictEqual(pairs[0].bk.id, "b1");
});

test("parseImport throws on invalid input", () => {
  assert.throws(() => L.parseImport("{"));
  assert.throws(() => L.parseImport('[{"id":"a"}]'));
  assert.strictEqual(L.parseImport(JSON.stringify([p("a"), p("b", { brand: "bk" })])).length, 2);
});

test("seed list has unique ids and valid menu items", () => {
  const { SEED_PRODUCTS } = require("./data.js");
  const ids = SEED_PRODUCTS.map(p => p.id);
  assert.strictEqual(new Set(ids).size, ids.length);
  for (const m of SEED_PRODUCTS.filter(p => p.category === "menu"))
    for (const id of m.items) assert.ok(ids.includes(id), id);
  assert.doesNotThrow(() => L.parseImport(JSON.stringify(SEED_PRODUCTS)));
});

test("menus pair with a menu whose main item has the same category", () => {
  const list = [
    p("m", { category: "manzo", qty: 200 }), p("mc", { category: "pollo", qty: 170 }),
    p("w", { brand: "bk", category: "manzo", qty: 270 }), p("c", { brand: "bk", category: "pollo", qty: 200 }),
    p("mm", { category: "menu", items: ["m"] }),
    p("bw", { brand: "bk", category: "menu", items: ["w"] }), p("bc", { brand: "bk", category: "menu", items: ["c"] }),
  ];
  const pair = L.autoPairs(list).find(x => x.mcd.id === "mm");
  assert.strictEqual(pair.bk.id, "bw");
});

test("parseImport rejects unsafe or inconsistent data", () => {
  const ok = () => [p("a", { price: 2 }), p("b", { brand: "bk" })];
  const bad = mut => { const d = ok(); mut(d); return JSON.stringify(d); };
  assert.throws(() => L.parseImport(bad(d => { d[0].id = 'x"><img src=x onerror=alert(1)>'; })));
  assert.throws(() => L.parseImport(bad(d => { d[0].unit = "<svg onload=alert(1)>"; })));
  assert.throws(() => L.parseImport(bad(d => { d[0].price = "5"; })));
  assert.throws(() => L.parseImport(bad(d => { d[0].qty = "100"; })));
  assert.throws(() => L.parseImport(bad(d => { d[0].category = "boh"; })));
  assert.throws(() => L.parseImport(bad(d => { d[1].id = "a"; })));
  assert.throws(() => L.parseImport(bad(d => { d[1].brand = "mcd"; })));
  assert.throws(() => L.parseImport(bad(d => { d.push(p("m", { category: "menu", items: ["m"] })); })));
  assert.throws(() => L.parseImport(bad(d => { d.push(p("m", { category: "menu", items: 5 })); })));
  assert.throws(() => L.parseImport(bad(d => { d.push(p("m", { category: "menu", items: ["zzz"] })); })));
  assert.strictEqual(L.parseImport(bad(d => { d.push(p("m", { category: "menu", items: ["a"] })); })).length, 3);
  assert.strictEqual(L.parseImport(bad(d => { d[0].qty = null; })).length, 2);
});

test("menus pair by nearest menu price, not by total weight", () => {
  const list = [
    p("bigmac", { category: "manzo", qty: 219 }), p("fm", { category: "patatine", qty: 114 }), p("cm", { unit: "ml", qty: 400 }),
    p("dc", { brand: "bk", category: "manzo", qty: 165 }), p("wh", { brand: "bk", category: "manzo", qty: 290 }),
    p("bf", { brand: "bk", category: "patatine", qty: 116 }), p("bc", { brand: "bk", unit: "ml", qty: 450 }),
    p("mm", { category: "menu", items: ["bigmac", "fm", "cm"], price: 9.6 }),
    p("mdc", { brand: "bk", category: "menu", items: ["dc", "bf", "bc"], price: 8.1 }),
    p("mwh", { brand: "bk", category: "menu", items: ["wh", "bf", "bc"], price: 9.99 }),
  ];
  assert.strictEqual(L.autoPairs(list).find(x => x.mcd.id === "mm").bk.id, "mwh");
});

test("makeProduct builds valid products and rejects bad input", () => {
  const base = { brand: "mcd", category: "manzo", name: " Nuovo ", qty: "150", unit: "g", price: "4,50" };
  assert.deepStrictEqual(L.makeProduct(base, "custom-1"),
    { id: "custom-1", brand: "mcd", name: "Nuovo", category: "manzo", qty: 150, unit: "g", price: 4.5 });
  assert.strictEqual(L.makeProduct({ ...base, qty: "" }, "c").qty, null);
  const nug = L.makeProduct({ ...base, category: "nuggets", qty: "6", grams: "100" }, "c");
  assert.deepStrictEqual([nug.unit, nug.qty, nug.grams], ["pz", 6, 100]);
  const menu = L.makeProduct({ ...base, category: "menu", items: ["a", "b", ""] }, "c");
  assert.deepStrictEqual(menu.items, ["a", "b"]);
  assert.throws(() => L.makeProduct({ ...base, name: "  " }, "c"), /nome/);
  assert.throws(() => L.makeProduct({ ...base, price: "" }, "c"), /prezzo/);
  assert.throws(() => L.makeProduct({ ...base, qty: "abc" }, "c"), /quantità/);
  assert.throws(() => L.makeProduct({ ...base, category: "menu", items: [""] }, "c"), /menu/);
});

test("withPrices applies temporary prices without touching the list", () => {
  const list = [p("a", { price: 2 }), p("b", { price: 3 })];
  const tmp = L.withPrices(list, { a: 5, b: null });
  assert.deepStrictEqual(tmp.map(x => x.price), [5, 3]);
  assert.strictEqual(list[0].price, 2);
});

test("autoPairs skips hidden products and picks the next closest", () => {
  const list = [
    p("m1", { category: "manzo", qty: 200 }), p("m2", { category: "manzo", qty: 100, hidden: true }),
    p("b1", { brand: "bk", category: "manzo", qty: 210, hidden: true }),
    p("b2", { brand: "bk", category: "manzo", qty: 300 }),
  ];
  assert.deepStrictEqual(L.autoPairs(list).map(x => [x.mcd.id, x.bk.id]), [["m1", "b2"]]);
});

test("sortProducts orders by Value (high first) or price (low first), missing last", () => {
  const list = [p("a", { price: 3 }), p("b", { price: null }), p("c", { price: 1 })];
  const vals = { a: 90, b: null, c: 40 };
  const ids = key => L.sortProducts(list, key, vals).map(x => x.id);
  assert.deepStrictEqual(ids("value"), ["a", "c", "b"]);
  assert.deepStrictEqual(ids("price"), ["c", "a", "b"]);
  assert.deepStrictEqual(ids(""), ["a", "b", "c"]);
});

test("valueHue goes from red (worst) to green (best) by rank", () => {
  const vals = { a: 100, b: 20, c: 15, d: 10, e: null };
  assert.strictEqual(L.valueHue(100, vals), 120);
  assert.strictEqual(L.valueHue(10, vals), 0);
  assert.strictEqual(L.valueHue(20, vals), 80);
  assert.strictEqual(L.valueHue(50, { a: 50 }), 120);
});

test("sortProducts can reverse the order, missing data still last", () => {
  const list = [p("a", { price: 3 }), p("b", { price: null }), p("c", { price: 1 })];
  const vals = { a: 90, b: null, c: 40 };
  const ids = key => L.sortProducts(list, key, vals, true).map(x => x.id);
  assert.deepStrictEqual(ids("value"), ["c", "a", "b"]);
  assert.deepStrictEqual(ids("price"), ["a", "c", "b"]);
});

test("sortProducts by name is alphabetical with numbers in order", () => {
  const list = [p("a", { name: "Nuggets 20 pz" }), p("b", { name: "big Mac" }), p("c", { name: "Nuggets 6 pz" })];
  const ids = reverse => L.sortProducts(list, "name", {}, reverse).map(x => x.id);
  assert.deepStrictEqual(ids(false), ["b", "c", "a"]);
  assert.deepStrictEqual(ids(true), ["a", "c", "b"]);
});

test("refreshWeights updates saved weights from the seed and keeps user data", () => {
  const seed = [p("a", { qty: 232 }), p("n", { unit: "pz", qty: 6, grams: 109 })];
  const saved = [p("a", { qty: 219, price: 9, hidden: true }), p("n", { unit: "pz", qty: 6, grams: 96 }), p("custom-1", { qty: 50 })];
  const out = L.refreshWeights(saved, seed);
  assert.deepStrictEqual([out[0].qty, out[0].price, out[0].hidden], [232, 9, true]);
  assert.strictEqual(out[1].grams, 109);
  assert.strictEqual(out[2].qty, 50);
});

test("setWeight changes grams and the change survives refreshWeights", () => {
  const seed = [p("a", { qty: 232 }), p("n", { unit: "pz", qty: 6, grams: 109 })];
  const a = L.setWeight(seed[0], 250), n = L.setWeight(seed[1], 120);
  assert.strictEqual(a.qty, 250);
  assert.deepStrictEqual([n.qty, n.grams], [6, 120]);
  const out = L.refreshWeights([a, n], seed);
  assert.deepStrictEqual([out[0].qty, out[1].grams], [250, 120]);
});

test("drinks and food have separate Value scales", () => {
  const list = [p("water", { qty: 500 }), p("cola", { qty: 250 }), p("big", { category: "manzo", qty: 60 }), p("small", { category: "manzo", qty: 30 })];
  const v = L.computeValues(list);
  assert.deepStrictEqual(v, { water: 100, cola: 50, big: 100, small: 50 });
  assert.deepStrictEqual(L.sameScale("small", v, list), { big: 100, small: 50 });
});

test("hidden products leave the ranking and the others are rescored", () => {
  const list = [p("a", { qty: 400 }), p("b", { qty: 200 }), p("c", { qty: 100 })];
  assert.deepStrictEqual(L.computeValues(list), { a: 100, b: 50, c: 25 });
  list[0].hidden = true;
  assert.deepStrictEqual(L.computeValues(list), { a: null, b: 100, c: 50 });
});

test("withExtras adds price and grams to a sandwich and to a menu", () => {
  const { withExtras, gramsOf } = require("./logic.js");
  const burger = { id: "b", category: "manzo", unit: "g", qty: 200, price: 8 };
  const menu = { id: "m", category: "menu", items: ["b"], price: 12 };
  const picks = [{ price: 1.7, grams: 90, n: 2 }, { price: 1, grams: -16, n: 1 }, { price: 0.9, grams: 15, n: 0 }];
  for (const [p, base] of [[burger, 200], [menu, 200]]) {
    const out = withExtras(p, picks);
    assert.strictEqual(out.price, p.price + 4.4);
    assert.strictEqual(gramsOf(out, { b: burger }), base + 164);
  }
  assert.strictEqual(withExtras(burger, [{ price: 1, grams: 5, n: 0 }]), burger);
});

test("refreshWeights appends seed products missing from a saved list", () => {
  const { refreshWeights } = require("./logic.js");
  const saved = [{ id: "a", qty: 1, price: 5 }];
  const out = refreshWeights(saved, [{ id: "a", qty: 2, price: 1 }, { id: "b", qty: 3, price: 4 }]);
  assert.deepStrictEqual(out.map(p => [p.id, p.qty, p.price]), [["a", 2, 5], ["b", 3, 4]]);
});

test("basketTotal sums price and grams and weighs the Value by price", () => {
  const a = p("a", { category: "manzo", qty: 200, price: 6 });
  const b = p("b", { category: "bevande", qty: 400, price: 2 });
  const ix = { a, b };
  assert.deepStrictEqual(L.basketTotal([a, b, b], { a: 40, b: 80 }, ix), { price: 10, grams: 1000, value: 56 });
  assert.deepStrictEqual(L.basketTotal([a, { ...b, qty: null }], { a: 40, b: null }, { a, b: { ...b, qty: null } }), { price: 8, grams: null, value: null });
});

test("parseImport rejects negative or zero prices and quantities", () => {
  const base = [{ id: "mcd-a", brand: "mcd", name: "A", category: "manzo", unit: "g", qty: 100, price: 5 },
    { id: "bk-b", brand: "bk", name: "B", category: "manzo", unit: "g", qty: 100, price: 3 }];
  assert.doesNotThrow(() => L.parseImport(JSON.stringify(base)));
  for (const field of ["qty", "price"]) {
    for (const bad of [-100, 0]) {
      const data = base.map((p, i) => (i ? { ...p, [field]: bad } : p));
      assert.throws(() => L.parseImport(JSON.stringify(data)), /non valido/);
    }
  }
});

const base2 = () => [{ id: "mcd-a", brand: "mcd", name: "A", category: "manzo", unit: "g", qty: 100, price: 5 },
  { id: "bk-b", brand: "bk", name: "B", category: "manzo", unit: "g", qty: 100, price: 3 }];
const withRow = extra => [...base2(), { id: "bk-m", brand: "bk", name: "M", category: "menu", items: ["bk-b"], unit: "g", price: 6, ...extra }];

test("parseImport rejects a non-numeric addGrams and a non-boolean extra", () => {
  assert.throws(() => L.parseImport(JSON.stringify(withRow({ addGrams: "<img src=x>" }))), /non valido/);
  assert.throws(() => L.parseImport(JSON.stringify(withRow({ extra: "yes" }))), /non valido/);
  assert.doesNotThrow(() => L.parseImport(JSON.stringify(withRow({ addGrams: 90, extra: true }))));
});

test("parseImport rejects a menu without components and a component named like an Object property", () => {
  assert.throws(() => L.parseImport(JSON.stringify(withRow({ items: [] }))), /Menu non valido/);
  assert.throws(() => L.parseImport(JSON.stringify(withRow({ items: ["constructor"] }))), /Menu non valido/);
});

test("refreshWeights takes the unit of the seed for products the user did not weigh", () => {
  const out = L.refreshWeights([{ id: "a", unit: "ml", qty: 200, price: 2 }], [{ id: "a", unit: "g", qty: 200, price: 2 }]);
  assert.strictEqual(out[0].unit, "g");
});

test("sameScale keeps the scale of a row copy (id with ~row) and of its product", () => {
  const { sameScale } = require("./logic.js");
  const vals = { "bk-whopper": 40, "bk-whopper~0": 50, "mcd-coke": 90, "mcd-coke~1": 80 };
  const products = [{ id: "bk-whopper", category: "manzo" }, { id: "mcd-coke", category: "bevande" }];
  assert.deepStrictEqual(Object.keys(sameScale("bk-whopper~0", vals, products)).sort(), ["bk-whopper", "bk-whopper~0"]);
  assert.deepStrictEqual(Object.keys(sameScale("mcd-coke~1", vals, products)).sort(), ["mcd-coke", "mcd-coke~1"]);
});

test("compare gives no winner between a drink and food: the two scales are not comparable", () => {
  const { compare } = require("./logic.js");
  const coke = { id: "c", brand: "mcd", name: "Coca", category: "bevande", qty: 400, unit: "ml", price: 2 };
  const burger = { id: "b", brand: "bk", name: "Hamburger", category: "manzo", qty: 100, unit: "g", price: 1 };
  const r = compare(coke, burger, [coke, burger]);
  assert.deepStrictEqual([r.winner, r.mode], [null, "mixed"]);
});

const parts = [
  p("fries", { category: "patatine", qty: 100, price: 2 }),
  p("coke", { qty: 400, price: 3, unit: "ml" }),
];

test("compose sums components by quantity with the final offer price", () => {
  const o = L.compose({ id: "comp-1", name: "Flash", brand: "mcd", price: 4, parts: [{ id: "fries", n: 2 }, { id: "coke", n: 1 }] }, parts);
  assert.strictEqual(o.category, "menu");
  const list = parts.concat(o), byId = Object.fromEntries(list.map(x => [x.id, x]));
  assert.strictEqual(L.gramsOf(o, byId), 600);
  assert.strictEqual(L.menuSavings(o, byId), 3); // 2*2 + 3 - 4
  assert.strictEqual(L.compare(o, parts[0], list).winner, "comp-1"); // 150 g/€ vs 50
});

test("compose of drinks only is scored as a drink", () => {
  const o = L.compose({ id: "comp-2", name: "", brand: "mcd", price: 2, parts: [{ id: "coke", n: 2 }] }, parts);
  assert.strictEqual(o.category, "bevande");
  assert.strictEqual(o.qty, 800);
  assert.strictEqual(o.name, "2× coke");
});

test("compose returns null with no parts or a part no longer in the list", () => {
  const base = { id: "comp-3", name: "x", brand: "mcd", price: 2 };
  assert.strictEqual(L.compose({ ...base, parts: [] }, parts), null);
  assert.strictEqual(L.compose({ ...base, parts: [{ id: "gone", n: 1 }] }, parts), null);
});

test("sizeGroups joins the sizes of sides and drinks but not of burger names", () => {
  const groups = L.sizeGroups([
    p("a", { name: "Patatine medie", category: "patatine" }),
    p("b", { name: "Patatine King", category: "patatine" }),
    p("c", { name: "Cappuccino" }),
    p("d", { name: "Cappuccino grande" }),
    p("e", { name: "Spicy King", category: "manzo" }),
  ]);
  assert.deepStrictEqual(groups.map(g => [g.base, g.variants.map(v => v.size)]), [
    ["Patatine", ["medie", "King"]], ["Cappuccino", ["normale", "grande"]], ["Spicy King", ["normale"]],
  ]);
});

test("rankItems orders any number of items by yield, drinks apart", () => {
  const items = [p("a", { category: "manzo", qty: 100 }), p("b", { category: "manzo", qty: 300 }), p("c", { category: "pollo", qty: 200 }), p("d", { qty: 500 })];
  const [food, drink] = L.rankItems(items, Object.fromEntries(items.map(x => [x.id, x])));
  assert.strictEqual(food.mode, "value");
  assert.deepStrictEqual(food.rows.map(r => [r.p.id, Math.round(r.behind)]), [["b", 0], ["c", 50], ["a", 200]]);
  assert.strictEqual(drink.drink, true);
  assert.deepStrictEqual(drink.rows.map(r => r.p.id), ["d"]);
});

test("rankItems falls back to price when a weight is missing and puts unpriced last", () => {
  const items = [p("a", { category: "manzo", price: null }), p("b", { category: "manzo", qty: null, price: 4 }), p("c", { category: "manzo", price: 2 })];
  const [food] = L.rankItems(items, Object.fromEntries(items.map(x => [x.id, x])));
  assert.strictEqual(food.mode, "price");
  assert.deepStrictEqual(food.rows.map(r => [r.p.id, r.behind]), [["c", 0], ["b", 100], ["a", null]]);
});
