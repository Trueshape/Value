# PROJECT.md — Fastfood compare

## 0. Esiste già?

- **Trovato:** confronti di prezzo sparsi in articoli e post; nessun tool che confronti McDonald's e Burger King Italia su grammi per euro.
- **Perché lo costruisco comunque:** voglio il rapporto quantità/prezzo, non solo il prezzo, con i prezzi che vedo io nelle app.

## 1. Scopo

- **Nome:** Fastfood compare
- **Cosa fa, in una frase:** Questo progetto serve a capire quale prodotto McDonald's o Burger King conviene di più (grammi per euro) per chi ordina dalle app in Italia.
- **Nicchia:** clienti italiani di fast food che ordinano da app.
- **Finito quando:**
  1. Confronto tra più prodotti e offerte, con vincitore per grammi/euro (pezzi/euro per i nuggets, ml/euro per le bevande).
  2. Offerte ricreate a mano da componenti, taglie, quantità, extra e prezzo.
  3. Prezzi modificabili e salvati nel browser, con Esporta/Importa JSON.
- **Non include:** lettura automatica dei prezzi dalle app (scraping vietato dai ToS), prezzi per singolo ristorante, lettura automatica di offerte e coupon (le offerte si ricreano a mano).

## 2. Tipo di progetto

[x] web app

## 3. Stack

- **Scelta:** HTML + CSS + JS in un file solo (`index.html`), GitHub Pages.
- **Motivo:** tool piccolo, si apre ovunque senza installare nulla.

## 4. Stile

- **Riferimento:** interfaccia mobile-first sobria, colori neutri; rosso/giallo solo come etichette di marca, senza loghi.
- **`DESIGN.md` creato:** [ ] no, non necessario per un file solo (stile descritto nel design).

## 5. Piano

**Versione 1:**
- [x] Listino precaricato (indicativo) con peso/pezzi/ml dichiarati
- [x] Confronto di quanti prodotti e offerte si vuole, con vincitore e differenza %
- [x] Offerte composte a mano, con extra per singolo prodotto
- [x] Modifica prezzi + Esporta/Importa + ripristino listino

**Dopo:**
- Offerte incluse in Esporta/Importa

## Stato

- **Passo attuale:** versione 1 online su GitHub Pages
- **Prossima azione:** nessuna in corso
