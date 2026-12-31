#!/usr/bin/env python3
"""Ghép dải khung hình của nhiều icon để điều phối nhìn một lần.
python3 scripts/motion-vat/dai.py <thư mục ảnh trong khung> <thư mục ảnh tự do> <tên,tên> <ảnh ra.png> [--day]
Mặc định mỗi icon 2 dải (một style trong khung, một style tự do, đổi chéo theo thứ tự icon); --day: 4 dải."""
import sys
from PIL import Image, ImageDraw

day = "--day" in sys.argv
trong, tu_do, ten, ra = [a for a in sys.argv[1:] if a != "--day"]
ten = ten.split(",")
cao = 4 if day else 2
o = Image.new("RGB", (1212, len(ten) * (cao * 202 + 4)), "#888")
for i, n in enumerate(ten):
    dai = [(trong, 0), (trong, 2), (tu_do, 1), (tu_do, 3)] if day else [(trong, [0, 2, 1, 3][i % 4]), (tu_do, [2, 1, 3, 0][i % 4])]
    y = i * (cao * 202 + 4)
    for j, (d, s) in enumerate(dai):
        o.paste(Image.open(f"{d}/{n}.png").convert("RGB").crop((0, s * 202, 1212, s * 202 + 202)), (0, y + j * 202))
    ImageDraw.Draw(o).text((2, y + 2), n, fill="red")
o.save(ra)
