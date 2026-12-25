# nai-style-craft · NAI 画风串工坊

给 NovelAI V5 用的画风串实战技能：**从参考图反推画风 → 组画师串 → 写光影 → 排噪声 → 跑 `/试绘` 十版对照 → 定稿复用**。

一个 skill 目录，`SKILL.md` 是主体，`references/` 里是四篇细节。丢进 DSH / Claude Code 之类的 agent 技能目录即可被识别。

## 这是什么

拿到一张喜欢的图，普通做法是「照着写几个 tag 试试」。这套流程把画风拆成可复现的四层，再用对照实验把它定下来：

- **画法层** — 线条粗细/软硬、上色平涂还是半厚涂、笔触轻重
- **光影层** — 主光方向、光比、色温、光斑光晕
- **质感层** — 皮肤哑光还是油亮、头发透光、材质
- **质量层** — 精细度、分辨率、年份

核心约定：**画风串只写画风**。人物、服装、姿势、场景、镜头全部剃掉，另写在正文/角色栏里——这样一串能换任何主体复现。

## 安装

```text
# 任选其一
cp -r nai-style-craft ~/.dsh/skills/          # DSH / 类 Claude Code 环境
cp -r nai-style-craft <项目>/skills/           # 项目级
```

确认 `~/.dsh/skills/nai-style-craft/SKILL.md` 存在即可。

## 怎么用

把参考图丢给助手，说 `/试绘`；或者直接问：

- 「帮我写一条画风串：冷灰半厚涂」
- 「这条串为什么出噪点？」
- 「我想复刻这张图的打光」

## 文件

| 文件 | 内容 |
|---|---|
| `SKILL.md` | 主流程：四层拆解法 → 画风串写法 → 防噪声铁律 → 光影配方 → 构图骨架 → 十版对照 → 自检清单 |
| `references/01-string-construction.md` | 画风串构造详解 + 常见跑偏与修法 |
| `references/02-trial-workflow.md` | `/试绘` 十版对照完整流程 + 一次实测记录 |
| `references/03-lighting-and-lora.md` | 五套光影配方 + 从 LoRA 提炼光影 |
| `references/04-composition.md` | 构图骨架速查 |

## 三条必记

1. 画风串里不出现角色 / 服装 / 场景词——那些另放。
2. 带数字的画师名，权重闭合前留一个空格：`0.7::artist:pigeon666 ::`。
3. 画风块放最前，构图句压短；负向与正向成对。

## 四套定稿串（节选）

- **晴空粉彩逆光**：`sushispin + miv4t + konya karasue + rella + ciloranko`
- **冷灰半厚涂**：`ebora + wanke + ciloranko + xipa + freng + toi8`
- **暖阳柔线薄涂**：`yutokamizu + tsunako + kokosando + deyui + fymrie`
- **写实哑光皮肤**：`nixeu + jiaopiupiu + kurono mitsuki + akita hika + yunsang`

完整串见 `SKILL.md`。

## 许可

MIT，见 `LICENSE`。
