"""Bulgar Latin font ailesini DejaVu kaynaklarindan uretir.

Her stilde dcaron (U+010F) glifi, Cek kancasi yerine 'd + ustte hasek'
bilesimine cevrilir; kod noktasi standart kalir, yalniz glif ulusaldir.
Egik stillerde hasek, italik aci kadar saga kaydirilir.

DejaVu / Bitstream Vera lisansi, degistirilmis fontlarin "Bitstream" ve
"Vera" kelimelerini icermeyen adlarla dagitilmasini sart kosar; aile adlari
bu nedenle "Bulgar Latin" olarak degistirilir.

Kullanim: python build_fonts.py
"""
import math
import os

from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphComponent

SRC_DIR = os.path.join("dejavu-fonts-ttf-2.37", "ttf")
OUT_DIR = "fonts"
GAP = 40  # d'nin tepesi ile hasek arasindaki bosluk (font birimi, 2048 upm)
VERSION_TAG = "Bulgar Latin 1.0"

STYLES = [
    "DejaVuSans", "DejaVuSans-Bold", "DejaVuSans-Oblique", "DejaVuSans-BoldOblique",
    "DejaVuSerif", "DejaVuSerif-Bold", "DejaVuSerif-Italic", "DejaVuSerif-BoldItalic",
    "DejaVuSansMono", "DejaVuSansMono-Bold", "DejaVuSansMono-Oblique", "DejaVuSansMono-BoldOblique",
]

# Sira onemli: uzun adlar once degistirilmeli.
RENAMES = [
    ("DejaVu Sans Mono", "Bulgar Latin Mono"), ("DejaVuSansMono", "BulgarLatinMono"),
    ("DejaVu Serif", "Bulgar Latin Serif"), ("DejaVuSerif", "BulgarLatinSerif"),
    ("DejaVu Sans", "Bulgar Latin"), ("DejaVuSans", "BulgarLatin"),
]
KEEP_NAME_IDS = {0, 7, 8, 9, 11, 12, 13, 14}  # telif, marka, uretici/tasarimci atfi, lisans aynen kalir
FONT_NAME_IDS = {1, 2, 3, 4, 6, 16, 17}  # lisans geregi "Bitstream"/"Vera" icermemesi gereken adlar


def out_name(style):
    name = style
    for old, new in RENAMES:
        name = name.replace(old.replace(" ", ""), new.replace(" ", ""))
    return name if "-" in name else name + "-Regular"


def rebuild_dcaron(font):
    cmap = font.getBestCmap()
    glyf, hmtx = font["glyf"], font["hmtx"]
    d_name, dcaron_name, caron_name = cmap[ord("d")], cmap[0x010F], cmap[0x02C7]
    d_glyph, caron_glyph = glyf[d_name], glyf[caron_name]
    d_glyph.recalcBounds(glyf)
    caron_glyph.recalcBounds(glyf)

    slant = math.tan(math.radians(-font["post"].italicAngle))
    d_width = hmtx[d_name][0]
    dy = (d_glyph.yMax + GAP) - caron_glyph.yMin
    caron_mid_y = (caron_glyph.yMin + caron_glyph.yMax) / 2
    caron_mid_x = (caron_glyph.xMin + caron_glyph.xMax) / 2
    # Hedef: hasegin yeni yuksekligindeki egik eksen uzerinde ortalanmasi.
    dx = round(d_width / 2 + (caron_mid_y + dy) * slant - caron_mid_x)

    new = Glyph()
    new.numberOfContours = -1
    new.components = []
    for name, x, y in ((d_name, 0, 0), (caron_name, dx, dy)):
        comp = GlyphComponent()
        comp.glyphName = name
        comp.x, comp.y = x, y
        comp.flags = 0x0002 | 0x0004  # ARGS_ARE_XY_VALUES | ROUND_XY_TO_GRID
        new.components.append(comp)
    glyf[dcaron_name] = new
    hmtx[dcaron_name] = hmtx[d_name]  # kanca genisligi gitti, d'nin metrigi geri geldi
    return dx, dy


def rename(font):
    names = font["name"]
    for rec in names.names:
        if rec.nameID in KEEP_NAME_IDS:
            continue
        s = rec.toUnicode()
        for old, new in RENAMES:
            s = s.replace(old, new)
        if rec.nameID == 5:
            s = f"{s}; {VERSION_TAG}"
        names.setName(s, rec.nameID, rec.platformID, rec.platEncID, rec.langID)
    for rec in names.names:
        if rec.nameID in FONT_NAME_IDS:
            s = rec.toUnicode()
            assert "Bitstream" not in s and "Vera" not in s and "DejaVu" not in s, (rec.nameID, s)


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    for style in STYLES:
        font = TTFont(os.path.join(SRC_DIR, style + ".ttf"))
        dx, dy = rebuild_dcaron(font)
        rename(font)
        # Cihaz metrigi tablolari eski genislikleri tasir; istege bagli olduklari icin atilir.
        for tag in ("hdmx", "LTSH", "VDMX"):
            if tag in font:
                del font[tag]
        path = os.path.join(OUT_DIR, out_name(style) + ".ttf")
        font.save(path)
        print(f"{path:45s} dx={dx:5d} dy={dy:5d}")


if __name__ == "__main__":
    main()
