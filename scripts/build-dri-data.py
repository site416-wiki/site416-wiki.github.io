import json
import re
from pathlib import Path

ROOT = Path(r"C:\Users\MyHP _)\.gemini\antigravity\scratch\site-416-wiki")
raw = (ROOT / "scraped-data" / "dri-handbook.md").read_text(encoding="utf-8")

def clean(s: str) -> str:
    s = s.replace("\u2014", " - ").replace("—", " - ").replace("\x0b", " ").replace("`", "")
    s = re.sub(r"\*\*([^*]+)\*\*", r"\1", s)
    s = re.sub(r"\*([^*]+)\*", r"\1", s)
    s = re.sub(r"\s{2,}", " ", s)
    return s.strip()

sections = []
current_sec = None
current_sub = None

for line in raw.splitlines():
    t = line.strip()
    if not t or t == "---":
        continue
    # Match Roman numeral major sections: # / ## / ### 〕 `I -` General Information
    if "〕" in t:
        t_nobt = t.replace("`", "").replace("〕", "").strip()
        m_sec = re.match(r'^#{1,3}\s*([IVX]+)\s*[-–—:]\s*(.+)$', t_nobt)
        if m_sec:
            sid = m_sec.group(1)
            title = clean(m_sec.group(2))
            current_sec = {
                "id": sid,
                "title": f"{sid}. {title}",
                "shortTitle": title,
                "subsections": [],
            }
            sections.append(current_sec)
            current_sub = None
            continue
    t_nobt = t.replace("`", "").replace("〕", "").strip()

    if "SIGNATURES:" in t_nobt.upper():
        current_sec = None
        continue

    if current_sec is None:
        continue

    m_sub = re.match(r'^#{2,4}\s*(.+)$', t_nobt)
    if m_sub:
        heading = clean(m_sub.group(1))
        current_sub = {
            "id": f"{current_sec['id']}-{len(current_sec['subsections']) + 1}",
            "heading": heading,
            "paragraphs": [],
        }
        current_sec["subsections"].append(current_sub)
        continue

    if current_sub is not None:
        cleaned = clean(t)
        if cleaned:
            current_sub["paragraphs"].append(cleaned)

out = ROOT / "src" / "data" / "dri-structured.json"
out.write_text(json.dumps(sections, indent=2, ensure_ascii=False), encoding="utf-8")
total_subs = sum(len(s["subsections"]) for s in sections)
print(f"Wrote dri-structured.json: {len(sections)} sections, {total_subs} subsections")
