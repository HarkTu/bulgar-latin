"""Измерване на шрифтовото покритие на буквите кандидати за щ отпреди D-042 (исторически скрипт).

След D-042 буквата щ се пише št и разработката вече не се позовава на този скрипт: числата в раздели 6, 8 и 9
идват от research/font_coverage_dj.py, който работи с друга извадка (начертанията с пълна основна латиница).
Двата отчета затова не са сравними. Скриптът и отчетът му се пазят като запис на по-ранното измерване (T-001).

Единица на измерване: НАЧЕРТАНИЕ на шрифт (font face). Всяко начертание в TTC колекциите се брои
отделно. Извадка: начертанията, които съдържат буквите на азбуката Bulgar Latin без ş (Ď ď Č č Š š Ž ž
Ä ä Ö ö Ü ü). След това за всяка от буквите кандидати за щ се отчита в колко от тези
начертания се среща.

Измерването зависи от машината: резултатът отразява набора от шрифтове, инсталирани на нея
(допълнителни пакети като Office променят броя). Списъкът с начертанията и данните за средата
се записват във файла research/font_coverage_report.txt.

Употреба: python research/font_coverage.py [директория_с_шрифтове]
"""
import datetime
import glob
import os
import platform
import sys

import fontTools
from fontTools.ttLib import TTCollection, TTFont

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

FONT_DIR = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.environ.get("WINDIR", "C:/Windows"), "Fonts")
REPORT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "font_coverage_report.txt")
REST = [ord(c) for c in "ĎďČčŠšŽžÄäÖöÜü"]
CANDIDATES = {
    "ş (турска, U+015F)": "Şş", "ș (румънска, U+0219)": "Șș", "ŝ (ISO 9)": "Ŝŝ", "ś (полска)": "Śś",
    "ţ (t със седий)": "Ţţ", "ț (румънско t)": "Țț", "ť (чешка)": "Ťť", "ŧ (t с черта)": "Ŧŧ", "ć (хърватска)": "Ćć",
}


def faces_of(path):
    """Дава двойките (индекс_на_начертание, TTFont); за нечетим файл – празен списък."""
    try:
        if path.lower().endswith(".ttc"):
            return list(enumerate(TTCollection(path, lazy=True).fonts))
        return [(0, TTFont(path, lazy=True))]
    except Exception:
        return []


def family_name(font):
    rec = font["name"].getName(4, 3, 1, 0x409) or font["name"].getName(4, 1, 0, 0)
    return rec.toUnicode() if rec else "?"


def main():
    paths = sorted({p for ext in ("*.ttf", "*.ttc", "*.otf", "*.TTF", "*.TTC", "*.OTF")
                    for p in glob.glob(os.path.join(FONT_DIR, ext))})
    files = faces = sample = 0
    counts = {k: 0 for k in CANDIDATES}
    lines = []
    for path in paths:
        fl = faces_of(path)
        if not fl:
            continue
        files += 1
        for idx, font in fl:
            faces += 1
            cmap = font.getBestCmap() or {}
            ok = all(c in cmap for c in REST)
            flags = {name: all(ord(c) in cmap for c in chars) for name, chars in CANDIDATES.items()}
            if ok:
                sample += 1
                for name, has in flags.items():
                    counts[name] += has
            lines.append("\t".join([os.path.basename(path), str(idx), family_name(font), "извадка" if ok else "-",
                                    ",".join(n.split(" ")[0] for n, h in flags.items() if h)]))
    header = [
        f"Дата: {datetime.date.today().isoformat()}",
        f"Директория: {FONT_DIR}",
        f"Среда: {platform.platform()}; Python {platform.python_version()}; fontTools {fontTools.version}",
        f"Четими шрифтови файлове: {files}; начертания: {faces}; извадка (налични са всички букви без ş): {sample}",
        "",
        "Покритие на буквите кандидати (брой начертания в извадката):",
    ]
    summary = [f"  {name:22s} {n:4d}  ({100 * n / sample:.1f} %)" for name, n in sorted(counts.items(), key=lambda kv: -kv[1])] if sample else []
    out = header + summary + ["", "файл\tначертание\tиме\tизвадка\tбукви_кандидати"] + lines
    with open(REPORT, "w", encoding="utf-8") as fh:
        fh.write("\n".join(l.rstrip() for l in out) + "\n")
    print("\n".join(header + summary))
    print(f"\nОтчет: {REPORT}")


if __name__ == "__main__":
    main()
