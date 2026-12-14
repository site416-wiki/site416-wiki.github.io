from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(r"C:\Users\MyHP _)\.gemini\antigravity\scratch\site-416-wiki")
UP = Path(r"C:\Users\MyHP _)\.gemini\antigravity\brain\50a8264c-6c95-411a-9cff-5077bc248e67\.user_uploaded")
OUT = ROOT / "public" / "images"
OUT.mkdir(parents=True, exist_ok=True)

# 1. Official CDRP logo (preserve transparency)
logo = Image.open(UP / "media_1797200483668_f0670e32.png").convert("RGBA")
logo.save(OUT / "cdrp-logo.png")


def patch_rect_horiz(img: Image.Image, x0f: float, y0f: float, x1f: float, y1f: float, blur: float = 1.2):
    w, h = img.size
    px = img.load()
    x0, x1 = int(w * x0f), int(w * x1f)
    y0, y1 = int(h * y0f), int(h * y1f)
    for y in range(y0, y1):
        lx = max(0, x0 - 5)
        rx = min(w - 1, x1 + 5)
        left_ref = px[lx, y]
        right_ref = px[rx, y]
        for x in range(x0, x1):
            t = (x - x0) / max(1, (x1 - x0))
            px[x, y] = (
                int(left_ref[0] * (1 - t) + right_ref[0] * t),
                int(left_ref[1] * (1 - t) + right_ref[1] * t),
                int(left_ref[2] * (1 - t) + right_ref[2] * t),
            )
    if blur > 0:
        crop = img.crop((max(0, x0 - 2), max(0, y0 - 2), min(w, x1 + 2), min(h, y1 + 2)))
        img.paste(crop.filter(ImageFilter.GaussianBlur(radius=blur)), (max(0, x0 - 2), max(0, y0 - 2)))


# 2. Image #3 (Briefing Wall — main CDRP Hero): remove ESCORT/rtag/ntag + both chat bubbles
hero = Image.open(UP / "media_1797200577191_973b5a0a.jpg").convert("RGB")
# Left ESCORT + rtag + ntag + chat bubble ("do you understand these conditions.")
patch_rect_horiz(hero, 0.11, 0.35, 0.37, 0.53, blur=1.2)
# Right Class-D green ntag + chat bubble ("Yeah, i think so.")
patch_rect_horiz(hero, 0.57, 0.35, 0.74, 0.455, blur=1.0)
hero.save(OUT / "cdrp-hero-clean.jpg", quality=92)

# 3. Image #2 (Corridor Escort): crop/clean floating ESCORT + Snailyeet11 + small chat bubble
escort = Image.open(UP / "media_1797200564750_2e75c7e4.jpg").convert("RGB")
patch_rect_horiz(escort, 0.30, 0.19, 0.76, 0.415, blur=1.4)
patch_rect_horiz(escort, 0.67, 0.19, 0.85, 0.25, blur=1.2)
escort.save(OUT / "cdrp-escort-clean.jpg", quality=92)

# 4. Image #4 (Warden & Type-II): remove top tags & chat bubbles by cropping cleanly to bottom-focused square/wide or patching
warden = Image.open(UP / "media_1797200697590_9ecb907f.jpg").convert("RGB")
patch_rect_horiz(warden, 0.06, 0.06, 0.77, 0.36, blur=1.4)
warden.save(OUT / "cdrp-warden-clean.jpg", quality=92)

print("Saved cdrp-logo.png, cdrp-hero-clean.jpg, cdrp-escort-clean.jpg, cdrp-warden-clean.jpg")
