# 交付说明 · 海量优品云仓系统 DSH 入口插件

日期：2026-12-30（初版 2026-12-28）　·　目标 DSH：`0.4.0-rc.1`（desktop profile；初版为 `0.3.0-rc.5`）

## 结果

已把「共享仓管理系统」与「商家中心」做成一个 ModelGo 风格的 DSH 插件包 **`dsh-hlup-systems@0.1.3`**，并已安装到当前 DSH：

- 左侧栏全局面板新增 **海量优品云仓系统**（英文界面 **HLUP Cloud Warehouse**）入口（`sidebar.panellist`，order 32，active）。
- 点开是主区域页面（`main` key `hlup-systems`，active）：两张系统卡片，整张卡片与 CTA 都是外链。
  - 共享仓管理系统 → <https://sw.hlup.cn/>
  - 商家中心 → <https://mer.hlup.cn/>
- 链接使用 `target="_blank"` + `rel="noopener noreferrer"`（与 ModelGo / dsh-market 的站外链接相同做法），在新标签页打开官网。
- 页面随 DSH 中英文切换；样式只使用 `--dsw-alias-*` 主题变量，使用主题的品牌色与表面色。
- 纯入口插件：不请求 API、不读取文件 / 会话 / 账号 / 业务数据、不写本地存储、不注册工具或提示词。登录和业务操作仍在各自官网内完成。

## 已完成并验证

| 项目 | 证据 |
| --- | --- |
| 安装 | `plugin_manager install_bundle` → `application: applied`，`enabled: true`，`warnings: []` |
| 侧栏入口注册 | 实时 Slot 检查：`sidebar.panellist` occupants 含 `hlup-systems`, order 32, active true |
| 主面板注册 | 实时 Slot 检查：`main` occupants 含 key `hlup-systems`, active true |
| profile 持久化 | `~/.dsh/profiles/desktop/package.json` 的 dependencies 与 bundles 已包含 `dsh-hlup-systems`（link 到本目录） |
| 官网可达 | 2026-12-28 探测：sw.hlup.cn 返回 200「共享仓管理系统」；mer.hlup.cn 返回 200「商家中心 · 共享仓」 |
| 结构 / 可访问性 | mock React 渲染 22 项断言通过：2 个链接 href 正确、target/rel 正确、两个链接各有本地化 aria-label、中英词典 27 键一致且全部被用、无缺失翻译、5 个 SVG 图标 + 1 个品牌 PNG、页头标题为「海量优品云仓系统」 |
| 样式合规 | 没有 hex 颜色、没有 `url()`；CSS 变量仅 `--dsw-alias-*`、本地 `--dhl-*` 与 `--dsh-frame-top-clearance` |
| 包 | `pnpm pack` 成功，tarball：`dist/dsh-hlup-systems-0.1.3.tgz`，含 10 个运行时文件（见下） |
| npm 发布 | 2026-12-30 已发布 `0.1.3`（双点 h 图标）；此前 `0.1.2` 适配 DSH 0.4.0-rc.1，`0.1.0`、`0.1.1` 供 DSH 0.3.0-rc.5；registry `dist-tags.latest` = `0.1.3` |
| 语法 | `node --check client.js` / `index.js` 通过；package.json / locale JSON / icon.png 校验通过 |

**尚未完成 / 未验证**

