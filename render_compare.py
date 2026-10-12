"""Сравнява всички генерирани стилове в едно изображение: fonts/ -> compare.png"""
import glob
import os
import sys

from PIL import Image, ImageDraw, ImageFont

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

SAMPLE = "Ďď rď Aď ďa ďuďe Ďob nadživeja štastie Sofija näma Öö Üü Ää Yy"
SRC = os.path.join("dejavu-fonts-ttf-2.37", "ttf")
paths = [os.path.join(SRC, "DejaVuSans.ttf")] + sorted(glob.glob("fonts/*.ttf"))
ROW = 92
img = Image.new("RGB", (1900, 20 + ROW * len(paths)), "white")
draw = ImageDraw.Draw(img)
label = ImageFont.truetype(os.path.join(SRC, "DejaVuSans.ttf"), 18)
for i, path in enumerate(paths):
    y = 10 + i * ROW
    name = os.path.basename(path).replace(".ttf", "") + ("  (изходен шрифт: чешка кукичка)" if "DejaVu" in path else "")
    draw.text((20, y), name, font=label, fill="gray")
    draw.text((20, y + 22), SAMPLE, font=ImageFont.truetype(path, 52), fill="black")
img.save("compare.png")
print("compare.png е записан,", len(paths), "реда")
