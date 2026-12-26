# 解构原典（naitag jiegou_yuandian · 274 条）

来源：`https://naitag.com/?c=jiegou_yuandian`（naitag 资产 `jiegou_yuandian.json`，作者 **解构原典编撰组**，v2025.7.18，274 条 / 265 带图）
本地：`E:\DSH-Workspace\research\naitag\learn-20261226\jiegou_yuandian.json`
分析输出：`jiegou_analysis.txt`、`jiegou_notes_v6.txt`、`jiegou_comp_chapter.txt`、`analyze_jiegou.mjs`

**它是什么**：naitag 早期（NAI3 时代）的**「终极法术」成品 prompt 集**——每条是一张图 + 一整条完整 prompt + 参数 + 编者注。
不是词库也不是模板，是**成品范例**，能直接看出 2023 年代 NAI 写法的全貌。

## 一、数据形态（274 条）

| 项 | 数值 |
|---|---|
| 条目 / 带图 | 274 / 265 |
| 卷册 | 第1卷 26 · 第2卷 30 · 第3卷（人物专章 25 / 构图专章 14 / 风格专章 27）· 第4卷 83 · 第6卷/魔法教程 69 |
| 字符长度 | p25 239 / 中位 349 / p75 560 / 最长 1635 |
| tag 原子数 | 中位 26 / p75 40 |
| 带 negative | 274/274（全部） |
| negative 词数以 | 中位 41 |
| 带参数 note | 137（一半）；带 `编者注:` 41 条 |

**注意**：第 5 卷不存在（编撰组跳号）。

## 二、写法特征：这是 NAI3 时代的语法

| 语法 | 条目数 | 占比 |
|---|---:|---:|
| `art style` / `artstyle` 开头 | 51 + 91 次 | 写作习惯 |
| `{}` 花括号加权 | 161 | 59% |
| `{{{{` 深加权（4 层以上） | 27 | 10% |
| `[]` 方括号减弱 | 68 | 25% |
| `数值::` 权重（V5 语法） | 43 | 16%（全在第6卷） |
| `(tag)` 圆括号 | 152 | 55% |
| `artist:` 前缀 | 51 | 19% |
| `year 20xx` | 53 | 19% |
| `<lora>` | 1 | — |
| 行内负权重 `-N::` | 28 | 10%（第6卷） |
| 自然语言长句 | 45 | 16% |

**分卷差别很大**（说明是不同时期的合集）：
- **第1–4卷（NAI3 时代）**：`{}` 加强、`(tag)`、少权重、无 `year`；以「堆 tag + 花括号」定构图
- **第6卷/魔法教程（NAI4.5/5 时代）**：`N::` 权重 43 条、`artist:` 44 条、`year` 34 条、自然语言长句 —— 已经过渡到我们现在用的语法

## 三、编者注里的真货（41 条，挑技术的）

**构图/姿势技法**：
- `单手倒立`：「**one arm handstand, upside-down 是本法的核心**，搭配其他 tag 可以实现更多构图」
- `倒立吃面`：「其实只需要 `upside-down, eating noodle` 就可以实现倒立吃面，但**增加 `holding chopsticks` 等额外动作就可以让这个构图更稳定**」
- `坠落法`：「从水中落下一直是我喜欢的构图」
- `404`：「**使用自然语言也能对构图起到良好效果**」
- `无处不在杰尼龟`：「NAI3 更倾向用简洁的词句表达出清晰的意思，同样可以通过自然语言描述把角色放在构图的各个位置」

**角色还原**：
- 「2023 年 6 月后出现的角色一般没被训练，出不了。角色特征出不全有两种处理方式：**用 `{}` 加权**，或**增加角色特征相关 tag**；不知道 tag 叫什么可以用角色立绘反推」

**采样参数**：
- `冰剑兽` / `奥特曼怪兽`：「**强烈建议采样开启 SMEA 参数，开与不开效果完全不同**」
- `蛛网的俘虏2.0`：「负面和参数用普通的就好……nai3 强大的语言理解能力实现了最理想的构图」
- `雷电将军与神子`：「nai3 不再像 nai1 一样人物特征混淆严重，能够良好区分」

**其他**：
- `情绪流`：「情绪 tag 会导致脸部表情的变化，可以尝试不同组合」
- `库丘林`：「持械对于 NAI3 已经不是问题」
- `折射`：「NAI3 可以提供更好的镜像与折射效果」

## 四、参数（137 条带参数）

主流：**28 步 · Euler a · CFG 5.0**（22 条）/ 28 步 Euler 5.0（20）/ 28 步 Euler A 4.5（14）/ 28 步 DPM++2M SDE 4（10）/ DPM++ SDE 5.0（5）
带 `Clip skip: 2`、`ENSD: 31337`（NAI 默认）
其中 4 条注明开 SMEA。

