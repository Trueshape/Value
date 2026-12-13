# Componi — design

**Scopo:** ricreare a mano le offerte flash che il listino non ha e confrontarle, senza caricare file.

## Comportamento
> Aggiornamento: dal 2026-12-13 questa lista è la pagina Confronto e sostituisce Confronto libero. Gli extra si scelgono per singola unità (`xs`) e si sommano al prezzo dell'offerta.

- Terza scheda "Componi": una sola lista da confrontare. In fondo una card con **+**; toccandola si sceglie "Prodotto del listino" o "Nuova offerta" (nome facoltativo, catena, componenti con taglia e quantità, prezzo finale).
- Ogni voce aggiunta resta nell'ordine di inserimento e la migliore è evidenziata; la card **+** torna sotto. Le offerte create si modificano sul posto; tutte le voci si possono togliere.
- Componenti: qualsiasi prodotto del listino, menu compresi, della catena scelta.
- Taglia: menu a parte per patatine, contorni, bevande, nuggets e menu, quando ce n'è più di una.
- Lista salvata nel browser (localStorage `ffc-compose-list`). Cibo e bevande hanno classifiche separate (`rankItems`).

## Calcolo
- L'offerta diventa un prodotto come un menu (`compose` in `logic.js`): grammi = somma del cibo, bibite in ml a parte, prezzo = prezzo finale.
- Solo bevande: scala Value delle bevande. Altrimenti scala cibo (come i menu).
- Peso mancante: la voce va in fondo senza classifica; solo prezzo se i pesi confrontabili sono meno di due.

## Approcci valutati
1. **Offerta come menu** (scelto): riusa Value, confronto e risparmio.
2. Carrello a più righe come nel Confronto libero: non salva l'offerta e il prezzo finale unico non ci sta.
3. Allargare "Aggiungi prodotto" nel Listino: le offerte lampo sporcherebbero listino e classifica.

## Fuori portata
- Offerte dentro Esporta/Importa.
