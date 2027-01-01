# nai-codex（画风工坊内置数据层）

`nai-style-craft/codex/` 是画风工坊的**数据层**：画师词典、实测画师串、法典、社区图包、构图鉴、课件词表与查询脚本。
它原本是一个独立技能（`nai-codex`），现在直接放在 `nai-style-craft/codex/` 下——**装 `nai-style-craft` 即可，不用再单独下载第二个仓库**。

## 检索命令

在技能根目录执行：

```bash
node codex/scripts/query.mjs style freng            # 画师子风格 + 实测权重
node codex/scripts/query.mjs stylegroup 冷灰半厚涂   # 子风格画师池
node codex/scripts/query.mjs tag dutch_angle        # 构图/光影/姿势/表情 tag
node codex/scripts/query.mjs codex 画风             # 所长 N5 法典完整提示词
node codex/scripts/query.mjs pack 多人互动          # 社区图包完整提示词
node codex/scripts/query.mjs strings sushispin      # 实测画师串原文
node codex/scripts/query.mjs groups 厚涂            # 画风组词典 1659 条
node codex/scripts/check-string.mjs "<画师串>"      # 查名体检
```

脚本按自身所在目录解析数据（`../data/`），**移动文件夹也不用改路径**。

## 里面有什么

| 路径 | 内容 |
|---|---|
| `CODEX.md` | 主入口：检索命令、核心规律、与画风工坊接法（对齐 `SKILL.md`） |
| `data/` | 10 个 JSON 语料库，共约 15 MB |
| `scripts/query.mjs` | 检索脚本（style / stylegroup / tag / codex / pack / strings / groups） |
| `scripts/check-string.mjs` | 查名体检（14708 个 n5 名字） |
| `scripts/artist_names_n5.txt` | n5 画师名册 |
| `references/` | 四篇长文：子风格词典 / 衡鲍手册 / 课件词表 / 渡鸦构图鉴 |

## 数据口径

- 画师词典：14685 位 / 10 父类 / 40 子风格；1564 条实测画师串。
- 所长 N5 法典 433 条、社区图包 4096 条、渡鸦构图鉴 7887 条、构图风格 64 条、解构原典 274 条。
- 数据源：naitag（`assets.quicktagcloud.com/data`）本地学习存档。

## 许可

MIT，见 `LICENSE`。原仓库：<https://github.com/jianghubujian/nai-codex>。
