# Componi — design

**Scopo:** ricreare a mano le offerte flash che il listino non ha e confrontarle, senza caricare file.

## Comportamento
- Terza scheda "Componi": una sola lista da confrontare. In fondo una card con **+**; toccandola si sceglie "Item esistente" (dal listino) o "Nuovo item" (offerta composta: nome facoltativo, catena, componenti con taglia e quantità, prezzo finale).
- Ogni item aggiunto resta nell'ordine di inserimento, con la posizione in classifica; la card **+** torna sotto. Gli item creati si modificano sul posto; tutti si possono togliere.
- Componenti: qualsiasi prodotto del listino, menu compresi, della catena scelta.
- Taglia: menu a parte per patatine, contorni, bevande, nuggets e menu, quando ce n'è più di una.
- Lista salvata nel browser (localStorage `ffc-compose-list`). Cibo e bevande hanno classifiche separate (`rankItems`).

## Calcolo
- L'offerta diventa un prodotto come un menu (`compose` in `logic.js`): grammi = somma dei componenti, prezzo = prezzo finale.
- Solo bevande: scala Value delle bevande. Altrimenti scala cibo (come i menu).
- Peso mancante in un componente: confronto solo sul prezzo (regola già esistente).

## Approcci valutati
1. **Offerta come menu** (scelto): riusa Value, confronto e risparmio.
2. Carrello a più righe come nel Confronto libero: non salva l'offerta e il prezzo finale unico non ci sta.
3. Allargare "Aggiungi prodotto" nel Listino: le offerte lampo sporcherebbero listino e classifica.

## Fuori portata
- Offerte dentro Esporta/Importa.
