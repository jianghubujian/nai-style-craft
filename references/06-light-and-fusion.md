# 光影专题：八组件取证 × 三层融合（v2 的 D9 展开）

> 用户在 /试绘 里把光影排在第一位关注项（「第二重要」——仅次于画风本体）。
> 四层里「光影层」只有一行，太浅。这份是 D9 的展开版：**先拆成 8 个可判分组件取证，再按三层结构写进提示词，最后用四步对照验收「光有没有融进画面」。**

---

## 一、光影为什么是「第二重要」

一张 NAI 出图像不像原图，排序大致是：

1. **画法层**（线稿 / 上色 / 笔触）—— 决定「这是谁画的」
2. **光影层** —— 决定「这张图是什么气氛、什么空间、什么时间」
3. 色彩 / 形状 / 构图 —— 决定「画面成不成立」

画风串挂在标准画师名上时，画法层会自动靠过来；**光影层如果写错，画法对了也不像**（同一个画师，晴天逆光和室内烛光是两张图）。
所以试绘流程里：D2 / D3（画法）过门槛之后，**下一个必须过门槛的就是 D9**，而且 D9 要拆开写，不能只写 `cinematic lighting` 这种空词。

---

## 二、D9 的 8 个可判分组件

| 组件 | 看什么 | 判分线索 | 常用 tag |
|---|---|---|---|
| **L1 光源类型** | 几个光源、每种是什么（窗光 / 火光 / 台灯 / 月光 / 屏幕 / 霓虹 / 烟花 / 烛火） | 光源本身在画面里可见吗？有没有光源本体 | `window light`, `candlelight`, `lamp light`, `firelight`, `moonlight`, `neon`, `sparkler light`, `campfire` |
| **L2 方向** | 主光从哪来（左 / 右 / 上 / 下 / 正逆）、照在谁身上 | 高光在哪侧、影子往哪倒 | `from the left/right`, `from above`, `from below`, `side lighting`, `backlighting`, `front lighting`, `top lighting` |
| **L3 硬度与光比** | 硬光还是柔光；明暗对比多强；亮暗比大约几比一 | 阴影边缘是刀切还是渐变；最亮和最暗差多少 | `hard light`, `soft lighting`, `diffused light`, `high contrast`, `low contrast`, `chiaroscuro`, `low-key lighting`, `high-key lighting` |
| **L4 色温与色比** | 亮部偏暖还是冷、暗部偏什么、冷暖对比强不强 | 暗部是蓝紫灰还是暖棕；高光是不是金橙 | `warm light`, `cool shadow`, `warm rim light`, `cool blue shadows`, `teal and orange`, `golden hour`, `color temperature contrast` |
| **L5 轮廓与边缘光** | 有没有 rim light、背光勾边、发丝透光、肩膀金光 | 头发外缘是不是亮线 | `rim light`, `strong rim light`, `backlighting`, `glowing edge light`, `rim lighting on hair`, `edge light` |
| **L6 体积与介质** | 空气里有没有光、雾、尘、烟、水的透射 | 光束可见吗；有没有丁达尔 / 光斑 / 焦散 | `volumetric lighting`, `god rays`, `light rays`, `light particles`, `floating dust`, `atmospheric haze`, `caustics`, `subsurface scattering` |
| **L7 受光材质** | 光落在不同材质上怎么反应（皮肤 / 头发 / 布料 / 金属 / 玻璃 / 水） | 皮肤是哑光还是油亮；头发丝边透不透 | `matte skin`, `glossy skin`, `translucent hair`, `specular highlights`, `metal`, `glass reflection`, `sheen on fabric` |
| **L8 光效与后期** | bloom / halation / lens flare / light leaks / grain / vignette / chromatic aberration | 亮部是不是泛开一圈；有没有彩虹边 | `bloom`, `halation`, `lens flare`, `light leaks`, `lens flare`, `film grain`, `vignette`, `chromatic aberration` |

**打分**：每个组件 0–3（0 没有 / 1 弱 / 2 清楚 / 3 极端）。做 `D9 总 = 8 项均值`，进总相似度。
**例图（本次）**：L1=3（烟花是一个独立光源）/ L2=3（顶光 + 侧向）/ L3=3（低调、高对比）/ L4=3（冷暗蓝 + 暖金）/ L5=3（轮廓光在发丝和肩线上）/ L6=2（有粒子、有光晕，量中等）/ L7=2（皮肤哑光、发丝透）/ L8=3（bloom 重）。`D9 = 2.75`。

