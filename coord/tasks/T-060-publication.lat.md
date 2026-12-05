---
id: T-060
title: Publikuvane na izdanieto 0.3.4: avtor i deklaracija za neproverenoto
status: done
owner: claude
suggested: потребител
files: [gen_thesis.js, package.json, docs/*.docx, docs/PROGRESS.md, coord/DECISIONS.md]
created: 2026-12-05
updated: 2026-12-05
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-060-publication.md; не редактирай на ръка: npm run build:lat -->
## Cel
Rešenie na potrebitelä D-067 (2026-12-05, dumi (prevod ot turski): „publikuvaj s deklaracijata „neprovereno“, imeto na avtora da e HarkTu“). Izdanieto 0.3.4 se podgotvä za publikuvane bez novi proverki: vynšnite proverki ot T-058 ostavat označeni kato neprovereni. Svedenijata za avtor se izravnävat na „HarkTu“ v `LICENSE` (veče taka), v svojstvata na dvata docx i v `package.json`.

## Kriterii za priemane
- [x] Dvata docx imat `creator` i `lastModifiedBy` „HarkTu“ (`gen_thesis.js`; porodeni otnovo s `npm run build:docs`).
- [x] `package.json` ima pole `author: "HarkTu"`.
- [x] `coord/DECISIONS.md` ima red D-067; `docs/PROGRESS.md` otrazäva rešenieto.
- [x] `npm test` minava; `npm run build:lat` ne promenä kopijata na latinica.
- [x] Etiket `v0.3.4` vyrhu commit-a na zadačata (lokalen; izpraštaneto e otdelno rešenie).

## Beležki
Publikuvano na 2026-12-05 po izrično ukazanie na potrebitelä: https://github.com/HarkTu/bulgar-latin (klon `main`, etiket `v0.3.4`, izdanie s instalacionnija fajl i kontrolnite sumi). Instalacionnijat fajl ostava nepodpisan (README, „Edinen instalacionen fajl“).

## Beležka za predavane
Systojanie: done. Proverka: `npm test`; `git tag -n v0.3.4`. Risk: näma promäna v preobrazuvatelä, šriftovete i podredbite.

## Pregled
Ne se iziskva zadylžitelen pregled: näma novo faktičesko tvyrdenie v razrabotkata; promänata e v svojstvata na dokumentite i v metadannite na paketa.
