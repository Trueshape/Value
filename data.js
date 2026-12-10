// Seed price list: indicative Italian prices and declared/estimated weights. Verify in the apps.
// unit: "g" grams, "ml" millilitres, "pz" pieces (nuggets also carry "grams").
const SEED_PRODUCTS = [
  // McDonald's
  { id: "mcd-bigmac", brand: "mcd", name: "Big Mac", category: "manzo", qty: 219, unit: "g", price: 5.90 },
  { id: "mcd-cheese", brand: "mcd", name: "Cheeseburger", category: "manzo", qty: 116, unit: "g", price: 2.20 },
  { id: "mcd-crispy", brand: "mcd", name: "Crispy McBacon", category: "manzo", qty: 186, unit: "g", price: 6.10 },
  { id: "mcd-mcchicken", brand: "mcd", name: "McChicken", category: "pollo", qty: 173, unit: "g", price: 5.60 },
  { id: "mcd-nug6", brand: "mcd", name: "Chicken McNuggets 6 pz", category: "nuggets", qty: 6, grams: 96, unit: "pz", price: 5.20 },
  { id: "mcd-nug9", brand: "mcd", name: "Chicken McNuggets 9 pz", category: "nuggets", qty: 9, grams: 145, unit: "pz", price: 6.90 },
  { id: "mcd-fries-m", brand: "mcd", name: "Patatine medie", category: "patatine", qty: 114, unit: "g", price: 3.10 },
  { id: "mcd-fries-l", brand: "mcd", name: "Patatine grandi", category: "patatine", qty: 150, unit: "g", price: 3.60 },
  { id: "mcd-coke-m", brand: "mcd", name: "Coca-Cola media", category: "bevande", qty: 400, unit: "ml", price: 2.80 },
  { id: "mcd-coke-l", brand: "mcd", name: "Coca-Cola grande", category: "bevande", qty: 500, unit: "ml", price: 3.20 },
  { id: "mcd-mcflurry", brand: "mcd", name: "McFlurry", category: "dolci", qty: 180, unit: "g", price: 3.70 },
  { id: "mcd-sauce", brand: "mcd", name: "Salsa (bustina)", category: "salse", qty: 25, unit: "g", price: 0.50 },
  { id: "mcd-menu-bigmac", brand: "mcd", name: "Menu Big Mac medio", category: "menu", items: ["mcd-bigmac", "mcd-fries-m", "mcd-coke-m"], unit: "g", price: 9.40 },
  { id: "mcd-menu-mcchicken", brand: "mcd", name: "Menu McChicken medio", category: "menu", items: ["mcd-mcchicken", "mcd-fries-m", "mcd-coke-m"], unit: "g", price: 9.10 },

  // Burger King
  { id: "bk-whopper", brand: "bk", name: "Whopper", category: "manzo", qty: 270, unit: "g", price: 6.50 },
  { id: "bk-whopperjr", brand: "bk", name: "Whopper Junior", category: "manzo", qty: 150, unit: "g", price: 3.90 },
  { id: "bk-cheese", brand: "bk", name: "Cheeseburger", category: "manzo", qty: 120, unit: "g", price: 2.10 },
  { id: "bk-chroyale", brand: "bk", name: "Chicken Royale", category: "pollo", qty: 210, unit: "g", price: 6.20 },
  { id: "bk-nug6", brand: "bk", name: "Chicken Nuggets 6 pz", category: "nuggets", qty: 6, grams: 100, unit: "pz", price: 4.90 },
  { id: "bk-nug9", brand: "bk", name: "Chicken Nuggets 9 pz", category: "nuggets", qty: 9, grams: 150, unit: "pz", price: 6.50 },
  { id: "bk-fries-m", brand: "bk", name: "Patatine medie", category: "patatine", qty: 116, unit: "g", price: 3.20 },
  { id: "bk-fries-l", brand: "bk", name: "Patatine grandi", category: "patatine", qty: 154, unit: "g", price: 3.70 },
  { id: "bk-coke-m", brand: "bk", name: "Coca-Cola media", category: "bevande", qty: 400, unit: "ml", price: 2.90 },
  { id: "bk-coke-l", brand: "bk", name: "Coca-Cola grande", category: "bevande", qty: 500, unit: "ml", price: 3.30 },
  { id: "bk-sundae", brand: "bk", name: "Sundae", category: "dolci", qty: null, unit: "g", price: 2.90 },
  { id: "bk-sauce", brand: "bk", name: "Salsa (bustina)", category: "salse", qty: 25, unit: "g", price: 0.60 },
  { id: "bk-menu-whopper", brand: "bk", name: "Menu Whopper medio", category: "menu", items: ["bk-whopper", "bk-fries-m", "bk-coke-m"], unit: "g", price: 9.90 },
  { id: "bk-menu-chroyale", brand: "bk", name: "Menu Chicken Royale medio", category: "menu", items: ["bk-chroyale", "bk-fries-m", "bk-coke-m"], unit: "g", price: 9.70 },
];

if (typeof module !== "undefined") module.exports = { SEED_PRODUCTS };