---

## 三、三层融合：光要「融」进画面，不是贴上去

光影写错最常见病：**光是光的、人是人的**——一个亮的 halo 贴在图外，人物本身没被照到。
分三层写，让光分层落到物体上：

### 第 1 层：环境光（Global / Ambient）

整张图的底色、色温基调、环境亮度。
```
low-key lighting, dark ambient, cool blue ambient light, night atmosphere
```
作用：定「这个场景的底色」。

### 第 2 层：主光（Key / Directional）

一个明确的光源，带方向、带颜色、带衰减。
```
warm golden directional light from upper right, strong backlighting, golden rim light, light falloff on skin
```
作用：定「谁被照、从哪照、多硬」。

### 第 3 层：物体受光（Surface / Local）

光落到具体表面上的表现——这一层才是「融合」的关键。
```
rim light on hair strands, translucent hair, subsurface scattering on skin, soft light on skin,
highlight on cheekbone, lace catching light, fabric sheen
```
作用：定「光怎么贴着物体走」。

### 三层组装模板

```text
1.0::<第1层 环境光：基调色温 + 环境亮度>::
1.1::<第2层 主光：光源类型 + 方向 + 硬度 + 色温>::
1.05::<第3层 受光：轮廓光 + 皮肤/头发/布料受光>::
0.95::<第4层 介质与后期：体积光 / 粒子 / bloom / grain>::
```

**融进画面的四条硬规则**：

1. **光源必须有出处**：写 `window light` 就要有窗（或在句子里写窗），写 `candlelight` 就要有烛——光源本身可以不出现，但必须有方向来源。
2. **暗部要有环境色反射**：阴天暗部是蓝灰、火光暗部是暖棕、霓虹暗部带品红——写 `cool blue shadows` / `warm brown shadows` / `magenta shadows`。
3. **受光不是照亮，是「衰减」**：加 `light falloff`, `soft shadow rolloff`, `gradual light falloff` 让光从亮到暗过渡。
4. **光比跟情绪走**：暖调低对比（sweet）→ 高对比（dramatic）→ 只保留一个最亮点（硬朗）。

### 融合失败的四种典型症状

| 症状 | 表现 | 修法 |
|---|---|---|
| 光贴图外 | 背景亮、人物暗；或整个泛光糊一层 | 把光从「背景词」挪进「主光层 + 受光层」；加 `rim light on hair`, `light on skin` |
| 光不衰减 | 亮部平、暗部也平，没有过渡 | 加 `gradient shading`, `soft shadow rolloff`, `light falloff` |
| 暗部死黑 | 暗部没有细节也没有环境色 | 加 `cool ambient` / `warm ambient` 做反射光；不要只写 `dark` |
| 光色打架 | 暖光冷影都写但没分工 | 明确「亮部暖、暗部冷」写成一对：`warm highlights, cool shadows` |

---

## 四、四步对照（怎么验证光影写对了）

和画风串一样：**同种子、同内容、只改光影层**。

1. **拆**：按 L1–L8 给参考图打分 → 写下 8 组件候选 tag。
2. **建**：三层模板写成一段光影块（≤ 4 行，权重 0.95–1.15）。
3. **试**：跑 A/B 两版：
   - A 版 = 只有画风串 + 内容（无光影层）
   - B 版 = A + 光影块
   - 看 B 的 8 组件与参考的差：
     - L1/L2/L3 错 → 改光的「类型 / 方向 / 对比」
     - L4 错 → 改色温与冷暖分工
     - L5/L7 错 → 改受光层（rim / SSS / sheen）
     - L6/L8 错 → 改介质与后期量
