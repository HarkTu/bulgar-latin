---
id: T-013
title: Počistvane na hranilišteto: neizpolzvani fajlove na DejaVu i kopie v korena
status: done
owner: codex
suggested: codex
files: [dejavu-fonts-ttf-2.37/, DejaVuSans.ttf, build_fonts.py, README.md]
created: 2026-10-09
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-013-repo-cleanup.md; не редактирай на ръка: npm run build:lat -->

## Cel

Celijat paket `dejavu-fonts-ttf-2.37/` e v commit; šriftovete izvyn 12-te stila – Condensed, ExtraLight i MathTeXGyre (näkolko MB) – ne se izpolzvat. `DejaVuSans.ttf` v korena e syštoto kopie kato v paketa; izklüčen e črez `.gitignore`, no stoi na diska.

## Kriterii za priemane

- [x] Neizpolzvanite TTF fajlove sa premahnati; `LICENSE`, `AUTHORS`, `README.md` ostavat.
- [x] `build_fonts.py` i `render_compare.py` se obryštat samo kym ostanalite fajlove; `npm run build:fonts` raboti.
- [x] `DejaVuSans.ttf` v korena e iztrit.

## Prečka

Iztrivaneto na fajlove iziskva odobrenie ot potrebitelä (AGENTS.md). Štom potrebitelät odobri, stava `open`.

## Beležka za predavane

Premahnati sa 10 neizpolzvani izhodni šrifta (MathTeXGyre, ExtraLight i osem
načertanija Condensed); hranilišteto namalä s 4 859 248 bajta. Zapazeni sa 12-te
izhodni TTF fajla, nužni za generiraneto, kakto i `LICENSE`, `AUTHORS` i `README.md`.
Iztrito e i kopieto `DejaVuSans.ttf` v korena, koeto Git ignorira. `npm run build:fonts`
generira 12 TTF i 12 WOFF2; `compare.png` e generiran otnovo ot izhodnite fajlove i v
sledenite rezultati näma razlika. Pyrvoto izpylnenie na `npm test` ne moža da započne v
ograničenata sreda zaradi `spawn EPERM`; vtoroto, s razrešenie, mina s 15/15.

## Pregled

### Prečkata otpadna, 2026-10-09

Odobrenie ot potrebitelä: iztrivanijata sa odobreni (D-020).
