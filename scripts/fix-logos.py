from pathlib import Path
from PIL import Image

UP = Path(r"C:\Users\MyHP _)\.gemini\antigravity\brain\50a8264c-6c95-411a-9cff-5077bc248e67\.user_uploaded")
OUT = Path(r"C:\Users\MyHP _)\.gemini\antigravity\scratch\site-416-wiki\public\images")
OUT.mkdir(parents=True, exist_ok=True)

# 1. Fix Omega-1 logo: preserve existing transparency, turn opaque dark pixels crisp white
o1_src = UP / "media_1797191898179_d86fed53.png"
img = Image.open(o1_src).convert("RGBA")
px = list(img.getdata())
new_px = []
for r, g, b, a in px:
    if a < 20:
        new_px.append((255, 255, 255, 0))
    else:
        lum = int(0.299 * r + 0.587 * g + 0.114 * b)
        # If pixel is bright white (from a white background), make transparent; if dark ink, make white
        ink = 255 - lum
        final_alpha = int((ink / 255.0) * a)
        if final_alpha < 20:
            new_px.append((255, 255, 255, 0))
        else:
            new_px.append((255, 255, 255, final_alpha))
img.putdata(new_px)
img.save(OUT / "o1-logo.png")

# 2. Copy official FAD logo (preserving transparency)
fad_src = UP / "media_1797194728407_8063d246.png"
fad = Image.open(fad_src).convert("RGBA")
fad.save(OUT / "fad-logo.png")

print(f"Saved o1-logo.png {img.size} and fad-logo.png {fad.size}")
