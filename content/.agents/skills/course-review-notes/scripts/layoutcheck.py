#!/usr/bin/env python3
"""检查笔记版面：超长段落、超长列表项、嵌套过深、公式打断列表。

跳过：代码围栏、$$ 公式块、表格、引用块、标题、图片。
"""
import re, sys

BULLET = re.compile(r"^([-*+]|\d+\.)\s")
MATH = re.compile(r"\$[^$]*\$")
CODE = re.compile(r"`[^`]*`")


def visible(text):
    """去掉公式与行内代码后的可见字数，避免 markup 撑长判据。"""
    return MATH.sub("", CODE.sub("", text)).replace("==", "").replace("**", "").strip()


def check(text):
    lines = text.split("\n")
    problems = []
    in_code = False
    in_math = False
    run = 0
    for i, ln in enumerate(lines, 1):
        s = ln.strip()
        if s.startswith("```"):
            in_code = not in_code
            run = 0
            continue
        if in_code:
            continue
        if s.startswith("$$"):
            # 整行公式不能紧贴列表项，否则列表被打断、编号重排
            j = i - 2
            if j >= 0 and lines[j].strip() and re.match(r"^\s*([-*+]|\d+\.)\s", lines[j]):
                problems.append((i, "整行公式紧跟列表项（会打断列表）", s[:30]))
            # 单行 $$...$$ 视为整块；否则开关
            if not (len(s) > 2 and s.endswith("$$")):
                in_math = not in_math
            run = 0
            continue
        if in_math:
            continue
        if not s:
            run = 0
            continue
        if s.startswith(("#", ">", "|", "![", "---", "<!--", "<")):
            run = 0
            continue
        indent = len(ln) - len(ln.lstrip(" "))
        if BULLET.match(s):
            depth = indent // 4
            if depth > 2:
                problems.append((i, f"嵌套 {depth} 层", s[:40] + "…"))
            body = BULLET.sub("", s)
            if len(visible(body)) > 100:
                problems.append((i, f"列表项 {len(body)} 字", body[:40] + "…"))
            run = 0
            continue
        # 列表项的缩进续行：算同一项，不按段落处理
        if indent >= 2 and run > 0:
            continue
        if len(visible(s)) > 120:
            problems.append((i, f"长段落 {len(s)} 字", s[:40] + "…"))
        run += 1
        if run == 3:
            problems.append((i - 1, "连续 2 行以上整段文字", s[:40]))
    return problems


if __name__ == "__main__":
    bad = 0
    for p in sys.argv[1:]:
        probs = check(open(p, encoding="utf-8").read())
        if probs:
            bad = 1
            print(f"{p}: {len(probs)} 处")
            for ln, why, txt in probs[:25]:
                print(f"  L{ln} [{why}] {txt}")
        else:
            print(f"{p}: OK")
    sys.exit(bad)
