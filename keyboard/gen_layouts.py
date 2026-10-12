# -*- coding: utf-8 -*-
"""Генерира клавиатурните подредби Bulgar Latin от един източник (T-035).

Изходни файлове (в keyboard/):
  android/futo/bulgar-latin-bgph.yaml            персонализирана подредба за FUTO Keyboard (поставя се в YAML редактора на приложението)
  android/florisboard/bulgar-latin-bgph.flex      пакет с разширение за FlorisBoard (zip: extension.json + layouts/characters/*.json)
  android/anysoftkeyboard/bulgar_latin_bgph.xml   XML на подредба за AnySoftKeyboard (APK-то на езиковия пакет се компилира отделно)
  linux/xkb/bglatin                               файл XKB symbols (на основата на Bulgarian Phonetic Traditional, същото разположение като в .klc за Windows)
  macos/Bulgar Latin - BG Phonetic.keylayout      подредба за macOS (формат на Ukelele, ANSI кодове на клавишите)

Употреба: python keyboard/gen_layouts.py
Меродавен източник: за подредбата за Windows – keyboard/bulgar-latin-bgph.klc (D-025, D-027, D-045–D-048); за сензорната
подредба за Android – фонетичният ред на Gboard за български (D-028). Този скрипт носи тези решения като данни и не ги тълкува наново.
"""
import io, json, os, sys, zipfile, xml.sax.saxutils as sx

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

ROOT = os.path.dirname(os.path.abspath(__file__))
os.chdir(ROOT)

