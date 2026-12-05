---
id: T-061
title: Paketi za Linux (deb, rpm) i macOS (dmg)
status: done
owner: claude
suggested: потребител
files: [packaging/, release/, test/packaging.test.js, README.md, release/README.md, docs/ARCHITECTURE.md, docs/PROGRESS.md, .gitattributes]
created: 2026-12-05
updated: 2026-12-05
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-061-linux-macos-packages.md; не редактирай на ръка: npm run build:lat -->
## Cel
Rešenie na potrebitelä D-068 (2026-12-05, dumi (prevod ot turski): „dobavi v izdanieto instalacionni paketi dmg, deb i rpm“). Izdanieto 0.3.4 polučava paketi za Linux i macOS sys syštoto sydyržanie kato paketa za Windows: 12-te šrifta, klaviaturnata podredba i rečnika za Hunspell.

## Kriterii za priemane
- [x] `packaging/build_packages.py` sglobäva deb, rpm i dmg v `release/` ot gotovite fajlove na hranilišteto; versijata e ot `package.json`.
- [x] Sydyržanie, provereno po spisyka na fajlovete na vseki paket: 12 TTF, `bglatin` (deb, rpm) / `.keylayout` (dmg), `bg_Latn.dic` i `bg_Latn.aff`.
- [x] Fajlyt `bglatin` ot paketa se kompilira s `xkbcomp` (keymap `pc+bglatin+inet(evdev)+level3(ralt_switch)`, izhod 0, imeto na grupata e „Bulgarian (Bulgar Latin, phonetic)“).
- [x] `register-xkb.sh` vpisva i premahva podredbata v primerni `evdev.xml`/`evdev.lst`, dvata fajla ostavat validen XML/tekst; povtornoto puskane ne dublira zapisa.
- [x] `install.command`, izpylnen s `bash` i vremenen `HOME`, kopira 12 šrifta, `.keylayout` i dvata fajla na rečnika; tekstovite fajlove v obraza sa bez CR.
- [x] `test/packaging.test.js` (LF, shebang, vhodni fajlove, versija); `npm test` minava.
- [x] `release/SHA256SUMS.txt` obhvašta četirite paketa; paketite sa kačeni v izdanieto `v0.3.4` na GitHub i kontrolnite sumi na kačenite fajlove syvpadat.
- [x] README (papki, matrica na poddryžkata, razdel za paketite, „Kakvo ne e provereno“), `release/README.md`, `docs/ARCHITECTURE.md`, `docs/PROGRESS.md`.

## Beležki
- Obrazyt za macOS e ISO 9660 s Rock Ridge i razširenijata na Apple (`genisoimage -r -apple`), ne UDIF: macOS montira takiva obrazi, no tova ne e izprobvano na Mac. Tekstovete v paketite kazvat izrično kakvo ne e provereno.
- Paketite ne promenät `/usr/share/X11/xkb/rules/evdev.xml` (fajl na `xkeyboard-config`); za libxkbcommon 1.0+ e dobaven `/etc/xkb/rules/evdev.xml`, a za nastrojkite na sredite – skriptyt `register-xkb.sh`, kojto potrebitelät puska sys `sudo`.
- V WSL (Ubuntu 24.04) sa instalirani paketite `rpm` i `genisoimage` za sglobävaneto; `dpkg-deb` i `fakeroot` gi imaše.
- Poleto Maintainer v deb näma adres na elektronna pošta (samo ime i adres na hranilišteto); `lintian` ne e puskan (ne e instaliran).

## Beležka za predavane
Systojanie: done. Proverka: `npm test`; v WSL `python3 packaging/build_packages.py` i spisycite po-gore. Risk: paketite sa neprovereni na istinska mašina; preobrazuvatelät, šriftovete i podredbite ne sa promeneni.

## Pregled
Ne se iziskva zadylžitelen pregled: näma novo faktičesko tvyrdenie v razrabotkata; promänata e v opakovaneto i dokumentacijata.
