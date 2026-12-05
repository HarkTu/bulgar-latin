# Клавиатурни подредби на Bulgar Latin: всички платформи

Единствен източник: `gen_layouts.py` (генерира всичко освен `.klc` за Windows и файла за HeliBoard, който е написан на ръка). Решения за разположението: D-025
(българска фонетична основа), D-027 (всички букви са директно на клавиш), D-028 (Android: редът на българската фонетична
подредба на Gboard, `ď` е 9-ият клавиш на 3-тия ред, `ì` само с продължително натискане на `i`), D-042 и D-043 (щ не е отделна буква, `št` се пише с два клавиша; азбуката е с 30 букви), D-046 (ü е съседно на š), D-047 и D-048 (честите знаци са с един клавиш или с Shift; скобите са горе вляво).

| Платформа | Файл | Състояние |
|---|---|---|
| Windows | `bulgar-latin-bgph.klc`, `dist/` (пакет на MSKLC), `../release/BulgarLatin-Setup-0.3.4.exe` | компилирана, инсталирана; проверени са записът в регистъра и файловете; проба с клавишите след D-048 не е записана |
| Linux (X11/Wayland, XKB) | `linux/xkb/bglatin` | генерирана; не е изпробвана на машина с Linux |
| macOS | `macos/Bulgar Latin - BG Phonetic.keylayout` | генерирана; не е изпробвана на Mac |
| Android: HeliBoard | `android/heliboard/bulgar-latin-bgph.txt` (написан на ръка; не се поражда от `gen_layouts.py`) | форматът е проверен по документацията на upstream; не е изпробвано на устройство |
| Android: FUTO Keyboard | `android/futo/bulgar-latin-bgph.yaml` | форматът е проверен по LayoutSpec.md; не е изпробвано на устройство |
| Android: FlorisBoard | `android/florisboard/bulgar-latin-bgph.flex` | структурата е същата като на вградената папка с разширения; полето `popup` и импортирането не са изпробвани на устройство |
| Android: AnySoftKeyboard | `android/anysoftkeyboard/bulgar_latin_bgph.xml`; APK в `release/BulgarLatin-AnySoftKeyboard-0.3.4.apk` | APK на езиковия пакет е сглобен (`packaging/build_apk.py`); не е изпробван на устройство |
| Android: Gboard, SwiftKey, Typewise | — | **невъзможно:** тези приложения не приемат файл с потребителска подредба |
| iOS / iPadOS | — | **невъзможно:** системата не приема персонализирана подредба; става само чрез пълно клавиатурно приложение от App Store |

Сензорна подредба (Android, три реда; няма клавиш за щ, `št` се пише с два клавиша):

```
ä v e r t y u i o p č
a s d f g h j k l š
z ö c ž b n m ü ď
```