# ---------------- Сензорна подредба (Android): фонетичният ред на Gboard за български, кирилица → латиница (D-028)
TOUCH_ROWS = [
    ["ä", "v", "e", "r", "t", "y", "u", "i", "o", "p", "č"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l", "š"],   # няма клавиш щ: št се въвежда с два клавиша (D-042, D-043)
    ["z", "ö", "c", "ž", "b", "n", "m", "ü", "ď"],
]
TOUCH_POPUPS = {"i": ["ì"]}   # ѝ е извън азбуката: само с продължително натискане

# ---------------- Физическа клавиатура: същото разположение като в .klc за Windows (основен слой, Shift, AltGr, Shift+AltGr)
# Ключ: име на клавиша в XKB. Стойност: (основен слой, shift, altgr, shift+altgr); None = недефинирано.
PHYS = {
    "TLDE": ("[", "]", "{", "}"),
    "AE01": ("1", "!", None, None), "AE02": ("2", "@", None, None), "AE03": ("3", "№", "#", None),
    "AE04": ("4", "$", None, None), "AE05": ("5", "%", None, None), "AE06": ("6", "€", "^", None),
    "AE07": ("7", "§", "&", None), "AE08": ("8", "*", None, None), "AE09": ("9", "(", None, None),
    "AE10": ("0", ")", None, None), "AE11": ("-", "_", "\\", "–"), "AE12": ("=", "+", "|", None),
    "AD01": ("ä", "Ä", None, None), "AD02": ("v", "V", None, None), "AD03": ("e", "E", None, None),
    "AD04": ("r", "R", None, None), "AD05": ("t", "T", None, None), "AD06": ("y", "Y", None, None),
    "AD07": ("u", "U", None, None), "AD08": ("i", "I", "ì", "Ì"), "AD09": ("o", "O", None, None),
    "AD10": ("p", "P", None, None), "AD11": ("š", "Š", None, None), "AD12": ("ü", "Ü", None, None),
    "BKSL": ("'", '"', "`", "~"),
    "AC01": ("a", "A", None, None), "AC02": ("s", "S", None, None), "AC03": ("d", "D", None, None),
    "AC04": ("f", "F", None, None), "AC05": ("g", "G", None, None), "AC06": ("h", "H", None, None),
    "AC07": ("j", "J", None, None), "AC08": ("k", "K", None, None), "AC09": ("l", "L", None, None),
    "AC10": ("ď", "Ď", None, None), "AC11": ("č", "Č", None, None),
    "LSGT": ("<", ">", "\\", "|"),
    "AB01": ("z", "Z", None, None), "AB02": ("ö", "Ö", None, None), "AB03": ("c", "C", None, None),
    "AB04": ("ž", "Ž", None, None), "AB05": ("b", "B", None, None), "AB06": ("n", "N", None, None),
    "AB07": ("m", "M", None, None), "AB08": (",", ";", "<", "„"), "AB09": (".", ":", ">", "“"),
    "AB10": ("/", "?", None, None),
    "SPCE": (" ", " ", None, None),
}

# ---------------- Имена на keysym в XKB
KEYSYM = {
    "'": "apostrophe", '"': "quotedbl", "`": "grave", "~": "asciitilde", "!": "exclam", "@": "at",
    "№": "numerosign", "#": "numbersign", "$": "dollar", "%": "percent", "€": "EuroSign", "^": "asciicircum",
    "§": "section", "&": "ampersand", "*": "asterisk", "(": "parenleft", ")": "parenright", "-": "minus",
    "_": "underscore", "\\": "backslash", "=": "equal", "+": "plus", "|": "bar", "[": "bracketleft",
    "{": "braceleft", "]": "bracketright", "}": "braceright", ",": "comma", ";": "semicolon", "<": "less",
    ".": "period", ":": "colon", ">": "greater", "/": "slash", "?": "question", " ": "space",
    "„": "doublelowquotemark", "“": "leftdoublequotemark", "–": "endash",
    "ä": "adiaeresis", "Ä": "Adiaeresis", "ö": "odiaeresis", "Ö": "Odiaeresis", "ü": "udiaeresis", "Ü": "Udiaeresis",
    "š": "scaron", "Š": "Scaron", "ž": "zcaron", "Ž": "Zcaron",
    "č": "ccaron", "Č": "Ccaron", "ď": "dcaron", "Ď": "Dcaron", "ì": "igrave", "Ì": "Igrave",
}
def keysym(ch):
    if ch is None: return "NoSymbol"
    if ch in KEYSYM: return KEYSYM[ch]
    if len(ch) == 1 and (ch.isalnum()): return ch
    return "U%04X" % ord(ch)

# ---------------- Виртуални кодове на клавишите в macOS (ANSI, Apple Events.h kVK_ANSI_*)
MAC_VK = {
    "TLDE": 50, "AE01": 18, "AE02": 19, "AE03": 20, "AE04": 21, "AE05": 23, "AE06": 22, "AE07": 26, "AE08": 28,
    "AE09": 25, "AE10": 29, "AE11": 27, "AE12": 24, "AD01": 12, "AD02": 13, "AD03": 14, "AD04": 15, "AD05": 17,
    "AD06": 16, "AD07": 32, "AD08": 34, "AD09": 31, "AD10": 35, "AD11": 33, "AD12": 30, "BKSL": 42, "AC01": 0,
    "AC02": 1, "AC03": 2, "AC04": 3, "AC05": 5, "AC06": 4, "AC07": 38, "AC08": 40, "AC09": 37, "AC10": 41,
    "AC11": 39, "LSGT": 10, "AB01": 6, "AB02": 7, "AB03": 8, "AB04": 9, "AB05": 11, "AB06": 45, "AB07": 46,
    "AB08": 43, "AB09": 47, "AB10": 44, "SPCE": 49,
}

def write(path, text):
    os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)

