from pathlib import Path
from PIL import Image

UP = Path(r"C:\Users\MyHP _)\.gemini\antigravity\brain\50a8264c-6c95-411a-9cff-5077bc248e67\.user_uploaded")
OUT = Path(r"C:\Users\MyHP _)\.gemini\antigravity\scratch\site-416-wiki\public\images")
OUT.mkdir(parents=True, exist_ok=True)

# 1. Official EC Logo with transparent background
logo = Image.open(UP / "media_1797190385865_82686201.png").convert("RGBA")
px = logo.getdata()
new_px = []
for r, g, b, a in px:
    # Smooth alpha based on luminance so anti-aliased edges stay crisp
    lum = int(0.299 * r + 0.587 * g + 0.114 * b)
    if lum < 25:
        new_px.append((255, 255, 255, 0))
    else:
        new_px.append((r, g, b, min(255, lum)))
logo.putdata(new_px)
logo.save(OUT / "ec-logo.png")

# 2. Group shot (EC + Omega-1)
escort = Image.open(UP / "media_1797190420773_9d4ea2af.jpg").convert("RGB")
escort.save(OUT / "ec-hero-escort.jpg", quality=92)

# 3. Subterranean sector escort shot
sector = Image.open(UP / "media_1797190433473_423ed0dd.jpg").convert("RGB")
sector.save(OUT / "ec-sector.jpg", quality=92)

# 4. Briefing room shot — crop top 10% to completely remove Roblox top-left UI icons
briefing = Image.open(UP / "media_1797190722231_6799f95b.jpg").convert("RGB")
w, h = briefing.size
crop_top = int(h * 0.10)
briefing_cropped = briefing.crop((0, crop_top, w, h))
briefing_cropped.save(OUT / "ec-briefing-clean.jpg", quality=92)

print(f"Saved ec-logo.png {logo.size}, ec-hero-escort.jpg {escort.size}, ec-sector.jpg {sector.size}, ec-briefing-clean.jpg {briefing_cropped.size}")
