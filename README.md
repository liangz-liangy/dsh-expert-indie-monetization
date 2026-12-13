# 个人开源变现 / Indie open-source monetization

一个 DSH 插件，把「个人开源变现执行专家」的判断变成可调用的工具 `indie_monetize_brief`。仓库里同时保留 `prompt.md`，可以手动粘进专家编辑器当角色用——两条路不冲突。

与企业版 [dsh-expert-enterprise-oss](https://github.com/liangz-liangy/dsh-expert-enterprise-oss) 配对：个人版管拿到第一笔钱，企业版管合规与治理。

## 它做什么

输入项目所处阶段、面向的市场、每周能投入的小时数，返回一份有边界的变现简报：

- **判断**：这个阶段该先卖什么，以及为什么；
- **第一个动作**：这周就能做的一件事；
- **交付物**：每条带建议文件路径与理由；
- **渠道组合**：中文与英文市场各不同，选定后只给对应的；
- **默认价目**：国内价 / 海外价 / 首发规则；
- **收款约束**：哪些通道个人用不了；
- **约束**：不会越过的线（不编造数字、不承诺收入、拒绝灰产）。

## 安装

```sh
dsh plugin add dsh-expert-indie-monetization
```

或本地目录：**Plugins → Add plugin**，选这个文件夹。

## 用法

工具名 `indie_monetize_brief`：

| 参数 | 必填 | 说明 |
|---|---|---|
| `phase` | 是 | `no-users`（有仓库没用户）/ `users-no-revenue`（有用户没收入）/ `revenue-scaling`（有收入要放大） |
| `audience` | 否 | `cn` / `global` / `both`，默认 `both`；决定渠道组合 |
| `hoursPerWeek` | 否 | 每周可用小时数；低于 6 时节奏建议改成双周更 |
| `goal` | 否 | 想达成的具体结果，原样带进简报 |

输出字段：`brief`（Markdown）、`deliverables`、`pricing`、`channels`、`constraints`。

## 一条贯穿全文的判断

**第一笔钱通常来自服务，不是数字包。** 数字包需要「流量 × 转化」，新仓库两样都接近零；一次代做只需要一个精准的人。先卖服务、用交付过程攒案例，再回填成 Pro 包。

## 默认价目

| 项目 | 国内 | 海外 |
|---|---|---|
| 数字包（工具类） | ¥299（首发 ¥199） | $29（首发 $19） |
| 数字包（模板/文档类） | ¥199（首发 ¥99） | $29（首发 $19） |
| 代做/定制 | ¥899 起 | $149 起 |
| 评审/咨询 | ¥499/次 | $69 |
| 企业内训 | ¥1,999/场 | — |

海外价 ≈ 国内价 ×1.1–1.5，不按汇率换算；首发折扣必须带截止日期；不打价格战。

## 收款的硬约束

GitHub Sponsors 走 Stripe Connect，**中国大陆个人无法收款**——不要把收入模型建在赞助上。税务与跨境收款问题一律转给专业人士。

## 自测

```sh
node --input-type=module -e "import('./brief.js').then(m => console.log(m.buildBrief({phase:'users-no-revenue', audience:'cn'}).brief))"
```

## License

MIT
