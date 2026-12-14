from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(r"C:\Users\MyHP _)\.gemini\antigravity\scratch\site-416-wiki")
UP = Path(r"C:\Users\MyHP _)\.gemini\antigravity\brain\50a8264c-6c95-411a-9cff-5077bc248e67\.user_uploaded")
OUT = ROOT / "public" / "images"
OUT.mkdir(parents=True, exist_ok=True)

# 1. Official DRI logo: preserve green magnifying glass, turn dark atom crisp white so it pops on dark bg
logo = Image.open(UP / "media_1797202972814_e32a08a8.png").convert("RGBA")
px = list(logo.getdata())
new_px = []
for r, g, b, a in px:
    if a < 20:
        new_px.append((0, 0, 0, 0))
    elif r < 55 and g < 55 and b < 55:
        # Dark black atom lines -> crisp white
        new_px.append((235, 245, 238, a))
    else:
        new_px.append((r, g, b, a))
logo.putdata(new_px)
logo.save(OUT / "dri-logo.png")

# 2. DRI Hero (dark security/containment gate): crop top 7% (Roblox UI) & bottom 7% (Moderator bar)
hero = Image.open(UP / "media_1797202817634_e30eb8bc.jpg").convert("RGB")
w, h = hero.size
hero_clean = hero.crop((0, int(h * 0.075), w, int(h * 0.91)))
hero_clean.save(OUT / "dri-hero-clean.jpg", quality=92)

# 3. DRI Team photo: patch out the green chat bubbles & white Glory to DRI bubble at top
team = Image.open(UP / "media_1797202808631_214336eb.jpg").convert("RGB")
tw, th = team.size
tpx = team.load()
for (x0f, y0f, x1f, y1f) in [(0.10, 0.19, 0.19, 0.28), (0.20, 0.08, 0.37, 0.34)]:
    x0, x1 = int(tw * x0f), int(tw * x1f)
    y0, y1 = int(th * y0f), int(th * y1f)
    for y in range(y0, y1):
        lref = tpx[max(0, x0 - 4), y]
        rref = tpx[min(tw - 1, x1 + 4), y]
        for x in range(x0, x1):
            t = (x - x0) / max(1, (x1 - x0))
            tpx[x, y] = (
                int(lref[0] * (1 - t) + rref[0] * t),
                int(lref[1] * (1 - t) + rref[1] * t),
                int(lref[2] * (1 - t) + rref[2] * t),
            )
    crop = team.crop((max(0, x0 - 2), max(0, y0 - 2), min(tw, x1 + 2), min(th, y1 + 2)))
    team.paste(crop.filter(ImageFilter.GaussianBlur(radius=1.2)), (max(0, x0 - 2), max(0, y0 - 2)))
team.save(OUT / "dri-team-clean.jpg", quality=92)

print(f"Saved dri-logo.png {logo.size}, dri-hero-clean.jpg {hero_clean.size}, dri-team-clean.jpg {team.size}")
