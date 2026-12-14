---
type: Tool
tags: [fav, tool, remote-desktop, tailscale, webrtc, linux]
status: to-try
source: https://x.com/geekbb/status/2132140236377579818
added: 2026-12-14
platform: x
author: LewisOrton / geekbb
---

大多数远程桌面动辄捆绑上百 MB 的 Electron 客户端和第三方云中继账号，而 [TailRemote](https://github.com/LewisOrton/tailremote) 反其道而行之：只用纯 C11 自研的轻量 WebRTC 栈（`TailRTC`）和操作系统原生图形/输入 API，把被控端压缩到 **0.5 MB 以内**，直接通过 Tailscale 或局域网点对点串流 **120fps 硬件 HEVC 画面**，主控端用任何现代浏览器打开链接或扫码即可控制，无需再装独立查看器。

![TailRemote 分享面板与浏览器 P2P 120fps WebRTC 远程控制界面](../../_assets/tailremote-架构与界面.png)

## 安装与组网方式（来自官方仓库与 SKILL.md）

协议为 AGPL-3.0，仅需在**被控端**安装宿主程序；也提供了配套 [SKILL.md](https://tailremote.com/SKILL.md)，可让编码 Agent 自动完成部署和排障。

- **macOS**（Apple Silicon 13.0+，约 0.50 MB）：下载 `TailRemote-arm64.dmg` 拖入 `/Applications`，并授予「屏幕录制」与「辅助功能」权限。
- **Windows**（Win 10/11 x64，约 0.47 MB）：运行单文件安装包 `TailRemote-windows-x64-setup.exe` 或绿色压缩包。
- **Linux / Omarchy**（Arch Linux · Hyprland x86_64，约 293 KB）：使用 `sudo pacman -U tailremote-*.pkg.tar.zst` 安装，并启用用户服务 `systemctl --user enable --now tailremote-host.service`（默认接管 PipeWire 音频、Wayland 输入/剪贴板与唤醒抑制）。

在组网模式上，如果机器已接入 Tailscale，需要在 Tailscale 后台开启 HTTPS Certificates，随后在浏览器访问 `https://<machine>.ts.net:7443`；在内网或自建 WireGuard / NetBird / ZeroTier / Headscale 环境下可切到 **LAN / VPN** 直连模式。Web UI 信令使用 `tcp:7443`，媒体流使用随机点对点 UDP 端口，防火墙与 ACL 需放行这两类规则以免 ICE 卡在 `checking`。

## 实测边界与国内环境注意项

- **国内 DERP 中继延迟**：原帖与社区反馈指出 Tailscale 国内没有官方 DERP 服务器，如果设备处于双向对称 NAT 无法直连打洞，画面流畅度依赖自建中继节点（或改走自定义 WireGuard/局域网模式）。
- **平台兼容覆盖**：Linux 官方目前针对 Omarchy（Arch + Hyprland）构建，KDE / Ubuntu 等其他桌面环境的输入与捕获支持需自行验证；暂无原生 Android 控制端（可通过移动端浏览器配合页面内置的浮窗触控与单手拖拽手势操作）；Windows 端下载偶发触发浏览器或杀软误报，早期版本也有个别用户反馈兼容性 Bug，建议优先验证 Release SHA256 校验。
- **定位取舍**：专注 SDR 4:2:0 桌面办公、无头虚拟屏（HiDPI / Hyprland `--headless`）与远程锁屏/UAC 解锁，不支持 HDR 4:4:4 或游戏手柄透传。
