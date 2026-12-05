<!-- Генерирано копие на латиница (Bulgar Latin) от README.md; не редактирай на ръка: npm run build:lat -->

# Versii na Bulgar Latin

Izdanijata sa publikuvani i na https://github.com/HarkTu/bulgar-latin/releases.

| Fajl | Versija | Sydyržanie |
|---|---|---|
| `BulgarLatin-Setup-0.3.4.exe` | 0.3.4 (2026-10-12) | **Aktualna.** Sprämo 0.3.3: šriftovete sa versija 1.1 – hačekyt na `ď` veče se pobira vyv visočinata na šrifta i ne se podräzva v programi, koito režat po reda; pri nadgraždane instaliranite šriftove se podmenät (predi ostavaha starite). Pravopisnijat rečnik sledva praviloto za složnite dumi (`samoizjava`, `samoobjavä`, `poluizjam`; D-062). 12 šrifta + klaviaturna podredba za Windows (64 i 32 bita) + pravopisen rečnik (Hunspell; kopira se v `C:\ProgramData\BulgarLatin\hunspell\`, za upotrebata vž. `README.txt` tam). Azbukata e s 30 bukvi; я/ю spored pozicijata sa `ja`/`ju` i `ä`/`ü`. |
| `bulgar-latin_0.3.4_all.deb` | 0.3.4 (2026-12-05) | Debian/Ubuntu: 12 šrifta (`/usr/share/fonts/truetype/bulgar-latin/`), podredba XKB `bglatin` + opisanie v `/etc/xkb/rules/evdev.xml`, rečnik Hunspell `bg_Latn` (`/usr/share/hunspell/`), rykovodstvo v `/usr/share/doc/bulgar-latin/README.txt`. Registracija na podredbata v nastrojkite: `sudo sh /usr/share/bulgar-latin/register-xkb.sh`. Ne e izprobvan na mašina s Linux. |
| `bulgar-latin-0.3.4-1.noarch.rpm` | 0.3.4 (2026-12-05) | Fedora/openSUSE: syštoto sydyržanie; šriftovete v `/usr/share/fonts/bulgar-latin/`. Ne e izprobvan na mašina s Linux. |
| `BulgarLatin-0.3.4.dmg` | 0.3.4 (2026-12-05) | macOS: papki `Fonts`, `Keyboard Layouts`, `Spelling` i skript `install.command`, kojto gi kopira v `~/Library` (bez administratorska parola); rykovodstvo `README.txt` v obraza. Obrazyt e ISO 9660 s razširenijata na Apple, sgloben na Linux; ne e izprobvan na Mac. |
| `BulgarLatin-AnySoftKeyboard-0.3.4.apk` | 0.3.4 (2026-12-05) | Android: ezikov paket za AnySoftKeyboard (paket `com.anysoftkeyboard.languagepack.bulgarlatin`, versionCode 304) s podredbata „Bulgar Latin – BG Phonetic“; bez rečnik. Instalira se kato APK ot tozi iztočnik; posle AnySoftKeyboard → Languages → vklüčete podredbata. Samopodpisan klüč. Ne e izprobvan na ustrojstvo. |

Instalirane (Windows): startirajte fajla i dajte administratorsko potvyrždenie. Tyj kato paketyt ne e podpisan, SmartScreen
može da pokaže „Windows zaštiti vašija kompütyr“: „Poveče informacija → Izpylni vypreki tova“. Za celostta sravnete
sys `SHA256SUMS.txt`. Sled instaliraneto **izlezte ot profila si i vlezte otnovo**; klaviaturnata podredba se pokazva s imeto si v Nastrojki → Ezik → Bylgarski →
Klaviaturi i se izbira s Win+interval. Ako e instalirana vyrhu stara versija, novoto povedenie na klavišite
syšto se aktivira edva sled povtorno vlizane v profila.

Fajlovete na rečnika se razprostranävat s GNU GPL v2 (`COPYING` do instaliranija rečnik v `C:\ProgramData\BulgarLatin\hunspell\`; v hranilišteto: `data/bg_Latn/COPYING`); instaliraneto ne promenä nastrojkite na nikoja programa.

Premahvane: „Programi i komponenti“ → „Bulgar Latin (šriftove, klaviatura i rečnik)“ (pri anglijski interfejs na Windows: „Bulgar Latin (fonts, keyboard and dictionary)“). Klaviaturnata podredba i fajlovete na rečnika se premahvat;
šriftovete se ostavät na mästo po pravilo na Windows (šrift v upotreba ne može da se iztrie), pri želanie
se premahvat ot Nastrojki → Šriftove.

Izhoden fajl: `keyboard/installer/BulgarLatin.iss` (Inno Setup 6). Za povtorno generirane:

```
ISCC.exe keyboard\installer\BulgarLatin.iss
```
