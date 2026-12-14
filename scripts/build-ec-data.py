import json
import re
from pathlib import Path
from PIL import Image

ROOT = Path(r"C:\Users\MyHP _)\.gemini\antigravity\scratch\site-416-wiki")

# 1. Process Omega-1 logo (black on white -> crisp white on transparent)
candidates = [
    Path(r"C:\Users\MyHP _)\.gemini\antigravity\brain\50a8264c-6c95-411a-9cff-5077bc248e67\.user_uploaded\media_1797191898179_d86fed53.png"),
    Path(r"C:\Users\MyHP _)\.gemini\antigravity\brain\tempmediaStorage\media_1797191898179_d86fed53.png"),
]
o1_src = next((p for p in candidates if p.exists()), None)
if o1_src:
    o1_out = ROOT / "public" / "images" / "o1-logo.png"
    img = Image.open(o1_src).convert("RGBA")
    px = list(img.getdata())
    new_px = []
    for r, g, b, a in px:
        lum = int(0.299 * r + 0.587 * g + 0.114 * b)
        inv_alpha = 255 - lum
        if inv_alpha < 25:
            new_px.append((255, 255, 255, 0))
        else:
            new_px.append((255, 255, 255, min(255, inv_alpha)))
    img.putdata(new_px)
    img.save(o1_out)
    print(f"Saved o1-logo.png {img.size} from {o1_src}")
else:
    print("WARNING: o1 logo source not found in candidates")

# 2. Parse Code of Ethics into structured Articles + Subarticles JSON (zero em dashes)
raw = (ROOT / "scraped-data" / "code-of-ethics.md").read_text(encoding="utf-8")
lines = raw.splitlines()

articles = []
current_article = None
current_sub = None

def clean_text(s: str) -> str:
    s = s.replace("\u2014", " - ").replace("—", " - ")
    s = re.sub(r"\*\*([^*]+)\*\*", r"\1", s)
    s = re.sub(r"\*([^*]+)\*", r"\1", s)
    s = s.replace("\\[", "[").replace("\\]", "]").replace("\\_", "_")
    s = re.sub(r"\s{2,}", " ", s)
    return s.strip()

for line in lines:
    t = line.strip()
    if not t or t == "---":
        continue

    # Match Article header: # 〕Article I — ... or ## 〕Article IX — ...
    m_art = re.match(r'^#{1,2}\s*〕?Article\s+([IVX]+)\s*[—\-]+\s*(.+)$', t)
    if m_art:
        num = m_art.group(1)
        title = clean_text(m_art.group(2))
        current_article = {
            "id": num,
            "title": f"Article {num}: {title}",
            "shortTitle": title.title(),
            "subarticles": [],
        }
        articles.append(current_article)
        current_sub = None
        continue

    if current_article is None:
        continue

    # Match Subarticle header (### or #### or #####)
    m_sub = re.match(r'^#{3,5}\s+(.+)$', t)
    if m_sub:
        heading_raw = clean_text(m_sub.group(1))
        strike_match = re.search(r'\[(STRIKE[^\]]+)\]', heading_raw, re.IGNORECASE)
        strike = strike_match.group(1).upper() if strike_match else None
        heading_clean = re.sub(r'\s*\[STRIKE[^\]]+\]', '', heading_raw, flags=re.IGNORECASE).strip()
        level = len(re.match(r'^(#+)', t).group(1))
        current_sub = {
            "id": f"{current_article['id']}-{len(current_article['subarticles']) + 1}",
            "level": level,
            "heading": heading_clean,
            "strike": strike,
            "paragraphs": [],
        }
        current_article["subarticles"].append(current_sub)
        continue

    # Ignore giant empty markdown separator rows
    if re.match(r'^\|[\s:|-]+\|$', t):
        continue

    if current_sub is not None:
        cleaned = clean_text(t)
        if cleaned:
            current_sub["paragraphs"].append(cleaned)

out_json = ROOT / "src" / "data" / "coe-structured.json"
out_json.write_text(json.dumps(articles, indent=2, ensure_ascii=False), encoding="utf-8")
total_subs = sum(len(a["subarticles"]) for a in articles)
print(f"Wrote coe-structured.json: {len(articles)} articles, {total_subs} subarticles")