## 五、negative（274 条全带）

模板高度统一：`lowres, worst quality, error, jpeg artifacts, bad quality, watermark, signature, displeasing, chromatic aberration, unfinished, bad, fewer, extra, username, missing, scan, artistic error, extra digits, abstract...`（中位 41 词）
频次：lowres 511 · worst quality 508 · error 498 · jpeg artifacts 480 · bad quality 462 · watermark 461 · signature 450 · chromatic aberration 425 · extra digits 371 · **nsfw 183**（很多写成「禁 NSFW」）

## 六、可复用的成品片段

### 构图专章里最好用的几条（NAI3 写法，V5 也能读）

```text
# 电影感（胶片条）
artstyle, {{{{{{{film_strip, film_strip_on_screen, film_strip_on_background}}}}}}}, {{colorful}}, light_flare, 1girl, upper body, black jacket, short hair, camera, camera in hand, hand up, look at viewer, {{abstract_background}}, best quality, amazing quality, very aesthetic, absurdres

# 水墨战斗
{{dusk_(arknights)}}, {{{{{ink wash painting, jidao huashi}}}}}, {1girl}, lineart, monochrome, {{red sword}}, cinematic lighting, {{fighting stance}}, (disheveled hair), {dark heme}, absurdres, chiaroscuro, foreshortening, (colorful splashes), [focus on face], Glowing skin, Strong contrast, {{Backlight}}, Upper body, blowing wind, dynamic hair, dynamic_perspective, long hair, dynamic pose, {ink_wash {eastern dragon}, eastern dragon surrounds sword}

# 极简留白
Kal'tist(arknights), artstyle, 1girl, ((neck)), (((back))), star sky, (looking back), {minimalism}, {Ink painting}, {{ink splashing}}, {{Ink wash painting}}, blending, limited palette, best quality, amazing quality, very aesthetic, absurdres

# 鱼眼/广角
cyberpunk, solar system, artificial satellite, fisheye, artstyle, space, star (sky), sun, plant, earth (planet), star system, long hair, {{witch hat}}, black hair, headgear, very long hair, {white cloak}, white latex, {mechanical parts}, black eyes, flying, broom, best quality...

# 背身倒挂
mostima (arknights), lineart, artstyle, {greyscale}, monochrome, speed lines, [[rough lines]], halftone, {comic}, 1girl, faceless, energy wings, black horn, black halo, blue hair, floating hair, gloves, falling, in city, skyscrapers, boots, holding staff towards viewer, back, from behind, upside-down, best quality, amazing quality, very aesthetic, absurdres
```

## 七、对我们现在的价值

### 1. 它是「反推画风」的历史参照系
想判断一个写法是「老派」还是「V5 派」，翻它的分卷就知道：第1–4卷 `{}` 堆法，第6卷 `N::` 权重 → 说明 V5 语法是 4.5 之后才成主流的（我们现在的 16 维 v2 方向没错）。

### 2. 三条可以直接拿来用的构图经验
- **一个姿势只写 2–3 个核心词足够**（`upside-down, eating noodle`），再加 `holding chopsticks` 之类的**辅助动作**把构图「定住」——辅助词不是为了加内容，是为了**稳定构图**。
- **自然语言能定构图**（「把智障龟放在构图的各个位置」）——这条在 V5 的 4096 条社区数据里也验证了（31% 用长句）。
- **SMEA 对细节有影响**：我们页面默认 `smea: false, smea_dyn: false`，画生物/怪兽类可以试试开。

### 3. 可直接抄的「成品片段」
上面 6 条构图专章原文，都是**整段可粘贴**的成品；用之前按 V5 语法把 `{{{{}}}` 翻成 `1.2::…::` 即可。

## 八、注意（别照搬的老坑）

- `{}`/`[]`/`()` 是 NAI3 的旧语法，V5 仍吃但**不建议混用**——V5 用 `N::tag::`
- 第1–4卷大量 `art style` / `artstyle` 开头，V5 里没必要
- 带 `2023 年之后角色」的提示：「6 月后出现的角色一般没训练」——那是 NAI3 时代的结论，V5 已经训到 2025/2026，**别再用这条限制自己**
- 它的 negative 模板比 4096 社区版短（41 词 vs 75 词），V5 直接用社区版更全

## 九、一句话总结

解构原典 = **NAI3 时代法术总集**，价值不在「照抄」，在于：① 看出语法演化（旧 `{}` → 新 `N::`）；② 收获 3 条构图经验（核心词 2–3 个 + 辅助动作定住构图 / 自然语言能定构图 / SMEA 影响细节）；③ 6 条可当「画法片段」直接改用的成品。