# ---------------- FUTO (YAML)
def gen_futo():
    def key(ch):
        return f"[{ch}, {', '.join(TOUCH_POPUPS[ch])}]" if ch in TOUCH_POPUPS else ch
    rows = []
    for r in TOUCH_ROWS:
        rows.append("  - letters:\n" + "".join(f"      - {key(ch)}\n" for ch in r))
    y = ("# Bulgar Latin - BG Phonetic: персонализирана подредба за FUTO Keyboard (генерирана от keyboard/gen_layouts.py)\n"
         "# Добавяне: Help & Feedback → докоснете кода на версията 8 пъти → Developer Settings → Custom layouts → Create new layout →\n"
         "# поставете този текст → Save. Изберете подредбата от списъка с езици (продължително натискане на клавиша за интервал).\n"
         "name: Bulgar Latin\n"
         "description: Латинска азбука от 30 букви във фонетичната подредба за български\n"
         "languages: [bg]\n"
         "attributes: {moreKeyMode: OnlyExplicit}\n"
         "rows:\n" + "".join(rows))
    write("android/futo/bulgar-latin-bgph.yaml", y)

# ---------------- FlorisBoard (.flex = zip)
def gen_floris():
    def fkey(ch):
        return {"$": "auto_text_key", "code": ord(ch), "label": ch,
                **({"popup": {"relevant": [{"label": p} for p in TOUCH_POPUPS[ch]]}} if ch in TOUCH_POPUPS else {})}
    layout = [[fkey(ch) for ch in r] for r in TOUCH_ROWS]
    ext = {
        "$": "ime.extension.keyboard",
        "meta": {"id": "org.bulgarlatin.layouts", "version": "0.3.4", "title": "Bulgar Latin layouts",
                 "description": "Bulgar Latin: 30-letter Latin alphabet for Bulgarian, Bulgarian phonetic key order; щ is written št with two keys.",
                 "maintainers": ["Bulgar Latin"], "license": "mit"},
        "layouts": {"characters": [{"id": "bulgar_latin_bgph", "label": "Bulgar Latin (BG Phonetic)",
                                    "authors": ["Bulgar Latin"], "direction": "ltr"}]},
    }
    os.makedirs("android/florisboard", exist_ok=True)
    # Фиксирана дата на записите: архивът се възпроизвежда байт по байт при същото съдържание.
    with zipfile.ZipFile("android/florisboard/bulgar-latin-bgph.flex", "w", zipfile.ZIP_DEFLATED) as z:
        for name, data in (("extension.json", json.dumps(ext, ensure_ascii=False, indent=2) + "\n"),
                           ("layouts/characters/bulgar_latin_bgph.json", json.dumps(layout, ensure_ascii=False, indent=2) + "\n")):
            info = zipfile.ZipInfo(name, date_time=(1980, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(info, data)
    write("android/florisboard/layouts/characters/bulgar_latin_bgph.json", json.dumps(layout, ensure_ascii=False, indent=2) + "\n")
    write("android/florisboard/extension.json", json.dumps(ext, ensure_ascii=False, indent=2) + "\n")

# ---------------- AnySoftKeyboard (XML на подредбата)
def gen_ask():
    lines = ['<?xml version="1.0" encoding="utf-8"?>',
             '<!-- Bulgar Latin - BG Phonetic: подредба за AnySoftKeyboard (генерирана от keyboard/gen_layouts.py). -->',
             '<!-- Използва се като res/xml/bulgar_latin_bgph.xml в APK-то на езиковия пакет; вж. README.md. -->',
             '<Keyboard xmlns:android="http://schemas.android.com/apk/res/android"',
             '    android:keyWidth="9.09%p"',
             '    android:keyHeight="@integer/key_normal_height">']
    for ri, r in enumerate(TOUCH_ROWS):
        lines.append("    <Row>")
        n = len(r)
        for ki, ch in enumerate(r):
            attrs = [f'android:codes="{ord(ch)}"', f'android:keyLabel="{sx.escape(ch)}"']
            if ch in TOUCH_POPUPS: attrs.append(f'android:popupCharacters="{sx.escape("".join(TOUCH_POPUPS[ch]))}"')
            if ri == 1 and ki == 0: attrs.insert(0, 'android:horizontalGap="0%p"')
            if ri == 2 and ki == 0: attrs.insert(0, 'android:horizontalGap="4.5%p"')
            if ki == 0: attrs.append('android:keyEdgeFlags="left"')
            if ki == n - 1: attrs.append('android:keyEdgeFlags="right"')
            lines.append("        <Key " + " ".join(attrs) + "/>")
        lines.append("    </Row>")
    lines.append("</Keyboard>")
    write("android/anysoftkeyboard/bulgar_latin_bgph.xml", "\n".join(lines) + "\n")

# ---------------- Linux XKB
def gen_xkb():
    out = ['// Bulgar Latin - BG Phonetic: XKB symbols (генерирано от keyboard/gen_layouts.py)',
           '// Разположението е същото като в keyboard/bulgar-latin-bgph.klc: на основата на Bulgarian Phonetic Traditional, 30 букви направо на клавишите; щ не е отделна буква, št се въвежда с два клавиша (š, после t); на клавиша на щ във фонетичната подредба стои ü, скобите са на клавиша вляво от 1;',
           '// символите са на AltGr (level3). Инсталиране: README.md',
           'default partial alphanumeric_keys',
           'xkb_symbols "basic" {',
           '    name[Group1]= "Bulgarian (Bulgar Latin, phonetic)";', '']
    for k, (b, s, a, sa) in PHYS.items():
        if k == "SPCE": continue
        syms = [keysym(b), keysym(s)]
        if a is not None or sa is not None: syms += [keysym(a), keysym(sa)]
        out.append(f'    key <{k}> {{ [ {", ".join(syms)} ] }};')
    out += ['', '    include "level3(ralt_switch)"', '};', '']
    write("linux/xkb/bglatin", "\n".join(out))

# ---------------- macOS .keylayout
def gen_mac():
    def esc(ch): return sx.escape(ch, {'"': "&quot;"})
    maps = {0: {}, 1: {}, 2: {}, 3: {}, 4: {}}  # 0 основен слой, 1 shift, 2 option, 3 option+shift, 4 caps
    for k, (b, s, a, sa) in PHYS.items():
        vk = MAC_VK[k]
        maps[0][vk] = b; maps[1][vk] = s
        if a is not None: maps[2][vk] = a
        if sa is not None: maps[3][vk] = sa
        maps[4][vk] = s if b.isalpha() else b
    # Слой за Command (индекс 5): съкращенията следват клавишите, не буквите – Command + клавиш V поставя, както в
    # Windows и както в подредбите на Apple от вида „Dvorak – QWERTY ⌘“. Буквите са на американската подредба.
    us = {"TLDE": "`", "BKSL": "\\", "LSGT": "§", "SPCE": " ", "AE11": "-", "AE12": "=", "AD11": "[", "AD12": "]",
          "AC10": ";", "AC11": "'", "AB08": ",", "AB09": ".", "AB10": "/"}
    us.update({"AE%02d" % (i + 1): ch for i, ch in enumerate("1234567890")})
    us.update({"AD%02d" % (i + 1): ch for i, ch in enumerate("qwertyuiop")})
    us.update({"AC%02d" % (i + 1): ch for i, ch in enumerate("asdfghjkl")})
    us.update({"AB%02d" % (i + 1): ch for i, ch in enumerate("zxcvbnm")})
    maps[5] = {MAC_VK[k]: us[k] for k in PHYS}
    # Общи небуквени клавиши (виртуални кодове на Apple): return 36, tab 48, delete 51, escape 53, цифровият блок,
    # стрелките и клавишите за придвижване. Клавиш без запис не извежда нищо (Apple TN2056), затова се описват всички.
    x = ['<?xml version="1.0" encoding="UTF-8"?>',
         '<!DOCTYPE keyboard SYSTEM "file://localhost/System/Library/DTDs/KeyboardLayout.dtd">',
         '<!-- Bulgar Latin - BG Phonetic: подредба за macOS (генерирана от keyboard/gen_layouts.py). Инсталиране: README.md -->',
         '<keyboard group="126" id="-19181" name="Bulgar Latin - BG Phonetic" maxout="2">',
         '  <layouts>',
         '    <layout first="0" last="17" mapSet="ANSI" modifiers="commonModifiers"/>',
         '    <layout first="18" last="18" mapSet="ANSI" modifiers="commonModifiers"/>',
         '    <layout first="21" last="23" mapSet="ANSI" modifiers="commonModifiers"/>',
         '    <layout first="30" last="30" mapSet="ANSI" modifiers="commonModifiers"/>',
         '    <layout first="33" last="33" mapSet="ANSI" modifiers="commonModifiers"/>',
         '    <layout first="36" last="36" mapSet="ANSI" modifiers="commonModifiers"/>',
         '    <layout first="194" last="194" mapSet="ANSI" modifiers="commonModifiers"/>',
         '    <layout first="197" last="197" mapSet="ANSI" modifiers="commonModifiers"/>',
         '    <layout first="200" last="201" mapSet="ANSI" modifiers="commonModifiers"/>',
         '    <layout first="206" last="207" mapSet="ANSI" modifiers="commonModifiers"/>',
         '  </layouts>',
         '  <modifierMap id="commonModifiers" defaultIndex="0">',
         '    <keyMapSelect mapIndex="0"><modifier keys=""/></keyMapSelect>',
         '    <keyMapSelect mapIndex="1"><modifier keys="anyShift"/><modifier keys="anyShift caps"/></keyMapSelect>',
         '    <keyMapSelect mapIndex="2"><modifier keys="anyOption"/><modifier keys="anyOption caps"/></keyMapSelect>',
         '    <keyMapSelect mapIndex="3"><modifier keys="anyShift anyOption"/><modifier keys="anyShift anyOption caps"/></keyMapSelect>',
         '    <keyMapSelect mapIndex="4"><modifier keys="caps"/></keyMapSelect>',
         '    <keyMapSelect mapIndex="5"><modifier keys="command anyShift? caps? anyOption? anyControl?"/></keyMapSelect>',
         '  </modifierMap>',
         '  <keyMapSet id="ANSI">']
    common = {36: "&#x000D;", 48: "&#x0009;", 51: "&#x0008;", 53: "&#x001B;", 76: "&#x0003;", 117: "&#x007F;",
              # цифров блок: . * + clear / enter - = 0–9
              65: ".", 67: "*", 69: "+", 71: "&#x001B;", 75: "/", 78: "-", 81: "=",
              82: "0", 83: "1", 84: "2", 85: "3", 86: "4", 87: "5", 88: "6", 89: "7", 91: "8", 92: "9",
              # help/insert, home, page up, end, page down, стрелки (наляво, надясно, надолу, нагоре)
              114: "&#x0005;", 115: "&#x0001;", 116: "&#x000B;", 119: "&#x0004;", 121: "&#x000C;",
              123: "&#x001C;", 124: "&#x001D;", 125: "&#x001F;", 126: "&#x001E;"}
    for idx in range(6):
        x.append(f'    <keyMap index="{idx}">')
        for vk in sorted(maps[idx]):
            x.append(f'      <key code="{vk}" output="{esc(maps[idx][vk])}"/>')
        for vk, o in common.items():
            x.append(f'      <key code="{vk}" output="{o}"/>')
        x.append('    </keyMap>')
    x += ['  </keyMapSet>', '</keyboard>', '']
    write("macos/Bulgar Latin - BG Phonetic.keylayout", "\n".join(x))

if __name__ == "__main__":
    gen_futo(); gen_floris(); gen_ask(); gen_xkb(); gen_mac()
    print("генерирани: futo yaml, florisboard flex, anysoftkeyboard xml, xkb bglatin, macos keylayout")
