<!-- Генерирано копие на латиница (Bulgar Latin) от README.md; не редактирай на ръка: npm run build:lat -->

# Klaviaturni podredbi na Bulgar Latin: vsički platformi

Edinstven iztočnik: `gen_layouts.py` (generira vsičko osven `.klc` za Windows i fajla za HeliBoard, kojto e napisan na ryka). Rešenija za razpoloženieto: D-025
(bylgarska fonetična osnova), D-027 (vsički bukvi sa direktno na klaviš), D-028 (Android: redyt na bylgarskata fonetična
podredba na Gboard, `ď` e 9-ijat klaviš na 3-tija red, `ì` samo s prodylžitelno natiskane na `i`), D-042 i D-043 (щ ne e otdelna bukva, `št` se piše s dva klaviša; azbukata e s 30 bukvi), D-046 (ü e sysedno na š), D-047 i D-048 (čestite znaci sa s edin klaviš ili s Shift; skobite sa gore vlävo).

| Platforma | Fajl | Systojanie |
|---|---|---|
| Windows | `bulgar-latin-bgph.klc`, `dist/` (paket na MSKLC), `../release/BulgarLatin-Setup-0.3.4.exe` | kompilirana, instalirana; provereni sa zapisyt v registyra i fajlovete; proba s klavišite sled D-048 ne e zapisana |
| Linux (X11/Wayland, XKB) | `linux/xkb/bglatin` | generirana; ne e izprobvana na mašina s Linux |
| macOS | `macos/Bulgar Latin - BG Phonetic.keylayout` | generirana; ne e izprobvana na Mac |
| Android: HeliBoard | `android/heliboard/bulgar-latin-bgph.txt` (napisan na ryka; ne se poražda ot `gen_layouts.py`) | formatyt e proveren po dokumentacijata na upstream; ne e izprobvano na ustrojstvo |
| Android: FUTO Keyboard | `android/futo/bulgar-latin-bgph.yaml` | formatyt e proveren po LayoutSpec.md; ne e izprobvano na ustrojstvo |
| Android: FlorisBoard | `android/florisboard/bulgar-latin-bgph.flex` | strukturata e syštata kato na vgradenata papka s razširenija; poleto `popup` i importiraneto ne sa izprobvani na ustrojstvo |
| Android: AnySoftKeyboard | `android/anysoftkeyboard/bulgar_latin_bgph.xml`; APK v `release/BulgarLatin-AnySoftKeyboard-0.3.4.apk` | APK na ezikovija paket e sgloben (`packaging/build_apk.py`); ne e izprobvan na ustrojstvo |
| Android: Gboard, SwiftKey, Typewise | — | **nevyzmožno:** tezi priloženija ne priemat fajl s potrebitelska podredba |
| iOS / iPadOS | — | **nevyzmožno:** sistemata ne priema personalizirana podredba; stava samo črez pylno klaviaturno priloženie ot App Store |

Senzorna podredba (Android, tri reda; näma klaviš za щ, `št` se piše s dva klaviša):

```
ä v e r t y u i o p č
a s d f g h j k l š
z ö c ž b n m ü ď
```

