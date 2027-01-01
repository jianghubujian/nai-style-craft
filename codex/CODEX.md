---
name: nai-codex
description: NAI V5 法典与语料库（nai-style-craft 内置数据层）：naitag 画师词典（14685 画师 / 10 父类 40 子风格 / 1564 条实测画师串）、所长 N5 法典 433 条、社区图包 4096 条、渡鸦构图鉴 7887 条、衡鲍 Tag 手册、构图与画风课件。用于查画师风格归属、查画法/光影/构图/姿势/表情/多人互动 tag、查实测完整提示词写法、核对权重与语法规律。中文触发：NAI 法典、naitag、画师词典、画风分类、构图鉴、渡鸦、所长法典、衡鲍手册、NAI 语料、查 tag、光影词表、画师池、画师子风格。
---

# NAI 法典（内置数据层）

> 本文件是 `nai-style-craft` 技能的**数据层**，放在技能目录的 `codex/` 下。
> 装好 `nai-style-craft` 就同时拥有方法（`SKILL.md` + `references/`）和事实（`codex/`），不用再单独下第二个仓库。

## 数据与脚本

全部在 `codex/` 下，用 `node codex/scripts/query.mjs` 检索，不必整文件读入：

| 命令 | 查什么 | 数据 |
|---|---|---|
| `node codex/scripts/query.mjs style <画师名>` | 画师属于哪个子风格、实测串里出现几次/均权/最高权、是否在 n5 名册 | `codex/data/artist_index_n5.json` |
| `node codex/scripts/query.mjs stylegroup <子风格关键词>` | 某子风格（40 个）的实测画师池，含次数/均权 | `codex/data/style_taxonomy.json` |
| `node codex/scripts/query.mjs tag <关键词>` | 渡鸦构图鉴里查 tag（中英文均可），含中文说明 | `codex/data/raven_curated.json` |
| `node codex/scripts/query.mjs codex <关键词>` | 所长 N5 法典 433 条里查完整提示词/角色栏 | `codex/data/suozhang_nai5.json` |
| `node codex/scripts/query.mjs pack <关键词>` | 社区图包 4096 条里查完整提示词/角色栏 | `codex/data/nai5_community_pack.json` |
| `node codex/scripts/query.mjs strings <画师名或条目 id>` | 1564 条实测画师串原文 | `codex/data/artist_strings_n5_compact.json` |
| `node codex/scripts/query.mjs groups <关键词>` | 画风组词典 1659 条复合画师串 | `codex/data/style_groups_1659.json` |
| `node codex/scripts/check-string.mjs "<串>"` | 查名体检：名字是否在 14708 个 n5 名册 / 权重和 / 重复 / 缺闭合 | `codex/scripts/artist_names_n5.txt` |

参考文档（要细节时读）：`codex/references/01-style-taxonomy.md`（10 父类 40 子风格 + 每类实测画师池）、`codex/references/02-hengbao-manual.md`（介质/光影结构/色彩签名/线稿决策 + 人设/日语形状/画师策略）、`codex/references/03-courseware.md`（构图视角 27 页 + 画风 48 页词表）、`codex/references/04-raven-composition.md`（1107 条构图/互动/光色/姿势/手势/表情词表）。

查名用 `codex/scripts/check-string.mjs`（同一份 14708 个 n5 名字，空格写法）——不依赖别的技能是否装了。

## 一、核心规律（都是量出来的，不是印象）

### 语法（NAI V5）
- 数值权重 `N::tag::`；一行可放整块（`1.2::tag, tag::`），也可单 tag。
- 行内负权重 `-N::tag::` 写在正向提示里（社区 75% 条目在用）；`artist collaboration` 最常见（-1/-3 档）。
- `year 2025, year 2026` 写两年（社区 80%）；写 2024–2026 区间都行。
- 裸画师名带权重（`0.8::mx2j::`）与 `artist:` 前缀（`0.8::artist:mx2j::`）**两套都成立**：所长 N5 法典裸名 149 条 vs 前缀 24 条；社区 4096 条里前缀 82%。
- `<artist>` / `<style>` 标签块只是少数写法（社区 4–5%）。用户明确要求不用标签——默认用空行/换行分节。
- `{一句自然语言}` 整块加权也能定笔触（社区有把整段画风描述塞进 `1.1::…::` 的写法）。

### 画师串
- 社区 4096 条：画师数中位 6（p25 1 / p75 9）、权重中位 0.7、权重和 p75 11.0。
- 1564 条实测串：中位 7 位、权重和 5.4、82% 带权重、重复画师 0 条、仅 0.6% 把负权重写进串内。
- 主锚 1.0–1.5，辅料 0.4–0.8；社区有 2.0 主锚（不是激进写法）。
- 权重分档：同一串里 0.2/0.5/0.8/1.2 并存比平缓坡更像。
- 光色位 0.3–0.6 拉冷暖；冷灰系最多 2 位。
- 名字查 n5 名册；**数字结尾的画师名在 `::` 前留空格**（`pigeon666 ::`），否则整图雪花/色块。

