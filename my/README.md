# my · 个人写书流程

这套东西不属于 oh-story 上游，是我自己的写书流程。上游更新不会动这里。

## 里面有什么

- `skills/写书流程/` — 六步主流程（读档、对标、细纲、正文、五关、同步）
- `agents/` — 四个专用审查助手（术语官、视角官、物证官、对标提炼官）
- `hooks/check-rules.js` — 禁词、标点、字数自查

## 下次开新书怎么用

1. 把 `skills/写书流程/` 复制到新项目 `.claude/skills/`
2. 把 `agents/*.md` 复制到新项目 `.claude/agents/`
3. 把 `hooks/check-rules.js` 复制到新项目 `.claude/hooks/`
4. 在新书目录建 `对标配置.md`（照着本书的格式）
5. 开跑

## 依赖

借用 oh-story 的脚本（`skills/story-long-write/scripts/` 下的 storyctl、check-outline-copy、check-ai-patterns 等），不复制，直接引用。上游更新脚本时自动受益。

## 和上游的分界

| 用上游的 | 不用上游的 |
|---|---|
| 校验脚本 | 细纲格式 |
| agent 权限模型 | 平台评分表 |
| | 扫榜、题材模板 |
| | 写作流程 |
