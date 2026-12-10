// Seed price list. Prices: McDonald's partly from the McDonald's app (Riccione Flaminia, Dec 2026: Panini e Menu, Bibite), otherwise from an in-restaurant guide (Rome, May 2025, joydellavita.com);
// Burger King from piattiit.com (Oct 2026) and prezzi-mondiali.it (Dec 2026).
// Weights: main burgers, fries and McNuggets from burgerking.ee (official, Estonia), calorieorder.com
// (McDonald's Germany table) and nutrola.app (Crispy McBacon, Filet-O-Fish, McToast, McFlurry). The rest are estimates.
// Everything is indicative: verify in the apps.
// unit: "g" grams, "ml" millilitres, "pz" pieces (nuggets also carry "grams").
// Menus: sandwich + medium fries + medium Coca-Cola (assumed composition).
const SEED_PRODUCTS = (() => {
const m = (id, name, category, qty, price, unit = "g") => ({ id: "mcd-" + id, brand: "mcd", name, category, qty, unit, price });
const b = (id, name, category, qty, price, unit = "g") => ({ id: "bk-" + id, brand: "bk", name, category, qty, unit, price });
const nug = (brand, id, name, pcs, grams, price) => ({ id: brand + "-" + id, brand, name, category: "nuggets", qty: pcs, grams, unit: "pz", price });
const menu = (brand, main, name, price) => {
  const side = brand === "mcd" ? ["mcd-fries-m", "mcd-coke-m"] : ["bk-fries-m", "bk-coke-m"];
  return { id: `${brand}-menu-${main}`, brand, name, category: "menu", items: [`${brand}-${main}`, ...side], unit: "g", price };
};

return [
  // McDonald's — beef
  m("hamburger", "Hamburger", "manzo", 106, 1.59),
  m("cheese", "Cheeseburger", "manzo", 121, 1.99),
  m("dblcheese", "Double Cheeseburger", "manzo", 179, 3.60),
  m("bigmac", "Big Mac", "manzo", 232, 6.40),
  m("crispy", "Crispy McBacon", "manzo", 200, 6.70),
  m("grancrispy", "Gran Crispy McBacon", "manzo", 260, 7.90),
  m("smoky", "Smoky Gran Crispy McBacon", "manzo", 270, 8.20),
  m("bigtasty", "Big Tasty", "manzo", 335, 7.30),
  m("bigtastybacon", "Big Tasty Bacon", "manzo", 359, 7.60),
  m("bigtastytexmex", "Big Tasty Tex Mex", "manzo", 335, 8.60),
  m("dblbigtasty", "Double Big Tasty", "manzo", 470, 11.00),
  m("dblbigtastybacon", "Double Big Tasty Bacon", "manzo", 490, 11.50),
  m("dblbigtastytexmex", "Double Big Tasty Tex Mex", "manzo", 490, 12.00),
  m("mccrunchy-bacon", "McCrunchy Chicken Bacon Cajun Ranch", "pollo", 240, 7.60),
  m("strips3", "3 McCrunchy Chicken Strips", "pollo", 75, 5.90),
  m("strips5", "5 McCrunchy Chicken Strips", "pollo", 125, 9.90),
  m("wings12", "12 Chicken Wings", "pollo", 216, 13.90),
  m("mysel-bbq", "My Selection BBQ", "manzo", 280, 8.50),
  m("mysel-asiago", "My Selection Asiago DOP & Bacon", "manzo", 280, 8.50),
  m("mysel-pecorino", "My Selection Pecorino Toscano DOP", "manzo", 270, 8.40),
  m("tastywrap", "Tasty McWrap", "manzo", 250, 7.90),
  m("crispywrap", "Crispy McWrap", "manzo", 260, 7.30),
  // McDonald's — chicken
  m("chickenburger", "Chickenburger", "pollo", 127, 1.99),
  m("dblchickenbbq", "Double Chicken BBQ", "pollo", 170, 3.60),
  m("mcchicken", "McChicken", "pollo", 181, 6.40),
  m("granmcchicken", "Gran McChicken", "pollo", 245, 7.70),
  m("mccrunchy", "McCrunchy Chicken", "pollo", 210, 7.10),
  m("grancrispy-ch", "Gran Crispy McBacon Chicken", "pollo", 255, 7.90),
  m("wrap-parm", "McWrap Pollo Croccante e Parmigiano", "pollo", 240, 7.00),
  m("wrap-grana", "McWrap Pollo Croccante e Grana Padano", "pollo", 240, 7.70),
  m("crispychwrap", "Crispy Chicken McWrap", "pollo", 250, 7.70),
  // McDonald's — fish, veg, other
  m("fof", "Filet-O-Fish", "altri", 140, 3.60),
  m("fofdeluxe", "Filet-O-Fish Deluxe", "altri", 170, 4.00),
  m("glutenfree", "Burger senza glutine Schär", "altri", 130, 5.30),
  m("mctoast", "McToast", "altri", 70, 1.99),
  m("mcmuffin", "McMuffin Bacon & Egg", "altri", 130, 3.20),
  // McDonald's — nuggets
  nug("mcd", "nug4", "Chicken McNuggets 4 pz", 4, 73, 4.40),
  nug("mcd", "nug6", "Chicken McNuggets 6 pz", 6, 109, 5.00),
  nug("mcd", "nug9", "Chicken McNuggets 9 pz", 9, 163, 7.30),
  nug("mcd", "nug20", "Chicken McNuggets 20 pz", 20, 363, 13.10),
  nug("mcd", "spicy6", "Spicy McNuggets 6 pz", 6, 109, 5.50),
  nug("mcd", "spicy9", "Spicy McNuggets 9 pz", 9, 163, 7.00),
  // McDonald's — fries and sides
  m("fries-s", "Patatine regolari", "patatine", 80, 2.90),
  m("fries-m", "Patatine medie", "patatine", 114, 3.90),
  m("fries-l", "Patatine grandi", "patatine", 160, 4.30),
  m("ricche", "Le Ricche Fries Cheese&Bacon", "patatine", 180, 5.20),
  m("ricche-cheddar", "Le Ricche Fries Cheddar", "patatine", 170, 5.00),
  m("carrots", "Carotine baby", "contorni", 80, 1.10),
  m("pepite", "Pepite Asiago e Speck", "contorni", null, 3.00),
  m("salad-green", "Insalata verde con pomodori", "contorni", 100, 3.10),
  m("salad-mix", "Insalata mista", "contorni", 200, 5.20),
  m("salad-chicken", "Insalata Pollo Croccante e Grana", "contorni", 300, 8.30),
  // McDonald's — drinks
  m("coke-m", "Coca-Cola media", "bevande", 400, 3.55, "ml"),
  m("water", "Acqua frizzante", "bevande", 500, 1.30, "ml"),
  m("juice", "Succo di frutta", "bevande", 200, 2.50, "ml"),
  // McDonald's — desserts
  m("mcflurry", "McFlurry", "dolci", 175, 3.90),
  m("muffin", "Muffin cioccolato", "dolci", 110, 1.70),
  m("muffin-nutella", "Muffin con Nutella", "dolci", 120, 2.40),
  m("donut", "Donut", "dolci", 70, 2.10),
  m("brownie", "Brownie", "dolci", 70, 2.50),
  m("cake", "Torta cioccolato multistrato", "dolci", 100, 3.20),
  m("croissant", "Croissant vuoto", "dolci", 55, 1.20),
  m("croissant-fill", "Croissant farcito", "dolci", 75, 1.40),
  m("macaron6", "6 Macaron", "dolci", 72, 5.00),
  // McDonald's — sauces
  m("sauce", "Salsa (bustina)", "salse", 25, 0.50),
  // McDonald's — menus
  menu("mcd", "dblcheese", "McMenu Double Cheeseburger", 6.20),
  menu("mcd", "dblchickenbbq", "McMenu Double Chicken BBQ", 6.20),
  menu("mcd", "fof", "McMenu Filet-O-Fish", 6.20),
  menu("mcd", "fofdeluxe", "McMenu Filet-O-Fish Deluxe", 6.60),
  menu("mcd", "bigmac", "McMenu Big Mac", 9.40),
  menu("mcd", "mcchicken", "McMenu McChicken", 9.30),
  menu("mcd", "crispy", "McMenu Crispy McBacon", 9.40),
  menu("mcd", "mccrunchy", "McMenu McCrunchy Chicken", 10.20),
  menu("mcd", "granmcchicken", "McMenu Gran McChicken", 10.40),
  menu("mcd", "tastywrap", "McMenu Tasty McWrap", 10.30),
  menu("mcd", "bigtasty", "McMenu Big Tasty", 10.70),
  menu("mcd", "crispywrap", "McMenu Crispy McWrap", 10.40),
  menu("mcd", "grancrispy", "McMenu Gran Crispy McBacon", 10.90),
  menu("mcd", "bigtastybacon", "McMenu Big Tasty Bacon", 10.70),
  menu("mcd", "bigtastytexmex", "McMenu Big Tasty Tex Mex", 10.70),
  menu("mcd", "dblbigtasty", "McMenu Double Big Tasty", 13.90),
  menu("mcd", "dblbigtastybacon", "McMenu Double Big Tasty Bacon", 14.40),
  menu("mcd", "dblbigtastytexmex", "McMenu Double Big Tasty Tex Mex", 14.40),
  menu("mcd", "mccrunchy-bacon", "McMenu McCrunchy Chicken Bacon Cajun Ranch", 10.70),
  menu("mcd", "strips3", "McMenu 3 McCrunchy Chicken Strips", 8.40),
  menu("mcd", "strips5", "McMenu 5 McCrunchy Chicken Strips", 11.90),
  menu("mcd", "mysel-bbq", "McMenu My Selection BBQ", 12.20),
  menu("mcd", "nug6", "McMenu 6 Chicken McNuggets", 9.30),

  // Burger King — beef
  b("hamburger", "Hamburger", "manzo", 107, 2.99),
  b("cheese", "Cheeseburger", "manzo", 119, 3.49),
  b("dblcheese", "Double Cheeseburger", "manzo", 163, 4.49),
  b("rodeo", "Rodeo Burger", "manzo", 130, 4.99),
  b("whopperjr", "Whopper Junior", "manzo", 141, 4.49),
  b("whopper", "Whopper", "manzo", 286, 6.49),
  b("whopper-cheese", "Whopper con formaggio", "manzo", 309, 6.99),
  b("dblwhopper", "Double Whopper", "manzo", 370, 7.99),
  b("dblwhopper-cheese", "Double Whopper con formaggio", "manzo", 393, 8.49),
  b("texas", "Texas Double Whopper", "manzo", 400, 8.99),
  b("bigking", "Big King", "manzo", 182, 6.29),
  b("bigkingxxl", "Big King XXL", "manzo", 374, 7.99),
  b("steakhouse", "Steakhouse", "manzo", 272, 8.49),
  b("baconking", "Bacon King", "manzo", 335, 9.49),
  b("kingbang", "King Bang Burger", "manzo", 270, 7.60),
  b("bbqwrap", "BBQ Beef Wrap", "manzo", 200, 5.60),
  // Burger King — chicken
  b("crispych", "Crispy Chicken", "pollo", 153, 5.49),
  b("chroyale", "Chicken Royale", "pollo", 215, 5.99),
  b("chroyale-cheese", "Chicken Royale con formaggio", "pollo", 230, 6.49),
  b("grillwrap", "Wrap di pollo grigliato", "pollo", 200, 6.10),
  // Burger King — veg, other
  b("plantwhopper", "Plant Based Whopper", "altri", 280, 7.29),
  b("veggie", "Veggie Burger", "altri", 180, 5.79),
  b("kingtoast", "King Toast", "altri", 110, 2.00),
  // Burger King — nuggets
  nug("bk", "nug6", "King Nuggets 6 pz", 6, 102, 3.99),
  nug("bk", "nug9", "King Nuggets 9 pz", 9, 153, 5.29),
  nug("bk", "nug20", "King Nuggets 20 pz", 20, 340, 9.99),
  nug("bk", "plantnug6", "Plant Based Nuggets 6 pz", 6, 100, 5.40),
  // Burger King — fries and sides
  b("fries-s", "Patatine piccole", "patatine", 74, 2.49),
  b("fries-m", "Patatine medie", "patatine", 116, 3.29),
  b("fries-l", "Patatine grandi", "patatine", 159, 3.99),
  b("twister", "Twister Fries", "patatine", 130, 3.60),
  b("baconfries", "Bacon King Fries", "patatine", 170, 4.10),
  b("onion6", "Onion Rings 6 pz", "contorni", 72, 3.49),
  b("onion12", "Onion Rings 12 pz", "contorni", 144, 5.49),
  b("mozzarella", "Mozzarella Sticks", "contorni", 100, 4.49),
  b("chili6", "Chili Cheese Bites 6 pz", "contorni", 100, 3.80),
  b("chili9", "Chili Cheese Bites 9 pz", "contorni", 150, 4.80),
  b("wings4", "Chicken Wings 4 pz", "contorni", 120, 3.90),
  b("wings8", "Chicken Wings 8 pz", "contorni", 240, 6.30),
  b("salad-mix", "Insalata mista", "contorni", 200, 4.99),
  b("salad-caesar", "Insalata Caesar con pollo", "contorni", 250, 6.49),
  // Burger King — drinks
  b("coke-m", "Coca-Cola media", "bevande", 450, 2.99, "ml"),
  b("water", "Acqua naturale", "bevande", 500, 1.99, "ml"),
  b("juice", "Succo d'arancia", "bevande", 180, 2.79, "ml"),
  b("espresso", "Caffè espresso", "bevande", 30, 1.49, "ml"),
  b("cappuccino", "Cappuccino", "bevande", 150, 2.29, "ml"),
  // Burger King — desserts
  b("sundae", "Sundae", "dolci", 150, 2.99),
  b("cone", "Cono gelato", "dolci", 90, 1.49),
  b("kingfusion", "King Fusion", "dolci", 170, 3.00),
  b("muffin", "Muffin cioccolato", "dolci", 110, 2.49),
  b("donut", "Donut", "dolci", 70, 1.99),
  b("brownie", "Brownie", "dolci", 80, 3.29),
  b("cheesecake", "Cheesecake", "dolci", 100, 3.49),
  // Burger King — sauces
  b("sauce", "Salsa (bustina)", "salse", 25, 0.38),
  // Burger King — menus
  menu("bk", "dblcheese", "Menu Double Cheeseburger", 8.10),
  menu("bk", "crispych", "Menu Crispy Chicken", 7.60),
  menu("bk", "whopperjr", "Menu Whopper Junior", 7.99),
  menu("bk", "chroyale", "Menu Chicken Royale", 9.49),
  menu("bk", "plantwhopper", "Menu Plant Based Whopper", 9.50),
  menu("bk", "bigking", "Menu Big King", 9.79),
  menu("bk", "whopper", "Menu Whopper", 9.99),
  menu("bk", "bigkingxxl", "Menu Big King XXL", 10.50),
  menu("bk", "baconking", "Menu Bacon King", 10.70),
  menu("bk", "dblwhopper", "Menu Double Whopper", 11.49),
  menu("bk", "nug9", "Menu King Nuggets 9 pz", 8.79),
];
})();

if (typeof module !== "undefined") module.exports = { SEED_PRODUCTS };

// Weights not found in a source (estimated): shown with an asterisk in the app.
const ESTIMATED_WEIGHTS = ["mcd-grancrispy", "mcd-smoky", "mcd-bigtasty", "mcd-bigtastybacon", "mcd-mysel-bbq", "mcd-mysel-asiago", "mcd-mysel-pecorino", "mcd-bigtastytexmex", "mcd-dblbigtasty", "mcd-dblbigtastybacon", "mcd-dblbigtastytexmex", "mcd-mccrunchy-bacon", "mcd-strips3", "mcd-strips5", "mcd-wings12", "mcd-tastywrap", "mcd-crispywrap", "mcd-granmcchicken", "mcd-mccrunchy", "mcd-grancrispy-ch", "mcd-wrap-parm", "mcd-wrap-grana", "mcd-crispychwrap", "bk-bbqwrap", "bk-chroyale", "bk-chroyale-cheese", "bk-grillwrap", "bk-veggie", "bk-nug6", "bk-nug9", "bk-nug20"];
