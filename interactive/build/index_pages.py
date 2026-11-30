#!/usr/bin/env python3
"""Build per-page text index for each slide PDF (for citation lookup)."""
import json, subprocess, sys
from pathlib import Path

SLIDES = Path("/home/johnson/quartz-repo/content/Courses/形式语言与自动机/raw/slides")
OUT = Path("/home/johnson/quartz-repo/interactive/_source")

def page_count(pdf):
    out = subprocess.run(["pdfinfo", str(pdf)], capture_output=True, text=True).stdout
    for line in out.splitlines():
        if line.startswith("Pages:"):
            return int(line.split()[1])
    return 0

def main():
    for pdf in sorted(SLIDES.glob("*.pdf")):
        n = page_count(pdf)
        pages = []
        for p in range(1, n + 1):
            txt = subprocess.run(
                ["pdftotext", "-f", str(p), "-l", str(p), "-layout", str(pdf), "-"],
                capture_output=True, text=True).stdout
            pages.append({"page": p, "text": txt})
        d = OUT / pdf.stem
        d.mkdir(parents=True, exist_ok=True)
        (d / "pages.json").write_text(json.dumps(pages, ensure_ascii=False), encoding="utf-8")
        print(f"{pdf.stem}: {n} pages")

if __name__ == "__main__":
    main()
