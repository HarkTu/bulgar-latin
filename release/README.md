# Версии на Bulgar Latin

Изданията са публикувани и на https://github.com/HarkTu/bulgar-latin/releases.

| Файл | Версия | Съдържание |
|---|---|---|
| `BulgarLatin-Setup-0.3.4.exe` | 0.3.4 (2026-10-12) | **Актуална.** Спрямо 0.3.3: шрифтовете са версия 1.1 – хачекът на `ď` вече се побира във височината на шрифта и не се подрязва в програми, които режат по реда; при надграждане инсталираните шрифтове се подменят (преди оставаха старите). Правописният речник следва правилото за сложните думи (`samoizjava`, `samoobjavä`, `poluizjam`; D-062). 12 шрифта + клавиатурна подредба за Windows (64 и 32 бита) + правописен речник (Hunspell; копира се в `C:\ProgramData\BulgarLatin\hunspell\`, за употребата вж. `README.txt` там). Азбуката е с 30 букви; я/ю според позицията са `ja`/`ju` и `ä`/`ü`. |
| `bulgar-latin_0.3.4_all.deb` | 0.3.4 (2026-12-05) | Debian/Ubuntu: 12 шрифта (`/usr/share/fonts/truetype/bulgar-latin/`), подредба XKB `bglatin` + описание в `/etc/xkb/rules/evdev.xml`, речник Hunspell `bg_Latn` (`/usr/share/hunspell/`), ръководство в `/usr/share/doc/bulgar-latin/README.txt`. Регистрация на подредбата в настройките: `sudo sh /usr/share/bulgar-latin/register-xkb.sh`. Не е изпробван на машина с Linux. |
| `bulgar-latin-0.3.4-1.noarch.rpm` | 0.3.4 (2026-12-05) | Fedora/openSUSE: същото съдържание; шрифтовете в `/usr/share/fonts/bulgar-latin/`. Не е изпробван на машина с Linux. |
| `BulgarLatin-0.3.4.dmg` | 0.3.4 (2026-12-05) | macOS: папки `Fonts`, `Keyboard Layouts`, `Spelling` и скрипт `install.command`, който ги копира в `~/Library` (без администраторска парола); ръководство `README.txt` в образа. Образът е ISO 9660 с разширенията на Apple, сглобен на Linux; не е изпробван на Mac. |
| `BulgarLatin-AnySoftKeyboard-0.3.4.apk` | 0.3.4 (2026-12-05) | Android: езиков пакет за AnySoftKeyboard (пакет `com.anysoftkeyboard.languagepack.bulgarlatin`, versionCode 304) с подредбата „Bulgar Latin – BG Phonetic“; без речник. Инсталира се като APK от този източник; после AnySoftKeyboard → Languages → включете подредбата. Самоподписан ключ. Не е изпробван на устройство. |

Инсталиране (Windows): стартирайте файла и дайте администраторско потвърждение. Тъй като пакетът не е подписан, SmartScreen
може да покаже „Windows защити вашия компютър“: „Повече информация → Изпълни въпреки това“. За целостта сравнете
със `SHA256SUMS.txt`. След инсталирането **излезте от профила си и влезте отново**; клавиатурната подредба се показва с името си в Настройки → Език → Български →
Клавиатури и се избира с Win+интервал. Ако е инсталирана върху стара версия, новото поведение на клавишите
също се активира едва след повторно влизане в профила.

Файловете на речника се разпространяват с GNU GPL v2 (`COPYING` до инсталирания речник в `C:\ProgramData\BulgarLatin\hunspell\`; в хранилището: `data/bg_Latn/COPYING`); инсталирането не променя настройките на никоя програма.

Премахване: „Програми и компоненти“ → „Bulgar Latin (шрифтове, клавиатура и речник)“ (при английски интерфейс на Windows: „Bulgar Latin (fonts, keyboard and dictionary)“). Клавиатурната подредба и файловете на речника се премахват;
шрифтовете се оставят на място по правило на Windows (шрифт в употреба не може да се изтрие), при желание
се премахват от Настройки → Шрифтове.

Изходен файл: `keyboard/installer/BulgarLatin.iss` (Inno Setup 6). За повторно генериране:

```
ISCC.exe keyboard\installer\BulgarLatin.iss
```
