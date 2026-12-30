# 多维度风格反推 v2（拆析 → 构建 → 残差闭环）

> v1 的四层（画法 / 光影 / 质感 / 质量）只回答"这张图怎么上的色、怎么打的灯"，
> 漏掉了造型比例、线稿细节、色彩系统、构图组织、画师签名这些真正决定"像不像"的东西。
> v2 把反推拆成 **14 个风格维 + 2 个元维**，用 **3 个观察尺度**取证，再用 **3 轮对照闭环**收敛。

## 0. 核心原则

1. **每维必须有可见证据**：写"图里哪儿看到的"，不写凭感觉的形容词。
2. **一维一组、一组一权重**：同维最多 2 个 tag，不要堆。
3. **先硬门槛，后精修**：6 个门槛维先过，再调细节。
4. **内容与画风分离**：内容库存进正文，绝不进画风块；定稿后换一套内容再测一次。
5. **一次只改一个变量**：固定种子、固定参数、固定内容，对照才有意义。
6. **总分可算**：每维 0–3 分加权，不靠"感觉像"拍板。

---

## 1. 三尺度观察（广角扫描）

| 尺度 | 怎么看 | 抓什么 |
|---|---|---|
| 宏观（缩略 5% / 眯眼） | 缩到拇指大、眯眼看 | 明暗大块、主色 2–3 个、视觉中心、构图骨架、对比强弱 |
| 中观（100% 裁切） | 裁出脸、眼、头发、布料、背景各一块 | 线稿语言、阴影结构、五官/头发/布料/背景画法、细节密度 |
| 微观（300–400%） | 放大看像素 | 线宽、线色、笔触、颗粒/噪点、压缩纹、色散、辉光、抗锯齿 |

**六种观察法**：

1. 缩略图法 — 判断明度结构、色域、构图（画风的大骨架在这里）。
2. 裁切法 — 每区域单独裁一块看；脸会骗人，头发和布料不会。
3. 像素放大法 — 线宽（≈几像素）、线色（黑/彩/同色系）、噪点与压缩纹。
4. 灰度/去色法 — 去掉颜色只剩明度，看光影结构是否成立。
5. 并排拼图法 — 原图和候选输出同尺寸并排 + 叠图，只看差别在哪。
6. 内容迁移测试 — 用定稿画风串换一套新内容跑，风格仍成立才算反推成功。

**区域清单**（每个都过一遍）：眼 → 鼻/嘴 → 脸廓 → 发束（高光/暗部/边缘）→ 皮肤（明暗/红晕/高光）→ 布料（褶皱/图案）→ 背景（密度/完成度）→ 画面边缘（轮廓线/光边）→ 高光（形状/颜色）。

---

## 2. 十六维解剖表

### A · 画法骨架（怎么被画出来的）

| 维 | 抓什么 | 观察证据 | 候选 tag |
|---|---|---|---|
| D1 媒介与时代 | 数字/水彩/油画/铅笔/像素/3D/照片/混合；年代感、模型时代 | 材质感、笔触物理性、画质特征 | `watercolor (medium)`, `oil painting (style)`, `pencil sketch`, `pixel art`, `photo (medium)`, `blender (medium)`, `year 2024`, `year 2025`, `year 2026` |
| D2 线稿语言 | 有无、粗细（极细/细/中/粗）、线色（黑/彩/同色系）、均匀/粗细变化、连续/断线、双线、描边 | 400% 看轮廓边缘 | `thin lineart`, `fine lineart`, `thick lineart`, `colored lineart`, `clean lineart`, `sketchy`, `rough lines`, `broken lines`, `thick outline`, `no lineart` |
| D3 上色结构 | 硬边/软边/渐变/平涂/厚涂/水彩/无阴影 | 阴影边缘是刀切还是渐变 | `cel shading`, `hard shadow`, `soft shading`, `gradient shading`, `flat color`, `painterly`, `watercolor`, `impasto` |
| D4 笔触与肌理 | 可见笔触/平滑/点彩/排线/纸纹/画布 | 暗部与发丝有没有笔触 | `visible brush strokes`, `smooth`, `crosshatching`, `paper texture`, `canvas texture`, `impasto`, `pointillism` |
| D5 边缘语言 | 硬边/软边/失边/光边/轮廓光/泛光/边缘色散 | 轮廓是否清晰、边缘有没有光 | `crisp edges`, `soft edges`, `lost edges`, `rim light`, `glow`, `chromatic aberration` |
| D6 形状与比例 | 头身比、眼大小与间距、脸型、肢体修长/圆润/棱角、几何化/写实 | 体型与脸的几何 | `chibi`, `big eyes`, `long legs`, `angular`, `geometric shapes`, `realistic proportions`, `tareme`, `tsurime` |

