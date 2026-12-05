# Пакети за Linux и macOS

Папката съдържа генератора и придружаващите файлове на пакетите за Linux (deb, rpm) и macOS (dmg). Пакетът за Windows е отделно: `keyboard/installer/BulgarLatin.iss` (Inno Setup).

| Файл | Съдържание |
|---|---|
| `build_packages.py` | Сглобява трите пакета в `release/` от готовите файлове на хранилището (`fonts/`, `keyboard/linux/xkb/bglatin`, `keyboard/macos/*.keylayout`, `data/bg_Latn/hunspell/`) |
| `README-linux.txt` | Ръководството, което влиза в deb и rpm (`/usr/share/doc/bulgar-latin/README.txt`) |
| `register-xkb.sh` | Вписва подредбата в системния регистър на XKB (`/usr/share/bulgar-latin/register-xkb.sh`; пуска се от потребителя с `sudo`) |
| `README-macos.txt`, `install-macos.command` | Ръководството и скриптът за инсталиране в образа за macOS |
| `build_apk.py`, `apk/` | Генераторът на APK-то на езиковия пакет за AnySoftKeyboard и изходните му файлове: `AndroidManifest.xml`, `res/` (описание на подредбите с постоянен GUID, низове, височини на клавишите, икони), `src/` (приемникът), `gen_icons.py` (иконите; генерирани файлове) |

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

## APK за AnySoftKeyboard

```
python3 packaging/build_apk.py
```

Нужни програми: `aapt2`, `zipalign`, `apksigner`, `javac`, `java`, `keytool` (Debian/Ubuntu: `apt install aapt zipalign apksigner default-jdk-headless`) и от Android SDK: `platforms/android-*/android.jar` и `build-tools/*/lib/d8.jar` (`ANDROID_SDK_ROOT`, или SDK на Windows под `/mnt/c/Users/*/AppData/Local/Android/Sdk` в WSL; тогава се ползва `aapt2.exe` от build-tools, защото `aapt2` на Debian не чете `android.jar` на новите платформи). Без Gradle и Android Studio. Изход: `release/BulgarLatin-AnySoftKeyboard-<версия>.apk`; versionName е версията от `package.json`, versionCode = major·10000 + minor·100 + patch.

Подредбата се взема от `keyboard/android/anysoftkeyboard/bulgar_latin_bgph.xml` (генерирана от `keyboard/gen_layouts.py`). Иконите се генерират с `python packaging/apk/gen_icons.py` (pillow, шрифт Bulgar Latin Bold) и са в хранилището.

Ключът за подписване е самоподписан и **не е в хранилището**: `~/.config/bulgar-latin/apk-signing.jks` (паролата е в `apk-signing.pass` до него, права 600); създава се при първото сглобяване. Следващите версии трябва да се подписват със същия ключ, иначе Android отказва надграждане – ключът се пази и се архивира отделно. Скриптът проверява подписа (`apksigner verify`), манифеста (приемникът с действието `KEYBOARD` и мета-данните `keyboards`) и таблицата на ресурсите.

## Проверка

`build_packages.py` проверява по списъка на файловете на всеки пакет, че 12-те шрифта, подредбата и речникът са вътре. `build_apk.py` проверява подписа, манифеста и ресурсите на APK-то. Пакетите **не са изпробвани на машина с Linux или Mac, нито APK-то на телефон** – това е в списъка на непровереното в README на хранилището.
