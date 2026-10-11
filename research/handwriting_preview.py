# -*- coding: utf-8 -*-
"""Bulgar Latin alfabesinin el yazısı önizlemesi (research/el-yazisi-onizleme.png).

Sistemdeki hazır el yazısı fontlarıyla çizilir; bunlar proje için tasarlanmış bir okul el yazısı
değildir, yalnız alfabenin el yazısında nasıl duracağı hakkında fikir verir.
ď: fontların kendi glifi Çek biçimidir (kancalı). Burada proje biçimi kullanılır: d çizilir,
üstüne fontun kendi hašek işareti (U+02C7) yerleştirilir.
Kullanım: python -I research/handwriting_preview.py
"""
import os, sys
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
FONTS_DIR = os.path.join(os.environ.get("WINDIR", "C:/Windows"), "Fonts")
# (ad, dosya, hašeğin d genişliği içindeki yatay konumu, eğim düzeltmesi)
FACES = [("Segoe Script", "segoesc.ttf", 0.62, 0.0), ("Segoe Print", "segoepr.ttf", 0.60, 0.0),
         ("Mistral", "MISTRAL.TTF", 0.72, 0.0), ("Gabriola", "Gabriola.ttf", 0.62, 0.0)]
UPPER = "A B V G D Ď E Ž Z I J K L M N O P R S T U F H C Č Š Y Ö Ü Ä"
LOWER = "a b v g d ď e ž z i j k l m n o p r s t u f h c č š y ö ü ä"
LINES = ["Sofija e stolicata na Bylgarija. Vsäka sutrin Julija jade jabylka i pie čaj.",
         "Šoföryt na avtobusa objavi, če spirkata pred poštata näma da raboti do juli.",
         "Včera na objad tä objasni zašto ďuďeto ne se nadäva na štastie.",
         "Sinöto more, žyltijat päsyk i bälata kyšta ostanaha v spomenite ì zavinagi."]
W, PAD, INK, MUTE = 1800, 60, (25, 30, 45), (120, 125, 135)


def ink(font, ch):
    """Glifin gerçek mürekkep kutusu, çizim başlangıcına göre (getbbox taban çizgisine kadar uzanır, yetmez)."""
    im = Image.new("L", (font.size * 4, font.size * 4), 0)
    ImageDraw.Draw(im).text((font.size, font.size), ch, font=font, fill=255)
    l, t, r, b = im.getbbox()
    return l - font.size, t - font.size, r - font.size, b - font.size


def draw_text(d, x, y, text, font, xfrac, slant):
    """Metni çizer; ď için d + üstte hašek (build_fonts.py ile aynı yerleşim: d'nin tepesinin üstünde,
    harf genişliğinin ortasında, eğik fontlarda eğime göre kaydırılmış). Dönen değer: bitiş x'i."""
    caron = "ˇ"
    for ch in text:
        if ch == "ď":
            d.text((x, y), "d", font=font, fill=INK)
            dl, dt, dr, db = ink(font, "d")
            cl, ct, cr, cb = ink(font, caron)
            gap = (db - dt) * 0.06
            cx = x + dl + (dr - dl) * xfrac - (cl + cr) / 2 + (db - dt) * slant
            cy = y + dt - gap - cb
            d.text((cx, cy), caron, font=font, fill=INK)
            x += font.getlength("d")
        else:
            d.text((x, y), ch, font=font, fill=INK)
            x += font.getlength(ch)
    return x


def render(faces, out_name):
    label = ImageFont.truetype(os.path.join(FONTS_DIR, "segoeui.ttf"), 26)
    blocks = []
    for name, file, xfrac, slant in faces:
        path = os.path.join(FONTS_DIR, file)
        if not os.path.exists(path):
            continue
        big = ImageFont.truetype(path, 60); txt = ImageFont.truetype(path, 46)
        # satırlar sığmazsa küçült
        while max(txt.getlength(l) for l in LINES) > W - 2 * PAD and txt.size > 24:
            txt = ImageFont.truetype(path, txt.size - 2)
        while max(big.getlength(UPPER), big.getlength(LOWER)) > W - 2 * PAD and big.size > 24:
            big = ImageFont.truetype(path, big.size - 2)
        blocks.append((name, big, txt, xfrac, slant))
    h = PAD + sum(60 + 2 * int(b[1].size * 1.95) + len(LINES) * int(b[2].size * 1.85) + 50 for b in blocks)
    img = Image.new("RGB", (W, h), "white"); d = ImageDraw.Draw(img)
    y = PAD
    for name, big, txt, xfrac, slant in blocks:
        d.text((PAD, y), name, font=label, fill=MUTE); y += 52
        for row in (UPPER, LOWER):
            draw_text(d, PAD, y, row, big, xfrac, slant); y += int(big.size * 1.95)
        for line in LINES:
            draw_text(d, PAD, y, line, txt, xfrac, slant); y += int(txt.size * 1.85)
        y += 20; d.line((PAD, y, W - PAD, y), fill=(225, 228, 232), width=2); y += 38
    out = os.path.join(HERE, out_name)
    img.save(out)
    print("yazildi:", os.path.basename(out), img.size, "font sayisi:", len(blocks))


def main():
    render(FACES, "el-yazisi-onizleme.png")      # dört font: numune sayfası
    render(FACES[:2], "el-yazisi-tez.png")       # iki font: tez (sayfaya sığması için)


if __name__ == "__main__":
    main()