### B · 光色系统（颜色和光怎么运作）

| 维 | 抓什么 | 观察证据 | 候选 tag |
|---|---|---|---|
| D7 色彩签名 | 主色相（≤3）、冷暖、饱和高低、明度带、对比度、点缀色、有限色盘/单色 | 取色看整体色偏 | `muted colors`, `pastel colors`, `vibrant colors`, `limited palette`, `warm color palette`, `cool color palette`, `monochrome`, `teal and orange`, `high saturation` |
| D8 明度结构 | 高调/低调/中调、对比强弱、暗部死黑还是灰、亮部过曝还是保留 | 去色后看 | `high-key lighting`, `low-key lighting`, `high contrast`, `low contrast`, `chiaroscuro`, `soft contrast` |
| D9 光影设计 | 光源数量/方向/硬度、光比、逆光/顶光/侧光、环境光、轮廓光、光斑/神光/透射/SSS/焦散/反射 | 高光位置与阴影方向 | `backlighting`, `rim light`, `side lighting`, `dramatic lighting`, `volumetric lighting`, `subsurface scattering`, `caustics`, `specular highlights` |
| D10 材质与透射 | 皮肤哑光/油亮/红润、头发丝光/透光/湿润、布料棉/丝/纱/皮革、金属/玻璃/水/雾/烟 | 反光强弱与质感 | `matte skin`, `glossy skin`, `shiny skin`, `translucent hair`, `subsurface scattering`, `wet clothes`, `metal`, `glass` |

### C · 画面组织（信息如何分布）

| 维 | 抓什么 | 观察证据 | 候选 tag |
|---|---|---|---|
| D11 细节密度 | 脸/发/衣/背景各 0–3 级；哪里密哪里空；边角是否简化 | 小图看疏密 | `highly detailed`, `detailed background`, `simple background`, `simplified`, `minimalist`, `intricate details` |
| D12 构图与镜头 | 画幅、视角（俯/平/仰）、焦段感（广角/长焦）、主体占比、前中后景、景深、透视、负空间、构图骨架 | 主体位置与空间层次 | `from above`, `from below`, `wide shot`, `close-up`, `dutch angle`, `depth of field`, `foreshortening`, `negative space` |
| D13 完成度与精度 | 草稿/成稿/精修、分辨率感、干净/脏、细节均匀度 | 放大后的完成度 | `sketch`, `finished`, `masterpiece`, `highres`, `ultra-detailed`, `lowres`, `jpeg artifacts`, `sharp focus` |

### D · 身份签名（谁画的）

| 维 | 抓什么 | 观察证据 | 候选 |
|---|---|---|---|
| D14 画师签名 / 流派原型 | 40 子风格归类；脸/眼/发/配色的个人习惯；naitag 候选锚 | 与画师样本图对比 | `artist:xxx`（必须过名册） |

### 元维（不写进风格判分）

| 维 | 抓什么 | 处理 |
|---|---|---|
| M1 内容库存 | 人数、角色、发色瞳色、服装、姿势、动作、道具、场景、天气、文字、水印 | **全部进正文/角色栏，禁止进画风块** |
| M2 生成参数 | 模型、尺寸、步数、sampler、scale、seed、Vibe Transfer | 只做复现记录，不进提示词 |

