"""Tezin 8. bolumundeki sifrt kapsami olcumunu yeniden uretir.

Windows'ta kurulu fontlar arasinda, Bulgar Latin alfabesinin s-disi harflerini
(Ď ď Č č Š š Ž ž Ä ä Ö ö Ü ü) tasiyan fontlar sayilir; sonra щ icin aday
harflerin her birinin bu fontlarin kacinda bulundugu raporlanir.

Olcum makineye baglidir: sonuc, o makinede kurulu font kumesini yansitir
(Office gibi ek paketler sayiyi degistirir). Tezdeki sayilar 2026-10-08'de
Windows 10 + Microsoft Office kurulu bir makinede alinmistir.

Kullanim: python research/font_coverage.py [font_dizini]
"""
import glob
import os
import sys

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

from fontTools.ttLib import TTFont

FONT_DIR = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.environ.get("WINDIR", "C:/Windows"), "Fonts")
REST = [ord(c) for c in "ĎďČčŠšŽžÄäÖöÜü"]
CANDIDATES = {
    "ş (Türk, U+015F)": "Şş", "ș (Romen, U+0219)": "Șș", "ŝ (ISO 9)": "Ŝŝ", "ś (Leh)": "Śś",
    "ţ (çengelli t)": "Ţţ", "ț (Romen t)": "Țț", "ť (Çek)": "Ťť", "ŧ (çizgili t)": "Ŧŧ", "ć (Hırvat)": "Ćć",
}


def cmap_of(path):
    try:
        font = TTFont(path, fontNumber=0, lazy=True) if path.lower().endswith(".ttc") else TTFont(path, lazy=True)
        return font.getBestCmap() or {}
    except Exception:
        return None


def main():
    paths = sorted(p for ext in ("*.ttf", "*.ttc", "*.otf", "*.TTF", "*.TTC", "*.OTF")
                   for p in glob.glob(os.path.join(FONT_DIR, ext)))
    paths = sorted(set(paths))
    total = supported = 0
    counts = {k: 0 for k in CANDIDATES}
    for path in paths:
        cmap = cmap_of(path)
        if cmap is None:
            continue
        total += 1
        if not all(c in cmap for c in REST):
            continue
        supported += 1
        for name, chars in CANDIDATES.items():
            counts[name] += all(ord(c) in cmap for c in chars)
    print(f"Dizin: {FONT_DIR}")
    print(f"Okunabilen font dosyasi: {total}")
    print(f"Alfabenin s-disi harflerini tasiyan font (orneklem): {supported}")
    for name, n in sorted(counts.items(), key=lambda kv: -kv[1]):
        pct = 100 * n / supported if supported else 0
        print(f"  {name:22s} {n:4d}  (%{pct:.0f})")


if __name__ == "__main__":
    main()
