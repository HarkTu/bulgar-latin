# -*- coding: utf-8 -*-
"""Сравнява клавиш по клавиш клавиатурната подредба Bulgar Latin с подредбата "Bulgarian (Phonetic Traditional)" в Windows (разработката, §14).

Вход:
  research/kbd_bgph1_dump.txt     разпечатка на подредбата в Windows (KLID 00040402, KBDBGPH1.DLL; получена с ToUnicodeEx)
  keyboard/bulgar-latin-bgph.klc  подредбата на проекта (изходен файл за MSKLC)
Изход:
  research/kbd_compare.json       числата, които разработката чете
  research/kbd_compare_report.txt четим отчет
Употреба: python -I research/kbd_compare.py
"""
import datetime, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DUMP = os.path.join(HERE, "kbd_bgph1_dump.txt")
KLC = os.path.join(ROOT, "keyboard", "bulgar-latin-bgph.klc")

# Скан код -> надпис на клавиша в подредбата на САЩ (ANSI). 56 е 102-рият клавиш, който го има само на ISO клавиатурите.
US = {"29": "`", "02": "1", "03": "2", "04": "3", "05": "4", "06": "5", "07": "6", "08": "7", "09": "8",
      "0a": "9", "0b": "0", "0c": "-", "0d": "=", "10": "Q", "11": "W", "12": "E", "13": "R", "14": "T",
      "15": "Y", "16": "U", "17": "I", "18": "O", "19": "P", "1a": "[", "1b": "]", "1e": "A", "1f": "S",
      "20": "D", "21": "F", "22": "G", "23": "H", "24": "J", "25": "K", "26": "L", "27": ";", "28": "'",
      "2b": chr(92), "2c": "Z", "2d": "X", "2e": "C", "2f": "V", "30": "B", "31": "N", "32": "M",
      "33": ",", "34": ".", "35": "/", "56": "ISO"}

# Кирилска буква -> латинското ѝ съответствие в азбуката (същото като в src/translit.js; клавишът ь съответства на ьо = ö).
C2L = dict(zip("абвгдежзийклмнопрстуфхцчшъюя",
               ["a", "b", "v", "g", "d", "e", "ž", "z", "i", "j", "k", "l", "m", "n", "o", "p", "r", "s",
                "t", "u", "f", "h", "c", "č", "š", "y", "ü", "ä"]))
C2L["ь"] = "ö"
ALPHABET = "a b v g d ď e ž z i j k l m n o p r s t u f h c č š y ö ü ä".split()
ASCII_SYMBOLS = "!\"#$%&'()*+,-./:;<=>?@[" + chr(92) + "]^_`{|}~"
NONE = "·"


def read_dump():
    out = {}
    for line in open(DUMP, encoding="utf-8").read().split("\n"):
        if not line.strip() or line.startswith("#"):
            continue
        p = line.split("|")
        cells = []
        for x in p[1:5]:
            cells.append(NONE if x in ("", "DEAD") else "".join(chr(int(h, 16)) for h in x.split("+")))
        out[p[0]] = cells
    return out


def read_klc():
    text = open(KLC, "rb").read().decode("utf-16")
    assert "DEADKEY" not in text and "LIGATURE" not in text, "не се очаква мъртъв клавиш или лигатура"

    def cell(c):
        c = c.strip()
        if c in ("-1", ""):
            return NONE
        assert not c.endswith("@"), "не се очаква мъртъв клавиш"
        return c if len(c) == 1 else chr(int(c, 16))

    out = {}
    for line in text.splitlines():
        p = line.split("\t")
        if re.match(r"^[0-9a-f]{2}$", p[0]) and len(p) >= 8:
            out[p[0]] = [cell(p[3]), cell(p[4]), cell(p[6]), cell(p[7])]   # основен слой, Shift, AltGr, AltGr+Shift
    return out