---

## 3. 拆析：取证表与打分

**每维写三行**：观察证据（图里哪块）→ 强度 0–3 → 候选 tag。

- 0：没有这个特征
- 1：弱，隐约有
- 2：清楚但不算极端
- 3：非常明显，这就是特征

**六个硬门槛维**（任一 <2 就不进精修，先修它）：

> D1 媒介 / D2 线稿 / D3 上色结构 / D7 色彩签名 / D9 光影设计 / D14 画师签名

**取证表模板**：

| 维 | 原图证据 | 强度 | 候选 tag | 权重 | 选否 |
|---|---|---:|---|---:|---|
| D2 线稿 | 400% 看轮廓：约 1px 深棕细线，不断 | 2 | `thin lineart, colored lineart` | 0.9 | ✓ |
| D3 上色 | 阴影边缘柔和，无硬切 | 3 | `soft shading, gradient shading` | 1.0 | ✓ |
| D7 色彩 | 主色 2 个：灰蓝 + 暖橙点缀 | 2 | `limited palette, muted colors, teal and orange` | 0.9 | ✓ |
| … | … | … | … | … | … |

---

## 4. 构建：从维度到提示词

### 4.1 画师锚定（最重要的一步）

1. **维度画像 → 子风格**：用 D2/D3/D4/D7 对照 naitag 的 40 子风格（冷灰半厚涂、环境光半厚涂、逆光半厚涂、细线薄涂……），选出 2–4 个。
2. **取候选**：从 `references/00-artist-pool.md` 或 naitag `artist_styles.json` 取该组画师 8–15 位。
3. **查共现**：在 1564 条实测画师串里找这些人的高频搭档（同一串里同时出现的比例），组 4–6 位。
4. **候选形式**：
   - 单锚（仅方向实验）：`1.0::artist:xxx::`
   - 主锚 + 辅（仅方向实验）：`1.2::artist:xxx::, 0.7::artist:yyy::`
   - 成品串（/试绘 交付用）：5–8 位，按权重梯度；十组各自独立，不要同一主锚换辅料
5. **查名**：跑 `check-string.mjs`；带数字的画师名权重闭合前留空格（`0.7::artist:pigeon666 ::`）。
6. **权重预算**：主锚 1.0–1.5；骨架辅 0.5–0.9；光色位 0.3–0.6；调味位 0.2–0.4；画师 4–6 位；总和 4–8（超 10 容易糊）。

### 4.2 组装到 NAI V5

```text
<artist>
{主锚 1.2::artist:xxx::}, {辅 0.7::artist:yyy::}, {光色 0.5::artist:zzz::}, year 2025, year 2026, -3::artist collaboration::, -1::flat color::
</artist>

<style>
{D2 线稿}, {D3 上色}, {D4 笔触}, {D5 边缘}, {D6 形状},
{D7 色彩}, {D8 明度}, {D9 光影}, {D10 材质},
{D11 密度}, {D13 完成度}
</style>

{正文：M1 内容库存 + D12 构图与镜头}

{质量块：best quality, very aesthetic, absurdres, masterpiece, high complexity}

{UC：反向维度词 + 通用劣化词}
```

### 4.3 权重分配（按"离原图最远的维"加权）

| 组 | 建议权重 | 说明 |
|---|---:|---|
| 画师签名（D14） | 每位 0.4–1.15（组内分档） | 每组 5–8 位，主锚 1.0–1.15 / 辅 0.85 / 骨架 0.70 / 光色 0.60 / 指纹 0.50 / 尾料 0.40 |
| 画法骨架（D2–D5） | 0.6–1.0 每组 | 线/上色/笔触/边缘，各一组 |
| 光色（D7–D9） | 0.8–1.2 每组 | 色彩/明度/光影 |
| 材质（D10） | 0.5–0.9 | 皮肤/头发/布料 |
| 组织（D11/D13） | 0.4–0.7 | 细节密度/完成度 |
| 画师总权重 | 4–8 | 超 10 容易糊 |

