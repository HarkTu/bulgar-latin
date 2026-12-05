Bulgar Latin за macOS
=====================

Образът съдържа:
  Fonts/              12 шрифта Bulgar Latin (Bulgar Latin, Bulgar Latin Serif, Bulgar Latin Mono) и лиценза им
  Keyboard Layouts/   Bulgar Latin - BG Phonetic.keylayout (формат на Ukelele)
  Spelling/           правописен речник bg_Latn за Hunspell (bg_Latn.dic, bg_Latn.aff; лиценз GPL v2)
  install.command     скрипт, който копира трите неща в ~/Library на текущия потребител
Изходни файлове и разработка: https://github.com/HarkTu/bulgar-latin

Инсталиране със скрипта (без администраторска парола):
  1. Отворете Terminal (Applications → Utilities) и въведете:
         bash "/Volumes/Bulgar Latin 0.3.4/install.command"
     Може и с двойно щракване върху install.command; ако macOS откаже, защото разработчикът не е познат:
     десен бутон → Open → Open, или System Settings → Privacy & Security → Open Anyway.
  2. Излезте от профила си и влезте отново.
  3. System Settings → Keyboard → Input Sources → + → „Others“ → „Bulgar Latin - BG Phonetic“.
  4. System Settings → Keyboard → Text Input → Edit → Spelling → bg_Latn (или „Automatic by Language“).

Инсталиране на ръка (същото, което прави скриптът):
  Fonts/*.ttf                       → ~/Library/Fonts/          (или двойно щракване → Install Font)
  Keyboard Layouts/*.keylayout      → ~/Library/Keyboard Layouts/   (за всички потребители: /Library/Keyboard Layouts/)
  Spelling/bg_Latn.dic и .aff       → ~/Library/Spelling/

Разположение на клавишите: основа Bulgarian Phonetic Traditional; q→ä, w→v, x→ö, v→ž, [→š, ]→ü, ;→ď, '→č;
щ се пише с два клавиша (š, после t). Клавишът Option съответства на AltGr в Windows; съкращенията с Command
използват американските букви.

Проверено: образът е сглобен на Linux (ISO 9660 с разширенията на Apple) и съдържанието му е проверено по списъка
на файловете. Не е изпробван на Mac – нито монтирането, нито подредбата, нито речникът (виж README на хранилището,
„Какво не е проверено“). Ако образът не се монтира, същите файлове са в хранилището: fonts/, keyboard/macos/,
data/bg_Latn/hunspell/.
