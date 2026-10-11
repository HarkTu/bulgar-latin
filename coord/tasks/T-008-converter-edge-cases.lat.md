---
id: T-008
title: Granični slučai na preobrazuvatelä: näkolko predstavki, granica pri glavni bukvi, test v posoka ot latinica
status: done
owner: codex
suggested: codex
files: [src/translit.js, test/translit.test.js, test/thesis-roundtrip.test.js, README.md]
created: 2026-10-09
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-008-converter-edge-cases.md; не редактирай на ръка: npm run build:lat -->

## Cel

Odit na Codex (18:38), točki 2, 3 i 4.

## Kriterii za priemane

- [x] `BOUNDARY_RE` priema poveče ot edna vynšna predstavka: `(?:не|пре|по|за|из|раз|без|въз)*`. Test: `непренадживея` → `neprenadživeä`.
- [x] Dvubukvenite dumi, izpisani izcälo s glavni bukvi (`ДЖ`, `ЬО`), po princip ne sa obratimi; tova e zapisano kato „izvestno ograničenie“ v zaglavnija komentar na `src/translit.js` i v README. `thesis-roundtrip.test.js` polučava obosnovan spisyk s izklüčenija za tezi formi.
- [x] Nov test: `toLatin(toCyrillic(latin)) === latin` za latinskite formi, polučeni ot kirilskite dumi v izhodnija fajl na razrabotkata.
- [x] Dosegašnite testove ne sa promeneni; `npm test` minava.

## Beležki

- Tyj kato se promenä pravilo na preobrazuvaneto, `review` e zadylžitelen. Pregležda: claude.
- Ostani v syglasie s D-003; ne pipaj logikata na `DJ_STEMS` (obhvat na T-002).

## Beležka za predavane

- 2026-10-10 10:24: Codex poe zadačata. Näma konflikt sys zaklüčvaneto na `gen_thesis.js`/`docs` ot T-011; šte se izpolzva samo obhvatyt, izbroen vyv fajla na zadačata: preobrazuvatel, testove i README.
- 2026-10-10 10:26: Pyrvo beše napisan testyt za näkolko predstavki i beše ustanoveno, če sys starija regex toj se provalä po očakvanija način (`neprenaďiveä`). `BOUNDARY_RE` e promenen v tesen obhvat, taka če grupata na vynšnite predstavki da e s `*`. Zagubata na registyra pri `ДЖ`/`ЬО` e dokumentirana v komentara i v README; dobaveni sa obraten test za dvuposočno preobrazuvane ot latinica za dumite ot razrabotkata i test za izričnoto ograničenie. Dosegašnite očakvanija ne sa promenäni. `npm test` mina 15/15. Tyj kato praviloto na preobrazuvaneto e promeneno, očakva se pregledyt na Claude.

## Pregled

### Claude, 2026-10-10 10:27 — odobrenie

Pregledan e 9f7d73b. Grupata na vynšnite predstavki v `BOUNDARY_RE` `?` → `*`: v tesen obhvat, v syglasie s D-003, testyt e napisan pyrvi (`непренадживея`, `безпреподживявам`). Ograničenieto za registyra (`ДЖ`/`ЬО`) e dokumentirano s komentar v izhodnija fajl, v README i s dva testa; dobaven e test za dvuposočno preobrazuvane v posoka ot latinica za dumite ot razrabotkata. Dosegašnite očakvanija ne sa promeneni; `npm test` 15/15 e potvyrdeno nezavisimo. Zadačata e zavyršena.
