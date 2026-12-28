# 交付说明 · 海量优品云仓系统 DSH 入口插件

日期：2026-12-28　·　目标 DSH：`0.3.0-rc.5`（desktop profile）

## 结果

已把「共享仓管理系统」与「商家中心」做成一个 ModelGo 风格的 DSH 插件包 **`dsh-hlup-systems@0.1.0`**，并已安装到当前 DSH：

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
| 包 | `pnpm pack` 成功，tarball：`dist/dsh-hlup-systems-0.1.0.tgz`，含 10 个运行时文件（见下） |
| 语法 | `node --check client.js` / `index.js` 通过；package.json / locale JSON / icon.png 校验通过 |

**尚未完成 / 未验证**

- **未真正上架公开插件市场**：代码已于 2026-12-28 18:17 推送到公开 GitHub 仓库 `hlupwancheng/dsh-hlup-systems`（commit `ee2cac27...`，topics 已加），但**尚未发布到 npm，也尚未向 awesome-dsh-plugin 提交收录 PR**。收录条目已按 `hlupwancheng` 填好在 `market/hlupwancheng__dsh-hlup-systems.yml`；下一步是用 npm 账号 `npm publish`，并在 awesome-dsh-plugin 提 PR（该清单被 dshmarket 的「发现」与官方 Discover 读取）。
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
- 分发 tarball：`dist\dsh-hlup-systems-0.1.0.tgz`
  SHA-256 `C0068392EF256781112205D7FD9053B8EC8DCC092B1840B1ADF950860C248D08`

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

按后续要求做了两处改动，包名仍是 `dsh-hlup-systems@0.1.0`（尚未公开发布，直接覆盖同一版本）：

- **图标**：使用用户提供的 180×180 PNG（SHA-256 `aa03144a…f830`，橙点 + 黑色拱形，米色底）。它现在是 `icon.png` / `assets/icon-180.png`，并内嵌进 `client.js` 的 `BRAND_ICON` data URL，供侧栏入口和页面头部共同使用；旧的 H 字 `icon.svg` 已删除，`package.json` 的 `icon` 与 `./icon` export 已改指 `./icon.png`。
- **名称**：`meta.title`（插件页）、侧栏入口、页面大标题与页脚统一改为「**海量优品云仓系统**」；英文界面为「HLUP Cloud Warehouse system / Hailiang Youpin Cloud Warehouse / HLUP Cloud Warehouse」。README、投稿条目与关键词同步更新；并补了 `supplier` 关键词。

修订后重新运行：`node --check` 通过，22 项结构断言全过（含页头 h1 为新名称、嵌入 PNG 与附件逐字节一致）、主题 token 检查通过、`pnpm pack` 通过。tarball 的新 SHA-256 见上方「文件入口」。

## GitHub 仓库信息（已按 hlupwancheng 填好）

- GitHub 用户名：`hlupwancheng`（GitHub API 查询存在）。
- 已把 `package.json` 的 `repository` 填为 `git+https://github.com/hlupwancheng/dsh-hlup-systems.git`，`bugs.url` 也指向该仓库的 issues；`homepage` 仍是 `https://www.hlup.cn/`。
- 收录条目已填好：`market/hlupwancheng__dsh-hlup-systems.yml`（原 `entry.template.yml` 已改名并替换占位符）；`market/SUBMIT.md` 中的命令也已替换为 `hlupwancheng`。
- 2026-12-28 17:45 查询 `https://api.github.com/repos/hlupwancheng/dsh-hlup-systems` 仍为 **404**。随后 17:59（北京时间）已创建公开仓库。**18:17 已通过 GitHub API 推送全部 14 个文件**：首个 commit `684ce3b40419...`（Contents API 初始化 README），第二个 commit `ee2cac27a742...`（全部插件文件）；默认分支 `main`；topics 为 `dsh-plugin`、`deepseek-harness`、`dsh`、`hlup`。已验证根目录包含 `package.json`、`client.js`、`icon.png`、`assets/icon-180.png`、`locale/zh.json`；`assets/icon-180.png` 与本地逐字节一致，raw URL 返回 200。
- 填好 repository 后已重新运行结构检查、重新 `pnpm pack`；新 tarball SHA-256 见上方「文件入口」。

## 下一步（需要你方账号）

1. 建公开 GitHub 仓库 `dsh-hlup-systems`，把 `hlup-dsh-plugin/` 里的文件作为仓库根推到 main，加 `dsh-plugin` topic。
2. 给 package.json 加 `repository` 指回仓库 → `npm publish --access public`（包名 `dsh-hlup-systems` 在 2026-12-28 未被占用）。
3. 仓库满 1 天后，向 awesome-dsh-plugin 提 `data/plugins/hlupwancheng__dsh-hlup-systems.yml`。
4. 合并后，在 DSH 的「插件 → 发现」搜索「海量优品云仓系统」即可一键安装。

详细命令和条目见 `market/SUBMIT.md`。
