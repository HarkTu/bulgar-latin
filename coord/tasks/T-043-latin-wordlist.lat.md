---
id: T-043
title: Latinski spisyk s dumi (data/bg_Latn)
status: done
owner: claude
suggested: claude
files: [gen_wordlist.js, package.json, data/bg_Latn/*, README.md]
created: 2026-10-11
updated: 2026-10-11
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-043-latin-wordlist.md; не редактирай на ръка: npm run build:lat -->

## Cel

Iskane na potrebitelä (2026-10-11, dumi (prevod ot turski): „da, generiraj latinskija spisyk s dumi“).

## Napraveno

- `gen_wordlist.js` i `npm run build:wordlist`: 78 238-te dumi ot `data/bg_BG/bg_BG.dic` se prekarvat prez preobrazuvatelä; za vsäka duma se proverävat dvuposočnoto preobrazuvane i koliziite.
- Rezultat: `data/bg_Latn/bg_Latn.tsv` (latinica, tabulacija, kirilica) i `bg_Latn.txt`; `COPYING` (GPL v2) i `SOURCE.md`.
- Izvyn obhvata: rabotešt rečnik za Hunspell (afiksnite pravila `.aff` gi näma v hranilišteto; zaradi pozicionnoto pravilo za я/ю afiksnite pravila ne mogat da se prevedat edno kym edno). Predloženo e na potrebitelä kato otdelna zadača.
