"""Tezin 8. bolumundeki sifrt kapsami olcumunu yeniden uretir.

Olcum birimi: yazitipi YUZU (font face). TTC koleksiyonlarindaki her yuz ayri
sayilir. Orneklem: Bulgar Latin alfabesinin s-disi harflerini (Ď ď Č č Š š Ž ž
Ä ä Ö ö Ü ü) tasiyan yuzler. Sonra щ icin aday harflerin her birinin bu
yuzlerin kacinda bulundugu raporlanir.

Olcum makineye baglidir: sonuc, o makinede kurulu font kumesini yansitir
(Office gibi ek paketler sayiyi degistirir). Yuz listesi ve ortam bilgisi
research/font_coverage_report.txt dosyasina yazilir.

Kullanim: python research/font_coverage.py [font_dizini]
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
    "ş (Türk, U+015F)": "Şş", "ș (Romen, U+0219)": "Șș", "ŝ (ISO 9)": "Ŝŝ", "ś (Leh)": "Śś",
    "ţ (çengelli t)": "Ţţ", "ț (Romen t)": "Țț", "ť (Çek)": "Ťť", "ŧ (çizgili t)": "Ŧŧ", "ć (Hırvat)": "Ćć",
}


def faces_of(path):
    """(yuz_indeksi, TTFont) ciftlerini verir; okunamayan dosya icin bos liste."""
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
            lines.append("\t".join([os.path.basename(path), str(idx), family_name(font), "orneklem" if ok else "-",
                                    ",".join(n.split(" ")[0] for n, h in flags.items() if h)]))
    header = [
        f"Tarih: {datetime.date.today().isoformat()}",
        f"Dizin: {FONT_DIR}",
        f"Ortam: {platform.platform()}; Python {platform.python_version()}; fontTools {fontTools.version}",
        f"Okunabilen font dosyasi: {files}; yazitipi yuzu: {faces}; orneklem (s-disi harflerin tamami var): {sample}",
        "",
        "Aday harf kapsami (orneklemdeki yuz sayisi):",
    ]
    summary = [f"  {name:22s} {n:4d}  (%{100 * n / sample:.1f})" for name, n in sorted(counts.items(), key=lambda kv: -kv[1])] if sample else []
    out = header + summary + ["", "dosya\tyuz\tad\torneklem\taday_harfler"] + lines
    with open(REPORT, "w", encoding="utf-8") as fh:
        fh.write("\n".join(out) + "\n")
    print("\n".join(header + summary))
    print(f"\nRapor: {REPORT}")


if __name__ == "__main__":
    main()
