# 画风串构造详解

## 1. 为什么画风串要「剃干净」

提示词的总注意力是有限的。把「1girl, solo, 粉发, 白裙, 草坡, 阳伞」这类内容词塞进画风串，会同时发生三件事：

1. 画风词被稀释，权重不够，出来的是「能看但不像」；
2. 拿去换人物时整串要重写，没法复用；
3. 内容词和画师串互相打架，容易出「画风漂移」。

所以约定：**画风串只保留（画师 + 画法 + 光影 + 质感 + 质量）**，人物、服装、姿势、场景、镜头全部另放正文或角色栏。

## 2. 四层拆解法的操作顺序

看参考图，先眯眼（看大块明暗），再开眼（看线条）：

1. **画法层**：线是细是粗？描边是黑还是彩？阴影是硬边色块（赛璐璐）还是柔和渐变（半厚涂）？有没有笔触/肌理？
2. **光影层**：主光在哪个方向？光比强不强？色温偏暖偏冷？有没有光斑、光晕、彩虹棱镜、颗粒？
3. **质感层**：皮肤哑光还是反光？头发透不透？布料是棉还是丝？有没有湿感？
4. **质量层**：精细度靠什么词表达（`intricate details` / `detailed hair strands`），年份写 `year_2025, year_2026`。

把四层写成 tag 组，就是画风段。

## 3. 权重的写法

NAI V5 的数值权重语法是 `N::tag::`（`{}` `[]` 是旧语法，能用但不推荐）。

```text
1.2::artist:rella::, 1.0::artist:ciloranko::, 0.85::artist:sushispin::, -3::artist collaboration::
```

要点：
- 整块加权比单个 tag 加权省事：`1.2::high-key lighting, bright sunlight, strong backlighting::`。
- 权重档次要拉开：主锚 1.0–1.2 / 辅料 0.6–0.9 / 调味 0.2–0.4。
- 负权重写在正向串里用 `-N::...::`，或整组丢进 UC；两种都行，别又正又负。

## 4. 案例：一张图的画风串是怎么长出来的

参考图：晴空、粉彩、白裙少女撑蕾丝阳伞、大逆光、彩虹棱镜光晕。

**第一次尝试（失败）**：把颜色/场景/人物塞进正向，光照写。
→ 结果：画面发白过曝，人物发虚。

**第二次（失败）**：加暗调 `chiaroscuro`。
→ 结果：跟高调冲突，变成阴天灰。

**第三次（成功）**：

```text
masterpiece, best_quality, very_aesthetic, absurdres, ultra_detailed, high_complexity, year_2025, year_2026,
1.15::artist:sushispin::, 1.05::artist:miv4t::, 0.95::artist:konya karasue::, 0.85::artist:rella::, 0.75::artist:ciloranko::, -3::artist collaboration::, -1::flat color::,
1.15::delicate lineart, thin clean lineart, soft painterly shading, luminous illustration, crisp edges, soft color blending::,
1.2::high-key lighting, bright sunlight, strong backlighting, sunbeams, light rays, lens flare, light leaks, bloom, sparkling light, prismatic light, rainbow flare, light particles, floating light::,
1.1::vivid pastel colors, airy atmosphere, soft glow, translucent hair, subsurface scattering, chromatic aberration, bokeh, shallow depth of field::,
1.0::intricate details, refined details, detailed hair strands, detailed eyes::
```

负向必须带：`dark, night, dull colors, low contrast, overcast, greyscale, monochrome`。

**结论**：这种画风的核心是 `high-key lighting + strong backlighting + prismatic light / rainbow flare` 三件套，少一样就不是那个味。

## 5. 常见跑偏与修法

| 症状 | 原因 | 修法 |
|---|---|---|
| 全图发白过曝 | 光强词堆太多 | 光权重降 0.1–0.2，加 `soft shadow` |
| 变阴天灰 | 负向没压 overcast | 负向加 `overcast, dull colors, low contrast` |
| 画面糊成油画 | 笔触词过重 | `visible brushstroke` 降到 0.5 以下 |
| 人物像写实照片 | 画师偏写实 | 换主锚；负向加 `realistic, photorealistic` |
| 整张雪花噪声 | 画师名有雷 | 查名；带数字的名字留空格 |
| 构图散了 | 长句占权重 | 画风块提到最前，构图句压短 |
| 颜色脏 | 冷暖撞太狠 | 减少色相，加 `muted colors` |