- **插件市场收录已完成**：awesome-dsh-plugin [#27572](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/27572) 于 2026-12-29T16:31:20Z 合并（merged by fkysly）；上游 `data/plugins/hlupwancheng__dsh-hlup-systems.yml` 已存在，`awesome-dsh-plugin.com/plugins.json` 已包含 `dsh-hlup-systems`（category: ui；新增日期 2026-12-29）。
- **未做真实界面截图 / 真实鼠标点击**：Computer Use 对 DeepSeek Harness 的访问授权等待超时被拒；Web GUI 地址无 token 返回 401。故只完成了 Slot 级与组件结构级验证，未能亲眼确认渲染后的像素、主题切换与点击新标签页行为。链接本身已确认可达，`target=_blank` 行为与现有插件相同。
- 未提供真实运行截图（screenshots），市场卡片图标已备 180px PNG；收录条目中 icon 为可选项。

## 运行时文件（tarball 内容）

```
assets/icon-180.png   client.js   cordis.patch.yml   icon.png   index.js
LICENSE   locale/en.json   locale/zh.json   package.json   README.md
```

（`market/`、`DELIVERY.md`、`dist/` 不参与插件加载与 npm 包。）

## 文件入口

- 插件目录：`D:\deepseek\AingDesk\hlup0\hlup-dsh-plugin\`
- 入口代码：`client.js`（`window.__ModuleLoader__.load`）、`index.js`（空 Host）、`cordis.patch.yml`（插入 `hlup-systems` 行）
- 市场投稿：`market\SUBMIT.md`、`market\hlupwancheng__dsh-hlup-systems.yml`
- 分发 tarball：`dist\dsh-hlup-systems-0.1.3.tgz`
  SHA-256 `FC17E4C8BFCFFB9D524B62E87639311AB7E2DC8F1EBD32B97D6A877FEFE06033`

## UI/UX 复核

用独立 subagent 做了一次 UX 复核（源码 + 上述 Slot 证据，无截图）。结论：源码没有阻塞性 UI 缺陷。它提出的以下点已处理并重新验证：

- README 把「插件 → 发现」标成上架后路径，安装段先讲本机已装 / 本地目录。
- 明确 npm 发布是进入 Discover 索引与一键安装的必要条件；SUBMIT.md / README 已改掉「只上 GitHub 也行」的误导表述。
- 卡片焦点环从外扩 3px 改为向内 3px（`outline-offset: -3px`），不会被滚动容器水平裁切。
- `:active` 除了位移外增加边框与背景反馈；减少动效时背景反馈仍在。
- 文案加入「供应商端」称呼，市场 meta 也加了 supplier 关键词与表述。
- 限定验证措辞为「安装成功并验证 Slot 注册」，不宣称已做视觉验收。

复核后：`node --check`、结构断言、主题 token 检查、JSON 解析全部通过；`set_plugin include:hlup-systems enabled=true` 返回 `applied`，随后实时 Slot 仍显示 `hlup-systems` 入口 active；tarball 已重新打包。

## 名称与图标修订（用户反馈）

按后续要求做了两处改动（首次发布前完成，包名仍为 `dsh-hlup-systems`）：

- **图标**：2026-12-28 起初使用用户提供的 180×180 PNG（SHA-256 `aa03144a…f830`）；2026-12-30 按最新反馈换成 Helup「双点 h」标志（`apple-touch-icon.png`，SHA-256 `ce74cdae…34fe`；详见下方「图标更换：双点 h」）。`icon.png` / `assets/icon-180.png` 与 `client.js` 内嵌的 `BRAND_ICON` data URL 使用同一张图。
- **名称**：`meta.title`（插件页）、侧栏入口、页面大标题与页脚统一改为「**海量优品云仓系统**」；英文界面为「HLUP Cloud Warehouse system / Hailiang Youpin Cloud Warehouse / HLUP Cloud Warehouse」。README、投稿条目与关键词同步更新；并补了 `supplier` 关键词。

修订后重新运行：`node --check` 通过，22 项结构断言全过（含页头 h1 为新名称、嵌入 PNG 与附件逐字节一致）、主题 token 检查通过、`pnpm pack` 通过。tarball 的新 SHA-256 见上方「文件入口」。

## GitHub 仓库信息（已按 hlupwancheng 填好）

- GitHub 用户名：`hlupwancheng`（GitHub API 查询存在）。
- 已把 `package.json` 的 `repository` 填为 `git+https://github.com/hlupwancheng/dsh-hlup-systems.git`，`bugs.url` 也指向该仓库的 issues；`homepage` 仍是 `https://www.hlup.cn/`。
- 收录条目已填好：`market/hlupwancheng__dsh-hlup-systems.yml`（原 `entry.template.yml` 已改名并替换占位符）；`market/SUBMIT.md` 中的命令也已替换为 `hlupwancheng`。
- 2026-12-28 17:45 查询 `https://api.github.com/repos/hlupwancheng/dsh-hlup-systems` 仍为 **404**。随后 17:59（北京时间）已创建公开仓库。**18:17 已通过 GitHub API 推送全部 14 个文件**：首个 commit `684ce3b40419...`（Contents API 初始化 README），第二个 commit `ee2cac27a742...`（全部插件文件）；默认分支 `main`；topics 为 `dsh-plugin`、`deepseek-harness`、`dsh`、`hlup`。已验证根目录包含 `package.json`、`client.js`、`icon.png`、`assets/icon-180.png`、`locale/zh.json`；`assets/icon-180.png` 与本地逐字节一致，raw URL 返回 200。
- 填好 repository 后已重新运行结构检查、重新 `pnpm pack`；新 tarball SHA-256 见上方「文件入口」。

## 后续可选

1. 在 DSH「插件 → 发现」搜「海量优品云仓系统」或 `dsh-hlup-systems` 安装（dsh-market / 官方 Discover 按刷新节奏读取已合并的清单）。
2. 如需长期自动发布，可开启 npm 2FA 后用 Trusted Publishing（GitHub OIDC）。

详细命令和条目见 `market/SUBMIT.md`。


## DSH 0.4.0-rc.1 兼容升级（2026-12-30）

- 用户反馈：「请尽快升级本插件符合dsh桌面版本的要求」。
- 桌面版 DSH 已从 `0.3.0-rc.5` 升到 **`0.4.0-rc.1`**，旧 `engines.dsh: ^0.3.0-rc.5` 拒绝了本插件；实时 `sidebar.panellist` 的 occupants 里已不见 `hlup-systems`（slot 本身仍在）。
- 对照升级指南：起始 0.3.0-rc.5，目标 0.4.0-rc.1；读了 v0.4.0-alpha.1 / alpha.2 / alpha.3 的相关条目（包括 `workspace-client-environments`、`new-file-preview-removal`、`transcript-width-variables`、`client-commands`、`input-trigger` 等）。本插件只使用 `sidebar.panellist`、`main`、`ctx.slots.inject/register`、`ctx.locale`、`ctx.effect` 与 `--dsw-alias-*` 主题令牌，这些都没变（实时 `Theme.listTokens` 返回与旧版同样的 14 个 token；`sidebar.panellist` 注册结构仍是 id/order/label + owner props size/active）。
- 修改：`engines.dsh` → `^0.4.0-rc.1`；版本 → `0.1.2`；`client.js` 无代码改动。
- 验证：`plugin_manager set_bundle dsh-hlup-systems enabled=true` 返回 `application: applied`（唯一的 warning 是无关的 dsh-fish-memory timer 等待）。重新合成后实时 `sidebar.panellist` occupants 含 `hlup-systems`（order 32，active），`main` occupants 含 `hlup-systems`（active）；`Config.listConfigs` 能查到 `include:hlup-systems` 行。`node --check`、22 项结构断言、主题 token 检查通过；`pnpm pack` 生成 `dist/dsh-hlup-systems-0.1.2.tgz`（10 个文件）。
- 已发布 npm 0.1.2 并推 GitHub；收录 PR 状态见上。


## 图标更换：双点 h（2026-12-30）

- 用户反馈：「图标请更换为双点h的那个图标，之前在日报周报的会话中」。
- 源文件来自日报周报会话的交付：`C:\Users\梁万成\Documents\deepseek-harness\default-workspace\deliverables\Helup_新标志_双点h\apple-touch-icon.png`（180×180，暖米底，左侧黑竖柱 + 右上橘红圆点）。同目录还有矢量母版 SVG 与 1024 / 4096 透明 PNG。
- 已替换 `hlup-dsh-plugin/icon.png`、`hlup-dsh-plugin/assets/icon-180.png`（SHA-256 均为 `ce74cdaeaf37fc656a9e2ef9e92f96de326e2f13b65f5b5ac1b78d6714bd34fe`，与源图逐字节一致）；`client.js` 的 `BRAND_ICON` data URL 也换成同一张图，页头 + 侧栏图标一起更新。
- 版本升到 `0.1.3`；`engines.dsh` 仍为 `^0.4.0-rc.1`；功能代码未变。市场目录的 `icon` URL 指向 `main/assets/icon-180.png`，推送 GitHub 后自动更新。
