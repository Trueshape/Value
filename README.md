# Fastfood compare

Web app che confronta prodotti McDonald's e Burger King Italia per **quantità per euro** e dà a ogni prodotto un **Value da 0 a 100** (due scale separate, **cibo** e **bevande**: 100 = più grammi, o ml, per euro della propria scala; nuggets vs nuggets in pezzi per euro). I prodotti nascosti non entrano nella classifica: gli altri voti si ricalcolano.

I prezzi iniziali sono **indicativi**: verificali nelle app e correggili nella scheda Listino.

## Avvio

- Online: GitHub Pages (vedi link nel repo).
- In locale: doppio clic su `Avvia Fastfood compare.bat` (serve Python), oppure apri `index.html`.
- Test: `node --test`

## Componi

Una lista da confrontare: tocca la card **+** e scegli **Item esistente** (un prodotto del listino) o **Nuovo item** (un'offerta lampo composta da componenti, taglie, quantità e prezzo finale). Ogni item mostra la sua posizione per quantità/euro; la card **+** resta in fondo per aggiungerne altri. La lista resta nel browser; non è inclusa in Esporta/Importa.

## Backup

I prezzi modificati restano nel browser (localStorage). Per salvarli o spostarli su un altro dispositivo: Listino → **Esporta** (file JSON), poi **Importa** sull'altro dispositivo. Tieni i file esportati fuori dal repo.

## Modifiche al listino

- Doppio clic sul peso di un prodotto per correggerlo (Invio salva, Esc annulla).
- Listino → quadretto **Aggiungi prodotto** per inserire prodotti o menu; quelli aggiunti da te si possono eliminare.
- In Confronto libero **Tuo prezzo** vale solo per quel confronto: il prezzo vero si cambia in Listino.
- L’occhio sbarrato a sinistra del nome nasconde un prodotto non più disponibile (da Listino e confronti). **Mostra tutti** (in alto nel Listino, sulla riga della prima categoria) lo fa rivedere, e l’occhio aperto lo rimette.
- I riquadri in cima al Listino saltano alla categoria; cliccando **Prodotto**, **Prezzo** o **Value** si ordina dentro ogni categoria (un altro clic inverte l'ordine).

## Pesi stimati

I pesi con `*` (lista `ESTIMATED_WEIGHTS` in `data.js`) non sono stati trovati in una fonte: vanno verificati.
