from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(r"C:\Users\MyHP _)\.gemini\antigravity\scratch\site-416-wiki")
UP = Path(r"C:\Users\MyHP _)\.gemini\antigravity\brain\50a8264c-6c95-411a-9cff-5077bc248e67\.user_uploaded")
OUT = ROOT / "public" / "images"
OUT.mkdir(parents=True, exist_ok=True)

# 1. Official AMI logo (preserve transparency)
Image.open(UP / "media_1797204030989_cacd1929.png").convert("RGBA").save(OUT / "ami-logo.png")

# 2. Auditorium & Sentinels poster
Image.open(UP / "media_1797203968868_2ac365d2.jpg").convert("RGB").save(OUT / "ami-auditorium.jpg", quality=92)
Image.open(UP / "media_1797203992118_2926e9f2.jpg").convert("RGB").save(OUT / "ami-sentinels-poster.jpg", quality=92)

# 3. Third image (AMI team lineup): crop top 8% to remove Roblox UI, patch out overhead name tags
raw_hero = Image.open(UP / "media_1797204013374_125fe3d4.jpg").convert("RGB")
rw, rh = raw_hero.size
crop_top = int(rh * 0.085)
hero = raw_hero.crop((0, crop_top, rw, rh))
w, h = hero.size
px = hero.load()

# Overhead name tags sit in the uniform dark horizontal wall strip y=[0.315*h .. 0.425*h], x=[0.10*w .. 0.89*w]
# Cleanly clone the clean wall strip directly above (y - 36px) to remove name tags without touching heads
y0, y1 = int(h * 0.315), int(h * 0.425)
x0, x1 = int(w * 0.10), int(w * 0.89)
for y in range(y0, y1):
    src_y = max(0, y - int(h * 0.08))
    for x in range(x0, x1):
        r, g, b = px[x, y]
        # Replace bright/colored tag text pixels while leaving dark hair/helmets intact
        if (r > 70 and g > 70 and b > 70) or (b > r + 25):
            px[x, y] = px[x, src_y]

patch = hero.crop((x0, y0, x1, y1)).filter(ImageFilter.GaussianBlur(radius=0.8))
hero.paste(patch, (x0, y0))
hero.save(OUT / "ami-hero-clean.jpg", quality=92)

# 4. Foreground cutout PNG of the AMI team row (so giant "AMI" text sits cleanly BEHIND their heads!)
hero_rgba = hero.convert("RGBA")
mask = Image.new("L", (w, h), 0)
draw = ImageDraw.Draw(mask)

# Trace along the tops of all 10 AMI figures across the center row
team_poly = [
    (int(w * 0.09), h),
    (int(w * 0.095), int(h * 0.50)),
    (int(w * 0.125), int(h * 0.435)),  # leftmost doctor head
    (int(w * 0.175), int(h * 0.435)),
    (int(w * 0.215), int(h * 0.415)),  # Dr. Julss head
    (int(w * 0.255), int(h * 0.425)),
    (int(w * 0.295), int(h * 0.405)),  # Sentinel helmet
    (int(w * 0.345), int(h * 0.435)),
    (int(w * 0.385), int(h * 0.430)),
    (int(w * 0.440), int(h * 0.410)),  # Center white-hair doctor
    (int(w * 0.485), int(h * 0.395)),  # Back-center figure
    (int(w * 0.545), int(h * 0.405)),  # Dr. Zeta V. head
    (int(w * 0.585), int(h * 0.435)),
    (int(w * 0.625), int(h * 0.435)),
    (int(w * 0.685), int(h * 0.435)),
    (int(w * 0.755), int(h * 0.415)),  # Right Sentinel helmet
    (int(w * 0.825), int(h * 0.415)),  # Far-right Sentinel helmet
    (int(w * 0.875), int(h * 0.49)),
    (int(w * 0.895), h),
]
draw.polygon(team_poly, fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(radius=2.0))
hero_rgba.putalpha(mask)
hero_rgba.save(OUT / "ami-foreground.png")

print(f"Saved AMI assets: hero {hero.size}, fg {hero_rgba.size}")
