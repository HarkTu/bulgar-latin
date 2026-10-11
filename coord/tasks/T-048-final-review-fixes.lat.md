---
id: T-048
title: Popravki sled okončatelnija pregled na proekta
status: in-progress
owner: claude
suggested: потребител
files: [src/translit.js, src/cli.js, src/sample-text.js, gen_spell.js, gen_thesis.js, gen_latn_docs.js, research/*.py, test/*.test.js, data/bg_Latn/hunspell/*, coord/*, README.md, AGENTS.md, keyboard/installer/*, release/*]
created: 2026-10-11
updated: 2026-10-11
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-048-final-review-fixes.md; не редактирай на ръка: npm run build:lat -->

## Cel

Potrebitelät poiska pregled na okončatelnoto systojanie na proekta ot vsički strani i sled doklada naredi popravkite (dumi (prevod ot turski): „popravi vsičko, premahni adresa v GitHub, iztrij fajlovete“). Pregledyt obhvana teksta na razrabotkata, koda, dokumentite i kačestvoto na prevoda. Konstataciite se popravät na partii, vsäka s otdelen commit.

## Kriterii za priemane

- [x] Partija 1: preobrazuvatel, rečnik, testove, komanden red
- [ ] Partija 2: tekst i generator na razrabotkata; statističeskite skriptove
- [ ] Partija 3: generator na kopijata na latinica
- [ ] Partija 4: zapisi i dokumenti; adresyt v GitHub e premahnat
- [ ] Partija 5: iztrivane na odobrenite fajlove
- [ ] Partija 6: vsičko e porodeno otnovo; instalacionen paket 0.3.1
- [ ] `npm test` minava sled vsäka partija

## Napraveno

### Partija 1: preobrazuvatel, rečnik, testove

- `src/translit.js`: udarenijata se zapazvat (izhodyt e v NFC; pri obratnoto preobrazuvane čuždite bukvi s diakritika se razlagat); dumite na granicata se sravnävat s malki bukvi; `наджасвам` i `наджасквам` sa v `DJ_STEMS`, zaštoto Rečnikyt na bylgarskija ezik (BAN) opisva „naďaskvam“ kato „ďaskam mnogo … naďasvam“ (ibl.bas.bg/rbe/lang/bg/naďaskvam/, pregledan na 11.10.2026); praviloto za `изял` obhvašta cälata paradigma; `toLatin(123)` i `opts = null` ne hvyrlät greška; iznesenite spisyci sa zamrazeni.
- `src/sample-text.js`: primernijat tekst e v edin fajl, izpolzvan ot razrabotkata i ot testovete.
- `src/cli.js`: `--help`, nepoznatite opcii izlizat s kod 2, zaštita sreštu EPIPE.
- `gen_spell.js`: zaglavnijat red na pravilata se razpoznava po broja na poletata; brojat na sblysycite se zapisva v `stats.json`.
- Testove: 38 (udarenija, parametri, `наджасвам`, paradigmata na `изял`, komanden red); proverkata na rečnika fiksira izklüčenijata na granicata.
- Rečnikyt e poroden otnovo: 103 874 reda, 6 636 pravila.

## Proverka

- `npm test`: 38 ot 38 sled partija 1.

## Beležki

Dva doklada na Codex za `наджасвам` (dumata e dejstvitelna i e v Rečnika na bylgarskija ezik na BAN; `дж` v neja e edin zvuk, kakto v `джудже`) potvyrždavat popravkata. Dokladite bäha na turski; tuk e zapisano samo sydyržanieto im, na bylgarski.
