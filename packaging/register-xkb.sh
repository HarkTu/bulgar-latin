#!/bin/sh
# Вписва подредбата „Bulgarian (Bulgar Latin, phonetic)“ в системния регистър на XKB
# (/usr/share/X11/xkb/rules/evdev.xml и evdev.lst), за да се появи в настройките на GNOME, KDE и др.
# Пакетът не прави това сам, защото файловете принадлежат на пакета xkeyboard-config и системна
# актуализация може да ги върне в изходно състояние; тогава скриптът се пуска отново.
# Употреба: sudo sh /usr/share/bulgar-latin/register-xkb.sh      (премахване: с ключ --remove)
set -e
RULES=/usr/share/X11/xkb/rules
XML="$RULES/evdev.xml"
LST="$RULES/evdev.lst"
NAME=bglatin
DESC="Bulgarian (Bulgar Latin, phonetic)"

if [ "$1" = "--remove" ]; then
    if [ -f "$XML" ] && grep -q "<name>$NAME</name>" "$XML"; then
        # изтрива блока <layout>…</layout>, който съдържа името
        awk -v n="<name>$NAME</name>" '
            /<layout>/ { buf=$0; inb=1; next }
            inb { buf=buf "\n" $0; if ($0 ~ /<\/layout>/) { if (index(buf, n)==0) print buf; inb=0 } ; next }
            { print }' "$XML" > "$XML.tmp" && mv "$XML.tmp" "$XML"
    fi
    [ -f "$LST" ] && sed -i "/^  $NAME[[:space:]]/d" "$LST"
    echo "Подредбата $NAME е премахната от регистъра на XKB."
    exit 0
fi

[ -f "$XML" ] || { echo "Няма $XML (пакетът xkeyboard-config не е инсталиран?)" >&2; exit 1; }
if grep -q "<name>$NAME</name>" "$XML"; then
    echo "Подредбата $NAME вече е вписана в $XML."
else
    BLOCK="    <layout>\n      <configItem>\n        <name>$NAME</name>\n        <shortDescription>bg</shortDescription>\n        <description>$DESC</description>\n        <languageList><iso639Id>bul</iso639Id></languageList>\n      </configItem>\n    </layout>"
    awk -v block="$BLOCK" '/<\/layoutList>/ && !done { printf "%s\n", block; done=1 } { print }' "$XML" > "$XML.tmp" && mv "$XML.tmp" "$XML"
    echo "Подредбата $NAME е вписана в $XML."
fi
if [ -f "$LST" ] && ! grep -q "^  $NAME[[:space:]]" "$LST"; then
    awk -v line="  $NAME         $DESC" '{ print } /^! layout/ && !done { print line; done=1 }' "$LST" > "$LST.tmp" && mv "$LST.tmp" "$LST"
fi
echo "Излезте от профила си и влезте отново; после добавете подредбата от настройките на клавиатурата или със setxkbmap $NAME."
