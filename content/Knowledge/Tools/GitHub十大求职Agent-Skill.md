---
tags:
  - tool
  - skills
  - career
  - resume
status: to-eval
source: https://www.xiaohongshu.com/discovery/item/6b16c7a3000000001100f47b
added: 2026-12-08
---

# GitHub 十大求职 Agent Skill 拆解与按场景选型

只统计可直接装进 Coding Agent 的求职 Skill（剔除了 `AIHawk`、`Resume-Matcher`、`get_jobs` 等独立脚本/应用），10 个仓库合计 173.2k★。不建议全量盲装，而是按卡点（筛岗 / 改简历 / LaTeX 编译 / 面试复盘）按需取用。

## 榜单与安装速查

1. **`career-ops`**（87.0k★）— [career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops)
   - 定位：自动扫岗与匹配度打分，把最终投递确认保留给本人操作。
   - 安装命令（依据视频卡片整理标注，实际以仓库最新 README 为准）：`npx @santifer/career-ops init`
2. **`ai-job-search`**（74.9k★）— [ai-job-search-dev/ai-job-search](https://github.com/ai-job-search-dev/ai-job-search)
   - 定位：提供 6 条命令，面向单岗 JD 逐条改写 LaTeX 简历。（视频片段未单独列出安装命令，需查阅仓库 README。）
3. **`ResumeSkills`**（3.5k★，MIT）— [Paramchoudhary/ResumeSkills](https://github.com/Paramchoudhary/ResumeSkills)
   - 定位：打包了 ATS 优化、要点改写、JD 拆解、按岗改稿、求职信和 LinkedIn 优化的 10 个求职 Markdown Skill 合集，适合按单项挑选安装，不依赖跑整套流程。安装方式未在原视频截图出现，需参考仓库说明。
4. **`interview-coach-skill`**（2.6k★，MIT）— [noamseg/interview-coach-skill](https://github.com/noamseg/interview-coach-skill)
   - 定位：内置 23 条命令的模拟面试教练（从读 JD 一直覆盖到谈薪）。回答按实质、结构、相关、可信、差异五维打分，会读取 Otter/Zoom 等面试逐字稿，针对薄弱点切换训练而不刷重复题。
5. **`resume-template`**（1.8k★，Apache-2.0）— [devcelio/resume-template](https://github.com/devcelio/resume-template)
   - 定位：LaTeX 三件套 Skill（从旧 CV 生成、按 JD 定制、自动编译一页 PDF 并修报错）。
   - 安装：Claude Code 支持 `/plugin` 方式一键安装；模板默认仅支持英文和葡语，中文简历需改版式。
6. **`resume-tailoring-skill`**（929★，MIT）— [varunr89/resume-tailoring-skill](https://github.com/varunr89/resume-tailoring-skill)
   - 定位：先调研目标公司，再通过分支提问深挖简历外经历并逐条标注置信度，批量针对 3–5 个岗位输出 MD/DOCX/PDF。原帖提醒：仓库目录结构与 README 不完全一致，安装后需核对路径。
7. **`get-job.skill`**（793★，CC BY-NC-ND 4.0）— [agentenatalie/get-job.skill](https://github.com/agentenatalie/get-job.skill)
   - 定位：专门面向中文实习与校招的全流程 Skill（岗位调研、简历改写、分轮次面试准备），对社招不适用；注意协议不可商用、不可修改分发。
   - 安装：`npx skills add agentenatalie/get-job.skill`
8. **`offer-toolkit-skill`**（592★，MIT）— [yanliudesign/offer-toolkit-skill](https://github.com/yanliudesign/offer-toolkit-skill)
   - 定位：搜岗、读 JD、改简历（含 11 套模板）、BQ 故事库、Offer 对比与谈薪六件套共用同一入口；目前仍在快速迭代中，英文场景更成熟。
9. **`resume-optimizer`**（591★）
   - 定位：把「岗位职责描述」改写成「量化成果」。注：原视频第 6 页未截到该仓库的完整 owner/安装命令，GitHub 上存在多个同名仓库（如 `sumukhmg/resume-optimizer-claude-skill` 等），使用前需自行检索确认。
10. **`ASu-resume-skills`**（486★）— 见原帖卡片提及，常见映射为 [Claycui828/ASu-resume-skills](https://github.com/Claycui828/ASu-resume-skills) / `Hisn00w/ASu-skills`
    - 定位：拆分成「适度拔高扩写」与「核查事实证据链」两个相互制衡的 Skill，防止简历写大后在深挖环节穿帮。

## 场景搭配建议

- 走完**全流程**：`career-ops` 扫岗打分 + `ai-job-search` 逐岗改稿
- **只改简历 / 交 PDF**：`ResumeSkills` 挑单项或 `resume-template` 编译 LaTeX，批量出稿用 `resume-tailoring-skill`
- **国内实习 / 校招**：`get-job.skill` 打底，配合 `ASu-resume-skills` 防简历造假穿帮
- **面试追问易崩 / 补 BQ**：`interview-coach-skill`（五维打分）+ `offer-toolkit-skill`（BQ 故事库与谈薪）