Физическа клавиатура (Windows, Linux, macOS): основа Bulgarian Phonetic Traditional; `q`→ä, `w`→v, `x`→ö, `v`→ž, `[`→š, `]`→ü, `;`→ď, `'`→č. Често използваните знаци се пишат с един клавиш или с Shift (D-048): `,` `.` са на мястото си, `;` `:` са на същите клавиши с Shift, `?` е Shift+`/`; `'` `"` са на клавиша непосредствено вдясно от буквите (клавишът `\` при американски тип клавиатура, до `č` при европейски тип). `<` `>` са директно на допълнителния клавиш вляво от Z при европейски тип клавиатура, а на всяка клавиатура и с AltGr+`,` и AltGr+`.`; с AltGr допълнителният клавиш дава обратна наклонена черта и вертикална черта. Скобите са на клавиша вляво от 1: `[`, с Shift `]`, с AltGr `{`, с AltGr+Shift `}`. Грависът и `~` са с AltGr на клавиша за апостроф; `#` `^` `&` са AltGr+3/6/7; обратната наклонена черта е AltGr+`-`, вертикалната черта е AltGr+`=`; българските кавички `„` `“` са AltGr+Shift+`,` и `.`, късото тире `–` е AltGr+Shift+`-`; `ì` е AltGr+i. В macOS вместо AltGr се използва Option. `щ` не е отделна буква, `št` се пише с два клавиша.

При промяна на подредбата се изпълнява `python -I research/kbd_compare.py`: скриптът сравнява подредбата с извадката на Windows „Bulgarian (Phonetic Traditional)“ и обновява файла `research/kbd_compare.json`, който се чете от §14 на разработката; след това `npm run build:docs`.

## Linux (XKB)

1. Копирайте файла `linux/xkb/bglatin` като `/usr/share/X11/xkb/symbols/bglatin` (root).
2. За незабавна проба: `setxkbmap bglatin` (X11). За трайно използване и за Wayland/GNOME
   добавете под `<layoutList>` в `/usr/share/X11/xkb/rules/evdev.xml`:
   ```xml
   <layout><configItem><name>bglatin</name><shortDescription>bg</shortDescription>
   <description>Bulgarian (Bulgar Latin, phonetic)</description>
   <languageList><iso639Id>bul</iso639Id></languageList></configItem></layout>
   ```
   След това добавете „Bulgarian (Bulgar Latin, phonetic)“ от Настройки → Клавиатура → Входни източници.
3. AltGr е десният Alt (`level3(ralt_switch)`). Системна актуализация може да върне `evdev.xml` в изходно състояние;
   по-трайно е файлът да се постави в `/etc/xkb` или `~/.config/xkb` (libxkbcommon 1.0+).

## macOS

1. Копирайте файла `macos/Bulgar Latin - BG Phonetic.keylayout` в `~/Library/Keyboard Layouts/` (само
   за потребителя) или в `/Library/Keyboard Layouts/` (за всички потребители).
2. Излезте от профила си и влезте отново.
3. Системни настройки → Клавиатура → Входни източници → `+` → в списъка под „Други“ —
   „Bulgar Latin - BG Phonetic“.
4. Файлът е във формат на Ukelele; може да се отваря и редактира с Ukelele. Клавишът Option съответства
   на AltGr в Windows. Цифровият блок, стрелките и клавишите за придвижване са описани във файла; съкращенията с Command следват клавишите (Command + клавиш V поставя), както в Windows. При ISO (европейски) клавиатури macOS разменя кодовете на клавиша вляво от 1 и на клавиша вляво от Z, затова там двата клавиша са разменени спрямо Windows: `< >` е вляво от 1, а `[ ]` – вляво от Z. Подредбата не е изпробвана на Mac.

## Android: HeliBoard

Вж. раздела „Android (HeliBoard)“ в основния README: копирайте файла на телефона, Настройки → Езици и
подредби → език → Подредба `+` → добавяне на персонализирана подредба.

## Android: FUTO Keyboard

FUTO не импортира персонализирана подредба от файл; текстът се поставя в редактора в приложението:

1. FUTO Keyboard → Help & Feedback → докоснете 8 пъти кода на версията (отваря се Developer Settings).
2. Developer Settings → Custom layouts → Create new layout.
3. Поставете съдържанието на `android/futo/bulgar-latin-bgph.yaml`, изпробвайте го в прегледа отдолу, Save.
4. В текстово поле натиснете продължително клавиша за интервал и изберете „Bulgar Latin“ от списъка с езици.

Източник: docs.keyboard.futo.tech/settings/customlayouts и futo-keyboard-layouts/LayoutSpec.md
(достъп 2026-10-10).

## Android: FlorisBoard

`android/florisboard/bulgar-latin-bgph.flex` е пакет с разширение за FlorisBoard (zip: `extension.json`
+ `layouts/characters/bulgar_latin_bgph.json`; структурата е същата като на вграденото разширение
`org.florisboard.layouts` на FlorisBoard). Инсталиране: копирайте файла на телефона; FlorisBoard
Настройки → Разширения (Extensions) → импортиране; след това Настройки → Езици и подредби → добавяне на подтип →
език български, подредба на знаците „Bulgar Latin (BG Phonetic)“. Продължителното натискане за `ì` върху клавиша `i`
е зададено с полето `popup`; според версията на FlorisBoard може да не се поддържа — тогава отпада само
тази функция. Отвореният JSON се пази отделно и в неархивиран вид в `android/florisboard/`.

## Android: AnySoftKeyboard

AnySoftKeyboard приема персонализирана подредба само като отделно приложение „езиков пакет“ (APK). Файлът с подредбата
е `android/anysoftkeyboard/bulgar_latin_bgph.xml`, а APK-то на езиковия пакет е `release/BulgarLatin-AnySoftKeyboard-0.3.4.apk`
(пакет `com.anysoftkeyboard.languagepack.bulgarlatin`). То повтаря структурата на официалните пакети в хранилището на
AnySoftKeyboard (`addons/languages/*/pack`: приемник с действието `com.menny.android.anysoftkeyboard.KEYBOARD` и
описание на подредбите в `res/xml/*_keyboards.xml` с постоянен GUID), но се сглобява без Gradle:
`python3 packaging/build_apk.py` (aapt2, javac, d8, zipalign, apksigner; изходните файлове са в `packaging/apk/`).
Инсталиране: разрешете инсталирането от този източник, отворете APK-то на телефона, после AnySoftKeyboard → Languages →
включете „Bulgar Latin – BG Phonetic“. Пакетът е подписан със самоподписан ключ и не е в Play Store; речник за
AnySoftKeyboard няма. Не е изпробван на устройство. Източник за структурата: github.com/AnySoftKeyboard/AnySoftKeyboard,
`addons/languages/bulgarian` и `addons/languages/english` (достъп 2026-12-05).

## Защо няма Gboard, SwiftKey, Typewise и iOS

Gboard и SwiftKey предлагат само готови езикови подредби и не приемат файл с потребителска клавишна подредба;
Typewise използва фиксирана шестоъгълна подредба. iOS и iPadOS не позволяват добавяне на подредба към системната клавиатура;
единственият път е да се разработи пълно клавиатурно разширение, публикувано в App Store. Затова за тези платформи
не може да се създаде пакет; препоръчителният път за потребителите на тези приложения в Android е да преминат към
HeliBoard, FUTO или FlorisBoard, които са с отворен код.
