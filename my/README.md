# my · 个人写书流程

这套东西完全自包含，不依赖 oh-story 上游的任何文件。就算把上游 `skills/` 整个删掉，这套照跑。

## 里面有什么

```
my/
├── skills/写书流程/        ← 六步主流程
│   ├── SKILL.md
│   └── references/
│       ├── 六步流程.md
│       ├── 审查岗位.md
│       └── 脚本清单.md
├── agents/                 ← 四个审查助手
│   ├── terms-checker.md    ← 术语官
│   ├── pov-checker.md      ← 视角官
│   ├── evidence-checker.md ← 物证官
│   └── benchmark-miner.md  ← 对标提炼官
├── hooks/
│   └── check-rules.js      ← 我们的红线（禁词、标点、字数）
└── scripts/                ← 五个校验脚本
    ├── check-outline-copy.js
    ├── check-ai-patterns.js
    ├── check-degeneration.js
    ├── normalize-punctuation.js
    └── style-whitelist.js
```

## 装进一本书要做什么

```bash
PROJ="你的书目录"

mkdir -p "$PROJ/.claude/skills" "$PROJ/.claude/agents" "$PROJ/.claude/hooks"
cp -r my/skills/写书流程 "$PROJ/.claude/skills/"
cp my/agents/*.md "$PROJ/.claude/agents/"
cp my/hooks/check-rules.js "$PROJ/.claude/hooks/"
```

然后在书目录写一份 `对标配置.md`，照着 `我是修仙的，装逼打脸没错吧/对标配置.md` 的格式写。

## 跑一章的完整命令

从仓库根目录跑：

```bash
node my/scripts/check-outline-copy.js --outline "书目录/大纲/细纲_第X章.md" "书目录/正文/第X章.md"
node my/scripts/check-ai-patterns.js "书目录/正文/第X章.md"
node my/scripts/normalize-punctuation.js --check "书目录/正文/第X章.md"
node my/scripts/check-degeneration.js "书目录/正文/第X章.md"
node my/hooks/check-rules.js "书目录/正文/第X章.md"
```

## 下次开新书带走什么

**整个 `my/` 目录。** 复制过去，按上面三步装好，写一份对标配置，开跑。

## 脚本来源

`scripts/` 下的五个脚本来自 oh-story 工具集（MIT 许可证），已复制进本目录，**不引用外部路径**。这样：

- 上游删除或移动文件，不影响我们
- 上游更新脚本，我们不会自动变（需要手动同步）
- 想改哪个脚本，直接改这里的副本

## 版本

- 写书流程 v1.0，2026-12-06
- 基于《我是修仙的，装逼打脸没错吧》第 1–11 章的实战打磨
