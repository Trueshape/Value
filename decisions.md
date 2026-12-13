# Decisioni

2026-12-10 — Prezzi inseriti a mano, nessuno scraping — le app non hanno API pubbliche e lo scraping viola i ToS
2026-12-10 — HTML + JS statico in pochi file, GitHub Pages — tool piccolo, zero installazione
2026-12-10 — Convenienza = grammi per euro, ml contati come grammi — richiesta esplicita: confronto sempre quantità/prezzo
2026-12-10 — Value 0-100 relativo al miglior prodotto di tutto il listino — confrontabile tra categorie diverse
2026-12-10 — Nuggets: pezzi/€ tra nuggets, grammi per Value e confronti misti — i pezzi non sono confrontabili con g/ml
2026-12-10 — Menu abbinati prima per categoria del panino, poi per peso — evitava Menu Big Mac vs Menu Chicken Royale
2026-12-10 — Logica in logic.js separata da index.html — per poterla testare con node --test
2026-12-10 — Listino allargato a 138 prodotti: prezzi McDonald's da guida in ristorante (Roma, maggio 2025), Burger King da piattiit.com (ott 2026) e prezzi-mondiali.it (dic 2026); pesi stimati — nessuna fonte ufficiale di prezzi o pesi leggibile in automatico (FatSecret rifiuta)
2026-12-10 — Menu abbinati per prezzo del menu più vicino (stesso tipo di panino) — col peso totale vinceva la bibita, col peso del panino Big Mac finiva contro Double Cheeseburger
2026-12-10 — Nuove categorie 'altri' (pesce, vegetariani, toast) e 'contorni' (snack, insalate) — servivano per i prodotti nuovi
2026-12-10 — Prezzo di prova in Confronto libero mai salvato; elimina disponibile solo per i prodotti aggiunti dall'utente — il listino iniziale si recupera con Ripristina
2026-12-10 — Pesi di panini principali, patatine e McNuggets presi da tabelle (burgerking.ee, McDonald's Germania via calorieorder.com, nutrola.app); le liste salvate li ricevono all'avvio — le stime erano sbagliate; mcdonalds.it rifiuta la lettura e i PDF di Burger King Italia non riportano pesi
2026-12-10 — Aspetto scuro (proposta A) con barra quantità/euro (da D) e cerchietto Value in ogni card — scelto dall'utente tra 4 proposte
2026-12-10 — Value su due scale separate, cibo e bevande — con una scala sola l'acqua (100) schiacciava metà dei prodotti a 11 o meno
2026-12-10 — Confronto libero: cambiare il prezzo tappando il prezzo grande lo salva anche nel listino (collegati), sostituisce il prezzo di prova temporaneo
2026-12-13 — Scheda Componi: un'offerta composta è calcolata come un menu (solo bevande = scala bevande) e salvata a parte dal listino — riusa Value e confronti senza sporcare la classifica
2026-12-13 — Confronto libero e Componi uniti in una pagina sola (lista di card con +) — facevano la stessa cosa; gli extra sono per singola unità e si sommano al prezzo dell'offerta
2026-12-13 — Le bibite dentro menu e offerte non contano nei grammi (si mostrano i ml a parte) — cinque acque portavano un Big Mac da Value 15 a 100
2026-12-13 — Chi non ha il peso va in fondo senza cambiare la classifica degli altri; le offerte usano la scala Value del listino (massimo 100) — un solo elemento falsava tutti gli altri
