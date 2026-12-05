<!-- Генерирано копие на латиница (Bulgar Latin) от README.md; не редактирай на ръка: npm run build:lat -->

# Paketi za Linux i macOS

Papkata sydyrža generatora i pridružavaštite fajlove na paketite za Linux (deb, rpm) i macOS (dmg). Paketyt za Windows e otdelno: `keyboard/installer/BulgarLatin.iss` (Inno Setup).

| Fajl | Sydyržanie |
|---|---|
| `build_packages.py` | Sglobäva trite paketa v `release/` ot gotovite fajlove na hranilišteto (`fonts/`, `keyboard/linux/xkb/bglatin`, `keyboard/macos/*.keylayout`, `data/bg_Latn/hunspell/`) |
| `README-linux.txt` | Rykovodstvoto, koeto vliza v deb i rpm (`/usr/share/doc/bulgar-latin/README.txt`) |
| `register-xkb.sh` | Vpisva podredbata v sistemnija registyr na XKB (`/usr/share/bulgar-latin/register-xkb.sh`; puska se ot potrebitelä s `sudo`) |
| `README-macos.txt`, `install-macos.command` | Rykovodstvoto i skriptyt za instalirane v obraza za macOS |
| `build_apk.py`, `apk/` | Generatoryt na APK-to na ezikovija paket za AnySoftKeyboard i izhodnite mu fajlove: `AndroidManifest.xml`, `res/` (opisanie na podredbite s postojanen GUID, nizove, visočini na klavišite, ikoni), `src/` (priemnikyt), `gen_icons.py` (ikonite; generirani fajlove) |

## Sglobävane

Na Linux (ili v WSL), ot korena na hranilišteto:

```
python3 packaging/build_packages.py
```

Nužni programi: `dpkg-deb`, `fakeroot`, `rpmbuild`, `genisoimage` (Debian/Ubuntu: `apt install dpkg fakeroot rpm genisoimage`). Versijata se čete ot `package.json`. Izhod:

| Fajl | Sydyržanie i pytišta |
|---|---|
| `release/bulgar-latin_<версия>_all.deb` | šriftove `/usr/share/fonts/truetype/bulgar-latin/`, podredba `/usr/share/X11/xkb/symbols/bglatin` + `/etc/xkb/rules/evdev.xml`, rečnik `/usr/share/hunspell/bg_Latn.*`, dokumentacija `/usr/share/doc/bulgar-latin/` |
| `release/bulgar-latin-<версия>-1.noarch.rpm` | syštoto; šriftovete v `/usr/share/fonts/bulgar-latin/` |
| `release/BulgarLatin-<версия>.dmg` | papki `Fonts`, `Keyboard Layouts`, `Spelling`, `install.command`, `README.txt` |

Obrazyt za macOS e ISO 9660 s Rock Ridge i razširenijata na Apple (`genisoimage -r -apple`), ne UDIF: macOS montira takiva obrazi, no tova ne e izprobvano na Mac. Tekstovite fajlove v paketite se zapisvat s kraj na reda LF, nezavisimo ot rabotnoto dyrvo.

## Kakvo pravät i kakvo ne pravät paketite

- Šriftovete se instalirat za cälata sistema; `fc-cache` se obnoväva sled instalirane i premahvane.
- Podredbata XKB se instalira kato fajl; sistemnijat registyr (`/usr/share/X11/xkb/rules/evdev.xml`) **ne** se promenä ot paketa, zaštoto prinadleži na `xkeyboard-config`. Potrebitelät puska `register-xkb.sh` vednyž (i pak sled aktualizacija na `xkeyboard-config`). Za libxkbcommon 1.0+ opisanieto v `/etc/xkb/rules/evdev.xml` e dostatyčno.
- Rečnikyt se kopira v standartnata papka na Hunspell; nastrojki na programi ne se promenät.
- Za macOS skriptyt kopira v `~/Library` na tekuštija potrebitel, bez administratorska parola.

## APK za AnySoftKeyboard

```
python3 packaging/build_apk.py
```

Nužni programi: `aapt2`, `zipalign`, `apksigner`, `javac`, `java`, `keytool` (Debian/Ubuntu: `apt install aapt zipalign apksigner default-jdk-headless`) i ot Android SDK: `platforms/android-*/android.jar` i `build-tools/*/lib/d8.jar` (`ANDROID_SDK_ROOT`, ili SDK na Windows pod `/mnt/c/Users/*/AppData/Local/Android/Sdk` v WSL; togava se polzva `aapt2.exe` ot build-tools, zaštoto `aapt2` na Debian ne čete `android.jar` na novite platformi). Bez Gradle i Android Studio. Izhod: `release/BulgarLatin-AnySoftKeyboard-<версия>.apk`; versionName e versijata ot `package.json`, versionCode = major·10000 + minor·100 + patch.

Podredbata se vzema ot `keyboard/android/anysoftkeyboard/bulgar_latin_bgph.xml` (generirana ot `keyboard/gen_layouts.py`). Ikonite se generirat s `python packaging/apk/gen_icons.py` (pillow, šrift Bulgar Latin Bold) i sa v hranilišteto.

Klüčyt za podpisvane e samopodpisan i **ne e v hranilišteto**: `~/.config/bulgar-latin/apk-signing.jks` (parolata e v `apk-signing.pass` do nego, prava 600); syzdava se pri pyrvoto sglobävane. Sledvaštite versii träbva da se podpisvat sys syštija klüč, inače Android otkazva nadgraždane – klüčyt se pazi i se arhivira otdelno. Skriptyt proveräva podpisa (`apksigner verify`), manifesta (priemnikyt s dejstvieto `KEYBOARD` i meta-dannite `keyboards`) i tablicata na resursite.

## Proverka

`build_packages.py` proveräva po spisyka na fajlovete na vseki paket, če 12-te šrifta, podredbata i rečnikyt sa vytre. `build_apk.py` proveräva podpisa, manifesta i resursite na APK-to. Paketite **ne sa izprobvani na mašina s Linux ili Mac, nito APK-to na telefon** – tova e v spisyka na neproverenoto v README na hranilišteto.
