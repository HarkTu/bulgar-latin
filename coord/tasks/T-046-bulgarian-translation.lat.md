---
id: T-046
title: Prevod na cäloto hranilište na bylgarski (kirilica) i kopija na latinica
status: done
owner: claude
suggested: claude
files: [всички текстови файлове, gen_latn_docs.js, package.json]
created: 2026-10-11
updated: 2026-10-11
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-046-bulgarian-translation.md; не редактирай на ръка: npm run build:lat -->

## Cel

Rešenie na potrebitelä D-051: v hranilišteto da ne ostane ništo na turski; dokumentite da sa na bylgarski v dve pismenosti.

## Napraveno

- Prevod ot turski na bylgarski (kirilica) na okolo 110 fajla: `README.md`, `AGENTS.md`, `CLAUDE.md`, vsički fajlove v `coord/` (dnevnik, rešenija, tablo, protokol, 45 zadači), `keyboard/README.md`, `release/README.md`, beležkite za iztočnicite v `data/`, `research/corpus-candidates.md`, mostrenata stranica, komentarite i syobštenijata v JavaScript i Python fajlovete, imenata na testovete, tekstovete na instalatora. Rabotata e razpredelena meždu sedem paralelni prevodača s obšt rečnik na terminite i fiksirani zaglavija na razdelite.
- Preimenuvani 49 fajla s turski imena (zadačite, `SETUP.md`, `status.py`, `_TEMPLATE.md`, `corpus-candidates.md`, `handwriting-preview.png`, `handwriting-thesis.png`, `dictionary-README.txt`); prepratkite v tekstovete sa obnoveni.
- Označenieto na sobstvenika v zapisite e `потребител` (predi beše turska duma).
- `gen_latn_docs.js` i `npm run build:lat`: 62 kopija na latinica `*.lat.md`. Kodovite fragmenti, URL adresite, celite na vryzkite, kirilskite primeri pred strelka i bukvite, spomenati kato znaci, ostavat nepromeneni; vryzkite meždu dokumentite sočat kym kopijata na latinica.
- Generiranite fajlove sa porodeni otnovo ot prevedenite iztočnici: otčetite v `research/`, `compare.png`, pravopisnijat rečnik (komentarite v `.aff`), fajlovete s podredbi, dokumentite na razrabotkata.
- Instalatoryt: turskijat ezik e premahnat, bylgarskijat e ezik po podrazbirane; fajlyt s ukazanija kym rečnika se instalira kato `README.txt`. Paketyt 0.3 e kompiliran otnovo.

## Proverka

- `npm test`: 31 ot 31.
- Tyrsene na turski dumi i bukvi vyv vsički tekstovi fajlove: ostavat samo bukvi i dumi kato danni (staroto `ş`, kandidatyt `ı`, primeryt `şastie` za grešno izpisvane).
- `python -I coord/status.py` raboti vyrhu prevedenite zapisi.

## Ostava otvoreno

- Prevodyt e mašinen i ne e redaktiran ot nositel na ezika; imenata na menüta v čuždi programi sa prevedeni po smisyl, bez sverävane s bylgarskite im lokalizacii.
- Imenata na fajlovete sa na anglijski, a ne na bylgarski.
- 2026-10-11 16:13: Po iskane na potrebitelä e dobaveno kopie na latinica na mostrenata stranica: `specimen.lat.html`, generirano ot `gen_latn_docs.js` (tekstyt na interfejsa se preobrazuva; elementite s `lang="bg"`, primerite v `<em>` i kletkite s kirilski bukvi v tablicata ostavat). Dvete stranici sa svyrzani s prepratka za smäna na pismenostta. Provereno v brauzyr: bez greški v konzolata.
- 2026-10-11 16:28: Po iskane na potrebitelä (dumi (prevod ot turski): „prevedi i starite commit-i“; izboryt mu „1“ sled objasnenieto na riskovete) syobštenijata na vsičkite 222 commit-a sa prevedeni na bylgarski i istorijata e prenapisana (`git filter-branch --msg-filter`). Dyrvoto na fajlovete e nepromeneno (syštijat heš na dyrvoto predi i sled). Identifikatorite na commit-ite sa novi; 117 pozovavanija v 25 fajla sa obnoveni po syotvetstvieto star → nov. Pylno kopie na starata istorija e zapazeno izvyn hranilišteto kato git bundle. Hranilišteto näma otdalečeno kopie.