### 提示词骨架（社区 4096 条实测顺序）
```text
[主体/人数] → [画师串 + year] → [质量块] → [画法/风格] → [光影] → [构图/镜头/背景] → [细节补词]
```
- 画师靠前（位置中位 0.06）；光影中后（0.57）；构图最后。
- 质量词 66% 条目 ≥4 个：`very aesthetic` 77%、`masterpiece` 69%、`best quality` 58%、`high complexity` 28%、`best illustration` 26%。
- 质量块权重中位 1.5，光影块中位 1.0（p75 1.5），画师 0.7。
- 行内负权重 75% 条目：`artist collaboration`（-3/-1 最多）、`simple illustration`、`censored`、`multiple views`、`flat color`、`blurry`、`monochrome`。
- 角色栏（`characterPrompts`）78% 条目有，1–2 栏最多（1513 / 1030），平均 306 字符；角色栏可带场景/动作，不带质量词。
- 长句（>6 词连续）14%、>60 自由词 31%——长句放在画风段之后是安全的。

### 光影词表（按组选，别乱堆）
| 组 | 组合 | 语境 |
|---|---|---|
| 柔和 | `soft light, soft shadows, bloom, dreamy` | 日常、治愈、高调 |
| 逆光 | `backlighting, rim light, glowing edges, lens flare, light rays` | 黄昏、窗边、亮背景 |
| 硬光 | `hard light, sharp shadows, high contrast, chiaroscuro, sharp shadow` | 烈日、暗室、戏剧 |
| 暗调 | `low-key lighting, chiaroscuro, dramatic lighting, deep shadow` | 夜、烛、舞台 |
| 材质 | `subsurface scattering, translucent hair, glossy skin, caustics` | 特写、水、肌肤 |
| 气氛 | `volumetric lighting, god rays, mist, fog, floating particles` | 林间、雾、雪 |

### 画法四层
- 线：`thin / delicate / clean / colored lineart`；反向粗描 `thick / bold / rough / sketchy`。
- 色：`flat / cel / gradient / beautiful shading`（三档选一）。
- 笔：`painterly / brush strokes / impasto / soft brush`。
- 质：`matte skin / glossy skin / translucent hair / fabric texture`。

### 权重与位置
- 画师串权重和 5.4 中位 / 11.0 p75；>12 容易糊。
- 权重 1.0–1.5 为主锚；0.5 以下基本只留「指纹」。
- 权重码 `1.5::tag::` 比括号 `(tag:1.5)` 更适合 V5。

### 多人
- 主体词写人数（`2girls / 3girls`），每人单开一条 `characterPrompts`。
- 主体动作放正文（`holding hands, leaning on`），各人外貌放自己那条。

### 负向
- 行内负权重只管画风；UC 放劣化词（`lowres, bad anatomy, bad hands, extra fingers, text, watermark`）。
- 行内别塞劣化词，UC 别塞画风压制（`flat color` 这类除外，见上）。

### 参数
- 模型 V5 Full；`steps 28`；`scale 4.0`；`sampler k_euler_ancestral`；`noise_schedule karras`。
- 1MP（1,048,576 px）以内 0 Anlas：`768x1024` / `832x1216` / `1024x1024` / `896x1152`。
- 收费档：`896x1216`(32) / `1024x1088`(33) / `1216x1216`(44)。

## 二、数据口径

- 画师词典 `artist_index_n5.json`：14685 位画师 / 10 父类 / 40 子风格；1564 条实测串。
- 所长 N5 法典 433 条（v2026.11.30）、社区图包 4096 条（v2026.11.12）、渡鸦构图鉴 7887 条（v2026.11.26）、构图风格 64 条（v2025.10.19）、解构原典 274 条（v2025.7.18）。
- 数据源：naitag（`assets.quicktagcloud.com/data`）本地学习存档。

## 三、和 `nai-style-craft` 的分工

- **`nai-style-craft`**：怎么想、怎么拆、怎么搭、怎么验（方法 + 流程 + 自查）。
- **`codex/`（本文件）**：所有事实、词表、语料与量测数据。
- 用法：`stylegroup` 拿候选画师 → `style` 看归属与权重 → `check-string.mjs` 查名 → 按四层/16 维写串。
- 没有本目录时，`nai-style-craft` 仍能独立工作，但只能靠四层速查与人工经验：画师名务必核对名册，别凭印象写。
