# Yao Zhang · 三语静态作品集

站点源代码采用 [ISC License](LICENSE)。肖像、图片、视频和案例内容的使用须遵循各素材适用的授权。

使用 Node.js 22.12+ 和 npm。在工作区启动或构建。

```powershell
npm ci
npm run build
npm run verify
```

需要本地预览时，单独运行 `npm run dev`。在 Windows 上，如果 `npm ci` 报 `EPERM` 且错误路径指向 `esbuild.exe`，先在运行开发服务的终端按 `Ctrl+C`，等服务停止后再运行 `npm ci`。

默认入口为 `/zh/`，英德入口为 `/en/` 和 `/de/`。将 `dist/` 部署到静态托管。生产构建设置 `SITE_URL` 为站点源地址生成 canonical、hreflang 和站点地图，仓库子路径部署另设 `SITE_BASE`（例如 `/portfolio`）。构建和验证使用相同变量。

案例事实与三语文本在 `src/data.ts`。媒体在 `src/media.ts`，以案例 ID、语言和槽位登记。将已经脱敏、获准公开的图片、视频和字幕放在 `public/media/`。五张图使用 `overview`、`architecture`、`workflow`、`engineering`、`evidence`，视频使用 `demo`。架构图可用 Mermaid 离线导出 SVG，再登记预览和原图路径。空槽保持既有比例，无需提交示例媒体。

维护时同时更新中文、英文、德文。仅将核实后的公开内容写入站点源码，简历原件及私人对照表请在发布目录之外保存。

「企业 AI 工具集成」在演示章节额外使用 `demoMockup` 展示界面示意图，共六张图片，并保留视频槽。

## 架构图素材

以企业 AI 工具集成为例，主图可以沿「命令行 / MCP / 智能体 → 共享服务 → 业务 API」绘制。三语版本共享节点拓扑，替换可见标签和图注。共享服务可用蓝色与文字同时标示负责范围。经核实的重绘和解释性示意使用相应图注。SVG 导出后放入架构槽，建议另写一段说明，帮助读者按箭头顺序阅读。
