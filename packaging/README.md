# Пакети за Linux и macOS

Папката съдържа генератора и придружаващите файлове на пакетите за Linux (deb, rpm) и macOS (dmg). Пакетът за Windows е отделно: `keyboard/installer/BulgarLatin.iss` (Inno Setup).

| Файл | Съдържание |
|---|---|
| `build_packages.py` | Сглобява трите пакета в `release/` от готовите файлове на хранилището (`fonts/`, `keyboard/linux/xkb/bglatin`, `keyboard/macos/*.keylayout`, `data/bg_Latn/hunspell/`) |
| `README-linux.txt` | Ръководството, което влиза в deb и rpm (`/usr/share/doc/bulgar-latin/README.txt`) |
| `register-xkb.sh` | Вписва подредбата в системния регистър на XKB (`/usr/share/bulgar-latin/register-xkb.sh`; пуска се от потребителя с `sudo`) |
| `README-macos.txt`, `install-macos.command` | Ръководството и скриптът за инсталиране в образа за macOS |

## Сглобяване

На Linux (или в WSL), от корена на хранилището:

```
python3 packaging/build_packages.py
```

Нужни програми: `dpkg-deb`, `fakeroot`, `rpmbuild`, `genisoimage` (Debian/Ubuntu: `apt install dpkg fakeroot rpm genisoimage`). Версията се чете от `package.json`. Изход:

| Файл | Съдържание и пътища |
|---|---|
| `release/bulgar-latin_<версия>_all.deb` | шрифтове `/usr/share/fonts/truetype/bulgar-latin/`, подредба `/usr/share/X11/xkb/symbols/bglatin` + `/etc/xkb/rules/evdev.xml`, речник `/usr/share/hunspell/bg_Latn.*`, документация `/usr/share/doc/bulgar-latin/` |
| `release/bulgar-latin-<версия>-1.noarch.rpm` | същото; шрифтовете в `/usr/share/fonts/bulgar-latin/` |
| `release/BulgarLatin-<версия>.dmg` | папки `Fonts`, `Keyboard Layouts`, `Spelling`, `install.command`, `README.txt` |

Образът за macOS е ISO 9660 с Rock Ridge и разширенията на Apple (`genisoimage -r -apple`), не UDIF: macOS монтира такива образи, но това не е изпробвано на Mac. Текстовите файлове в пакетите се записват с край на реда LF, независимо от работното дърво.

## Какво правят и какво не правят пакетите

- Шрифтовете се инсталират за цялата система; `fc-cache` се обновява след инсталиране и премахване.
- Подредбата XKB се инсталира като файл; системният регистър (`/usr/share/X11/xkb/rules/evdev.xml`) **не** се променя от пакета, защото принадлежи на `xkeyboard-config`. Потребителят пуска `register-xkb.sh` веднъж (и пак след актуализация на `xkeyboard-config`). За libxkbcommon 1.0+ описанието в `/etc/xkb/rules/evdev.xml` е достатъчно.
- Речникът се копира в стандартната папка на Hunspell; настройки на програми не се променят.
- За macOS скриптът копира в `~/Library` на текущия потребител, без администраторска парола.

## Проверка

`build_packages.py` проверява по списъка на файловете на всеки пакет, че 12-те шрифта, подредбата и речникът са вътре. Пакетите **не са изпробвани на машина с Linux или Mac** – това е в списъка на непровереното в README на хранилището.
