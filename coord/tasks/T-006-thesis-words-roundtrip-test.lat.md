---
id: T-006
title: Test za dvuposočno preobrazuvane s vsički kirilski dumi v razrabotkata
status: done
owner: codex
suggested: codex
files: [test/thesis-roundtrip.test.js]
created: 2026-10-09
updated: 2026-10-09
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-006-thesis-words-roundtrip-test.md; не редактирай на ръка: npm run build:lat -->

## Cel

Osnovnoto tvyrdenie na preobrazuvatelä e obratimostta. Segašnite testove izpolzvat okolo 30 ryčno podbrani primera. V izhodnija fajl na razrabotkata obače ima okolo 1 300 različni kirilski dumi. Avtomatičnata proverka, če za vsički tezi dumi e izpylneno ravenstvoto `toCyrillic(toLatin(w)) === w`, e niskoriskova i cenna pyrva zadača.

## Kriterii za priemane

- [x] Nov testov fajl izvliča vsički kirilski dumi ot izhodnija fajl `gen_thesis.js` i za vsäka proveräva ravenstvoto pri dvuposočno preobrazuvane.
- [x] Testyt raboti, bez da izpylnäva fajla `gen_thesis.js`, samo kato čete izhodnija mu tekst. Izpylnenieto na skripta zapisva fajlove pod `docs/`.
- [x] Bukvite, koito syznatelno ne se preobrazuvat, se obrabotvat črez objasnen spisyk s pozvoleni. Primer: istoričeskite `ѣ`, `ѫ` i samostojatelnoto `ь`.
- [x] Ako testyt nameri duma, pri kojato se provalä, dumata, kakto i očakvanijat i dejstvitelnijat rezultat, sa zapisani vyv fajla na zadačata. Praviloto na preobrazuvatelä ne e promenäno, tova iziskva otdelna zadača i pregled.
- [x] Ne e dobavena zavisimost i `npm test` minava.

## Beležki

- Svyrzani rešenija: D-001, D-003, D-007.
- Ne pipaj fajla `src/translit.js`. Ako nameriš greška, dokladvaj ja.

## Beležka za predavane

- `test/thesis-roundtrip.test.js` čete izhodnija tekst na `gen_thesis.js`, bez da izpylnäva fajla, i izvliča 1 287 unikalni kirilski dumi.
- Za vsäka duma e provereno ravenstvoto `toCyrillic(toLatin(word)) === word`; ne e namerena duma, pri kojato da se provalä.
- Istoričeskite i čuždite kirilski bukvi izvyn bylgarskata azbuka, kakto i samostojatelnoto `ь`, se dyržat v obosnovan spisyk s pozvoleni. Ako v inventara vleze nova neobjasnena bukva, testyt dava otdelna greška.
- Pravilata na preobrazuvatelä i zavisimostite ne sa promenäni.
- Proverka: `npm test` mina (11/11).
- Näma ostanala rabota ili izvesten risk.

## Pregled
