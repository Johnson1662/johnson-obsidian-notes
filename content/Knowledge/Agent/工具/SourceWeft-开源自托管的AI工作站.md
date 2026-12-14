---
type: Tool
tags: [fav, agent, notebooklm, self-hosted, mcp, skill, rag]
source: https://x.com/Ntbperst/status/2102766114988257504
added: 2026-12-13
platform: x
author: Ntbperst
---

SourceWeft 是一个自托管的开源 AI 工作站，定位是 ChatGPT 与 NotebookLM 的开源替代：把对话、知识源、工作文件和任务执行放在同一个界面里。Apache-2.0，GitHub 724 star，桌面端提供 macOS（Apple Silicon）、Windows、Linux 安装包，服务端可以 Docker 部署，模型走 BYOK。

它和 NotebookLM 的差别在于「做完资料问答之后还能继续干活」。NotebookLM 的输出停在笔记、音频概览和思维导图；SourceWeft 在同一处接上了多智能体、Skill 库、MCP 工具和沙箱执行，产出可以是报告、演示、HTML 页面、对比表格、学习指南、音频概览和图片，成果留在工作文件里继续改。

## 具体能力

- 多智能体与子 Agent：把调研、探索、规划、执行分给专门的子 Agent，结果回到共享工作上下文。
- Skill 库：内置演示、HTML 页面、图像、会议纪要、学习等 Skill，也可以放自己的；官网有公开的技能目录。
- MCP 与工具接入：MCP 服务、网页搜索、网页抓取，外部工具接进来后 Agent 能在任务里实际调用。
- 沙箱执行：在隔离的临时环境里跑经批准的命令、处理文件，输出收回工作文件。需要先配好运行时并授权，不是开箱即用。
- 知识源与引用：PDF、网页、笔记、YouTube、Notion、Google Drive、Dropbox、GitHub、Linear、Jira、Confluence、Gmail、Slack 都能接，答案可以顺着引用回到原文。
- 自托管与团队：自己管数据库和文件存储，共享工作空间带角色与访问控制。

## 部署

下载 release 里的 `sourceweft-selfhost-vX.Y.Z.tar.gz`，按 Docker 指南初始化配置后 `docker compose up`，打开 `http://localhost:3000`，再配一个模型 Provider 或填自己的 API key。整个包包含 web、API、后台任务、数据库和文件存储，不需要宿主机装 Node 或 Rust，也不需要自己构建镜像。桌面客户端可以连远端部署的实例。

## 现状与边界

作者在评论区确认：Skill 共享已经可用，知识库有基础权限，后端管理页面还在开发，会话级别的密级控制没有；团队级知识库（部门 A、部门 B 分开）在计划里但没上线。这意味着现在适合个人或小团队自用，不适合直接当企业内部知识平台交付。

沙箱执行有前置条件，Docker 部署也要求能自己维护一套服务，不是点开就用的桌面应用。相比之下，NotebookLM 免部署、免运维，但模型和数据都在 Google 那边；SourceWeft 换来的正是「模型自己选、数据在自己机器上」这两点。如果需求只是把几份 PDF 读成问答，NotebookLM 更省事；需要 Agent 干活、需要接内部数据源、或者不能把资料传给外部模型，才值得付这份运维成本。
