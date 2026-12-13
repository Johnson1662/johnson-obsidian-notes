---
name: site-render-check
description: 构建本仓库的 MkDocs 站点并核对单页渲染：残留 wikilink、未渲染公式、callout 未转 admonition、图片 404、KaTeX 报错、公式溢出、表格缺失。用户说"检查渲染 / 站点构建 / 看页面效果 / 截图核对 / 构建报错"时用。
---

# Site Render Check

内容写完后，用它确认「文件里的 Markdown 真的变成了页面」。只测渲染，不改内容。

## 环境

本仓库（quartz-repo）的 `.venv` 可能因系统 Python 升级失效。先探测：

```bash
cd <仓库根>
.venv/bin/python -c "import mkdocs, material" && echo OK || echo BROKEN
```

失效时用临时环境，别动仓库里的 `.venv`：

```bash
uv venv --python 3.12 /tmp/sitecheck
uv pip install --python /tmp/sitecheck/bin/python -q -r requirements.txt
PY=/tmp/sitecheck/bin/python
```

可用时 `PY=.venv/bin/python`。

## 构建

```bash
$PY -m mkdocs build      # 产出 site/
$PY -m mkdocs serve -a 127.0.0.1:8099   # 需要交互时后台跑
```

判据：输出无 `ERROR`。`WARNING` 逐条看，常见两类与内容无关：

- `Excluding '…/interactive/README.md' … conflicts with '…/index.html'`：目录里同时有 README 与 index，站点只取 index。
- 其它 docs 目录的失效链接：与本次改动无关，不要顺手改。

## 页面断言

```bash
python3 <skill>/scripts/sitecheck.py --repo <仓库根> --page "Courses/形式语言与自动机/2 形式语言.md" --python $PY
```

脚本做四件事：构建 → 定位该页 HTML → 断言渲染结果 → 打印报告。

| 断言 | 通过条件 | 失败说明 |
| --- | --- | --- |
| 残留 wikilink | `[[` 出现 0 次 | `hooks/obsidian.py` 只转带文件目标的链接，`[[#标题]]` 会漏原文 |
| 未渲染公式 | `$$` 出现 0 次 | callout 内的块公式不渲染；代码块外的 `$$` 也要查 |
| KaTeX 报错 | `.katex-error` 0 个 | 公式语法错 |
| 公式溢出 | `.katex-display` 无横向溢出 | 拆成多个公式块 |
| 图片 | 没有 `naturalWidth=0` | 路径或文件名错 |
| callout | `admonition` 数 = Markdown 里 `> [!` 数 | 未转的说明类型名或空行有问题 |
| 折叠块 | `details` 数 = `[!…]-` 数 | 同上 |
| 表格 | 渲染出的 `table` 数 = Markdown 表格数 | 表格被吞或列数不一致 |
| 标题锚点 | 无 `#` 空链接 | — |

## 截图核对

```bash
google-chrome --headless --disable-gpu --hide-scrollbars \
  --window-size=1200,12000 --virtual-time-budget=15000 \
  --screenshot=/tmp/page.png "file://$PWD/site/<页面>/index.html"
convert /tmp/page.png -crop 1200x1200+0+<y> +repage /tmp/seg.png
```

- 用 `file://` 打开构建产物即可，不必起服务。
- 页面很长时按段裁：`identify` 先看高度，再逐段 `-crop`。
- 单图高度有上限（约 32k），超过就分段截。
- 看这几处：标题层级、代码块、表格、公式、callout、图片、列表缩进。文字重叠、公式溢出、图片留白过大都算不合格。

## 本仓库已知约束

- `content/` 是 Obsidian vault，站点文件不放进去；`hooks/obsidian.py` 负责 wikilink、`![[图片]]`、`%%注释%%`。
- `%%注释%%` 会被删掉，不参与渲染。
- callout 由 `mkdocs-callouts` 转 admonition；`check`/`faq`/`summary`/`important` 会被别名成 success/question/abstract/tip。
- **admonition 内的 `$$…$$` 不渲染**，会漏出字面美元符号；用行内 `$…$` 或把公式移到 callout 外。
- mermaid 由 Material 内置集成渲染，在 closed shadow root 里，DOM 查不到 `svg` 属正常。
- `site/` 已 gitignore；部署走 `.github/workflows/deploy.yml`。

## 收尾

```bash
rm -rf /tmp/sitecheck /tmp/page.png /tmp/seg*.png
```

报告格式固定为「断言项 → 实测值 → 结论」，不要贴整页 HTML。
