import json
import os
import re
from pathlib import Path

ROOT = Path(r"C:\Users\MyHP _)\.gemini\antigravity\scratch\site-416-wiki")
SCRAPED = ROOT / "scraped-data"
OUT_DATA = ROOT / "src" / "data"
OUT_DOCS = OUT_DATA / "docs"
OUT_DATA.mkdir(parents=True, exist_ok=True)
OUT_DOCS.mkdir(parents=True, exist_ok=True)


def slugify(text: str) -> str:
    s = text.lower().strip()
    s = re.sub(r'["\'`]', '', s)
    s = re.sub(r'[^a-z0-9]+', '-', s)
    return s.strip('-')


def parse_md_link(cell: str):
    m = re.search(r'\[([^\]]+)\]\((https?://[^)]+)\)', cell)
    if m:
        return m.group(1), m.group(2)
    return cell.strip(), None


def parse_factions():
    text = (SCRAPED / "subfaction-list.md").read_text(encoding="utf-8")
    factions = []
    gangs = []

    # Parse Sheet 1: Factions
    in_factions = False
    in_gangs = False
    for line in text.splitlines():
        if line.startswith("### Data (`A1:H32`"):
            in_factions = True
            in_gangs = False
            continue
        if line.startswith("## Sheet 2: `Gangs`"):
            in_factions = False
            continue
        if line.startswith("### Data (`A1:G4`"):
            in_gangs = True
            continue
        if line.startswith("## Sheet 3:"):
            in_gangs = False
            break

        if in_factions and line.startswith("|") and not line.startswith("| Row ") and not line.startswith("| ---"):
            parts = [p.strip() for p in line.split("|")[1:-1]]
            if len(parts) >= 7 and parts[0].isdigit():
                name = parts[1].replace("\\|", "|")
                leader = parts[2]
                cls = parts[3]
                loyalty = parts[4].replace("\\|", "|")
                status = parts[5]
                label, url = parse_md_link(parts[6])
                strikes = parts[7] if len(parts) > 7 else ""
                notes = parts[8] if len(parts) > 8 else ""
                factions.append({
                    "id": f"faction-{parts[0]}",
                    "slug": slugify(name),
                    "name": name,
                    "leader": leader,
                    "class": cls,
                    "loyalty": loyalty,
                    "status": status,
                    "discordLabel": label,
                    "discordUrl": url,
                    "strikes": strikes,
                    "notes": notes,
                    "kind": "department" if status == "Department" else "subfaction",
                })

        if in_gangs and line.startswith("|") and not line.startswith("| Row ") and not line.startswith("| ---"):
            parts = [p.strip() for p in line.split("|")[1:-1]]
            if len(parts) >= 7 and parts[0].isdigit():
                name = parts[1]
                leader = parts[2]
                loyalty = parts[3]
                status = parts[4]
                gtype = parts[5]
                label, url = parse_md_link(parts[6])
                strikes = parts[7] if len(parts) > 7 else ""
                gangs.append({
                    "id": f"gang-{parts[0]}",
                    "slug": slugify(name),
                    "name": name,
                    "leader": leader,
                    "class": gtype,
                    "loyalty": f"Gang | {loyalty}",
                    "status": status,
                    "discordLabel": label,
                    "discordUrl": url,
                    "strikes": strikes,
                    "notes": f"Gang Type: {gtype}",
                    "kind": "gang",
                })

    (OUT_DATA / "factions.json").write_text(
        json.dumps({"factions": factions, "gangs": gangs}, indent=2, ensure_ascii=False),
        encoding="utf-8",
    )
    print(f"Wrote factions.json: {len(factions)} factions, {len(gangs)} gangs")


def parse_cdrp_records():
    text = (SCRAPED / "class-d-designation-records.md").read_text(encoding="utf-8")
    designation = []
    faction_designation = []
    mode = None

    for line in text.splitlines():
        if line.startswith("## Sheet 1: `Designation`"):
            mode = "designation"
            continue
        if line.startswith("## Sheet 2: `Faction Designation`"):
            mode = "faction"
            continue
        if not line.startswith("|") or line.startswith("| Row ") or line.startswith("| ---"):
            continue

        parts = [p.strip() for p in line.split("|")[1:-1]]
        if not parts or not parts[0].isdigit():
            continue

        if mode == "designation" and len(parts) >= 7:
            designation.append({
                "row": int(parts[0]),
                "user": parts[1],
                "type": parts[2],
                "designation": parts[3],
                "date": parts[4],
                "changes": parts[5].replace("\\|", "|"),
                "notes": parts[6].replace("\\|", "|"),
                "ambrose": parts[7] if len(parts) > 7 else "",
            })
        elif mode == "faction" and len(parts) >= 6:
            faction_designation.append({
                "row": int(parts[0]),
                "user": parts[1],
                "type": parts[2],
                "designation": parts[3],
                "date": parts[4],
                "changes": parts[5].replace("\\|", "|"),
                "notes": parts[6].replace("\\|", "|") if len(parts) > 6 else "",
            })

    (OUT_DATA / "cdrp-records.json").write_text(
        json.dumps(
            {"designation": designation, "factionDesignation": faction_designation},
            ensure_ascii=False,
        ),
        encoding="utf-8",
    )
    print(f"Wrote cdrp-records.json: {len(designation)} designation, {len(faction_designation)} faction rows")