Fizičeska klaviatura (Windows, Linux, macOS): osnova Bulgarian Phonetic Traditional; `q`→ä, `w`→v, `x`→ö, `v`→ž, `[`→š, `]`→ü, `;`→ď, `'`→č. Često izpolzvanite znaci se pišat s edin klaviš ili s Shift (D-048): `,` `.` sa na mästoto si, `;` `:` sa na syštite klaviši s Shift, `?` e Shift+`/`; `'` `"` sa na klaviša neposredstveno vdäsno ot bukvite (klavišyt `\` pri amerikanski tip klaviatura, do `č` pri evropejski tip). `<` `>` sa direktno na dopylnitelnija klaviš vlävo ot Z pri evropejski tip klaviatura, a na vsäka klaviatura i s AltGr+`,` i AltGr+`.`; s AltGr dopylnitelnijat klaviš dava obratna naklonena čerta i vertikalna čerta. Skobite sa na klaviša vlävo ot 1: `[`, s Shift `]`, s AltGr `{`, s AltGr+Shift `}`. Gravisyt i `~` sa s AltGr na klaviša za apostrof; `#` `^` `&` sa AltGr+3/6/7; obratnata naklonena čerta e AltGr+`-`, vertikalnata čerta e AltGr+`=`; bylgarskite kavički `„` `“` sa AltGr+Shift+`,` i `.`, kysoto tire `–` e AltGr+Shift+`-`; `ì` e AltGr+i. V macOS vmesto AltGr se izpolzva Option. `щ` ne e otdelna bukva, `št` se piše s dva klaviša.

Pri promäna na podredbata se izpylnäva `python -I research/kbd_compare.py`: skriptyt sravnäva podredbata s izvadkata na Windows „Bulgarian (Phonetic Traditional)“ i obnoväva fajla `research/kbd_compare.json`, kojto se čete ot §14 na razrabotkata; sled tova `npm run build:docs`.

## Linux (XKB)

1. Kopirajte fajla `linux/xkb/bglatin` kato `/usr/share/X11/xkb/symbols/bglatin` (root).
2. Za nezabavna proba: `setxkbmap bglatin` (X11). Za trajno izpolzvane i za Wayland/GNOME
   dobavete pod `<layoutList>` v `/usr/share/X11/xkb/rules/evdev.xml`:
   ```xml
   <layout><configItem><name>bglatin</name><shortDescription>bg</shortDescription>
   <description>Bulgarian (Bulgar Latin, phonetic)</description>
   <languageList><iso639Id>bul</iso639Id></languageList></configItem></layout>
   ```
   Sled tova dobavete „Bulgarian (Bulgar Latin, phonetic)“ ot Nastrojki → Klaviatura → Vhodni iztočnici.
3. AltGr e desnijat Alt (`level3(ralt_switch)`). Sistemna aktualizacija može da vyrne `evdev.xml` v izhodno systojanie;
   po-trajno e fajlyt da se postavi v `/etc/xkb` ili `~/.config/xkb` (libxkbcommon 1.0+).

## macOS

1. Kopirajte fajla `macos/Bulgar Latin - BG Phonetic.keylayout` v `~/Library/Keyboard Layouts/` (samo
   za potrebitelä) ili v `/Library/Keyboard Layouts/` (za vsički potrebiteli).
2. Izlezte ot profila si i vlezte otnovo.
3. Sistemni nastrojki → Klaviatura → Vhodni iztočnici → `+` → v spisyka pod „Drugi“ —
   „Bulgar Latin - BG Phonetic“.
4. Fajlyt e vyv format na Ukelele; može da se otvarä i redaktira s Ukelele. Klavišyt Option syotvetstva
   na AltGr v Windows. Cifrovijat blok, strelkite i klavišite za pridvižvane sa opisani vyv fajla; sykraštenijata s Command sledvat klavišite (Command + klaviš V postavä), kakto v Windows. Pri ISO (evropejski) klaviaturi macOS razmenä kodovete na klaviša vlävo ot 1 i na klaviša vlävo ot Z, zatova tam dvata klaviša sa razmeneni sprämo Windows: `< >` e vlävo ot 1, a `[ ]` – vlävo ot Z. Podredbata ne e izprobvana na Mac.

## Android: HeliBoard

Vž. razdela „Android (HeliBoard)“ v osnovnija README: kopirajte fajla na telefona, Nastrojki → Ezici i
podredbi → ezik → Podredba `+` → dobaväne na personalizirana podredba.

## Android: FUTO Keyboard

FUTO ne importira personalizirana podredba ot fajl; tekstyt se postavä v redaktora v priloženieto:

1. FUTO Keyboard → Help & Feedback → dokosnete 8 pyti koda na versijata (otvarä se Developer Settings).
2. Developer Settings → Custom layouts → Create new layout.
3. Postavete sydyržanieto na `android/futo/bulgar-latin-bgph.yaml`, izprobvajte go v pregleda otdolu, Save.
4. V tekstovo pole natisnete prodylžitelno klaviša za interval i izberete „Bulgar Latin“ ot spisyka s ezici.

Iztočnik: docs.keyboard.futo.tech/settings/customlayouts i futo-keyboard-layouts/LayoutSpec.md
(dostyp 2026-10-10).

## Android: FlorisBoard

`android/florisboard/bulgar-latin-bgph.flex` e paket s razširenie za FlorisBoard (zip: `extension.json`
+ `layouts/characters/bulgar_latin_bgph.json`; strukturata e syštata kato na vgradenoto razširenie
`org.florisboard.layouts` na FlorisBoard). Instalirane: kopirajte fajla na telefona; FlorisBoard
Nastrojki → Razširenija (Extensions) → importirane; sled tova Nastrojki → Ezici i podredbi → dobaväne na podtip →
ezik bylgarski, podredba na znacite „Bulgar Latin (BG Phonetic)“. Prodylžitelnoto natiskane za `ì` vyrhu klaviša `i`
e zadadeno s poleto `popup`; spored versijata na FlorisBoard može da ne se poddyrža — togava otpada samo
tazi funkcija. Otvorenijat JSON se pazi otdelno i v nearhiviran vid v `android/florisboard/`.

## Android: AnySoftKeyboard

AnySoftKeyboard priema personalizirana podredba samo kato otdelno priloženie „ezikov paket“ (APK). Fajlyt s podredbata
e `android/anysoftkeyboard/bulgar_latin_bgph.xml`, a APK-to na ezikovija paket e `release/BulgarLatin-AnySoftKeyboard-0.3.4.apk`
(paket `com.anysoftkeyboard.languagepack.bulgarlatin`). To povtarä strukturata na oficialnite paketi v hranilišteto na
AnySoftKeyboard (`addons/languages/*/pack`: priemnik s dejstvieto `com.menny.android.anysoftkeyboard.KEYBOARD` i
opisanie na podredbite v `res/xml/*_keyboards.xml` s postojanen GUID), no se sglobäva bez Gradle:
`python3 packaging/build_apk.py` (aapt2, javac, d8, zipalign, apksigner; izhodnite fajlove sa v `packaging/apk/`).
Instalirane: razrešete instaliraneto ot tozi iztočnik, otvorete APK-to na telefona, posle AnySoftKeyboard → Languages →
vklüčete „Bulgar Latin – BG Phonetic“. Paketyt e podpisan sys samopodpisan klüč i ne e v Play Store; rečnik za
AnySoftKeyboard näma. Ne e izprobvan na ustrojstvo. Iztočnik za strukturata: github.com/AnySoftKeyboard/AnySoftKeyboard,
`addons/languages/bulgarian` i `addons/languages/english` (dostyp 2026-12-05).

## Zašto näma Gboard, SwiftKey, Typewise i iOS

Gboard i SwiftKey predlagat samo gotovi ezikovi podredbi i ne priemat fajl s potrebitelska klavišna podredba;
Typewise izpolzva fiksirana šestoygylna podredba. iOS i iPadOS ne pozvolävat dobaväne na podredba kym sistemnata klaviatura;
edinstvenijat pyt e da se razraboti pylno klaviaturno razširenie, publikuvano v App Store. Zatova za tezi platformi
ne može da se syzdade paket; preporyčitelnijat pyt za potrebitelite na tezi priloženija v Android e da preminat kym
HeliBoard, FUTO ili FlorisBoard, koito sa s otvoren kod.
