import re
from pathlib import Path

log_path = Path(r"C:\Users\MyHP _)\.gemini\antigravity\brain\0ce036db-b6b8-4a2c-ab51-733f0e89797e\.system_generated\logs\transcript_full.jsonl")
txt = log_path.read_text(encoding="utf-8", errors="ignore")

urls = sorted(set(re.findall(r'https://(?:cdn\.discordapp\.com|media\.discordapp\.net)/(?:attachments|icons|banners|splashes)[^"\s\\<>)\]]+', txt)))
print(f"Found {len(urls)} full Discord image/media URLs:")
for u in urls:
    print(" ", u)
