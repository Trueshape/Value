# Fastfood compare

Web app che confronta prodotti McDonald's e Burger King Italia per **quantità per euro** e dà a ogni prodotto un **Value da 0 a 100** (due scale separate, **cibo** e **bevande**: 100 = più grammi, o ml, per euro della propria scala; nuggets vs nuggets in pezzi per euro). I prodotti nascosti non entrano nella classifica: gli altri voti si ricalcolano.

I prezzi iniziali sono **indicativi**: verificali nelle app e correggili nella scheda Listino.

Nei menu e nelle offerte contano solo i grammi di cibo: le bibite sono indicate in ml, a parte.

## Avvio

- Online: GitHub Pages (vedi link nel repo).
- In locale: doppio clic su `Avvia Fastfood compare.bat` (serve Python), oppure apri `index.html`.
- Test: `node --test`

## Confronto

La pagina parte con un menu per catena. Tocca la card **+** per aggiungere un **Prodotto del listino** o una **Nuova offerta** (componenti, taglie, quantità e prezzo): la voce che conviene per quantità/euro è evidenziata, cibo e bevande a parte.

- **Extra** (Burger King): ogni singolo prodotto ha i suoi, anche dentro un'offerta con più prodotti uguali. Il loro costo si aggiunge al prezzo.
- Il prezzo di un'offerta parte dalla somma dei componenti finché non ne scrivi uno.
- Tocca il prezzo grande per cambiarlo: per un prodotto cambia anche nel Listino.
- La lista resta nel browser; non è inclusa in Esporta/Importa.

## Backup

I prezzi modificati restano nel browser (localStorage). Per salvarli o spostarli su un altro dispositivo: Listino → **Esporta** (file JSON), poi **Importa** sull'altro dispositivo. Tieni i file esportati fuori dal repo.

## Modifiche al listino

- L'icona **VS+** sotto l'occhio mette il prodotto nel confronto; diventa piena con la spunta, un altro tocco lo toglie.
- Doppio clic sul peso di un prodotto per correggerlo (Invio salva, Esc annulla).
- Listino → quadretto **Aggiungi prodotto** per inserire prodotti o menu; quelli aggiunti da te si possono eliminare.
- L’occhio sbarrato a sinistra del nome nasconde un prodotto non più disponibile (da Listino e confronti). **Mostra tutti** (in alto nel Listino, sulla riga della prima categoria) lo fa rivedere, e l’occhio aperto lo rimette.
- I riquadri in cima al Listino saltano alla categoria; cliccando **Prodotto**, **Prezzo** o **Value** si ordina dentro ogni categoria (un altro clic inverte l'ordine).

## Pesi stimati

I pesi con `*` (lista `ESTIMATED_WEIGHTS` in `data.js`) non sono stati trovati in una fonte: vanno verificati.
