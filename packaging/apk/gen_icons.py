# -*- coding: utf-8 -*-
"""Иконите на езиковия пакет за AnySoftKeyboard (генерирани; не се редактират на ръка).

  res/drawable-<dpi>/ic_status_bulgarlatin.png   икона в лентата на състоянието: „bl“ в бяло на прозрачен фон
                                                 (размерите са тези на addons/gradle/language_pack_lib.gradle на AnySoftKeyboard)
  res/mipmap-<dpi>/ic_launcher.png               икона на приложението: „BL“ в бяло върху кръг

Употреба (от корена на хранилището; нужен е pillow): python packaging/apk/gen_icons.py
Шрифтът е Bulgar Latin Bold от fonts/.
"""
import os
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
FONT = os.path.join(ROOT, "fonts", "BulgarLatin-Bold.ttf")
STATUS = [("xxxhdpi", 96, 80), ("xxhdpi", 72, 62), ("xhdpi", 48, 40), ("hdpi", 36, 32), ("mdpi", 24, 22)]
LAUNCHER = [("xxxhdpi", 192), ("xxhdpi", 144), ("xhdpi", 96), ("hdpi", 72), ("mdpi", 48)]


def text_image(size, text, font_px, fill, background=None, circle=None):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if circle:
        d.ellipse((0, 0, size - 1, size - 1), fill=circle)
    font = ImageFont.truetype(FONT, font_px)
    x0, y0, x1, y1 = d.textbbox((0, 0), text, font=font)
    d.text(((size - (x1 - x0)) / 2 - x0, (size - (y1 - y0)) / 2 - y0), text, font=font, fill=fill)
    return img


def save(img, rel):
    path = os.path.join(HERE, "res", rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img.save(path, optimize=True)
    print(rel, img.size)


for dpi, size, font_px in STATUS:
    save(text_image(size, "bl", font_px, (255, 255, 255, 255)), f"drawable-{dpi}/ic_status_bulgarlatin.png")
for dpi, size in LAUNCHER:
    save(text_image(size, "BL", int(size * 0.5), (255, 255, 255, 255), circle=(30, 64, 120, 255)), f"mipmap-{dpi}/ic_launcher.png")