DOCS_META = [
    {
        "slug": "manual-of-operations",
        "file": "manual-of-operations.md",
        "title": "Manual of Operations",
        "code": "S416-MOO",
        "clearance": "L0 — Public",
        "category": "Governance",
        "summary": "Primary community standards, Discord & in-game regulations, moderation, appeals, external server directory, and management roster.",
    },
    {
        "slug": "code-of-law",
        "file": "code-of-law.md",
        "title": "Code of Law (CoTA)",
        "code": "S416-COL",
        "clearance": "L1 — Personnel",
        "category": "Legal",
        "summary": "13 Acts governing site security, general & medical conduct, press offences, memetics, GoIs, high crimes, and tribunal procedure.",
    },
    {
        "slug": "code-of-ethics",
        "file": "code-of-ethics.md",
        "title": "Code of Ethics",
        "code": "S416-COE",
        "clearance": "L1 — Personnel",
        "category": "Ethics",
        "summary": "Articles I–IX covering ethical violations, conduct, scientific/medical escort requirements, Class-D rights, GoI relations, and anomaly rights.",
    },
    {
        "slug": "custom-team-regulations",
        "file": "custom-team-regulations.md",
        "title": "Custom Team Regulations (V3)",
        "code": "S416-CTR-V3",
        "clearance": "L1 — Personnel",
        "category": "Factions",
        "summary": "12-tab master regulation packet covering in-game conduct, entry/recruitment, hostile GoIs & raids, Class-D gangs, specialized units, L0–L5 keycards, and memetics.",
    },
    {
        "slug": "site-directorate-bylaws",
        "file": "site-directorate-bylaws.md",
        "title": "Site Directorate Bylaws Packet",
        "code": "S416-OSiD",
        "clearance": "L4 — Command",
        "category": "Governance",
        "summary": "Election Bylaws, Site Directorate Jurisdiction, Cabinet Powers, Line of Succession, Nuclear Launch Protocols, and 21-term Glossary.",
    },
    {
        "slug": "cdrp-handbook",
        "file": "cdrp-handbook.md",
        "title": "CDRP Operating Manual",
        "code": "CDRP-OM-01",
        "clearance": "L1 — Personnel",
        "category": "CDRP",
        "summary": "Class-D Reform Programme classification (TYPE I–IV), assessment criteria, Foundation Assessor System, and ICA punishment agreement.",
    },
    {
        "slug": "correctional-officer-handbook",
        "file": "correctional-officer-handbook.md",
        "title": "Correctional Officer Handbook",
        "code": "CDRP-271103/1",
        "clearance": "L1 — Personnel",
        "category": "CDRP",
        "summary": "Correctional Office (COG) purpose, AST/SET/MET subunits, equipment, escort duties, body camera policy, and restraint protocols.",
    },
    {
        "slug": "ssf-commands-handbook",
        "file": "ssf-commands-handbook.md",
        "title": "SSF Commands Handbook",
        "code": "SSF-L2-CMD",
        "clearance": "L2 — Security",
        "category": "Security",
        "summary": "17-slide Site Security Force drill manual covering Faces, Gun commands, and 12 tactical formations (Wedge, Box, Diamond, DFL, SFL, Devil Breaching).",
    },
]


def parse_docs():
    index = []
    for meta in DOCS_META:
        raw = (SCRAPED / meta["file"]).read_text(encoding="utf-8")
        # Extract headings for quick TOC
        headings = []
        seen_ids = set()
        for i, line in enumerate(raw.splitlines()):
            m = re.match(r'^(#{1,3})\s+(.+)$', line)
            if m:
                level = len(m.group(1))
                title = re.sub(r'[*_`]', '', m.group(2)).strip()
                if not title:
                    continue
                hid = slugify(title)[:60] or f"sec-{i}"
                base_hid = hid
                c = 2
                while hid in seen_ids:
                    hid = f"{base_hid}-{c}"
                    c += 1
                seen_ids.add(hid)
                headings.append({"level": level, "title": title, "id": hid})

        doc_obj = {
            **meta,
            "lineCount": len(raw.splitlines()),
            "wordCount": len(raw.split()),
            "headings": headings[:120],
            "markdown": raw,
        }
        (OUT_DOCS / f"{meta['slug']}.json").write_text(
            json.dumps(doc_obj, ensure_ascii=False),
            encoding="utf-8",
        )
        index.append({
            **meta,
            "lineCount": doc_obj["lineCount"],
            "wordCount": doc_obj["wordCount"],
            "headingCount": len(headings),
        })
        print(f"Wrote docs/{meta['slug']}.json ({doc_obj['lineCount']} lines, {len(headings)} headings)")

    (OUT_DATA / "docs-index.json").write_text(
        json.dumps(index, indent=2, ensure_ascii=False),
        encoding="utf-8",
    )


if __name__ == "__main__":
    parse_factions()
    parse_cdrp_records()
    parse_docs()
