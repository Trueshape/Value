# PROJECT.md — Fastfood compare

## 0. Esiste già?

- **Trovato:** confronti di prezzo sparsi in articoli e post; nessun tool che confronti McDonald's e Burger King Italia su grammi per euro.
- **Perché lo costruisco comunque:** voglio il rapporto quantità/prezzo, non solo il prezzo, con i prezzi che vedo io nelle app.

## 1. Scopo

- **Nome:** Fastfood compare
- **Cosa fa, in una frase:** Questo progetto serve a capire quale prodotto McDonald's o Burger King conviene di più (grammi per euro) per chi ordina dalle app in Italia.
- **Nicchia:** clienti italiani di fast food che ordinano da app.
- **Finito quando:**
  1. Abbinamenti automatici tra prodotti simili, con vincitore per grammi/euro (pezzi/euro per i nuggets, ml/euro per le bevande).
  2. Abbinamento manuale di due prodotti qualsiasi della stessa unità.
  3. Prezzi modificabili e salvati nel browser, con Esporta/Importa JSON.
- **Non include:** lettura automatica dei prezzi dalle app (scraping vietato dai ToS), prezzi per singolo ristorante, offerte e coupon.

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
- [ ] Listino precaricato (indicativo) con peso/pezzi/ml dichiarati
- [ ] Abbinamenti automatici per categoria con vincitore e differenza %
- [ ] Confronto manuale
- [ ] Modifica prezzi + Esporta/Importa + ripristino listino

**Dopo:**
- Menu completi (panino + patatine + bibita)
- Aggiunta di prodotti personalizzati

## Stato

- **Passo attuale:** 5, design in approvazione
- **Prossima azione:** approvare `docs/superpowers/specs/2026-12-10-fastfood-compare-design.md`
