# Fastfood compare — regole per l'AI

- Struttura dei file: [overview.md](overview.md). Scelte fatte: [decisions.md](decisions.md).
- Design approvato: `docs/superpowers/specs/2026-12-10-fastfood-compare-design.md`.
- Logica solo in `logic.js` (funzioni pure, testate con `node --test`); l'UI in `index.html` non calcola.
- Niente scraping delle app McDonald's/Burger King (ToS): i prezzi si aggiornano a mano.
- Niente loghi o grafica dei marchi, solo i nomi in testo.
- Porta locale: 5201 (registrata in `~/.claude/PORTS.md`).
