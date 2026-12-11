---
type: Reading
tags: [fav, homelab, nas, homeassistant, self-hosted]
source: https://www.xiaohongshu.com/user/profile/6945978e0000000032028f28/6b025d61000000002a01ac04
added: 2026-12-10
platform: xiaohongshu
author: 小红薯855C9EAD
---
一张把整套家庭基础设施画成拓扑图的分享，七个节点从上到下串起来：供电与网络、数据与服务、家庭控制中心、本地算力、云端模型、独立探针、终端。架构建于 2026 年 11 月，网段 192.168.50.0/24。

![Homelab 七大节点全景拓扑图](../_assets/homelab-七大节点全景图.jpg)

**供电与网络**是双 UPS 打底：APC BK650 和 PDU 各一路，光猫进来接 N5105 上的 OpenWrt（192.168.50.1，跑 DHCP 和 OpenClash），再到两台 AP——水星 SE109 Pro 做局域交换、中兴 BE7200 Pro 做无线覆盖。IoT 单独隔离在 192.168.50.107，用 Aqara M100 做 Matter 转 HA 的网关。

**存储**是一台群晖 DS720+ 作主 NAS，RAID 1，挂 DX517 扩到 60TB。备份走三层：主数据 + 本地 Hyper Backup + 异地百度网盘。

**家庭控制中心**是 Home Assistant，跑在 DS720+ 的 Docker 里，32 个集成、97 个设备、1840 个实体，覆盖米家、Aqara、网关、家电、影音、PC、传感器、NAS 和 UPS。场景做了客餐厅存在照明、回家与睡眠照明、离场检查与收尾。

**本地算力**三台：一台 Windows 主机（i7-9700K、RTX 2070S、32GB）跑 Ollama 和串流，一台 MacBook Air M5 24GB 做串流接收端，一台树莓派 Zero WH 做独立探针。游戏串流用 Sunshine + Moonlight，桌面协同用 MX Anywhere 3S + Flow。

**云端 Agent 中枢**是这套架构最有意思的部分——用 Grok Bot 当调度中心，下面挂五个 Bot 分工：统筹 Bot（需求拆分、派发、验收）、家庭运维 Bot（MCP 网关、NAS 备份）、开发 Bot（Codex CLI、GitHub）、架构与审查 Bot（Claude Code）、情报 Bot（Gmail、Outlook、Telegram、日历）。

**独立探针**是 Pi Zero WH，跑独立于 HA 的六项检查：路由、NAS、HA Web、DNS、国内目标、国外目标。状态、历史、告警分三条路走 MQTT、历史库和 Bark 推手机——刻意不和 HA 耦合，避免 HA 挂了看不到报警。

整张图最值得学的不是买了什么设备，是**分层和冗余的思路**：供电两路、存储三层、探针独立、云端和本地各一套 agent 分工。任何一层挂掉，其余层还能告诉你哪里出了问题。
