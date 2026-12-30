# 海量优品云仓系统（dsh-hlup-systems）

在 DeepSeek Harness（DSH）左侧栏添加一个「海量优品云仓系统」入口。点开后是一页两个系统卡片，点击卡片会在新标签页打开已在线运行的官网：

| 系统 | 官网 |
| --- | --- |
| 共享仓管理系统 | <https://sw.hlup.cn/> |
| 商家中心（供应商端） | <https://mer.hlup.cn/> |

> 官网首页的系统矩阵把 `mer.hlup.cn` 写作「供应商智能管理系统」，而该站点自己的标题与页面是「商家中心 · 共享仓」。本插件采用站点内的叫法，并在文案中标注「供应商端」方便查找。

它学习 ModelGo 的呈现方式：一个左侧栏全局面板 + 一个主区域页面，随 DSH 的中英文界面与亮色 / 暗色主题变化。插件只提供入口，不复制、不代理、不内嵌两个系统的页面、接口或业务数据。

## 安装

- **当前环境（开发验证版）**：已以本地目录链接方式装在当前 DSH profile 中，安装结果为 `applied`。
- **本地目录（其他机器）**：在「插件 → 添加插件」选择本目录。
- **npm 已发布 `0.1.3`（适配 DSH 桌面版 0.4.0-rc.1；双点 h 图标）**：<https://www.npmjs.com/package/dsh-hlup-systems>；可 `dsh plugin --profile desktop add dsh-hlup-systems@0.1.3`，或在 DSH 的「插件 → 添加插件」输入 `dsh-hlup-systems`。插件市场收录已完成：[awesome-dsh-plugin#27572](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/27572) 已于 2026-12-29 合并，`awesome-dsh-plugin.com/plugins.json` 已包含 `dsh-hlup-systems`（category: ui）。

要求：DSH `^0.4.0-rc.1`（在 0.4.0-rc.1 上重新加载并验证了 Slot 注册）。没有运行时依赖，也没有安装脚本。

## 使用

1. 启用插件后，左侧栏的全局面板区出现带图标的 **海量优品云仓系统**（英文界面为 **HLUP Cloud Warehouse**）入口。
2. 点击进入系统入口页，页面上有 **共享仓管理系统** 和 **商家中心** 两张卡片。
3. 点击卡片任意位置或「打开共享仓系统 / 打开商家中心」，会在新标签页打开对应官网。
4. 登录、库存、销售、账单等操作仍在原官网内完成；本插件不接触这些数据。

## 数据与权限

- 客户端只渲染静态页面和两个 `<a>` 外链。它**不发起 API 请求**，不读取文件、会话、账号或业务数据，也不注册工具、提示词或模型请求。
- 点击链接后，浏览器会访问对应官网（`sw.hlup.cn` 或 `mer.hlup.cn`）；登录状态与业务数据由官网处理。
- 不写入 `localStorage`，不设置 Cookie，不收集统计。
- 停用或卸载插件后，入口和页面消失；对官网没有任何影响。

## 兼容性与文件

- 宿主：DSH `^0.4.0-rc.1`（`engines.dsh`；已在 0.4.0-rc.1 上重新加载验证）。
- 入口：`sidebar.panellist` 的 `hlup-systems` 项，对应 `main` 的 `hlup-systems` 面板。
- `index.js` 是空的 Host 入口；`client.js` 通过 `window.__ModuleLoader__.load` 注册，无构建步骤。
- `icon.png` 是插件管理器 / 市场卡片图标（180×180，用户提供的品牌标识）；`assets/icon-180.png` 是同一张图。侧栏内图标与页面头部使用同一张图（`client.js` 内嵌 data URL，离线也能显示）。
- 主题只使用 `--dsw-alias-*` 变量；文案通过 `ctx.locale` 提供 `zh` 与 `en`。

## 修改入口地址

编辑 `client.js` 顶部的 `SYSTEMS`：每一项有 `id`、`glyph`、`index`、`host` 和 `href`。页面文案在 `zh` / `en` 对象里，`meta.*` 在 `locale/*.json`。改完后在 DSH 里重新启用插件（或调用 `plugin_manager set_plugin enabled=true`）即可重载。

## 发布到 DSH 插件市场

市场与收录清单分属两个仓库：

- [dsh-market](https://github.com/dsh-market/dsh-market) 是市场界面插件；
- [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin) 是它读取的收录清单（也用做官方 Discover 索引）。

要出现在市场「发现」里并可一键安装，需要：把这个插件推到公开 GitHub 仓库（满 1 天、带 `dsh-plugin` topic）、**发布 npm 包**（`repository` 指回该仓库），再向 awesome-dsh-plugin 提交一条 `data/plugins/hlupwancheng__dsh-hlup-systems.yml`。按官方收录说明，Discover 索引只覆盖 npm 已发布且版本已知的插件；只有 GitHub 仓库的条目要用旁边的安装命令。本地 `market/` 目录已按你的 GitHub 用户名 `hlupwancheng` 备好收录条目与步骤，见 `market/SUBMIT.md`。

## 版本记录

- **0.1.3**（2026-12-30）：图标换成 Helup「双点 h」标志（左侧黑色竖柱 + 右上橘红圆点，暖米底 180×180）；同步更新 `icon.png`、`assets/icon-180.png` 与 `client.js` 内嵌的 `BRAND_ICON`。功能不变。
- **0.1.2**（2026-12-30）：适配 DSH 桌面版 0.4.0-rc.1；`engines.dsh` 由 `^0.3.0-rc.5` 更新为 `^0.4.0-rc.1`。对照 0.4 升级指南确认本插件使用的侧栏 / 主面板槽位、locale 服务与主题令牌没有变化；`client.js` 代码未改。
- **0.1.1**：更新 npm 页面 README 状态。
- **0.1.0**：首个发布版本。

## License

MIT，见 [LICENSE](./LICENSE)。
