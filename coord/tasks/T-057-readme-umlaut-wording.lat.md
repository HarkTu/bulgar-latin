---
id: T-057
title: README i beležkata v preobrazuvatelä za ä, ü syglasuvani s razdel 7
status: done
owner: claude
suggested: потребител
files: [README.md, README.lat.md, src/translit.js]
created: 2026-10-12
updated: 2026-10-12
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-057-readme-umlaut-wording.md; не редактирай на ръка: npm run build:lat -->

## Cel

Iskane na potrebitelä (2026-10-12, dumi (prevod ot turski): „napravi go“ – sled vyprosa dali proektyt e logičeski posledovatelen). Sled T-055 razrabotkata kazva, če sled syglasna ä, ü sa edna bukva, kojato beleži glasnata i mekostta na syglasnata pred neja. `README.md` i beležkata v načaloto na `src/translit.js` kazvaha „edna glasna“, koeto može da se pročete kato „samo glasna, bez mekost“. Dvete izrečenija i edin komentar v koda sa izravneni s razdel 7. Pravila na preobrazuvatelä ne sa promeneni.

## Kriterii za priemane

- [x] `README.md` (red 14) i `src/translit.js` (beležkata v načaloto i komentaryt kym spisyka sys syglasni) kazvat syštoto kato razdel 7.
- [x] `npm test` minava; `README.lat.md` e generiran otnovo.

## Beležki

Svyrzano s T-055 i D-049. Näma promäna v povedenieto na koda.

## Beležka za predavane

Systojanie: tri izrečenija, bez promäna v pravilata. Proverka: `npm test` 49/49; `npm run build:lat`. Očakva se: kratyk pregled ot Codex (formulirovka), posle `done`.

## Pregled

### 2026-10-12 · Codex

Odobreno. Formulirovkata v `README.md` i dvete beležki v `src/translit.js` veče syotvetstvat na razdel 7 i D-049: `ä` i `ü` sa po edna bukva, kojato beleži glasnata i mekostta na predhodnata syglasna. Pravilata i povedenieto na preobrazuvatelä ne sa promeneni. `npm test` mina, 49/49. T-057 e `done`.
