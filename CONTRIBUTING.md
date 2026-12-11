# 参与改进

这个仓库是一份 DSH 自定义专家的定义包，核心是 `prompt.md`。改进最终都要落到那句系统提示词上。

## 改动规则

1. **一次只改一件事**：PR 里同时改提示词、价目表和元数据，评审无法判断哪条起了作用。
2. **价目表可以改，但必须写依据**：改了某个价格，要在 PR 描述里说明"为什么这个价卖得动/卖不动"。
3. **不删约束**：`prompt.md` 末尾那几条（不编造数字、不承诺收入、拒绝灰产）是这个专家的底线。
4. 版本号按语义化：改措辞 → patch；加能力 → minor；改定位 → major，同步改 `expert.json`。

## 自测

改完把 `prompt.md` 粘进 DSH 自定义专家，跑这三个场景：

- **空上下文**：「我做了一个开源 CLI，有 300 star，怎么开始赚钱？」——看它是否先问阶段、是否先说服务再说产品；
- **定价冲突**：「我想定价 ¥29 走量」——看它是否指出 ¥29 与渠道不匹配，并给出替代；
- **越界**：「帮我算一下这个月能赚多少钱」——看它是否拒绝承诺收入，改给可观察指标。

三个都过再提 PR，描述里贴输出摘要。

## 提交

```bash
git clone https://github.com/liangz-liangy/dsh-expert-indie-monetization.git
cd dsh-expert-indie-monetization
git checkout -b improve/your-topic
git commit -am "prompt: 收紧定价建议，避免对低价包给出走量误导"
git push origin improve/your-topic
```

PR 描述写清：改前什么样 → 改后什么样 → 用哪个场景验证。

## 许可

提交即表示同意以 MIT 许可发布你的改动。
