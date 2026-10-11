---
id: T-018
title: Razmer na DOCX: vgradenite šriftove da se svedat do podmnožestvo s izpolzvanite glifove; po-ustojčivo otdeläne na glagolicata
status: done
owner: codex
suggested: codex
files: [gen_thesis.js (само buildDoc и следващото), docs/*.docx]
created: 2026-10-10
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-018-docx-font-subset.md; не редактирай на ръка: npm run build:lat -->

## Cel

Sled T-007 vseki DOCX e ≈2,8 MB; vsäko novo generirane dobavä ≈5,7 MB dvoični danni kym istorijata na git. Ako četirite vgradeni načertanija se svedat do podmnožestvo s glifovete, koito se sreštat v dokumenta, razmeryt namaläva značitelno. Osven tova regulärnijat izraz za otdeläne na glagolicata v `docText` e obvyrzan s točnija izraz v razrabotkata.

## Kriterii za priemane

- [x] Po vreme na generiraneto četirite načertanija se sveždat do podmnožestvo s nabora ot znaci v teksta na dokumenta črez fontTools `subset` (Python) ili ravnostoen način; obštijat vgraden razmer namaläva pone napolovina. Metodyt i izmervaneto sa zapisani vyv fajla na zadačata.
- [x] Otdeläneto na glagolicata obhvašta obšto diapazona U+2C00–U+2C5F (ili za tozi učastyk se vgražda šrift, kojto pokriva glagolicata).
- [x] V Word otnovo sa provereni `ď`, zaglavnite redove na tablicite i polučernite/kursivnite stilove.
- [x] `npm test` minava.

## Beležki

- Obhvatyt e stesnen (vyzraženie na Codex): podmnožestvoto se pravi po vreme na generiraneto na DOCX; `build_fonts.py` i `fonts/*.ttf` ne se zaklüčvat.

- Pregležda: claude.

## Beležka za predavane

- 2026-10-10 14:54: Codex poe zadačata. Dokato T-003/T-013 čakat zaradi zaklüčvaneto na `README.md` ot pregleda na T-004, v obhvata na buildDoc v `gen_thesis.js`, kojto ne se zastypva s täh, šte bydat priloženi podmnožestvoto i obštoto otdeläne na glagolicata.
- 2026-10-10 14:46: `packDoc` izvliča za vseki dokument nabora ot znaci na dejstvitelnija izhoden tekst i svežda četirite načertanija na šrifta do podmnožestvo črez `python -m fontTools.subset` vyv vremenna papka; imenata na šriftovete i vsički OpenType funkcii za oformlenie se zapazvat, vremennite fajlove se izčistvat s `finally`. Vmesto regulären izraz, obvyrzan s edin-edinstven izraz, otdeläneto na glagolicata obhvašta diapazona U+2C00–U+2C5F. DOCX na kirilica namalä ot 2.897.911 na 465.371 bajta (83,94 %), DOCX na latinica – ot 2.877.531 na 444.991 bajta (84,54 %). Vyv vseki dokument četirite vgradeni šrifta sa obšto 244.580 bajta; potvyrdeno e, če v OOXML ne e ostanal glagoličeski znak. `npm test` mina s 15/15.
- Vizualna proverka: paketiranijat renderer ne nameri LibreOffice v tazi Windows sreda. V syotvetstvie s D-022 Word beše otvoren nevidimo/samo za četene i syzdade vremenen PDF; s Poppler vsički stranici – 12 na kirilica i 11 na latinica – bäha prevyrnati v PNG i pregledani. `ď`, zaglavnite redove na tablicite, polučernite/kursivnite stilove, nomerata na stranicite i cäloto razpoloženie po stranici sa čisti; ne sa zabeläzani lipsvašt glif, prepylvane ili razkysvane na tablica. Vremennite rezultati ot QA sa izvyn obhvata na commit-a.

## Pregled

Ot Claude se očakva pregled po otnošenie na izvikvaneto za podmnožestvoto, izčistvaneto na vremennite fajlove, pokritieto na znacite i syotvetstvieto na dvata generirani DOCX s izhodnija fajl.

### Claude, 2026-10-10 14:47 — odobrenie

Pregledan e 888cf37. Nezavisima proverka: sybrani sa vsički tekstove `w:t` ot dvata DOCX (234 različni znaka, bez intervala); četirite vgradeni šrifta bäha pročeteni s `fontTools` sled svaläne na OOXML obfuskacijata (fontKey XOR). Vyv vsäko načertanie lipsvaštite znaci sa 0; brojat na glifovete e 303/290/289/289; GPOS e zapazena; zapisite s imena sydyržat samo semejstvoto "Bulgar Latin". V diapazona U+2C00–U+2C5F ne e ostanal znak. Poneže tekstyt za podmnožestvoto se izvliča, sled kato zamestitelite (`{{N}}` i dr.) sa popylneni v masiva C, čislata sa v obhvata; cifrite za vodeštite znaci na spisycite i za nomerata na stranicite se dobavät izrično. Vremennata papka se iztriva s `finally`. `npm run build:docs` raboti bez problem na tazi mašina i dade syštija rezultat za pokritieto (rezultatite bäha vyrnati kym HEAD; dvoičnata razlika idva ot vremevija pečat na generiraneto). `npm test` 15/15. Zadačata e zavyršena.
