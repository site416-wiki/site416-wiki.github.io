from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(r"C:\Users\MyHP _)\.gemini\antigravity\scratch\site-416-wiki")
src = Image.open(ROOT / "public" / "images" / "ica-hero-clean.jpg").convert("RGBA")
w, h = src.size

# Build a clean feathered alpha mask around both ICA operatives (heads + shoulders + torsos)
# Image is 1024x674
mask = Image.new("L", (w, h), 0)
draw = ImageDraw.Draw(mask)

# Left operative (hair, head, shoulders, torso)
left_poly = [
    (int(w * 0.215), h),
    (int(w * 0.215), int(h * 0.53)),
    (int(w * 0.320), int(h * 0.515)),
    (int(w * 0.325), int(h * 0.435)),
    (int(w * 0.342), int(h * 0.382)),
    (int(w * 0.370), int(h * 0.355)),
    (int(w * 0.398), int(h * 0.348)),
    (int(w * 0.428), int(h * 0.368)),
    (int(w * 0.445), int(h * 0.415)),
    (int(w * 0.448), int(h * 0.475)),
    (int(w * 0.442), int(h * 0.515)),
    (int(w * 0.525), int(h * 0.505)),
    (int(w * 0.542), int(h * 0.650)),
    (int(w * 0.530), h),
]
draw.polygon(left_poly, fill=255)

# Right operative (hair, head, shoulders, torso)
right_poly = [
    (int(w * 0.555), h),
    (int(w * 0.558), int(h * 0.530)),
    (int(w * 0.618), int(h * 0.505)),
    (int(w * 0.618), int(h * 0.420)),
    (int(w * 0.635), int(h * 0.368)),
    (int(w * 0.665), int(h * 0.340)),
    (int(w * 0.700), int(h * 0.332)),
    (int(w * 0.735), int(h * 0.358)),
    (int(w * 0.760), int(h * 0.415)),
    (int(w * 0.765), int(h * 0.495)),
    (int(w * 0.875), int(h * 0.515)),
    (int(w * 0.895), h),
]
draw.polygon(right_poly, fill=255)

# Soft 2px feather on mask edges for seamless compositing over the giant ICA text
mask = mask.filter(ImageFilter.GaussianBlur(radius=2.0))

fg = src.copy()
fg.putalpha(mask)
out_path = ROOT / "public" / "images" / "ica-foreground.png"
fg.save(out_path)
print(f"Saved {out_path} ({w}x{h})")
