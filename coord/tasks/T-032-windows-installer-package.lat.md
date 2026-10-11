---
id: T-032
title: Klaviatura za Windows: kompilirane s MSKLC i instalacionen paket
status: done
owner: claude
suggested: claude
files: [keyboard/dist/*, README.md]
created: 2026-10-10
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-032-windows-installer-package.md; не редактирай на ръка: npm run build:lat -->

## Cel

Rešenie na potrebitelä D-037. `keyboard/bulgar-latin-bgph.klc` e kompiliran s MSKLC 1.4; instalacionnijat paket e dobaven v hranilišteto; izlišnite rezultati sa iztriti.

## Kriterii za priemane

- [x] Izpylneno e MSKLC "Build DLL and Setup Package"; predupreždenijata pri proverkata sa samo beležki za kodova stranica 1251 (näma greški).
- [x] `keyboard/dist/bulgar-latin-bgph/`: setup.exe, BLBGPH_amd64.msi, BLBGPH_i386.msi, SHA256SUMS.txt, README.md.
- [x] Iztriti: MSI za Itanium i papkite s meždinni DLL ia64/amd64/i386/wow64 (te sa vytre v MSI fajlovete), izhodnata papka Documents\blbgph, KeyboardVerify.log, vremennata kompilacija na kbdutool.
- [x] README: mestopoloženieto na paketa i matricata na poddryžkata sa aktualizirani.
- [x] `npm test` minava. Izvyn obhvata na zadylžitelnija pregled (ne e preobrazuvatel/test/razrabotka/zavisimost); spored modela D-036 Claude može da postavi done, a Codex može da otvori zadačata otnovo pri sledvašta proverka.

## Beležka za predavane

- 2026-10-10 20:01: Paketyt e syzdaden i e napraven commit. Instaliraneto ne e izprobvano na tazi mašina (potrebitelät ne požela). Kandidat: `keyboard/bulgar-latin-trq.klc` (alternativata „turska Q“) se iztriva otdelno, ako potrebitelät ja smetne za „izlišna“; v D-025 beše zapazena kato alternativa i ne e pipana.
- 2026-10-10 20:29: Greška i popravka: v pyrvija paket papkite s DLL bäha iztriti i instaliraneto vyrna 1603 (fajlyt ne e nameren). Paketyt e syzdaden otnovo s MSKLC, cälata papka e dobavena v hranilišteto, SHA-256 e obnoven. Instaliran po iskane na potrebitelä: msiexec 0, zapis v registyra a0000402 'Bulgar Latin - BG Phonetic', kym Preload e dobaveno d0010402, DLL v System32+SysWOW64.
- 2026-10-10 20:37: Obšta proverka ot Codex: v pytä v registyra v README na paketa e popraven znakyt BEL (U+0007), ostanal ot ekranirašta posledovatelnost; dobavena e beležka za nepodpisanija paket i predupreždenieto na SmartScreen. Utočnenie: pyrvijat paket v 8a39cb9 NE beše goden za razprostranenie (lipsvat papkite s DLL, instaliraneto vryšta 1603); goden za razprostranenie e paketyt ot dd6c9db natatyk. Popravkata na teksta na D-037 e predložena za odobrenie ot potrebitelä.
