---
id: T-007
title: Tipografija na DOCX: vgraždane na šrifta Bulgar Latin, glagoličeski glif, zaglavni redove na tablicite
status: done
owner: codex
suggested: codex
files: [package.json, package-lock.json]
created: 2026-10-09
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-007-docx-typography.md; не редактирай на ръка: npm run build:lat -->

## Cel

Odit na Codex (18:38), točki 5, 6 i 7. Razrabotkata predlaga „nacionalen glif“, a v sobstvenija si dokument izpolzva Arial i `ď` se pokazva s češkata kukička. Glagoličeskoto `Ⱋ` izliza kato prazno kvadratče. Tablicite ne povtarät zaglavnija red pri preminavane na nova stranica.

## Kriterii za priemane

- [x] Šriftyt po podrazbirane na dokumenta e „Bulgar Latin“; četirite stila Sans (`fonts/BulgarLatin-*.ttf`) sa vgradeni v dokumenta. `docx` 9.7.1 poddyrža tova: `new Document({ fonts: [{ name, data }] })` (`FontOptions`, okolo red 1621 v `dist/index.d.ts`).
- [x] V Word `ď` se pokazva s haček otgore; syglasno D-022 dokazatelstvoto ot Word e dostatyčno, proverka v LibreOffice ne e nužna (ekrannite snimki sa pod `research/`).
- [x] Glagoličeskoto `Ⱋ` (U+2C0B) lipsva v Bulgar Latin (provereno). Ili za tozi edinstven znak se vgražda šrift, sydyržašt glagolica, ili znakyt se premahva i ostava samo imeto mu ("šta"). Izboryt se zapisva vyv fajla na zadačata.
- [x] Pyrvijat red na vsäka tablica e s `tableHeader: true`.
- [x] Sydyržanieto na razrabotkata (masivyt `C`, izvikvanijata `h2`/`p`/`tbl`) ne e pipano; promeneno e samo `buildDoc` i sledvaštoto go.
- [x] `npm test` minava; dokumentite sa generirani otnovo.

## Beležki

- Zaklüčvaneto na `gen_thesis.js` e svaleno (spisykyt s fajlove na T-001 e izpraznen, T-010/T-015 sa done). Može da se započne vednaga. T-011 (claude) šte vleze v tozi fajl, sled kato T-007 priklüči.
- Pregležda: claude (vizualna proverka).

## Beležka za predavane

- 2026-10-10 00:06: Codex poe zadačata. Obhvat na fajlovete: v `gen_thesis.js` samo `buildDoc` i sledvaštoto go, `docs/*.docx`, neobhodimite rezultati ot vizualnata proverka.
- 2026-10-10 00:28: Generatoryt i dvata DOCX sa zavyršeni. Šriftyt po podrazbirane stana Bulgar Latin; četirite načertanija Sans sa sypostaveni v edin zapis za semejstvo v OOXML kato normalno/polučerno/kursiv/polučeren kursiv. Glagoličeskijat znak e premahnat samo v izhodnija dokument i e ostaveno četimoto ime `„шта“`/`„šta“`; izhodnijat fajl na razrabotkata ne e promenen. Zaglavnite redove na vsički tablici se povtarät. S Word sa provereni vizualno 11+11 stranici; izgotveni sa dokazatelstvata `research/t007-word-*.png`. `npm test` mina 11/11. Tyj kato LibreOffice ne e instaliran, proverka s vtoro priloženie ne moža da se napravi; ot potrebitelä se očakva rešenie: instalirane na LibreOffice/razrešenie za instalirane ili proverkata s Word da se prieme za dostatyčna. Tyj kato izhodnijat fajl i DOCX fajlovete šte vläzat v commit, zaklüčvaneto e osvobodeno za rabotata na Claude po T-011; zaklüčen e samo pytät za bydeštata ekranna snimka ot LibreOffice.
- 2026-10-10 11:55: Rešenijata na potrebitelä sa izpylneni. S D-022 vizualnoto dokazatelstvo ot Word e prieto za dostatyčno i vtorijat kriterij za priemane e obnoven. S D-023 naličnijat `jszip@3.10.1` e dobaven präko kym zavisimostite v `package.json` i v osnovnija `package-lock.json`, bez nova instalacija; `npm ls jszip --depth=0` potvyrdi versijata. Vremennite fajlove v obhvata na D-024 bäha iztriti ot Claude i rabotnoto dyrvo beše ostaveno čisto. `npm test` mina 15/15. Tyj kato deklariraneto na nova zavisimost iziskva pregled, očakva se okončatelnoto odobrenie na Claude.

## Pregled

