# ファビコン（favicon.ico・apple-touch-icon.png）と、SNSで共有したときの画像（assets/og.png、1200×630）を作り直します。
#   pip install pillow
#   python3 tools/build_images.py
# 共有画像の文字は、サイト名を変えても作り直さずに済むように、サイト名ではなく短い説明（下の TEXT）にしています。
# 日本語のフォントは、OSに入っているものを下の FONTS の順に探して使います（画像の中に描くだけで、サイトでは読み込みません）。
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NAVY, CREAM, WHITE = (31, 95, 143), (255, 255, 255), (255, 255, 255)
TEXT = ["心と体の不調、人間関係の悩みに、", "知識と頼れる窓口を。"]
SUB = "悩みをやわらげる知識・今日からできること・相談窓口と制度"
FONTS = [
    r"C:\Windows\Fonts\YuGothB.ttc", r"C:\Windows\Fonts\meiryob.ttc", r"C:\Windows\Fonts\meiryo.ttc",
    "/System/Library/Fonts/ヒラギノ角ゴシック W6.ttc", "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc",
]


def font(size):
    for p in FONTS:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    raise SystemExit("日本語のフォントが見つかりません。FONTS にパスを足してください。")


def heart(d, box, fill):
    # favicon.svg と同じハートの形を、box(x, y, 大きさ) に描く
    x, y, s = box
    k = s / 64.0
    pts = []
    import math
    for i in range(200):
        t = 2 * math.pi * i / 200
        hx = 16 * math.sin(t) ** 3
        hy = 13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)
        pts.append((x + (32 + hx * 1.15) * k, y + (31 - hy * 1.15) * k))
    d.polygon(pts, fill=fill)


def icon(size):
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=int(size * 0.22), fill=NAVY)
    heart(d, (0, 0, size), CREAM)
    return im


icon(180).convert("RGB").save(os.path.join(ROOT, "apple-touch-icon.png"))
icon(64).save(os.path.join(ROOT, "favicon.ico"), sizes=[(16, 16), (32, 32), (48, 48)])

og = Image.new("RGB", (1200, 630), WHITE)
d = ImageDraw.Draw(og)
d.rectangle([0, 0, 1200, 24], fill=NAVY)
d.rectangle([0, 606, 1200, 630], fill=NAVY)
og.paste(icon(120), (90, 110), icon(120))
f1, f2 = font(64), font(32)
y = 280
for line in TEXT:
    d.text((90, y), line, font=f1, fill=(31, 35, 40))
    y += 92
d.text((90, y + 30), SUB, font=f2, fill=(74, 82, 92))
os.makedirs(os.path.join(ROOT, "assets"), exist_ok=True)
og.save(os.path.join(ROOT, "assets", "og.png"), optimize=True)
print("favicon.ico, apple-touch-icon.png, assets/og.png を作りました")
