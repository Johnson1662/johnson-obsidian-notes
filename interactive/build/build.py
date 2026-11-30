#!/usr/bin/env python3
"""
Assemble self-contained chapter pages.

- inlines KaTeX CSS (woff2 fonts as data URIs), katex.min.js, auto-render.min.js
- inlines shared CSS/JS
- inlines images referenced as {{IMG:path|alt|class}} (path relative to build/)
- writes ../index.html, ../ch1.html, ...

Edit chapters/<name>.html (+ optional .css/.js) and rebuild.
"""
import base64
import json
import mimetypes
import re
from pathlib import Path

BUILD = Path(__file__).resolve().parent
OUT = BUILD.parent
KATEX = Path("/home/johnson/quartz-repo/node_modules/katex/dist")

PAGES = [
    {"out": "index.html", "frag": "index", "title": "形式语言与自动机 · 交互课程",
     "desc": "把形式语言与自动机的 5 章课件做成可动手的交互网页：DFA/NFA、正则、文法、PDA、图灵机。",
     "crumb": "课程总览"},
    {"out": "ch1.html", "frag": "ch1", "title": "第 1 章 · 形式语言与自动机概述",
     "desc": "计算理论的三块版图、4 类语言与 4 种自动机的阶梯、串与语言的运算、四种证明方法。",
     "crumb": "第 1 章 · 概述"},
    {"out": "ch2.html", "frag": "ch2", "title": "第 2 章 · 形式语言",
     "desc": "文法、推导、语言、乔姆斯基谱系：把语法规则变成能算能证的数学对象。",
     "crumb": "第 2 章 · 形式语言"},
    {"out": "ch3.html", "frag": "ch3", "title": "第 3 章 · 正则语言",
     "desc": "DFA、NFA、正则表达式、正则文法与泵引理：有限记忆机器能做什么、不能做什么。",
     "crumb": "第 3 章 · 正则语言"},
    {"out": "ch4.html", "frag": "ch4", "title": "第 4 章 · 上下文无关语言",
     "desc": "上下文无关文法、语法分析树、乔姆斯基范式、下推自动机与 CFL 泵引理。",
     "crumb": "第 4 章 · 上下文无关语言"},
    {"out": "ch5.html", "frag": "ch5", "title": "第 5 章 · 图灵机",
     "desc": "图灵机的纸带与格局、可识别与可判定、邱奇-图灵论题。",
     "crumb": "第 5 章 · 图灵机"},
]


def read(p):
    return Path(p).read_text(encoding="utf-8")


def inline_katex_css():
    css = read(KATEX / "katex.min.css")
    pat = re.compile(
        r'src:url\(fonts/([^)]+?\.woff2)\) format\("woff2"\),'
        r'url\(fonts/[^)]+?\) format\("woff"\),'
        r'url\(fonts/[^)]+?\) format\("truetype"\)'
    )

    def repl(m):
        name = m.group(1)
        data = base64.b64encode((KATEX / "fonts" / name).read_bytes()).decode("ascii")
        return f'src:url(data:font/woff2;base64,{data}) format("woff2")'

    css, n = pat.subn(repl, css)
    if n == 0:
        raise SystemExit("KaTeX font-face pattern not matched; inspect katex.min.css")
    if "url(fonts/" in css:
        raise SystemExit("uninlined KaTeX font URL remains")
    return css


IMG_PAT = re.compile(r"\{\{IMG:([^|}]+?)(?:\|([^|}]*))?(?:\|([^}]*))?\}\}")


def inline_images(html):
    def repl(m):
        rel, alt, cls = m.group(1), m.group(2) or "", m.group(3) or ""
        p = (BUILD / rel).resolve()
        if not p.exists():
            raise SystemExit(f"image not found: {rel} -> {p}")
        mime = mimetypes.guess_type(p.name)[0] or "application/octet-stream"
        b64 = base64.b64encode(p.read_bytes()).decode("ascii")
        klass = f' class="{cls}"' if cls else ""
        return f'<img src="data:{mime};base64,{b64}" alt="{alt}"{klass} loading="lazy">'
    return IMG_PAT.sub(repl, html)