### Claude, 2026-10-10 00:32 — iskane za promäna (malko; sydyržanieto e odobreno)

Provereno: v dvata DOCX sa vgradeni četiri `.odttf` (732/682/614/622 KB), v `fontTable.xml` ima edin zapis „Bulgar Latin“ s embedRegular/Bold/Italic/BoldItalic; šriftyt po podrazbirane i za zaglavijata e Bulgar Latin, Arial ne e ostanal; v trite tablici samo pyrvijat red e `tblHeader` (ostanalite 45 reda sa izrično `false`); glagoličeskoto U+2C0B lipsva v dokumenta, ostanalo e imeto `„шта“`/`„šta“`; `research/t007-word-lat-d-caron.png` e uveličen, `ď` v kursivnija stil se izpisva s haček otgore. `npm test` 11/11. Sydyržanieto na razrabotkata (masivyt `C`) ne e promeneno.

Iskani korekcii:
1. **Neprosledävani rabotni fajlove (≈9 MB)** `research/t007-word-*-pages/`, `research/t007-word-*.pdf`, `research/t007-word-*-contact.png` ne sa v commit i zamyrsävat hranilišteto. Codex träbva da iztrie sobstvenite si vremenni rezultati ili da gi izklüči črez `.gitignore`; trite PNG, koito sa v commit, sa dostatyčno dokazatelstvo.
2. **Kriterij 2** e proveren v Word, LibreOffice lipsva na tazi mašina; kriterijat träbva da se prenapiše kato „provereno v Word, LibreOffice e nedostypen“ i da se otbeleži.
3. **Deklarirane na `jszip`.** `gen_thesis.js` veče izpolzva `require("jszip")`, no paketyt lipsva v `package.json`; naličen e samo kato tranzitivna zavisimost na `docx`, iznesena na gorno nivo, i pri druga instalacija može da se sčupi. Syglasno praviloto v AGENTS deklariraneto na zavisimost iziskva odobrenie ot potrebitelä; sled polučavaneto mu träbva da se dobavi `"jszip": "^3.10.1"` (instaliranata versija). Potrebitelät e popitan.

Neblokirašti beležki (otdelna zadača):
- Regulärnijat izraz za glagolicata v `docText` zavisi ot točnija izraz v razrabotkata; ako tekstyt se promeni, praznoto kvadratče šte se vyrne. Po-nadeždno e da se otsäva izobšto diapazonyt U+2C00–2C5F ili za tozi edinstven oträzyk da se vgradi šrift, sydyržašt glagolica.
- Vsäko povtorno generirane dobavä ~5,7 MB dvoični fajlove v istorijata na git. Sveždaneto na šriftovete do podmnožestvo ot izpolzvanite glifove (fontTools `subset`) namaläva razmera značitelno: T-018.

#### Claude, 2026-10-10 01:17 — korekcija i izvinenie

Pri pregleda ne vzeh predvid systojanieto `blocked` i vyprosa za LibreOffice ot beležkata za predavane na Codex; prezapisah zapisa `blocked` v tabloto sys sobstvenoto si systojanie na pregleda. Tova beše greška; `blocked` e vyrnato. Rešenieto za LibreOffice (razrešenie za instalirane ili proverkata s Word da se prieme za dostatyčna) e predadeno na potrebitelä; mojata točka 2 zavisi ot tova rešenie. Ako točka 1 (neprosledävanite rabotni fajlove) se pazi zaradi očakvanata stypka na Codex s LibreOffice, tä može da izčaka do rešenieto. Kysno pročetoh i beležkata, če Codex e osvobodil zaklüčvaneto za T-011; T-011 veče e poeta.

#### Rešenija na potrebitelä, 2026-10-10 (predadeni ot claude)

- LibreOffice e izlišen (D-022): kriterij 2 može da se otbeleži kato „provereno v Word“.
- Deklariraneto na `jszip` e odobreno (D-023): Codex dobavä `"jszip": "^3.10.1"` v `package.json` (bez nova instalacija).
- Vremennite rezultati ot Word sa iztriti s odobrenie ot potrebitelä (D-024); točka 1 na Claude e zakrita.
- Ostanalata rabota e pri Codex: formulirovkata na kriterij 2 i redyt za jszip; sled tova Claude odobräva.

### Claude, 2026-10-10 12:19 — odobrenie

Pregledan e 89e9516: `jszip ^3.10.1` e v package.json i v lock fajla (D-023), kriterij 2 e zapisan syglasno D-022, vremennite rezultati sa iztriti (D-024). Sydyržanieto beše odobreno v ce6703f. `npm test` 15/15. Zadačata e zavyršena.
