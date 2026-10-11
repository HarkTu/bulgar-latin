---
id: T-051
title: Instalacionen fajl 0.3.2; podzaglavie; bukvata ü v primernija tekst
status: done
owner: claude
suggested: потребител
files: [keyboard/installer/BulgarLatin.iss, release/*, gen_thesis.js, src/sample-text.js, specimen.html, test/generated.test.js, docs/*.docx]
created: 2026-10-11
updated: 2026-10-11
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-051-installer-032-subtitle-sample.md; не редактирай на ръка: npm run build:lat -->

## Cel

Tri ot vyprosite, ostaveni za rešenie sled vtorija pregled (T-050), sa rešeni ot potrebitelä: D-055 (nov instalacionen fajl, instalirane, iztrivane na starija) i D-056 (podzaglavieto i bukvata ü v primernija tekst).

## Kriterii za priemane

- [x] Instalacionnijat fajl 0.3.2 e kompiliran i instaliran; 0.3.1 e iztrit; kontrolnata suma i dokumentite sa obnoveni.
- [x] Podzaglavieto nazovava četirite sistemni rešenija.
- [x] Primernijat tekst sydyrža vsičkite 30 bukvi; kopieto v mostrenata stranica e syštoto.
- [x] `npm test` minava.

## Napraveno

- **Instalacionen fajl 0.3.2.** Sydyrža rečnika sled T-050 (popravenite pravila za granica, pravilnite formi na `хвърлей`; 867 137 slovoformi). Na poslednata stranica syobštenieto veče kazva „imeto na podredbata“ vmesto mestoimenie bez predhodnik i „Win+interval“, kakto v `release/README.md`. Kompiliran s Inno Setup (bez greški) i instaliran tiho na mašinata na razrabotčika: versija 0.3.2 v registyra; podredbata `a0000402` e na mästo; instaliranite `bg-Latn.dic`, `bg-Latn.aff`, `README.txt` i `BLBGPH.dll` sa bajt po bajt ednakvi s fajlovete v hranilišteto. `release/BulgarLatin-Setup-0.3.1.exe` e iztrit; `release/SHA256SUMS.txt` i dokumentite sočat 0.3.2.
- **Podzaglavie.** „Naučna obosnovka na bukvenija systav, na novata bukva za /d͡ʒ/, na zamänata na bukvata ь, na razlaganeto na щ i na pozicionnoto pisane na я i ю“.
- **Primeren tekst.** Vyv vtoroto izrečenie e dobaveno „vzema klüčovete“: `ключовете` → `klüčovete` (ю sled syglasna). Tova beše edinstvenata ot 30-te bukvi, kojato lipsvaše. Izrečenijata vyv figurata s rykopisnija vid sa sykrateni i ne sydyržat tazi čast, zatova izobraženijata ne sa promenäni. Mostrenata stranica nosi syštija tekst.
- **Test.** `test/generated.test.js`: primernijat tekst träbva da sydyrža vsičkite 30 bukvi i da e ednakyv s tozi v `specimen.html`. Testyt e napisan predi promänata i ne minavaše (lipsvaše ü).

## Proverka

- `npm test`: 49 ot 49.
- Dvata docx fajla sa generirani otnovo; kopijata na latinica syšto.

## Ostava otvoreno

- Praviloto za дж na granica (D-003) pri imena kato Naďib: rešeno s D-057 (T-052). Izboryt pri omografa `надял` e objasnen na potrebitelä i čaka rešenieto mu (vž. T-050).
- Proba s klavišite na instaliranata podredba sled D-048 ošte ne e pravena.
