---
id: T-038
title: Razrabotkata: щ = št (§8 e napisan nanovo), P1, §12, §14; sravnenie s đ v §9
status: done
owner: claude
suggested: claude
files: [gen_thesis.js, research/letter_freq.*, research/font_coverage_dj.*, test/thesis-roundtrip.test.js, docs/*.docx]
created: 2026-10-10
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-038-sht-thesis.md; не редактирай на ръка: npm run build:lat -->

## Cel

Rešenie na potrebitelä D-042 i iskaneto, dumi (prevod ot turski): „opiši đ v §9 balansirano“ (2026-10-10).

## Napraveno

- Rezümeto, P1 („näma digraf za edna fonema“), tablicata po ISO 9, tablicata na bukvite v §4 (Щ → Št št), spisykyt v znamenatelä v §5, poslednoto izrečenie na abzaca za ç v §6, §12 (praviloto za št i izklüčenieto pustošta), §13 (kodovata pozicija na Ş e premahnata), §14 (30 bukvi; 4+3 bukvi izvyn osnovnata latinica).
- §8 otnačalo: rešenie, rumynskijat precedent ⟦șt⟧ (Ferrand 2008, Transkribus 2023, DEX 2009), četiri obosnovki (fonologična, sistemna, morfologičnoto reduvane t~щ, praktičeska), izmervane na obratimostta (v rečnika шт 0; v korpusa щ 288 918, шт 74), cena (+0,57 % tekst), othvyrleni ednobukveni kandidati.
- §9: izrečenieto za šriftovete e obvyrzano s otčeta na `research/font_coverage_dj.py` (421 načertanija; č 254, đ 250, ď 248, ť 246, ġ 229, ĝ 226, ǆ 60) i balansiran sravnitelen abzac za đ (predimstvo na đ: izobrazäva se pravilno vyv vseki šrift; dovodi protiv: zvukova stojnost /d͡ʑ/, sistema, smesvane na kodovete Đ/Ð/Ɖ).
- Novi iztočnici: Landau et al. 1995 (JIPA 25(2), 83–86; provereno s PHOIBLE PH 1139: d̠ʒ i dʑ sa otdelni segmenti), Unicode Consortium 2026 (Names List 18.0, krystosani prepratki na U+0110 kym 00D0 i 0189; pročeteno ot fajla).
- `research/letter_freq.py`: broene na шт i däl na bukvite izvyn osnovnata latinica syglasno D-042 (4,77 %; pri scenarija y = й — 6,38 %).
- Test: spisyk s izvestni ograničenija za Kšištof, Maharaštra, шт v primerite ot razrabotkata.

## Ostava otvoreno

- **DOCX ne moža da se generira otnovo:** `docs/Латинска азбука … (кирилица).docx` e otvoren v Word (EBUSY). Za izhodnija fajl e napraven commit; kogato potrebitelät zatvori Word, šte se izpylni `npm run build:docs` i šte se napravi commit na dvata docx fajla. Kym 22:52 docs/ pokazva starata (31-bukvena) versija.
- 2026-10-10 22:54: Potrebitelät zatvori Word; `npm run build:docs` se izpylni, dvata docx fajla sa generirani otnovo. Proverka: näma zamestiteli, 30 bukvi, novijat §8 i pozovavaneto na Landau sa nalice, vyv vgradenite šriftove näma lipsvašti glifove; `npm test` 22/22. Otvorenata točka e zatvorena.
- 2026-10-10 23:08: Zabeležka ot potrebitelä: v tablicata v §4 redovete s umlaut noseha beležkata 'umlautna sistema', a redovete s haček ne noseha ravnostojna beležka (ošte ot pyrvija commit). Kym redovete ď, ž, č, š e dobaveno 'hačekova sistema'; docx fajlovete sa generirani otnovo.
- 2026-10-10 23:41: Iskane na potrebitelä (dumi (prevod ot turski): „možeš da zaštitiš tova razdeläne na bukvata s tova, če v bylgarskija rečnik š i t nikoga ne stojat edno do drugo“; dumi (prevod ot turski): „da, dobavi go v rezümeto i v zaklüčenieto“): obosnovkata za obratimostta ot §8 e dobavena s po edno izrečenie v abzaca na rezümeto i v zaklüčitelnija razdel (čislata idvat ot zamestiteli).
