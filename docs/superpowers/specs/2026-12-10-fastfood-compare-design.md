# Fastfood compare — design breve

## Scopo
Dire quale prodotto tra McDonald's e Burger King Italia dà più quantità per euro, con i prezzi visti nelle app.

## Obiettivi / non obiettivi
- Sì: grammi/euro (panini, patatine, dolci), **pezzi/euro per i nuggets**, ml/euro per le bevande.
- Sì: abbinamento automatico e manuale.
- No: scraping delle app (ToS), prezzi per ristorante, coupon.
- Anti-obiettivo: presentare prezzi stimati come ufficiali. Il listino iniziale è segnato come indicativo e va verificato nell'app.

## Approcci
- **A, un file HTML con localStorage + GitHub Pages: scelto** (semplice, zero installazione).
- B, React + Vite + shadcn: scartato, troppo pesante per un tool così piccolo.
- C, Artifact con database: scartato, legato a claude.ai.

## Design
- **Dati:** array di prodotti `{id, brand: "mcd"|"bk", name, category, qty, unit: "g"|"pz"|"ml", price}`. `qty` vuoto = quantità non dichiarata.
- **Resa:** `qty / price` (g/€, pz/€, ml/€).
- **Value (0-100):** `round(100 × resa / resa migliore di tutto il listino)`, con resa = grammi/€ e ml contati come grammi. 100 = il prodotto con più quantità per euro in assoluto. Il confronto è sempre quantità/prezzo, anche tra g e ml (bevanda vs nuggets, menu vs salsa).
- **Nuggets:** hanno sia pezzi che grammi. Il Value e i confronti misti usano i grammi; l'abbinamento nuggets vs nuggets usa i pezzi/€.
- **Menu:** categoria `menu` con `items: [id, ...]` dei componenti. `qty` = somma dei componenti in grammi (ml contati come g). Viene mostrato anche il risparmio rispetto all'acquisto separato.
- **Senza quantità:** Value "n.d.". Il confronto con questi prodotti usa solo il prezzo e porta l'etichetta "solo prezzo".
- **Abbinamento automatico:** per ogni categoria, ogni prodotto McD con il prodotto BK della stessa categoria e con la quantità più vicina.
- **Confronto libero:** due prodotti qualsiasi, di qualunque categoria o catena. Vince il Value più alto, mostrando anche resa e prezzo di entrambi.
- **UI (mobile-first):** tre schede, "Confronti" (card per coppia con vincitore), "Confronto libero" (due select), "Listino" (Value di ogni prodotto, prezzi modificabili, Esporta/Importa JSON, Ripristina).
- **Salvataggio:** localStorage. L'importazione valida il JSON prima di sostituire i dati.
- **Note:** nessun logo o marchio grafico, solo i nomi delle catene in testo.

## Lasciato al builder
Valori del listino indicativo (stime da tabelle nutrizionali pubbliche, da verificare), dettagli grafici.
