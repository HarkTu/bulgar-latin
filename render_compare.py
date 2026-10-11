"""Uretilen tum stilleri tek gorselde karsilastirir: fonts/ -> compare.png"""
import glob
import os

from PIL import Image, ImageDraw, ImageFont

SAMPLE = "Ďď rď Aď ďa ďuďe Ďob nadživeja štastie Sofija näma Öö Üü Ää Yy"
SRC = os.path.join("dejavu-fonts-ttf-2.37", "ttf")
paths = [os.path.join(SRC, "DejaVuSans.ttf")] + sorted(glob.glob("fonts/*.ttf"))
ROW = 92
img = Image.new("RGB", (1500, 20 + ROW * len(paths)), "white")
draw = ImageDraw.Draw(img)
label = ImageFont.truetype(os.path.join(SRC, "DejaVuSans.ttf"), 18)
for i, path in enumerate(paths):
    y = 10 + i * ROW
    name = os.path.basename(path).replace(".ttf", "") + ("  (kaynak: Cek kancasi)" if "DejaVu" in path else "")
    draw.text((20, y), name, font=label, fill="gray")
    draw.text((20, y + 22), SAMPLE, font=ImageFont.truetype(path, 52), fill="black")
img.save("compare.png")
print("compare.png yazildi,", len(paths), "satir")