4. **量**：跑 `_analyze.py` 那类脚本，量 meanV / meanS / p10 / p50 / p90 跟参考对齐；再用「眯眼法」看：
   - 眯眼看 3 秒：**最亮点在哪？是不是和参考同一个位置？**
   - 亮点位置不对 == 光的方向错了。
   - **三段明度梯度**：另量 top / mid / bot 三段（上 1/3、中 1/3、下 1/3）。参考图是「上暗下亮」（top .621 / mid .738 / bot .833）时，只写 `soft lighting` 出不来；要写空间词——`darker teal wall upper left` / `shadowed upper background` / `bright sunlit white bed` / `sunlight patches on bed`。
   - **高调 vs 低调先判**：参考 meanV 在 .7 上下（高调粉彩）就先写 `high-key lighting + bright pastel colors + low saturation`；先写 `soft lighting` 会把画面压灰压暗（烟花夜色那段反过来，参考 meanV .376，要 `low-key + dark background`）。
   - **数值回调**：一轮只改光影段，看 meanV/meanS 偏离参考多少，再决定往回调还是往暗调。实测中 0.02 以内的差基本就是同一档光。

---

## 五、已沉淀的光影配方（可复用）

### 1. 暗夜烟花 · 低调暖金（本次定稿）

```text
1.0::low-key lighting, dark background, night, cool blue shadows, high contrast, soft light on skin::,
1.05::warm golden rim light, backlighting, diffuse glow, light falloff::,
1.0::luminous, bloom, glow, light particles, light rays, soft focus, depth of field, sparkling light::
```

### 2. 晴空粉彩 · 高调逆光

```text
1.2::high-key lighting, bright sunlight, strong backlighting, sunbeams, light rays, lens flare, light leaks, bloom, sparkling light, prismatic light, rainbow flare, light particles, floating light::,
1.1::vivid pastel colors, airy atmosphere, soft glow, translucent hair, subsurface scattering, chromatic aberration, bokeh, shallow depth of field::
```

### 3. 冷暖对撞 · 硬日光

```text
1.2::dramatic lighting, high contrast, hard light, sharp shadows, chiaroscuro::,
1.35::blown-out sunlight patches, bright white light patches on skin, hard sunlight, dappled sunlight::,
1.1::deep teal shadow, dark blue-green, warm orange highlight::
```

### 4. 低饱和冷灰 · 雨天 / 泳池

```text
1.2::muted colors, desaturated, low saturation, cool grey-teal palette, cool shadows::,
1.1::backlighting, rim light, hazy atmosphere, soft bloom, bright reflections::
```

### 5. 奶油柔光 · 室内暖灯

```text
1.2::soft glowing light, dreamy atmosphere, light bloom, hazy glow, luminous::,
1.1::warm bokeh, glowing orbs, fairy lights, light particles::,
1.05::soft rim light, gentle backlighting, glowing hair edges, translucent hair::,
1.0::soft shadows, pastel colors, warm color palette, soft gradient shading::
```

### 6. 极光旧梦式电影光（LoRA 提炼）

```text
1.25::cinematic lighting, film lighting, warm directional light, golden rim light, rim lighting on hair and shoulders, glowing edge light, backlighting::,
1.2::soft bloom, halation, lens flare, light leaks, volumetric light, god rays, light particles, floating dust::,
1.15::rich midtones, smooth tonal transition, soft shadow rolloff, warm shadows, cool shadow fill, cinematic color grading, teal and orange::,
1.1::fine film grain, subtle grain texture, soft vignette, shallow depth of field, bokeh::,
1.0::photographic lighting, realistic light falloff, subsurface scattering, translucent skin::
```

---

## 六、写光影段的三条纪律

1. **一行一个功能**：不要写成一整坨 60 个词的 `cinematic lighting, dramatic lighting, ...`——光词堆一起会互相抵消。
2. **要柔就压硬，要暗就压过曝**：正向写 `soft lighting`，UC 就写 `harsh light, hard shadows`；正向写 low-key，UC 就写 `bright daylight, overexposed`。
3. **只给一个主光**：两个主光 = 两个视觉中心 = 画面平。多光源要分工（主光 / 补光 / 轮廓光），写清谁是主。

---

## 七、与 v2 的接口

- 这份文档展开 v2 的 **D9**（光影设计），其余维不变。
- 试绘打分时，**D9 单独用 8 项均值**；硬门槛条件改为：`D9 ≥ 2.5`（即 8 项里至少 6 项 ≥2）。
- 构建顺序：先画风串 → 再这样三段式光影 → 再正文内容。
- 验证走上面的「四步对照」，不要只靠眼睛扫一眼就算过。
