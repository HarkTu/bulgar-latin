# -*- coding: utf-8 -*-
"""Шрифтово покритие на буквите кандидати за /d͡ʒ/ и /ʃt/ (разработката, §8 и §9).

Извадка: начертанията на шрифтове в системната директория с шрифтове (без собствените шрифтове на проекта,
BulgarLatin*), които съдържат всички основни
латински букви (23-те букви на азбуката измежду a–z). За всеки кандидат се търсят и малката, и главната форма.
Употреба: python -I research/font_coverage_dj.py [директория_с_шрифтове]
Изход: research/font_coverage_dj_report.txt (четим отчет) и research/font_coverage_dj.json (числата, които разработката чете)
"""
import datetime, glob, json, os, platform, sys
from fontTools.ttLib import TTFont, TTCollection
import fontTools

FONT_DIR = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.environ.get("WINDIR", "C:/Windows"), "Fonts")
REPORT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "font_coverage_dj_report.txt")
JSON_OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "font_coverage_dj.json")
BASE = [ord(c) for c in "abcdefghijklmnoprstuvyz"]
CANDS = [
    ("š", "Šš", "в азбуката: ш"), ("č", "Čč", "в азбуката: ч"), ("ž", "Žž", "в азбуката: ж"),
    ("ď", "Ďď", "в азбуката: дж"), ("đ", "Đđ", "сърбохърватски /dʑ/"), ("ť", "Ťť", "чешки, словашки"),
    ("ġ", "Ġġ", "малтийски /dʒ/"), ("ĝ", "Ĝĝ", "есперанто /dʒ/"), ("ǆ", "ǄǅǆDŽ"[:3], "лигатура dž"),
    ("ş", "Şş", "седий (татарски, гагаузки, турски)"), ("ș", "Șș", "със запетая (румънски)"), ("ŝ", "Ŝŝ", "ISO 9: щ"),
    ("ç", "Çç", "седий: /t͡ʃ/ (албански, турски, гагаузки)"),
]

def faces(path):
    try:
        if path.lower().endswith(".ttc"):
            return TTCollection(path, lazy=True).fonts
        return [TTFont(path, lazy=True)]
    except Exception:
        return []

def main():
    files = sorted(f for f in set(glob.glob(os.path.join(FONT_DIR, "*.tt[fc]")) + glob.glob(os.path.join(FONT_DIR, "*.otf")))
                   if not os.path.basename(f).lower().startswith("bulgarlatin"))   # собствените шрифтове не са свидетелство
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
    # начертания с цялата азбука (7-те букви извън основната латиница, малка и главна) – със и без ş
    ALPHA = [ord(c) for c in "äöüšžčďÄÖÜŠŽČĎ"]
    whole = sum(1 for cm in sample if all(a in cm for a in ALPHA))
    whole_s = sum(1 for cm in sample if all(a in cm for a in ALPHA) and 0x15F in cm and 0x15E in cm)
    lines += ["", f"начертания с цялата азбука: {whole}; от тях и с ş: {whole_s}"]
    d_not_dj = sum(1 for cm in sample if 0x10F in cm and 0x111 not in cm)
    dj_not_d = sum(1 for cm in sample if 0x111 in cm and 0x10F not in cm)
    d_not_g = sum(1 for cm in sample if 0x10F in cm and 0x11D not in cm)
    g_not_d = sum(1 for cm in sample if 0x11D in cm and 0x10F not in cm)
    lines += ["", f"има ď, няма đ: {d_not_dj}; има đ, няма ď: {dj_not_d}", f"има ď, няма ĝ: {d_not_g}; има ĝ, няма ď: {g_not_d}"]
    data = {"date": datetime.date.today().isoformat(), "font_dir": FONT_DIR, "files": len(files), "faces": total, "sample": n,
            "counts": res, "percent": {ch: round(100.0 * k / n, 1) for ch, k in res.items()},
            "whole_alphabet": whole, "whole_alphabet_with_s_cedilla": whole_s,
            "d_not_dj": d_not_dj, "dj_not_d": dj_not_d, "d_not_g": d_not_g, "g_not_d": g_not_d}
    with open(JSON_OUT, "w", encoding="utf-8", newline="\n") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=1)
        fh.write("\n")
    with open(REPORT, "w", encoding="utf-8", newline="\n") as fh:
        fh.write("\n".join(l.rstrip() for l in lines) + "\n")
    sys.stdout.reconfigure(encoding="utf-8")
    print("\n".join(lines))

if __name__ == "__main__":
    main()
