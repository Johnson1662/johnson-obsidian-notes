#!/usr/bin/env python3
"""构建站点并断言单页渲染结果。

用法：
    python3 sitecheck.py --repo /path/to/repo --page "Courses/课/2 章.md" [--python /tmp/v/bin/python]

退出码：0 全部通过，1 有失败项。
"""
from __future__ import annotations

import argparse
import os
import re
import subprocess
import sys
from collections import Counter
from html.parser import HTMLParser


class TagCounter(HTMLParser):
    def __init__(self):
        super().__init__()
        self.classes = Counter()
        self.tags = Counter()
        self.katex_error = 0
        self.img_no_alt_src = 0
        self.empty_href = 0
        self.text = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        self.tags[tag] += 1
        cls = a.get("class") or ""
        for c in cls.split():
            self.classes[c] += 1
        if "katex-error" in cls:
            self.katex_error += 1
        if tag == "a" and a.get("href") in (None, "", "#"):
            self.empty_href += 1

    def handle_data(self, data):
        self.text.append(data)


def find_html(site_dir: str, page: str) -> str | None:
    stem = os.path.splitext(os.path.basename(page))[0]
    parent = os.path.basename(os.path.dirname(page))
    for root, _dirs, files in os.walk(site_dir):
        if "index.html" not in files:
            continue
        if os.path.basename(root) == stem and os.path.basename(os.path.dirname(root)) == parent:
            return os.path.join(root, "index.html")
    for root, _dirs, files in os.walk(site_dir):
        if "index.html" in files and os.path.basename(root) == stem:
            return os.path.join(root, "index.html")
    return None


def count_md(md: str) -> Counter:
    body = re.sub(r"```.*?```", "", md, flags=re.S)
    tables = len(
        re.findall(r"(?m)^[>\s]*\|.+\|\s*$\n^[>\s]*\|[\s:\-|]+\|\s*$", body)
    )
    callouts = len(re.findall(r"(?m)^>\s*\[!", body))
    folds = len(re.findall(r"(?m)^>\s*\[![\w-]+\]-", body))
    return Counter(table=tables, callout=callouts, fold=folds)


def main(argv=None) -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--repo", default=".")
    ap.add_argument("--page", required=True, help="vault 相对路径")
    ap.add_argument("--python", default=None, help="装了 mkdocs 的解释器")
    ap.add_argument("--site-dir", default="site")
    ap.add_argument("--skip-build", action="store_true")
    args = ap.parse_args(argv)

    repo = os.path.abspath(args.repo)
    py = args.python or os.path.join(repo, ".venv", "bin", "python")
    md_path = os.path.join(repo, "content", args.page)
    if not os.path.isfile(md_path):
        print(f"FAIL  找不到笔记：{md_path}")
        return 1

    if not args.skip_build:
        r = subprocess.run([py, "-m", "mkdocs", "build"], cwd=repo, capture_output=True, text=True)
        errs = [l for l in (r.stdout + r.stderr).splitlines() if "ERROR" in l]
        built = [l for l in (r.stdout + r.stderr).splitlines() if "Documentation built" in l]
        print(f"build      rc={r.returncode}  {built[-1].strip() if built else '无完成行'}")
        for e in errs[:5]:
            print("           " + e.strip())
        if r.returncode != 0 or errs:
            print("FAIL  构建未通过")
            return 1

    html = find_html(os.path.join(repo, args.site_dir), args.page)
    if not html:
        print(f"FAIL  产物里找不到该页：{args.page}")
        return 1
    src = open(html, encoding="utf-8").read()
    md = open(md_path, encoding="utf-8").read()

    p = TagCounter()
    p.feed(src)
    want = count_md(md)

    rows = []
    rows.append(("残留 wikilink", src.count("[["), 0, "=="))
    rows.append(("未渲染 $$", src.count("$$"), 0, "=="))
    rows.append(("KaTeX 报错", p.katex_error, 0, "=="))
    rows.append(("空链接", p.empty_href, 0, "=="))
    rows.append(("callout 块", p.classes.get("admonition", 0), want["callout"] - want["fold"], "=="))
    rows.append(("折叠块 details", p.tags.get("details", 0), want["fold"], "=="))
    rows.append(("表格", p.tags.get("table", 0), want["table"], "=="))
    body = re.sub(r"```.*?```", "", md, flags=re.S)
    n_img = len(re.findall(r"!\[", body)) + len(re.findall(r"!\[\[", body))
    rows.append(("图片", p.tags.get("img", 0), n_img, "=="))

    failed = 0
    for name, got, exp, op in rows:
        ok = got == exp
        failed += 0 if ok else 1
        print(f"{'PASS' if ok else 'FAIL'}  {name:<16} 实测 {got}  期望 {exp}")

    print(f"\n页面 {html}")
    print("小结：" + ("全部通过" if failed == 0 else f"{failed} 项失败"))
    return 0 if failed == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
