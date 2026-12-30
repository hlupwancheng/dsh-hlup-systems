# 提交 dsh-hlup-systems 到 DSH 插件市场

截至 2026-12-30：**GitHub 仓库已推送、npm `0.1.3` 已发布（双点 h 图标；0.1.2 适配 DSH 0.4.0-rc.1）；收录 PR [awesome-dsh-plugin#27572](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/27572) 已于 2026-12-29 合并，awesome-dsh-plugin 目录已收录 `dsh-hlup-systems`**。第 1–2 节留作流程存档。

## 目录怎么用

- `hlup-dsh-plugin/` 本身就是一个完整的插件包，把它作为 GitHub 仓库的**根目录**（`package.json`、`cordis.patch.yml`、`client.js` 都在根）。
- 仓库地址：`https://github.com/hlupwancheng/dsh-hlup-systems`（2026-12-28 17:59 创建为 public；18:17 已推送代码并加好 topics）。
- `market/hlupwancheng__dsh-hlup-systems.yml` 是按你的 GitHub 用户名 **hlupwancheng** 填好的收录条目，可直接放进 awesome-dsh-plugin 的 `data/plugins/`。
- `market/` 不参与插件运行；`assets/icon-180.png` 是给市场卡片用的 180px PNG（也在 npm 包内）。

## 1. 建 GitHub 公开仓库（已完成）

在 GitHub 新建 `dsh-hlup-systems` 仓库，把 `hlup-dsh-plugin/` 里的文件推到仓库根：

```sh
cd hlup-dsh-plugin
git init
git add .
git commit -m "Add Hailiang Youpin Cloud Warehouse system launcher for DeepSeek Harness"
git branch -M main
git remote add origin https://github.com/hlupwancheng/dsh-hlup-systems.git
git push -u origin main
```

然后在仓库的 **About** 里加上 topic `dsh-plugin`。

> 收录 CI 要求仓库创建满 1 天。刚创建时可以先把 npm 包发好，第二天再开 PR。

## 2. 发布 npm 包（已完成；进入 Discover 索引、支持一键安装的必要条件）

`package.json` 里已经按 `hlupwancheng` 填好指回仓库的 `repository` 与 `bugs`（这是市场把 npm 包和仓库关联的唯一依据；以后改名仓库要同步改这里）：

```json
"repository": {
  "type": "git",
  "url": "git+https://github.com/hlupwancheng/dsh-hlup-systems.git"
},
"bugs": { "url": "https://github.com/hlupwancheng/dsh-hlup-systems/issues" }
```

```sh
npm login
npm publish
npm view dsh-hlup-systems dist-tags.latest
npm view dsh-hlup-systems dist.tarball
```

- 包名 `dsh-hlup-systems` 在 2026-12-28 查询 registry 时为未占用（404）；发布前请再确认一次。
- 确认 `dist-tags.latest` 是 `0.1.3` 且 `dist.tarball` 可下载后再去提 PR（新包刚发布时 registry 偶尔会短暂返回 Not found）。
- DSH 的 pnpm 默认会等新版本发布满约 24 小时才装 `latest`；自己马上试可写精确版本：`dsh plugin --profile desktop add dsh-hlup-systems@0.1.3`。
- **必须发 npm**：按 awesome-dsh-plugin 的官方说明，Discover 索引覆盖的是 npm 已发布且版本已知的插件；只有 GitHub 仓库的条目仍可用旁边的安装命令装，但不会进入「插件 → 发现」的搜索与一键安装。收录清单本身不依赖 npm，但你要的 Discover 入口与 dshmarket 一键安装需要它。
- `repository` 字段必须指回收录条目里的 GitHub 仓库，否则 npm 包不会被关联。

## 3. 向 awesome-dsh-plugin 提收录 PR

市场（dsh-market）的条目来自 [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)。**不要**向 dsh-market 提插件条目。

1. Fork 该仓库；
2. 把 `market/hlupwancheng__dsh-hlup-systems.yml` 原样放到 awesome-dsh-plugin 的 `data/plugins/hlupwancheng__dsh-hlup-systems.yml`；
3. 检查 `url` / `name` 指向你刚建的仓库，`description.en` 是一行且以句号结尾，描述与代码一致；
4. 开 PR；等自动化检查与维护者复核，合并后 dsh-market 和官方 Discover 通常次日自动读取。

条目内容（已按 hlupwancheng 填好）：

```yaml
url: https://github.com/hlupwancheng/dsh-hlup-systems
name: hlupwancheng/dsh-hlup-systems
category: ui
description:
  en: Adds a Hailiang Youpin Cloud Warehouse system entry to the DSH sidebar that opens the Shared Warehouse system and the Merchant Center (supplier portal) in new tabs.
  zh: 在 DSH 左侧栏添加「海量优品云仓系统」入口，点击后在新标签页打开共享仓管理系统与商家中心（供应商端）。
icon: https://raw.githubusercontent.com/hlupwancheng/dsh-hlup-systems/main/assets/icon-180.png
```

可选字段，不要时整行删掉：`icon` 是 GitHub 托管的位图（本包已提供 180px PNG）；`tarball` 仅在源码不可装、需要 GitHub Release 预构建包时使用，本包无需构建，用 npm 或源码安装都行。
还没有真实运行截图：当前会话的 Computer Use 授权超时，未能截到 DSH 内的实际页面。上架后如有条件，可在仓库根（与 `package.json` 同级）放一份 `screenshots.json`，列 1–8 张真实运行截图的相对路径（例如 `["assets/screenshot-1.png"]`），市场会自动读取。

## 4. 收录后验收

- `插件 → 发现` 搜「海量优品云仓系统」或 `dsh-hlup-systems`，安装；
- 左侧栏出现「海量优品云仓系统」，点开后两张系统卡片：
  - 「共享仓管理系统」→ `https://sw.hlup.cn/`
  - 「商家中心」→ `https://mer.hlup.cn/`
- 点击卡片在新标签页打开对应官网；登录后能正常使用业务系统。
- 在英文界面下，入口显示 **HLUP Cloud Warehouse**，页面文案切到英文。

## 参考

- [如何发布 DSH 插件并上架](https://dshmarket.com/guides/publish-a-plugin/)
- [awesome-dsh-plugin 贡献指南](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/blob/main/contributing.md)
- [DSH 插件市场 dsh-market](https://github.com/dsh-market/dsh-market)

## 已知限制

- 本插件是 DSH 侧的系统入口，不包含共享仓 / 商家系统的业务代码，不代理登录与接口；原官网的可用性由原系统负责。
- 没有自己的配置页：两个固定官方地址写在 `client.js` 的 `SYSTEMS` 数组，改地址需改代码并重新启用。
- 无自动更新检查、无上下文菜单、无 Agent 工具。
