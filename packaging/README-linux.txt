Bulgar Latin за Linux
=====================

Пакетът съдържа три неща. Нито едно от тях не се включва само; по-долу е по една стъпка за всяко.
Изходни файлове и разработка: https://github.com/HarkTu/bulgar-latin

1. Шрифтове (12 стила: Bulgar Latin, Bulgar Latin Serif, Bulgar Latin Mono)
   Инсталирани са за цялата система; fc-cache е обновен при инсталирането. Проверка:
       fc-list | grep "Bulgar Latin"

2. Клавиатурна подредба „Bulgarian (Bulgar Latin, phonetic)“ (XKB, име bglatin)
   Файлът е в /usr/share/X11/xkb/symbols/bglatin, а описанието за libxkbcommon 1.0+ – в /etc/xkb/rules/evdev.xml.
   Незабавна проба под X11:
       setxkbmap bglatin
   За да се появи в настройките на GNOME, KDE и другите среди, впишете я в системния регистър (веднъж;
   след актуализация на пакета xkeyboard-config може да се наложи отново):
       sudo sh /usr/share/bulgar-latin/register-xkb.sh
   После излезте от профила си и влезте отново; добавете подредбата от Настройки → Клавиатура → Входни източници.
   AltGr е десният Alt. Разположението: основа Bulgarian Phonetic Traditional; q→ä, w→v, x→ö, v→ž, [→š, ]→ü, ;→ď, '→č;
   щ се пише с два клавиша (š, после t).

3. Правописен речник bg_Latn (Hunspell; 867 137 словоформи)
   Файловете са в /usr/share/hunspell/bg_Latn.dic и bg_Latn.aff. Програмите с Hunspell (LibreOffice, Firefox и
   производните му, Thunderbird, редактори) го виждат като език „bg_Latn“ след повторно пускане; изберете го от
   менюто за език на проверката на правописа. Речникът е с лиценз GNU GPL v2 (COPYING-dictionary).

Проверено: пакетът е сглобен и съдържанието му е проверено по списъка на файловете. Не е изпробван на машина с
Linux – нито подредбата, нито регистрацията ѝ, нито речникът (виж README на хранилището, „Какво не е проверено“).

Лицензи: кодът – MIT (LICENSE); шрифтовете – лиценз на DejaVu/Bitstream Vera (LICENSE-DejaVu.txt); речникът – GPL v2.