SHELL = """<!doctype html>
<html lang="zh-CN" data-theme="auto">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#f4f0e6">
<style>/* KaTeX (offline, fonts inlined) */
{katex_css}
</style>
<style>/* shared */
{shared_css}
</style>
<style>/* page */
{page_css}
</style>
</head>
<body>
<a class="skip" href="#main">跳到正文</a>
<header class="topbar">
  <div class="wrap topbar-in">
    <a class="brand" href="index.html" aria-label="回到课程首页"><span class="brand-mark" aria-hidden="true">λ</span><span class="brand-t">形式语言与自动机</span></a>
    <span class="crumb">{crumb}</span>
    <div class="tools">
      <button type="button" data-font="-1" title="减小字号" aria-label="减小字号">A−</button>
      <button type="button" data-font="1" title="增大字号" aria-label="增大字号">A+</button>
      <button type="button" id="themeBtn" title="切换明暗" aria-label="切换明暗">◐</button>
    </div>
  </div>
  <div class="progress" aria-hidden="true"><span id="progressBar"></span></div>
</header>

<main id="main">
<div class="wrap">
{body}
</div>
</main>

<div id="citeModal" class="modal" hidden>
  <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="citeTitle">
    <button class="modal-x" id="citeClose" type="button" aria-label="关闭">×</button>
    <div class="modal-kicker">原文对照 · SOURCE</div>
    <h3 id="citeTitle">出处</h3>
    <blockquote id="citeQuote"></blockquote>
    <p class="cite-zh" id="citeZh"></p>
    <p class="cite-page" id="citePage"></p>
  </div>
</div>

<button id="backBtn" class="back-btn" type="button" hidden>← 回到刚才的位置</button>
<button id="resumeBtn" class="back-btn" type="button" style="left:auto;right:18px" hidden>↩ 接着上次读</button>

<script>{katex_js}</script>
<script>{autorender_js}</script>
<script>{shared_js}</script>
<script>{page_js}</script>
</body>
</html>
"""


def build_page(spec):
    name = spec["frag"]
    frag_path = BUILD / "chapters" / f"{name}.html"
    if not frag_path.exists():
        return None
    body = inline_images(read(frag_path))
    page_css = read(BUILD / "chapters" / f"{name}.css") if (BUILD / "chapters" / f"{name}.css").exists() else ""
    page_js = read(BUILD / "chapters" / f"{name}.js") if (BUILD / "chapters" / f"{name}.js").exists() else ""
    html = SHELL.format(
        title=spec["title"],
        desc=spec["desc"],
        crumb=spec["crumb"],
        body=body,
        page_css=page_css,
        katex_css=KATEX_CSS,
        shared_css=SHARED_CSS,
        katex_js=KATEX_JS,
        autorender_js=AUTORENDER_JS,
        shared_js=SHARED_JS,
        page_js=page_js,
    )
    out = OUT / spec["out"]
    out.write_text(html, encoding="utf-8")
    print(f"  {spec['out']:10s} {len(html.encode('utf-8'))/1024:7.0f} KB  ({name})")
    return out


if __name__ == "__main__":
    print("preparing KaTeX ...")
    KATEX_CSS = inline_katex_css()
    KATEX_JS = read(KATEX / "katex.min.js")
    AUTORENDER_JS = read(KATEX / "contrib" / "auto-render.min.js")
    SHARED_CSS = read(BUILD / "assets" / "shared.css")
    SHARED_JS = read(BUILD / "assets" / "shared.js")
    print("building pages ...")
    built = 0
    for spec in PAGES:
        if build_page(spec) is not None:
            built += 1
    print(f"done: {built} page(s)")
