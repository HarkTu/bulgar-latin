---
id: T-062
title: APK na ezikovija paket za AnySoftKeyboard
status: done
owner: claude
suggested: потребител
files: [packaging/apk/, packaging/build_apk.py, release/, test/packaging.test.js, README.md, keyboard/README.md, release/README.md, packaging/README.md, docs/ARCHITECTURE.md, docs/PROGRESS.md]
created: 2026-12-05
updated: 2026-12-05
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-062-anysoftkeyboard-apk.md; не редактирай на ръка: npm run build:lat -->
## Cel
Rešenie na potrebitelä D-069 (2026-12-05, dumi (prevod ot turski): „dobavi i apk“). Podredbata za AnySoftKeyboard (`keyboard/android/anysoftkeyboard/bulgar_latin_bgph.xml`) dosega beše samo XML; sega e i instaliruem ezikov paket (APK) v izdanieto 0.3.4.

## Kriterii za priemane
- [x] `packaging/build_apk.py` sglobäva `release/BulgarLatin-AnySoftKeyboard-0.3.4.apk` bez Gradle: aapt2 (compile, link), javac + d8 (priemnikyt), zipalign, apksigner; versijata e ot `package.json` (0.3.4, versionCode 304).
- [x] Manifestyt objaväva priemnika s dejstvieto `com.menny.android.anysoftkeyboard.KEYBOARD` i meta-dannite `com.menny.android.anysoftkeyboard.keyboards` → `@xml/bulgarlatin_keyboards`; `<queries>` za paketa na AnySoftKeyboard (po `addons/base/apk` na AnySoftKeyboard).
- [x] Tablicata na resursite sydyrža `xml/bulgarlatin_keyboards`, `xml/bulgar_latin_bgph`, nizovete, `integer/key_normal_height` (stojnostite po `api/src/main/res/values/key_heights.xml` na AnySoftKeyboard), ikonata za lentata i ikonata na priloženieto.
- [x] `apksigner verify` minava; klüčyt e samopodpisan, izvyn hranilišteto; parolata ne se pečata ot skripta.
- [x] `test/packaging.test.js` pokriva i fajlovete na APK-to; `npm test` minava.
- [x] `release/SHA256SUMS.txt` obhvašta pette paketa; APK-to e kačeno v izdanieto `v0.3.4` i kontrolnata suma na kačenija fajl syvpada.
- [x] README (matrica, papki, razdel za APK, „Kakvo ne e provereno“), `keyboard/README.md` (razdelyt za AnySoftKeyboard), `release/README.md`, `packaging/README.md`, `docs/ARCHITECTURE.md`, `docs/PROGRESS.md`.

## Beležki
- Strukturata e po oficialnite paketi v github.com/AnySoftKeyboard/AnySoftKeyboard (`addons/languages/bulgarian`, `addons/languages/english`, `addons/base`, `api/src/main/res/values/key_heights.xml`; dostyp 2026-12-05). Hranilišteto LanguagePack e objaveno za ostarälo i släto v osnovnoto.
- `defaultDictionaryLocale="bg-Latn"`: näma rečnik za AnySoftKeyboard; „bg“ bi zakačilo kirilskija rečnik na AnySoftKeyboard kym latinska podredba.
- `aapt2` na Debian (2.19) ne čete `android.jar` na android-36; v WSL skriptyt polzva `aapt2.exe` ot build-tools 36.0.0 na SDK na Windows s pytišta prez `wslpath -w`. V WSL sa instalirani `aapt`, `zipalign`, `apksigner` (i `default-jre` kato zavisimost).
- Pri pyrvoto sglobävane skriptyt otpečata parolata na klüča v komandnija red; popraveno (maskirane) i klüčyt e syzdaden nanovo, predi APK-to da byde publikuvano.
- Näma ekran (activity): oficialnite paketi imat privetstven ekran s Compose; tuk e izlišen. Ne e izprobvano na telefon ili emulator.

## Beležka za predavane
Systojanie: done. Proverka: `npm test`; v WSL `python3 packaging/build_apk.py` (podpis, manifest, resursi). Risk: neprovereno na ustrojstvo; preobrazuvatelät, šriftovete i podredbite ne sa promeneni.

## Pregled
Ne se iziskva zadylžitelen pregled: näma novo faktičesko tvyrdenie v razrabotkata; promänata e v opakovaneto i dokumentacijata.
