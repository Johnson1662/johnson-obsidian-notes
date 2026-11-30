# 形式语言与自动机 · 交互课程

这是课程课件的可交互网页版，独立于 MkDocs 站点，放在仓库根目录的 `interactive/`。

## 打开

直接双击 `index.html`，或在浏览器里打开：

```
interactive/index.html
```

`index.html` 是课程首页，链到 `ch1.html`–`ch5.html`。六个页面都是单文件、离线可用；公式字体已内嵌，不请求 CDN。

## 页面

| 文件 | 内容 |
|---|---|
| `index.html` | 课程地图、四级记忆台阶、阅读路线、热身自测 |
| `ch1.html` | 形式语言与自动机概述 |
| `ch2.html` | 形式语言与乔姆斯基谱系 |
| `ch3.html` | 正则语言：DFA/NFA、正则表达式、泵引理 |
| `ch4.html` | 上下文无关语言：CFG、语法树、CNF、PDA |
| `ch5.html` | 图灵机：纸带、格局、可识别/可判定、邱奇-图灵论题 |

## 重新构建

源片段在 `build/chapters/`（每页一个 `.html`，可选 `.css`/`.js`），共享样式和脚本在 `build/assets/`。改完后：

```bash
cd interactive/build
python3 build.py
```

构建脚本会把 KaTeX（来自仓库根目录的 `node_modules/katex/dist`）、共享 CSS/JS 和内嵌图片打进 `../*.html`。

## 结构

- `_source/<deck>/`：MinerU 的分页文本（`pages.json`）、Markdown 和切图，仅作素材，不参与构建
- `build/build.py`：拼装单文件页面
- `build/assets/shared.css`、`shared.js`：全站视觉与交互运行时
- `build/chapters/`：每页的正文片段、页内样式和出处表

## 说明

- 关键结论旁的 ◈ 可打开课件原句和页码；出处表在每页的 `chapters/<name>.js` 里。
- 图表为教学示意，按原意重画成 SVG，便于单步和改输入；校徽、封面、版式装饰没有收录。
- 第 5 章论题的等式是补充示意，页面上已标明，不是课件原句。