def main():
    ph, our = read_dump(), read_klc()
    keys_ph = {}
    for sc, v in ph.items():
        if v[0] in C2L:
            keys_ph.setdefault(v[0], []).append(sc)
    key_our = {v[0]: sc for sc, v in our.items()}

    same, moved = [], []
    for cyr, lat in C2L.items():
        (same if key_our[lat] in keys_ph[cyr] else moved).append(
            {"cyr": cyr, "lat": lat, "phonetic_keys": [US[s] for s in keys_ph[cyr]], "our_key": US[key_our[lat]]})
    no_cyr_key = [l for l in ALPHABET if l not in C2L.values()]

    # Всички букви на основния/Shift слой ли са; има ли буква от азбуката на AltGr; има ли буква на цифровия ред?
    base = {v[0] for v in our.values()}
    shift = {v[1] for v in our.values()}
    direct_ok = all(l in base and l.upper() in shift for l in ALPHABET)
    altgr_letters = sorted({c for v in our.values() for c in v[2:] if c.lower() in ALPHABET})
    digit_row = ["29", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d"]
    digit_row_letters = [our[s][0] for s in digit_row if our[s][0].isalpha()]

    ansi = {c for sc, v in our.items() if sc != "56" for c in v}
    ascii_missing = [c for c in ASCII_SYMBOLS if c not in ansi]

    sym = lambda d: {c for v in d.values() for c in v if c != NONE and not c.isalpha() and not c.isspace()}
    result = {
        "generated": datetime.date.today().isoformat(),
        "phonetic_layout": "Bulgarian (Phonetic Traditional), KLID 00040402, KBDBGPH1.DLL",
        "alphabet_letters": len(ALPHABET),
        "same_key": len(same),
        "same_key_letters": "".join(x["lat"] for x in same),
        "moved": moved,
        "no_single_cyrillic_key": no_cyr_key,
        "phonetic_key_of_shta": [US[s] for s, v in ph.items() if v[0] == "щ"],
        "all_letters_direct": direct_ok,
        "letters_on_altgr": altgr_letters,
        "letters_on_digit_row": digit_row_letters,
        "ascii_symbols": len(ASCII_SYMBOLS),
        "ascii_missing_on_ansi": ascii_missing,
        "symbols_only_in_ours": sorted(sym(our) - sym(ph)),
        "symbols_only_in_phonetic": sorted(sym(ph) - sym(our)),
        "digit_row_shift_same": [US[s] for s in digit_row[1:] if ph[s][1] == our[s][1]],
    }
    assert direct_ok and not altgr_letters and not digit_row_letters and not ascii_missing
    with open(os.path.join(HERE, "kbd_compare.json"), "w", encoding="utf-8", newline="\n") as fh:
        json.dump(result, fh, ensure_ascii=False, indent=1)
        fh.write("\n")

    lines = ["Сравнение на подредбата Bulgar Latin с подредбата Bulgarian (Phonetic Traditional) в Windows",
             "клавиш | фонетична: основен Shift AltGr AltGr+Shift | Bulgar Latin: основен Shift AltGr AltGr+Shift"]
    for sc, name in US.items():
        lines.append(f"{name:4s}| {' '.join(ph[sc]):12s} | {' '.join(our[sc])}")
    lines += ["",
              f"Букви, които стоят на клавиша на кирилското си съответствие: {len(same)} / {len(ALPHABET)} ({result['same_key_letters']})",
              "Преместени: " + "; ".join(f"{m['cyr']} → {m['lat']}: {'/'.join(m['phonetic_keys'])} → {m['our_key']}" for m in moved),
              "Без съответствие с една кирилска буква: " + ", ".join(no_cyr_key) + f" (клавиш: {US[key_our['ď']]})",
              "Клавиш на щ във фонетичната подредба: " + ", ".join(result["phonetic_key_of_shta"]),
              f"Всички букви са на основния/Shift слой: {direct_ok}; букви от азбуката на AltGr: {altgr_letters or 'няма'}; букви на цифровия ред: {digit_row_letters or 'няма'}",
              f"ASCII символи, които не могат да се въведат на ANSI клавиатура (от общо {len(ASCII_SYMBOLS)}): {ascii_missing or 'няма'}",
              "Знаци, които ги има само в подредбата Bulgar Latin: " + " ".join(result["symbols_only_in_ours"]),
              "Знаци, които ги има само във фонетичната подредба: " + (" ".join(result["symbols_only_in_phonetic"]) or "няма"),
              "Цифрови клавиши, чийто Shift слой остава същият: " + " ".join(result["digit_row_shift_same"]),
              f"Генерирано: {result['generated']}"]
    with open(os.path.join(HERE, "kbd_compare_report.txt"), "w", encoding="utf-8", newline="\n") as fh:
        fh.write("\n".join(l.rstrip() for l in lines) + "\n")
    sys.stdout.reconfigure(encoding="utf-8")
    print("\n".join(lines[-9:]))


if __name__ == "__main__":
    main()
