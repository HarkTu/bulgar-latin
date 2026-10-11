---
id: T-025
title: Test za dvuposočno preobrazuvane vyrhu celija rečnik (78 238 dumi, tri registyra)
status: done
owner: claude
suggested: claude
files: [test/dictionary-roundtrip.test.js]
created: 2026-10-10
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-025-dictionary-roundtrip-test.md; не редактирай на ръка: npm run build:lat -->

## Cel

Rešenie na potrebitelä D-033. Osnovnoto tvyrdenie na proekta (obratimost) dosega se testvaše samo vyrhu teksta na razrabotkata. Nezavisima proverka na Claude ot 2026-10-10: 78 238-te kirilski zapisa v rečnika na hunspell `bg_BG` – s malki bukvi, izcälo s glavni bukvi i s glavna pyrva bukva – dadoha nula greški pri dvuposočnoto preobrazuvane i nula syvpadenija; 9-te dumi s дж, koito praviloto za predstavkite ne obhvašta (izďavkam, oďak, sďafkam...), sa s istinsko /d͡ʒ/. Tova dokazatelstvo šte byde prevyrnato v postojanen test.

## Kriterii za priemane

- [x] `test/dictionary-roundtrip.test.js`: za zapisite v `data/bg_BG/bg_BG.dic`, systaveni samo ot kirilski bukvi, `toCyrillic(toLatin(w)) === w` (s malki, s glavni, s glavna pyrva bukva).
- [x] Ednoznačnost: dve različni kirilski dumi ne davat edna i syšta latinska forma.
- [x] Izhodna azbuka: v latinskite formi näma bukvi izvyn 31-te bukvi + `ì`.
- [x] Momentna snimka na praviloto za predstavkite: spisykyt s dumi, koito praviloto ulavä (10-te ot T-002), e fiksiran; ako spisykyt se promeni, testyt se čupi i iziskva pregled.
- [x] Vremeto za izpylnenie e razumno (< 15 s); `npm test` minava; syštestvuvaštite testove ne sa pipani.

## Beležki

- Pregležda: codex (svyrzano s točka 5 ot finalnija pregled na Codex).

## Pregled

- **odobrenie (codex, 2026-10-10 18:48):** Šestte testa izpylnävat kriteriite za priemane. Proverävat se formite s malki, s glavni i s glavna pyrva bukva na 78 238-te zapisa v rečnika; latinskata izhodna azbuka; ednoznačnostta i momentnata snimka na granicata meždu predstavka i koren. Nezavisimoto izpylnenie na `npm test` mina s 21/21.

## Beležka za predavane

- 2026-10-10 17:55: Dobaven e `test/dictionary-roundtrip.test.js`: 6 testa (razmer na rečnika 78 238; dvuposočno preobrazuvane s malki bukvi; dvuposočno preobrazuvane s glavni i s glavna pyrva bukva; ednoznačnost; izhodna azbuka 31 bukvi + ì; momentna snimka na praviloto za predstavkite s 10 dumi i `dž` vyv vsäka ot täh). Obšto 21 testa, vreme 1,5 s. Syštestvuvaštite testovi fajlove ne sa pipani. Očakva se pregled ot Codex.
