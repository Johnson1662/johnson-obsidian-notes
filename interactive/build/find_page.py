#!/usr/bin/env python3
"""Find slide pages containing a phrase. usage: find_page.py <deck_stem> <phrase> [...]"""
import json, sys, re
from pathlib import Path

base = Path("/home/johnson/quartz-repo/interactive/_source")
deck = sys.argv[1]
pages = json.loads((base / deck / "pages.json").read_text(encoding="utf-8"))
for phrase in sys.argv[2:]:
    print(f"\n### {phrase}")
    hits = 0
    for p in pages:
        t = re.sub(r"\s+", " ", p["text"])
        if phrase in t:
            i = t.find(phrase)
            print(f"  p{p['page']}: …{t[max(0,i-40):i+len(phrase)+60]}…")
            hits += 1
            if hits >= 8: break
    if not hits: print("  (no hit)")
