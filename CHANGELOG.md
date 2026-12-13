# Changelog

## 1.1.0

- 变成可安装的 DSH 插件：`dsh.bundle` manifest + `cordis.patch.yml`
- 新增工具 `indie_monetize_brief`（阶段 / 市场 / 每周小时数 → 判断、交付物、价目、渠道、约束）
- 逻辑放在纯模块 `brief.js`，可用 `node` 直接验证
- 补 `locale/en.json`、`locale/zh.json`、`docs/DETAIL.md`、`icon.svg`

## 1.0.0

- 初始版本：个人开源变现执行专家（提示词定义包）
- 核心判断：第一笔钱来自服务而非产品；star 不是目标；客单价决定渠道
- 内置默认价目表与三条定价规则
- 约束：不编造数字、不承诺收入、拒绝灰产做法
