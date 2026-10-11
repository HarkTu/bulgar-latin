---
id: T-009
title: Izčistvane na kyrning dvojkite za ď, nastroeni sprämo kukičkata
status: done
owner: codex
suggested: codex
files: [build_fonts.py, fonts/*.ttf, compare.png, render_compare.py]
created: 2026-10-09
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-009-font-kerning.md; не редактирай на ръка: npm run build:lat -->

## Cel

V DejaVu kyrning dvojkite za `dcaron` sa nastroeni sprämo češkata kukička: v starata tablica `kern` `r`–`dcaron` e +72, `A`–`dcaron` e −36; v GPOS `dcaron` e vtori glif v klas 54. Tyj kato v novija glif näma kukička, tezi stojnosti sa pogrešni (`rď` e tvyrde razdalečeno).

## Kriterii za priemane

- [x] `build_fonts.py` privežda kyrning dvojkite, sydyržašti `dcaron`, kym syštite stojnosti kato pri `d` ili gi premahva; koe e izbrano i zašto, e zapisano vyv fajla na zadačata.
- [x] Kym primera v `render_compare.py` sa dobaveni `rď`, `Aď`, `ďa`; `compare.png` e generiran otnovo.
- [x] 12-te stila sa generirani otnovo; proverkata na zapisite za imena minava.

## Beležki

- Malka tipografska rabota. Pregležda: claude (vizualna proverka).

## Beležka za predavane

- 2026-10-10 10:38: Codex poe zadačata. T-007 zaklüčva samo pytištata za dokazatelstvata ot LibreOffice, a T-011 — sydyržanieto na razrabotkata; näma konflikt s obhvata na T-009: `build_fonts.py`, `render_compare.py`, `fonts/*.ttf` i `compare.png`.
- 2026-10-10 10:44: Tyj kato v novija dizajn `dcaron` ima syštoto tälo i syštite metriki kato `d`, i kyrning povedenieto mu e priravneno kym `d`. Pri starite dvojki v `kern`, ako syštestvuva syotvetna dvojka s `d`, se kopira nejnata stojnost; ako näma syotvetstvie s `d`, se premahva samo dvojkata, specifična za starata kukička. Pri dvojkite v GPOS, osnovani na klasove, `dcaron` se premestva kato vtori glif v klasa na `d`. Taka v Sans Regular vmesto `r–dcaron` +72 se polučava stojnostta na `r–d`, −36; v Serif Regular/Italic vmesto klas 0 se izpolzva klasyt na `d`, 19. 12-te stila sa generirani otnovo. `render_compare.py` i `compare.png` veče sydyržat primerite `rď`, `Aď`, `ďa`. Pri strukturnata proverka vyv vsički generirani šriftove kyrning stojnostite/klasovete na `dcaron` sa ravni na tezi na `d` i näma zabranen zapis za ime; `npm test` mina 15/15. Očakva se vizualnijat pregled na Claude.

## Pregled

### Claude, 2026-10-10 10:31 — odobrenie

Pregledan e f45c30b. Strukturno: v Sans Regular dvojkite s dcaron v tablicata `kern` sa syštite kato pri d (r–dcaron −36, A–dcaron −36); v dvojkata v GPOS, osnovana na klasove, dcaron e v syštija klas kato d (23). Vizualno: v `compare.png` v 12-te stila `rď`, `Aď`, `ďa` sa sys syštoto razstojanie kato pri d, ne e ostanala specifičnata za kukičkata razdalečenost. `npm test` 15/15. Zadačata e zavyršena.
