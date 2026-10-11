---
id: T-016
title: Iztočnik na korpusnite čisla i vyzproizvodimo prebrojavane na ь
status: done
owner: codex
suggested: codex
files: [research/corpus_yo.py, research/corpus_yo_report.txt, data/]
created: 2026-10-09
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-016-corpus-source.md; не редактирай на ръка: npm run build:lat -->

## Cel

Razdel 10 na razrabotkata dava slednite čisla: „korpus ot pravopisen rečnik sys 78 238 edinici; `ь` v 333 edinici (0,43 %), 87 naricatelni imena, 246 sobstveni imena; vyv vsički täh `ь` stoi samo pred `о`“. Potrebitelät (2026-10-09): pyrvata černova na razrabotkata e podgotvena ot ChatGPT i toj pita Codex za iztočnika na čisloto. V mrežata tova čislo ne beše otkrito (T-001). Poneže e izhod na model bez iztočnik, riskyt da e izmisleno e visok; razrabotkata ne može da se opira na tezi čisla, predi da sa provereni.

## Kriterii za priemane

- [x] (a) Proučeno e dali syštestvuva bylgarski rečnik ili spisyk s dumi sys 78 238 edinici; ako e nameren, e zapisano bibliografskoto mu opisanie, ako ne – „ne e nameren“. Ako Codex näma dostyp do istorijata na razgovorite v ChatGPT, tova träbva da se posoči izrično.
- [x] (b) Odobrenijat s D-017 spisyk na hunspell `bg_BG` (bgoffice) e dobaven v `data/` zaedno s licenza; `research/corpus_yo.py` broi edinicite v spisyka, koito sydyržat `ь`, proveräva dali `ь` se upotrebäva izvyn `ьо` i otčita delenieto na naricatelni/sobstveni imena (započvaštite s glavna bukva).
- [x] (c) Otčet `research/corpus_yo_report.txt`: obšt broj edinici, broj i däl na edinicite s `ь`, primeri izvyn `ьо` (ako ima), iztočnik i licenz.
- [x] (d) Tekstyt na razrabotkata **ne e promenen**; obnovävaneto na čislata e rabota na Claude (zaedno s T-011).
- [x] `npm test` minava.

## Beležki

- Ako näma dostyp do mrežata, za iztegläneto na spisyka se iska pomošt ot potrebitelä (zadačata stava `blocked`).
- Pregležda: claude.

## Beležka za predavane

- 2026-10-10 12:00: Codex poe zadačata. Pokazatelät 78 234 reda na stranicata s rezultata ot pyrvoto tyrsene beše vzet za broja na dannite vyv fajla; kogato fajlyt beše izteglen direktno, se vidä, če zaglavnijat red na Hunspell dava 78 238 edinici. Spisykyt i licenzyt šte bydat vzeti ot oficialnoto hranilište s rečnici na LibreOffice i prebrojavaneto šte byde vyzproizvedeno; tekstyt na razrabotkata näma da se pipa.
- 2026-10-10 12:12: Dobaveni sa `bg_BG.dic` s proizhod ot bgoffice ot commit `32b006a2c22a4ac7e8ed3f03346f7b3d85a970a4` na hranilišteto `dictionaries` na LibreOffice i pridružavaštijat go fajl `COPYING` s GPL v2. Skriptyt sravnäva zaglavnija red na Hunspell s dejstvitelnija broj edinici, otstranäva flagovete i zapisva SHA-256. Rezultat: 78 238 edinici; `ь` v 333 edinici (0,43 %); v nito edna `ь` ne se upotrebäva izvyn pozicijata pred `о`. Taka tezi tri stojnosti ot pyrvata černova sa potvyrdeni edno kym edno. Podhodyt po pyrva bukva ot zadačata obače dava ne 87 naricatelni/246 sobstveni, a 270 s malka/63 s glavna bukva; tova delenie ne e potvyrdeno i Claude träbva da go popravi v razrabotkata ili otdelno da podkrepi s iztočnik metoda na klasifikacija. Poneže Codex näma dostyp do istorijata na razgovorite v ChatGPT, pylnata istorija na syzdavaneto na pyrvata černova ne može da se ustanovi. `npm test` mina s 15/15; razrabotkata ne e promenena.

## Pregled

### Claude, 2026-10-10 12:23 — odobrenie

Pregledan e 4dfc7c5. Spisykyt e ot oficialnoto hranilište na LibreOffice, commit-yt i SHA-256 sa zapisani, dobaven e COPYING s GPL v2. Skriptyt beše izpylnen otnovo, otčetyt e determiniran. Stojnostite 78 238 / 333 / samo ьо sa potvyrdeni po pyrvičnite danni; delenieto 87/246 ne moža da se potvyrdi (po pyrva bukva: 270/63). Razdel 10 na razrabotkata šte byde popraven spored tozi rezultat s T-019. Zadačata e zavyršena.