**维度互相打架的常见对**（不能同时写正向）：

| 想要 | 就不要写 |
|---|---|
| `flat color` | `painterly`、`impasto`、`soft shading` |
| `cel shading`、`hard shadow` | `soft shading`、`gradient shading` |
| `no lineart` | `thick lineart` |
| `monochrome` | `vibrant colors` |
| `high-key`、`high contrast` | `low-key`、`low contrast` |
| `realistic`、`photorealistic` | `anime`、`cel shading` |
| `thick outline` | `no outline` |

混合风格（既有硬边又有厚涂）时：按区域分工写（比如"脸 soft shading，头发 thick brush strokes"），不要在同一组里放对立词让权重互消。

---

## 5. 验证：三轮闭环（/试绘 v2）

### Stage 1 · 抽卡（10 组成品串）

> 2026-12-30 用户定调：**Stage 1 就是抽卡，不是粗筛单锚**。十组一开始都是成品级 5–8 位画师串，各自独立，用户挑一张直接用。

- 固定同一段 `<style>` 与正文，**只换画师行**：10 组各自 6 位左右、权重分档（主锚 1.0–1.15 / 辅 0.85 / 骨架 0.70 / 光色 0.60 / 指纹 0.50 / 尾料 0.40），组与组之间类型要有差异（粗线赛璐璐 / 冷灰半厚涂 / 灰调暗部 / 环境光厚涂 …）。
- 同种子、同参数：V5 Full、28 步、`k_euler_ancestral`、scale 4、尺寸跟参考图比例（832×1216 或 1216×832）。
- 逐组查名（`check-string.mjs`），带数字的名字在权重闭合前留空格；每组末尾统一 `-3::artist collaboration::`。
- 输出：对照表（编号 / 类型标签 / 六位画师串 / 像度 ★）+ 首选串 + 一句话偏差。用户挑中的那组直接当定稿使用。
- 单锚 / 主锚+辅 只保留为方向对比实验，不作为 /试绘 交付。

### Stage 2 · 消融（6–8 版）

- 锚定 Top 1–2 画师串不动。
- 对画法骨架 / 光色 / 材质 / 组织 四组做 **开或关**、或权重阶梯（0.5 / 0.8 / 1.2）。
- 看每个维度组的贡献：去掉后哪项分掉最多，哪项就是关键。
- 记录：哪些 tag 必须留，哪些是装饰。

### Stage 3 · 精修（每轮 2–4 版，最多 3 轮）

- 找得分最低的 1–2 个维度，每轮只改一处（加 1 个 tag / 调 0.1–0.2 权重 / 换 1 个词）。
- 重打分；连续两轮总分提升 <5% 就停。
- 硬门槛全 ≥2 且总分 ≥0.75 才算过。

### Stage 4 · 迁移测试（2 版）

- 定稿画风串 + 换一套新内容（换角色/换场景/换动作）跑 2 张。
- 风格仍成立 → 说明画风串真的"干净"；不成立 → 检查画风块里混进了内容词。

### 打分公式

```text
单维分 s ∈ {0,1,2,3}
维权重 w：硬门槛维 1.5，其余 1.0
总相似度 = Σ(w × s) / Σ(w × 3) × 100%
```

| 维度 | 参考 | 候选 A | 候选 B | 差 |
|---|---:|---:|---:|---|
| D2 线稿 | 3 | 2 | 3 | B 好 |
| D3 上色 | 3 | 2 | 2 | — |
| D7 色彩 | 2 | 3 | 2 | A 好 |
| … | | | | |

---

## 6. 常见失败与修法

