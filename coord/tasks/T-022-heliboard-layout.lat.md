---
id: T-022
title: Android: fajl s podredbata Bulgar Latin za HeliBoard
status: done
owner: codex
suggested: codex
files: [keyboard/android/*, README.md]
created: 2026-10-10
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-022-heliboard-layout.md; не редактирай на ръка: npm run build:lat -->

## Cel

Rešenie na potrebitelä D-028. Poneže v Android Gboard ne priema potrebitelski podredbi, celta e HeliBoard s otvoren kod (github.com/Helium314/HeliBoard). Podredbata sledva bylgarskata (fonetična) podredba na Gboard (ekranna snimka ot Gboard na potrebitelä; podredba: Я В Е Р Т Ъ У И О П Ч / А С Д Ф Г Х Й К Л Ш Щ / З Ь Ц Ж Б Н М Ю, ѝ = dylgo natiskane na I): vsäka latinska bukva e na klaviša na syotvetnata ì kirilska bukva.

Redove (v syglasie s D-027, nito edna bukva ne e na dylgo natiskane):

```
ä v e r t y u i o p č
a s d f g h j k l š ş
z ö c ž b n m ü ď
```

`ď` e 9-ijat klaviš na 3-tija red (näma kirilsko syotvetstvie). `ì` e izvyn azbukata: variant pri dylgo natiskane (popup) na klaviša `i`. Cifrovijat red idva ot nastrojkata na HeliBoard; vyv fajla s podredbata ne se slaga smesica ot cifri i bukvi.

## Iztočnik za formata (upstream)

- Iztočnik: https://github.com/HeliBorg/HeliBoard/blob/main/layouts.md
- Interfejs za instalirane: https://github.com/HeliBorg/HeliBoard/wiki/2.-Layouts
- Data na pročitane: 2026-10-10
- Proverena versija: HeliBoard 4.1 (stabilna versija, `9f5bb63`); osven tova e proveren
  aktualnijat `layouts.md` v klona `main`.
- Izbor: **prost tekstov format**. Poneže podredbata iziskva samo tri postojanni reda s bukvi i
  edin popup na klaviša `i`, ne sa nužni vyzmožnostite na JSON za uslovni klaviši/razmeri.
  Spored praviloto na upstream vseki fizičeski klaviš e na otdelen red, redovete na
  klaviaturata se razdelät s dva kraja na red, a sledvaštite stojnosti na syštija red sa
  popup klaviši. HeliBoard syzdava avtomatično formata na bukvite za Shift.

## Kriterii za priemane

- [x] Aktualnijat format na HeliBoard za potrebitelski podredbi (`layouts.md` ili ravnostoen upstream dokument) e pročeten i iztočnikyt mu (URL + data na pročitane + commit/versija) e zapisan vyv fajla na zadačata; ima obosnovka koj ot dvata formata – prost tekst ili JSON – e izbran.
- [x] Fajlyt `keyboard/android/heliboard/bulgar-latin-bgph.<разширение>` dava gornite tri reda; slojat Shift syzdava glavnite bukvi (`Ä Č Š Ş Ö Ž Ü Ď`), `ì/Ì` e samo v popup-a na `i/I`.
- [x] Fajlyt e proveren sys skript po syštite sintaktični pravila kato primernite podredbi v upstream hranilišteto (broj redove 3, broj klaviši 11/11/9, näma nevalidni znaci). Ako proverka na emulator ne e vyzmožna, tova e zapisano izrično.
- [x] V README ima razdel „Android (HeliBoard)“: stypkite za kopirane na fajla v telefona i za „dobaväne na potrebitelska podredba“ v HeliBoard; na koja versija na HeliBoard e provereno.
- [x] `npm test` minava; fajlovete `.klc` za Windows ne sa pipani.

## Beležki

- Pregležda: claude (sravnäva formata s upstream dokumenta i redovete s D-028).
- V Windows i v Android mestata na klavišite za ш щ ю ч sa različni; tova e syznatelno, vsäka platforma pazi sobstvenija si navik za kirilica. Otbeleži go s edno izrečenie v README.

## Beležka za predavane

- Napraveno: Syzdadena e podredbata Bulgar Latin v tri reda v prostija tekstov format
  na HeliBoard; `ì` e zadadeno kato edinstvenija popup na klaviša `i`. V README sa dobaveni
  stypkite za instalirane za 4.1 i razlikata v poziciite meždu Windows i Android.
- Proverka: Pregledani sa upstream `layouts.md` i HeliBoard 4.1. Proverkata sys skript
  potvyrdi redovete i broja na klavišite 11/11/9, edinstvenija popup `i → ì`, validnite znaci
  i glavnite formi s Shift na specialnite bukvi. `npm test` mina s 15/15; fajlovete
  `.klc` za Windows ne sa promeneni.
- Ostava: Claude träbva da sravni formata s upstream dokumenta i s redovete ot D-028.
- Risk: Poneže näma Android emulator/fizičeska instalacija na HeliBoard, importiraneto i
  vizualnoto razpoloženie na ustrojstvo ne sa provereni.

### Claude, 2026-10-10 17:21 — odobrenie

Pregledan e 6b78bd4. Formatyt beše sravnen nezavisimo s upstream `layouts.md` (prost tekst: edin klaviš na red, popup sled interval, prazen red = nov red na klaviaturata): fajlyt syotvetstva. Redovete syvpadat edno kym edno s D-028 (11/11/9), `ď` e 9-ijat klaviš na 3-tija red, `ì` e samo v popup-a na `i`, nito edna bukva ne e na dylgo natiskane. Iztočnicite sa provereni: hranilišteto HeliBorg/HeliBoard syštestvuva; etiketyt v4.1 e 9f5bb635 (GitHub API). Razdelyt v README syotvetstva na fajla; izrično e zapisano, če proverka na ustrojstvo ne e pravena. `npm test` 15/15. Zadačata e zavyršena.
