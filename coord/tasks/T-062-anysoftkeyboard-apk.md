---
id: T-062
title: APK на езиковия пакет за AnySoftKeyboard
status: done
owner: claude
suggested: потребител
files: [packaging/apk/, packaging/build_apk.py, release/, test/packaging.test.js, README.md, keyboard/README.md, release/README.md, packaging/README.md, docs/ARCHITECTURE.md, docs/PROGRESS.md]
created: 2026-12-05
updated: 2026-12-05
---
## Цел
Решение на потребителя D-069 (2026-12-05, думи (превод от турски): „добави и apk“). Подредбата за AnySoftKeyboard (`keyboard/android/anysoftkeyboard/bulgar_latin_bgph.xml`) досега беше само XML; сега е и инсталируем езиков пакет (APK) в изданието 0.3.4.

## Критерии за приемане
- [x] `packaging/build_apk.py` сглобява `release/BulgarLatin-AnySoftKeyboard-0.3.4.apk` без Gradle: aapt2 (compile, link), javac + d8 (приемникът), zipalign, apksigner; версията е от `package.json` (0.3.4, versionCode 304).
- [x] Манифестът обявява приемника с действието `com.menny.android.anysoftkeyboard.KEYBOARD` и мета-данните `com.menny.android.anysoftkeyboard.keyboards` → `@xml/bulgarlatin_keyboards`; `<queries>` за пакета на AnySoftKeyboard (по `addons/base/apk` на AnySoftKeyboard).
- [x] Таблицата на ресурсите съдържа `xml/bulgarlatin_keyboards`, `xml/bulgar_latin_bgph`, низовете, `integer/key_normal_height` (стойностите по `api/src/main/res/values/key_heights.xml` на AnySoftKeyboard), иконата за лентата и иконата на приложението.
- [x] `apksigner verify` минава; ключът е самоподписан, извън хранилището; паролата не се печата от скрипта.
- [x] `test/packaging.test.js` покрива и файловете на APK-то; `npm test` минава.
- [x] `release/SHA256SUMS.txt` обхваща петте пакета; APK-то е качено в изданието `v0.3.4` и контролната сума на качения файл съвпада.
- [x] README (матрица, папки, раздел за APK, „Какво не е проверено“), `keyboard/README.md` (разделът за AnySoftKeyboard), `release/README.md`, `packaging/README.md`, `docs/ARCHITECTURE.md`, `docs/PROGRESS.md`.

## Бележки
- Структурата е по официалните пакети в github.com/AnySoftKeyboard/AnySoftKeyboard (`addons/languages/bulgarian`, `addons/languages/english`, `addons/base`, `api/src/main/res/values/key_heights.xml`; достъп 2026-12-05). Хранилището LanguagePack е обявено за остаряло и слято в основното.
- `defaultDictionaryLocale="bg-Latn"`: няма речник за AnySoftKeyboard; „bg“ би закачило кирилския речник на AnySoftKeyboard към латинска подредба.
- `aapt2` на Debian (2.19) не чете `android.jar` на android-36; в WSL скриптът ползва `aapt2.exe` от build-tools 36.0.0 на SDK на Windows с пътища през `wslpath -w`. В WSL са инсталирани `aapt`, `zipalign`, `apksigner` (и `default-jre` като зависимост).
- При първото сглобяване скриптът отпечата паролата на ключа в командния ред; поправено (маскиране) и ключът е създаден наново, преди APK-то да бъде публикувано.
- Няма екран (activity): официалните пакети имат приветствен екран с Compose; тук е излишен. Не е изпробвано на телефон или емулатор.

## Бележка за предаване
Състояние: done. Проверка: `npm test`; в WSL `python3 packaging/build_apk.py` (подпис, манифест, ресурси). Риск: непроверено на устройство; преобразувателят, шрифтовете и подредбите не са променени.

## Преглед
Не се изисква задължителен преглед: няма ново фактическо твърдение в разработката; промяната е в опаковането и документацията.