| 症状 | 维度 | 修法 |
|---|---|---|
| 线太粗/太细 | D2 | 换 `thin/thick lineart`，权重 0.8–1.2 |
| 阴影太硬/太软 | D3 | `cel shading / hard shadow` ↔ `soft shading`，调权重 |
| 颜色偏 | D7 | 加主色 tag；UC 补偏色色系（如 `warm tones`） |
| 光方向不对 | D9 | 明确光源方向：`backlighting / side lighting / rim light`，别只写 `cinematic lighting` |
| 脸/眼不像 | D6 / D14 | 换主锚；补 `tareme/tsurime` 等形状词；不要用内容词补偿 |
| 画面糊/脏 | 总权重 | 总权重降到 4–6；画师减到 4 位以内 |
| 风格不能迁移 | M1 | 检查画风块混入内容词；换内容重测 |
| 出雪花 | D14 | 查名；数字名字留空格；权重闭合检查 |
| 细节太满/太空 | D11 / D13 | 调 `detailed/minimalist`；`high complexity` 降权 |

---

## 7. Style DNA 卡片（定稿模板）

```yaml
style_name: 冷灰半厚涂·窗光
ref: reference.png
taxonomy: [冷灰调二次元/冷灰半厚涂, 环境光插画/环境光半厚涂]
dims:
  D1_medium_era: {ev: "数字插画，无纸纹", s: 2, tags: []}
  D2_line: {ev: "细线，约1px，深灰", s: 3, tags: ["thin lineart", "fine lineart"]}
  D3_shading: {ev: "阴影软边渐变", s: 3, tags: ["soft shading", "gradient shading"]}
  D4_brush: {ev: "头发暗部有笔触", s: 2, tags: ["visible brush strokes"]}
  D5_edge: {ev: "边缘清晰，无泛光", s: 2, tags: ["crisp edges"]}
  D6_shape: {ev: "正常比例，眼偏大", s: 2, tags: []}
  D7_palette: {ev: "主色灰蓝+米白，低饱和", s: 3, tags: ["muted colors", "cool color palette"]}
  D8_value: {ev: "中调，对比中等", s: 2, tags: ["soft contrast"]}
  D9_light: {ev: "左上窗光，柔和", s: 3, tags: ["window light", "soft lighting"]}
  D10_material: {ev: "皮肤哑光，头发微透光", s: 2, tags: ["matte skin"]}
  D11_density: {ev: "脸和头发细，背景简", s: 2, tags: ["detailed hair"]}
  D12_composition: {ev: "半身，平视", s: 0, tags: []}
  D13_finish: {ev: "完成度高，干净", s: 2, tags: ["highres"]}
  D14_artist: {ev: "接近冷灰半厚涂组", s: 3, tags: ["1.2::artist:ebora::", "0.8::artist:wanke::"]}
gates: {D1: 2, D2: 3, D3: 3, D7: 3, D9: 3, D14: 3}
style_block: |
  ...
negative: |
  ...
params: {model: nai-diffusion-5-full, steps: 28, sampler: k_euler_ancestral, scale: 4, size: 832x1216, seed: 20261226}
rounds:
  - {stage: 粗筛, n: 10, best: "ebora+wanke+ciloranko"}
  - {stage: 消融, n: 8, kept: ["soft shading", "window light", "muted colors"]}
  - {stage: 精修, n: 4, delta: "+thin lineart 0.9"}
score: 0.82
verified_transfer: true
```

---

## 8. 与 v1 的关系

| v1 | v2 |
|---|---|
| 四层（画法/光影/质感/质量） | 快速档 = D2/D3/D4 + D9 + D10 + D13，仍可用 |
| `/试绘` 十版 | = Stage 1 抽卡：十组成品画师串，用户挑选 |
| 无 | 新增：16 维取证、6 硬门槛、消融、轮次收敛、Style DNA 卡片、迁移测试 |
| "感觉像" | 可算的总相似度 + 每维分 |

**一句话**：v2 不是否定 v1，而是把 v1 从"拆四层"升级成"**先取证定维 → 再锚定画师 → 再分维构建 → 再打分闭环**"。
