# -*- coding: utf-8 -*-
"""Шрифтово покритие на буквите кандидати за /d͡ʒ/ и /ʃt/ (разработката, §8 и §9).

Извадка: начертанията на шрифтове в системната директория с шрифтове, които съдържат всички основни
латински букви (23-те букви на азбуката измежду a–z). За всеки кандидат се търсят и малката, и главната форма.
Употреба: python -I research/font_coverage_dj.py [директория_с_шрифтове]
Изход: research/font_coverage_dj_report.txt
"""
import datetime, glob, os, platform, sys
from fontTools.ttLib import TTFont, TTCollection
import fontTools

FONT_DIR = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.environ.get("WINDIR", "C:/Windows"), "Fonts")
REPORT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "font_coverage_dj_report.txt")
BASE = [ord(c) for c in "abcdefghijklmnoprstuvyz"]
CANDS = [
    ("š", "Šš", "в азбуката: ш"), ("č", "Čč", "в азбуката: ч"), ("ž", "Žž", "в азбуката: ж"),
    ("ď", "Ďď", "в азбуката: дж"), ("đ", "Đđ", "сърбохърватски /dʑ/"), ("ť", "Ťť", "чешки, словашки"),
    ("ġ", "Ġġ", "малтийски /dʒ/"), ("ĝ", "Ĝĝ", "есперанто /dʒ/"), ("ǆ", "ǄǅǆDŽ"[:3], "лигатура dž"),
    ("ş", "Şş", "седий (татарски, гагаузки, турски)"), ("ș", "Șș", "със запетая (румънски)"), ("ŝ", "Ŝŝ", "ISO 9: щ"),
]

def faces(path):
    try:
        if path.lower().endswith(".ttc"):
            return TTCollection(path, lazy=True).fonts
        return [TTFont(path, lazy=True)]
    except Exception:
        return []

def main():
    files = sorted(set(glob.glob(os.path.join(FONT_DIR, "*.tt[fc]")) + glob.glob(os.path.join(FONT_DIR, "*.otf"))))
    sample = []; total = 0
    for f in files:
        for t in faces(f):
            total += 1
            try:
                cm = t.getBestCmap() or {}
            except Exception:
                continue
            if all(b in cm for b in BASE):
                sample.append(cm)
    n = len(sample)
    lines = [f"Дата: {datetime.date.today().isoformat()}", f"Директория: {FONT_DIR}",
             f"Среда: {platform.platform()}; Python {platform.python_version()}; fontTools {fontTools.version}",
             f"Шрифтови файлове: {len(files)}; начертания: {total}; извадка (пълна основна латиница): {n}", "",
             "Кандидат (малка + главна форма заедно) нач.    дял"]
    res = {}
    for ch, chars, note in CANDS:
        k = sum(1 for cm in sample if all(ord(c) in cm for c in chars)); res[ch] = k
        lines.append(f"  {ch}  {note:34s} {k:4d}  {100.0 * k / n:5.1f} %")
    d_not_dj = sum(1 for cm in sample if 0x10F in cm and 0x111 not in cm)
    dj_not_d = sum(1 for cm in sample if 0x111 in cm and 0x10F not in cm)
    d_not_g = sum(1 for cm in sample if 0x10F in cm and 0x11D not in cm)
    g_not_d = sum(1 for cm in sample if 0x11D in cm and 0x10F not in cm)
    lines += ["", f"има ď, няма đ: {d_not_dj}; има đ, няма ď: {dj_not_d}", f"има ď, няма ĝ: {d_not_g}; има ĝ, няма ď: {g_not_d}"]
    with open(REPORT, "w", encoding="utf-8", newline="\n") as fh:
        fh.write("\n".join(l.rstrip() for l in lines) + "\n")
    sys.stdout.reconfigure(encoding="utf-8")
    print("\n".join(lines))

if __name__ == "__main__":
    main()
