# -*- coding: utf-8 -*-
"""/d͡ʒ/ ve /ʃt/ için aday harflerin font kapsamı (tez §8 ve §9).

Örneklem: sistem font dizinindeki, temel Latin harflerinin (a–z içinden alfabenin 23 harfi) tamamını
içeren yazı tipi yüzleri. Her aday için küçük + büyük biçimin ikisi de aranır.
Kullanım: python -I research/font_coverage_dj.py [font_dizini]
Çıktı: research/font_coverage_dj_report.txt
"""
import datetime, glob, os, platform, sys
from fontTools.ttLib import TTFont, TTCollection
import fontTools

FONT_DIR = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.environ.get("WINDIR", "C:/Windows"), "Fonts")
REPORT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "font_coverage_dj_report.txt")
BASE = [ord(c) for c in "abcdefghijklmnoprstuvyz"]
CANDS = [
    ("š", "Šš", "alfabede: ш"), ("č", "Čč", "alfabede: ч"), ("ž", "Žž", "alfabede: ж"),
    ("ď", "Ďď", "alfabede: дж"), ("đ", "Đđ", "Sırp-Hırvat /dʑ/"), ("ť", "Ťť", "Çek, Slovak"),
    ("ġ", "Ġġ", "Malta /dʒ/"), ("ĝ", "Ĝĝ", "Esperanto /dʒ/"), ("ǆ", "ǄǅǆDŽ"[:3], "dž ligatürü"),
    ("ş", "Şş", "seditli (Tatar, Gagauz, Türk)"), ("ș", "Șș", "virgüllü (Romen)"), ("ŝ", "Ŝŝ", "ISO 9: щ"),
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
    lines = [f"Tarih: {datetime.date.today().isoformat()}", f"Dizin: {FONT_DIR}",
             f"Ortam: {platform.platform()}; Python {platform.python_version()}; fontTools {fontTools.version}",
             f"Font dosyasi: {len(files)}; yazitipi yuzu: {total}; orneklem (temel Latin tam): {n}", "",
             "Aday (kucuk + buyuk bicim birlikte)      yuz    pay"]
    res = {}
    for ch, chars, note in CANDS:
        k = sum(1 for cm in sample if all(ord(c) in cm for c in chars)); res[ch] = k
        lines.append(f"  {ch}  {note:34s} {k:4d}  {100.0 * k / n:5.1f} %")
    d_not_dj = sum(1 for cm in sample if 0x10F in cm and 0x111 not in cm)
    dj_not_d = sum(1 for cm in sample if 0x111 in cm and 0x10F not in cm)
    d_not_g = sum(1 for cm in sample if 0x10F in cm and 0x11D not in cm)
    g_not_d = sum(1 for cm in sample if 0x11D in cm and 0x10F not in cm)
    lines += ["", f"ď var đ yok: {d_not_dj}; đ var ď yok: {dj_not_d}", f"ď var ĝ yok: {d_not_g}; ĝ var ď yok: {g_not_d}"]
    with open(REPORT, "w", encoding="utf-8", newline="\n") as fh:
        fh.write("\n".join(lines) + "\n")
    sys.stdout.reconfigure(encoding="utf-8")
    print("\n".join(lines))

if __name__ == "__main__":
    main()
