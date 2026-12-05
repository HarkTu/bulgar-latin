#!/bin/bash
# Bulgar Latin за macOS: копира шрифтовете, клавиатурната подредба и правописния речник в папката Library на
# текущия потребител. Не иска администраторска парола и не променя нищо извън ~/Library.
# Пускане: отворете Terminal и въведете   bash "/Volumes/Bulgar Latin 0.3.4/install.command"
# (или щракнете с десния бутон върху файла → Open; при предупреждение за непознат разработчик – Open пак).
# Премахване: изтрийте копираните файлове от ~/Library/Fonts, ~/Library/Keyboard Layouts и ~/Library/Spelling.
set -e
SRC="$(cd "$(dirname "$0")" && pwd)"
FONTS="$HOME/Library/Fonts"
KBD="$HOME/Library/Keyboard Layouts"
SPELL="$HOME/Library/Spelling"
mkdir -p "$FONTS" "$KBD" "$SPELL"

n=0
for f in "$SRC"/Fonts/*.ttf; do cp -f "$f" "$FONTS/"; n=$((n+1)); done
echo "Шрифтове: $n файла в $FONTS"

cp -f "$SRC/Keyboard Layouts/Bulgar Latin - BG Phonetic.keylayout" "$KBD/"
echo "Клавиатурна подредба: $KBD/Bulgar Latin - BG Phonetic.keylayout"

cp -f "$SRC/Spelling/bg_Latn.dic" "$SRC/Spelling/bg_Latn.aff" "$SPELL/"
echo "Правописен речник: $SPELL/bg_Latn.dic и .aff"

cat <<'EOF'

Готово. Следващи стъпки:
1. Излезте от профила си и влезте отново (за подредбата и речника).
2. System Settings → Keyboard → Input Sources → + → под „Others“ изберете „Bulgar Latin - BG Phonetic“.
3. System Settings → Keyboard → Edit (Spelling) → изберете bg_Latn или „Automatic by Language“.
Клавишът Option е AltGr: q→ä, w→v, x→ö, v→ž, [→š, ]→ü, ;→ď, '→č; щ се пише с два клавиша (š, после t).
EOF
