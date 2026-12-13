# Componi — design

**Scopo:** ricreare a mano le offerte flash che il listino non ha e confrontarle, senza caricare file.

## Comportamento
- Terza scheda "Componi". Un'offerta = nome (facoltativo), catena, componenti (prodotto + taglia + quantità), prezzo finale.
- Componenti: qualsiasi prodotto del listino, menu compresi, della catena scelta.
- Taglia: menu a parte per patatine, contorni, bevande, nuggets e menu (le taglie sono prodotti distinti del listino).
- Più riquadri offerta, ripiegabili e modificabili insieme; salvataggio automatico (localStorage `ffc-compose`), casella "Nel confronto".
- Confronto: quanti elementi si vuole (offerte con prezzo, prodotti del listino) in classifica per quantità/euro; cibo e bevande separati (`rankItems`).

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
