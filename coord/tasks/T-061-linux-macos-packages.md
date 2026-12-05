---
id: T-061
title: Пакети за Linux (deb, rpm) и macOS (dmg)
status: done
owner: claude
suggested: потребител
files: [packaging/, release/, test/packaging.test.js, README.md, release/README.md, docs/ARCHITECTURE.md, docs/PROGRESS.md, .gitattributes]
created: 2026-12-05
updated: 2026-12-05
---
## Цел
Решение на потребителя D-068 (2026-12-05, думи (превод от турски): „добави в изданието инсталационни пакети dmg, deb и rpm“). Изданието 0.3.4 получава пакети за Linux и macOS със същото съдържание като пакета за Windows: 12-те шрифта, клавиатурната подредба и речника за Hunspell.

## Критерии за приемане
- [x] `packaging/build_packages.py` сглобява deb, rpm и dmg в `release/` от готовите файлове на хранилището; версията е от `package.json`.
- [x] Съдържание, проверено по списъка на файловете на всеки пакет: 12 TTF, `bglatin` (deb, rpm) / `.keylayout` (dmg), `bg_Latn.dic` и `bg_Latn.aff`.
- [x] Файлът `bglatin` от пакета се компилира с `xkbcomp` (keymap `pc+bglatin+inet(evdev)+level3(ralt_switch)`, изход 0, името на групата е „Bulgarian (Bulgar Latin, phonetic)“).
- [x] `register-xkb.sh` вписва и премахва подредбата в примерни `evdev.xml`/`evdev.lst`, двата файла остават валиден XML/текст; повторното пускане не дублира записа.
- [x] `install.command`, изпълнен с `bash` и временен `HOME`, копира 12 шрифта, `.keylayout` и двата файла на речника; текстовите файлове в образа са без CR.
- [x] `test/packaging.test.js` (LF, shebang, входни файлове, версия); `npm test` минава.
- [x] `release/SHA256SUMS.txt` обхваща четирите пакета; пакетите са качени в изданието `v0.3.4` на GitHub и контролните суми на качените файлове съвпадат.
- [x] README (папки, матрица на поддръжката, раздел за пакетите, „Какво не е проверено“), `release/README.md`, `docs/ARCHITECTURE.md`, `docs/PROGRESS.md`.

## Бележки
- Образът за macOS е ISO 9660 с Rock Ridge и разширенията на Apple (`genisoimage -r -apple`), не UDIF: macOS монтира такива образи, но това не е изпробвано на Mac. Текстовете в пакетите казват изрично какво не е проверено.
- Пакетите не променят `/usr/share/X11/xkb/rules/evdev.xml` (файл на `xkeyboard-config`); за libxkbcommon 1.0+ е добавен `/etc/xkb/rules/evdev.xml`, а за настройките на средите – скриптът `register-xkb.sh`, който потребителят пуска със `sudo`.
- В WSL (Ubuntu 24.04) са инсталирани пакетите `rpm` и `genisoimage` за сглобяването; `dpkg-deb` и `fakeroot` ги имаше.
- Полето Maintainer в deb няма адрес на електронна поща (само име и адрес на хранилището); `lintian` не е пускан (не е инсталиран).

## Бележка за предаване
Състояние: done. Проверка: `npm test`; в WSL `python3 packaging/build_packages.py` и списъците по-горе. Риск: пакетите са непроверени на истинска машина; преобразувателят, шрифтовете и подредбите не са променени.

## Преглед
Не се изисква задължителен преглед: няма ново фактическо твърдение в разработката; промяната е в опаковането и документацията.
