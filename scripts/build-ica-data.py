import json
import re
from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(r"C:\Users\MyHP _)\.gemini\antigravity\scratch\site-416-wiki")
UP = Path(r"C:\Users\MyHP _)\.gemini\antigravity\brain\50a8264c-6c95-411a-9cff-5077bc248e67\.user_uploaded")
OUT_IMG = ROOT / "public" / "images"
OUT_IMG.mkdir(parents=True, exist_ok=True)

# 1. Copy ICA interrogation & agents photos
Image.open(UP / "media_1797197543612_e23cdc66.jpg").convert("RGB").save(OUT_IMG / "ica-interrogation.jpg", quality=92)
Image.open(UP / "media_1797197756558_e67e166a.jpg").convert("RGB").save(OUT_IMG / "ica-agents.jpg", quality=92)

# 2. Remove chat bubbles cleanly from the 3rd red-lit ICA photo by cloning the clean panel directly above
hero = Image.open(UP / "media_1797197782732_43890ab3.jpg").convert("RGB")
w, h = hero.size
px = hero.load()

x0, x1 = int(w * 0.245), int(w * 0.538)
y0, y1 = int(h * 0.200), int(h * 0.320)

# Replace the entire bubble zone with clean horizontal interpolation from left/right wall edges
for y in range(y0, y1):
    left_ref = px[x0 - 6, y]
    right_ref = px[x1 + 6, y]
    for x in range(x0, x1):
        t = (x - x0) / max(1, (x1 - x0))
        nr = int(left_ref[0] * (1 - t) + right_ref[0] * t)
        ng = int(left_ref[1] * (1 - t) + right_ref[1] * t)
        nb = int(left_ref[2] * (1 - t) + right_ref[2] * t)
        px[x, y] = (nr, ng, nb)

# Also remove the tiny speech pointer triangle right above the red doorframe (y=0.320..0.334, x=0.375..0.405)
px0, px1 = int(w * 0.375), int(w * 0.405)
py0, py1 = int(h * 0.318), int(h * 0.335)
for y in range(py0, py1):
    left_ref = px[px0 - 4, y]
    right_ref = px[px1 + 4, y]
    for x in range(px0, px1):
        t = (x - px0) / max(1, (px1 - px0))
        px[x, y] = (
            int(left_ref[0] * (1 - t) + right_ref[0] * t),
            int(left_ref[1] * (1 - t) + right_ref[1] * t),
            int(left_ref[2] * (1 - t) + right_ref[2] * t),
        )

patch = hero.crop((x0 - 3, y0 - 3, x1 + 3, py1 + 2)).filter(ImageFilter.GaussianBlur(radius=1.0))
hero.paste(patch, (x0 - 3, y0 - 3))
hero.save(OUT_IMG / "ica-hero-clean.jpg", quality=92)
print(f"Saved ica-hero-clean.jpg ({w}x{h}), ica-agents.jpg, ica-interrogation.jpg")

# 3. Parse Code of Law (code-of-law.md) into structured Acts & Statutes JSON (zero em dashes)
raw = (ROOT / "scraped-data" / "code-of-law.md").read_text(encoding="utf-8")
lines = raw.splitlines()

acts = []
current_act = None
current_statute = None

def clean(s: str) -> str:
    s = s.replace("\u2014", " - ").replace("—", " - ")
    s = re.sub(r"\*\*([^*]+)\*\*", r"\1", s)
    s = re.sub(r"\*([^*]+)\*", r"\1", s)
    s = re.sub(r"\s{2,}", " ", s)
    return s.strip()

for line in lines:
    t = line.strip()
    if not t or t == "---":
        continue
    m_act = re.match(r'^#{1,2}\s+(.+)$', t)
    if m_act:
        title = clean(m_act.group(1))
        if title.lower().startswith("document"):
            current_act = None
            continue
        act_num_m = re.search(r'\((\d+)\)', title)
        act_id = act_num_m.group(1) if act_num_m else str(len(acts) + 1)
        short = re.sub(r'\s*\(\d+\)\s*', '', title).strip()
        current_act = {
            "id": act_id,
            "title": title,
            "shortTitle": short,
            "statutes": [],
        }
        acts.append(current_act)
        current_statute = None
        continue

    if current_act is None:
        continue

    m_stat = re.match(r'^#{3,4}\s+(.+)$', t)
    if m_stat:
        heading = clean(m_stat.group(1))
        current_statute = {
            "id": f"act-{current_act['id']}-s{len(current_act['statutes']) + 1}",
            "heading": heading,
            "paragraphs": [],
        }
        current_act["statutes"].append(current_statute)
        continue

    if current_statute is not None:
        cleaned = clean(t)
        if cleaned:
            current_statute["paragraphs"].append(cleaned)

out_json = ROOT / "src" / "data" / "col-structured.json"
out_json.write_text(json.dumps(acts, indent=2, ensure_ascii=False), encoding="utf-8")
total_stats = sum(len(a["statutes"]) for a in acts)
print(f"Wrote col-structured.json: {len(acts)} acts, {total_stats} statutes")
