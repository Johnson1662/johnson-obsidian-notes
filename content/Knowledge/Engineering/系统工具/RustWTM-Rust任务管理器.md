---
type: Tool
tags: [fav, tool, windows, rust, performance]
status: to-try
source: https://x.com/DLDX028/status/2130620720871080057
added: 2026-12-10
platform: x
author: DLDX028
---
- **项目**：RustWTM（Rust Windows Task Manager）
- **平台**：Windows
- **体积**：43 MB

用纯 Rust 重写的任务管理器，替代系统自带的那个。作者说它把自己从「原价几十刀的 Process Lasso + 硬件监控」里解放了出来。

![RustWTM 进程页：左边功能导航，中间进程列表，右边进程检查器](../../_assets/rustwtm-概览.jpg)

三个关键点：

**满载不卡死。** 自身只占 0.3% CPU。当 CPU 超过 90% 持续 5 秒，自动把抢资源的后台程序限流到一半甚至 1/4，同时预留一个「救命核」保住前台操作。这正好对上了 Windows 自带任务管理器最尴尬的时刻——真卡死的时候它自己也弹不出来。

**本地 MCP，直接问 AI。** `wtm.exe` 接进 Antigravity、Claude Code、Codex 之后，风扇狂转、软件卡死、3000 端口被谁占了，都能直接问 AI 查进程签名和启动项，一行 `wtm free-port 3000` 释放端口。

**默认 Dry-run。** 所有调度策略默认只记录不执行，确认日志后再生效。这个设计对「自动限流」这种有误杀风险的功能是必须的。

![概览页：CPU/内存/GPU/磁盘/网络五块实时数据，以及服务未运行时的提示](../../_assets/rustwtm-进程.jpg)

还有两处细节值得注意。一是概览页底部会实时显示「已从 N 个应用释放 X MB 内存」，把省下的量具象化。二是自动保护功能需要单独装服务：`wtm-service install` 加 `wtm-service start`，得在提升权限的终端里跑——不装的话它只监控不限制，界面上会明确写「服务未运行，因此不会自动限制任何内容」。

两个启动时会撞上的坑。解压后文件夹里有三个图标几乎一样的 exe，只有双击 `rustwtm.exe` 才是图形界面；点成 `wtm.exe`（纯命令行 / MCP）或 `wtm-service.exe` 会直接黑框闪退。如果打开后提示「RustWTM 服务未运行」，那是绿色便携版默认没装后台服务，自动限流和部分传感器用不了，最省事是直接装官方 `.msi` 一步配齐。

硬件监控支持 GPU 显存和风扇曲线，7 天历史只占 22 MB，还能监控本地 Docker。

> 这是 Windows 工具。作者之前还发过 fastsh 替代 PowerShell，两个是同一思路：用 Rust 重写系统里那些又慢又丑的基础工具。
