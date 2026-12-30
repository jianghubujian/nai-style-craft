---
name: nai-style-craft
description: NAI 画风串与画师串的构建、反推、排错与复刻流程：包含四层画风拆解、可选多维取证、权重分区、行内负权重与 UC 区分、防噪声避坑、光影配方、构图骨架与 /试绘 十组成品画师串抽卡流程。当用户发参考图反推画风串、搭建或修改画师串、排查花屏噪点、编写光影段、调整权重与负向词，或提到“画风串、画师串、试绘、/试绘、反推画风、画风复刻、光影配方、质量词、噪点花屏、naitag”时触发。
---

# NAI 画风串工坊

一套从参考图出发、可复现且可迁移的画风串构建与排错流程。核心原则：**画风串只写画风，把角色特征、服装、姿势、场景与镜头词彻底剥离**，剩下的部分才具备通用性。

## 何时使用

- 从参考图反推可复用的 NAI 画风串或画师串
- 按画法、光影、质感、质量四层组装或优化提示词
- 排查出图雪花、条纹、色块噪点或画风跑偏问题
- 选择、改写光影配方或从 LoRA 说明中提炼光影描述
- 设计固定种子与单一变量的画风 A/B 对照方案
- 发参考图 + /试绘：十组成品画师串抽卡

## 一、画风拆解（四层速查 + 可选精细维度）

### 四层速查（默认档）

观察参考图时，按以下四层提取特征并转为 tag（**统一用空格分隔词，避免混用下划线**）：

| 层 | 抓取重点 | 参考写法 |
|---|---|---|
| 画法层 | 线条粗细与软硬、平涂或半厚涂、笔触感 | `thin clean lineart, soft painterly shading, visible brushwork` |
| 光影层 | 主光源方向、光比硬度、色温对比、泛光与光效 | 见「四、光影配方」 |
| 质感层 | 皮肤哑光或油亮、头发透光、布料与材质表现 | `matte skin, subsurface scattering, translucent hair` |
| 质量层 | 精细度、分辨率与画风时代倾向 | `masterpiece, best quality, very aesthetic, absurdres` |

说明：`year 2025`、`year 2026` 等年份词取决于目标 NAI 模型实际支持的训练年份，按所用版本选用，不要盲目写死。

### 可选精细维度（高精度复刻时使用）

若四层速查仍无法还原细节，可补充三尺度观察（缩略图看大构图与光比、100% 裁切看线条与材质、放大 300%-400% 看边缘与笔触），并优先核对以下 6 个核心门槛：

1. 媒介（数字插画 / 水彩 / 油画 / 赛璐珞等）
2. 线稿（有无描线、粗细、闭合度、线色倾向）
3. 上色（平涂 / 赛璐珞 / 厚涂 / 半厚涂 / 薄涂）
4. 色彩（主色调、饱和度、明度与色偏）
5. 光影（光源类型、方向、软硬光比、冷暖色比、轮廓光、体积光、光效后期）
6. 画师签名（主锚画师的标志性笔触、眼部与皮肤处理）

### 剥离清单（一律不进通用画风串）

- 角色信息：人数、角色名、发色、瞳色、发型、年龄感、特定表情（如 `cute`、`long black hair`、`golden eyes`）
- 穿搭与互动：服装、配饰、姿势、动作、朝向
- 场景与道具：地点、道具、天气、时段
- 镜头词：`depth of field`、`shallow depth of field`、`bokeh`、`close-up` 等属于镜头与构图侧。若某套光影配方确实需要景深虚化配合，必须标注为「可选镜头词」，避免默认锁死所有出图景深

## 二、画风串结构与权重策略

### 推荐顺序

```text
<质量块（按所用 NAI 版本习惯放最前或末尾，全串保持统一）>
<画师串（按角色分工带权重）>,
<行内负权重压制（单独一行，不塞进画师串）>,
<画法层：线稿 / 上色 / 笔触>,
<光影层：主光 + 色温 + 光斑 + 后期>,
<质感层：皮肤 / 头发 / 材质>,
<可选镜头词：按场景需要保留或删除>
```

提示：将画风块放在提示词靠前位置，并把正文构图句精简为短句，避免长句抢走画风词的注意力。

### 画师权重分区参考

| 站位 | 建议权重 | 作用 |
|---|---:|---|
| 主锚 | 1.0-1.2 | 决定基础画法与审美基调，1 位 |
| 骨架辅 | 0.6-0.9 | 稳定结构、线条或笔触质感，1-2 位 |
| 光色位 | 0.3-0.6 | 拉冷暖、控色彩与环境氛围，1 位 |
| 调味位 | 0.2-0.4 | 微调细节倾向，0-2 位 |

- 画师数量通常 4-8 位较稳，超过 10 位容易画面发糊或相互抵消。
- 以上分区是常见起点，并非死规则；强风格融合时可适当提高主干权重，但需注意过拟合与画面过曝，避免整串裸 tag 无主次。

### 负权重与 UC（负向提示词）的区分

不要把「行内负权重」和「UC 栏裸词」混为一谈：

| 想要达成的效果 | 写法与放置位置 |
|---|---|
| 防止多人拼贴感、统一画风 | 行内负权重：`-3::artist collaboration::`（不用画师串时可省） |
| 压制平涂/赛璐珞，保住半厚涂与立体感 | 行内负权重：`-1::flat color::, -1::cel shading::` |
| 防止皮肤油亮塑料感 | 行内负权重：`-1.8::sweat, oily skin, glossy skin, specular highlights::` |
| 压制写实人脸 | 行内负权重：`-4::realistic face, realistic nose::` |
| 压制硬光与高反差（柔光场景用） | 行内负权重：`-1::harsh lighting, high contrast::` |
| 防止画面发暗、发灰或阴天感（晴空党用） | 放入 UC 栏：`dark, night, dull colors, low contrast, overcast` |

## 三、防噪声铁律

1. **确认画师名有效性**：尽量使用已在目标 NAI 版本中验证存在的画师名；不存在或拼写错误的画师 tag 容易静默产生噪点。
2. **数字结尾画师名留空格**：权重闭合符 `::` 前必须保留空格，避免末尾数字被误解析为权重导致整张图变雪花或色块：
   - 正确：`0.7::artist:pigeon666 ::`
   - 错误：`0.7::artist:pigeon666::`
3. **tag 分隔符保持一致**：画师名与普通 tag 统一使用空格（如 `kurono mitsuki`、`akita hika`），不要在同一条串里无规律混用下划线。
4. **噪声排查顺序**：出现整张雪花、条纹或色块时，先查画师名与数字空格，再查权重是否过高或冲突，最后才调整 sampler 与步数。
5. **控制变量**：做对照实验时固定种子、分辨率与参数，每次只改一个变量。

## 四、光影配方

光影要「融」进画面：光源有出处、暗部有环境色、受光有衰减、光比贴合情绪。以下配方中若含 `depth of field`、`bokeh`，使用时可按需拆到「可选镜头词」。

**明亮粉彩 - 晴空逆光**
```text
1.2::high-key lighting, bright sunlight, strong backlighting, sunbeams, light rays, lens flare, light leaks, bloom, sparkling light, prismatic light, rainbow flare, light particles, floating light::,
1.1::vivid pastel colors, airy atmosphere, soft glow, translucent hair, subsurface scattering, chromatic aberration::
# 可选镜头词: 1.0::bokeh, shallow depth of field::
# 配套 UC: dark, night, dull colors, low contrast, overcast
```

**冷暖对撞 - 硬日光**
```text
1.2::dramatic lighting, high contrast, hard light, sharp shadows, chiaroscuro::,
1.3::blown-out sunlight patches, bright white light patches on skin, hard sunlight, dappled sunlight::,
1.1::deep teal shadow, dark blue-green, warm orange highlight::,
0.8::film grain, vignette::
# 可选镜头词: 0.8::depth of field, bokeh::
```

**低饱和冷灰 - 泳池/雨天**
```text
1.2::muted colors, desaturated, low saturation, cool grey-teal palette, cool shadows::,
1.1::backlighting, rim light, hazy atmosphere, soft bloom, bright reflections::,
1.1::painterly texture, visible brush strokes, watercolor texture::
```

**奶油柔光 - 室内暖灯**
```text
1.2::soft glowing light, dreamy atmosphere, light bloom, hazy glow, luminous::,
1.1::warm bokeh, glowing orbs, fairy lights, light particles::,
1.05::soft rim light, gentle backlighting, glowing hair edges, translucent hair::,
1.0::soft shadows, pastel colors, warm color palette, soft gradient shading::
```

**电影感暖逆光（通用版）**
```text
1.25::cinematic lighting, film lighting, warm directional light, golden rim light, rim lighting on hair and shoulders, glowing edge light, backlighting::,
1.2::soft bloom, halation, lens flare, light leaks, volumetric light, god rays, light particles::,
1.15::rich midtones, smooth tonal transition, soft shadow rolloff, warm shadows, cool shadow fill, cinematic color grading, teal and orange::,
1.1::fine film grain, subtle grain texture, soft vignette::,
1.0::photographic lighting, realistic light falloff, subsurface scattering::
# 可选镜头词: 1.0::shallow depth of field, bokeh::
```

### 从 LoRA 说明提炼光影

其他底模（如 SDXL、Krea 等）的 LoRA 不能直接加载进 NAI，只能作为参考反推：

1. 查看元数据或作者说明（基座、触发词、主要改变的光影与质感）。
2. 将描述翻译为 NAI 光影 tag 段。
3. 固定角色与构图，只替换光影段跑 2-3 版做实测验证。

## 五、构图骨架（写正文前先定）

1. 先骨架后细节：画幅 -> 主架构（S / L / 对角 / 三角 / 放射 / 框景选一）-> 3-4 个明暗大块 -> 唯一主光源 -> 细节。
2. 一台相机原则：同一机位与主光方向；多角色靠遮挡与前后景分层，避免排排站。
3. 唯一视觉中心：焦点区域给更锐利边缘与更高纯度，四角四边主动压暗降对比。
4. 色域分配：约 60% 主调灰 / 30% 环境色 / 不超过 10% 高纯焦点。
5. 多角色隔离：外貌与身份放各自角色栏，互动动作放主提示词，提升一致性。

## 六、试绘与反推流程（/试绘）

若当前环境无法直接调用 NAI 出图，直接交付可复制的提示词方案与对照实验表，不要声称已自动出图或存盘。

### 默认流程：十组成品画师串抽卡

用户发一张参考图 + `/试绘`，要的是**抽卡的惊喜感**——十张一开始就是成品级画师串，让他挑一张最像的画面直接用。**不要**先定一个主锚、再拿它补成定稿串。

1. 拆解参考图：按四层速查写出画法、光影、质感特征，并列出要剥离的角色/服装/场景词。
2. **十组一次性写成完整画师串**：每组 5–8 位（推荐 6 位），权重分档——主锚 1.0–1.15 / 辅 0.85 / 骨架 0.70 / 光色 0.60 / 指纹 0.50 / 尾料 0.40；每组总权 3.5–5.5，末尾统一带 `-3::artist collaboration::`；每组是一条**独立、可直接复用的成品串**，不是同一主锚的微调。
3. 十组共用同一套画法 / 光影 / 质感 / 内容块，**只换画师行**；同种子、同参数、同画幅，保证可比。
4. 十组全部查名：过 nai-codex 的 n5 名册（`check-string.mjs`），带数字的名字权重闭合前留空格。
5. 实跑十张 → 出对照表：**编号 / 类型标签 / 六位画师串 / 观感像度 ★**，让用户直接挑要哪组。
6. 用户挑中后给那组的完整串（画师行 + 画法 + 光影 + 质感 + 首段正文），并记一句话偏差（下一轮修法）。

原则：**单锚只用作方向对比实验，不作为 / 试绘 交付**；试绘交付的每一张都该是「选得出手」的成品级画法。

### 可选：深度闭环（用户要求精修时再启用）

1. 核对 6 个核心门槛，确保每项特征都有明确描述与候选 tag。
2. 消融（约 4 版）：固定选中的画师串，分别开关画法 / 光影 / 质感块，定位真正起作用的词。
3. 精修（每轮 2 版，最多 2-3 轮）：只修正差异最大的 1-2 个维度，每轮只改一处。
4. 迁移验证（2 版）：更换完全不同的角色、服装与场景重跑，确认画风依然成立且未偷带旧图内容。

注：分辨率需为 64 的倍数，具体像素上限与是否扣费以你当前所用 NAI 版本与订阅档位为准。

## 七、净化后的示例画风串

以下示例已按本规范清理了混入的角色外貌词、统一了空格与行内负权重换行，并把镜头词拆为可选项（画师名仍需按你所用版本确认有效性）：

**晴空粉彩逆光**
```text
masterpiece, best quality, very aesthetic, absurdres, ultra detailed, high complexity,
1.15::artist:sushispin::, 1.05::artist:miv4t::, 0.95::artist:konya karasue::, 0.85::artist:rella::, 0.75::artist:ciloranko::,
-3::artist collaboration::, -1::flat color::,
1.15::delicate lineart, thin clean lineart, soft painterly shading, luminous illustration, crisp edges, soft color blending::,
1.2::high-key lighting, bright sunlight, strong backlighting, sunbeams, light rays, lens flare, light leaks, bloom, sparkling light, prismatic light, rainbow flare, light particles, floating light::,
1.1::vivid pastel colors, airy atmosphere, soft glow, translucent hair, subsurface scattering, chromatic aberration::,
1.0::intricate details, refined details, detailed hair strands, detailed eyes::
# 可选镜头词: 1.0::bokeh, shallow depth of field::
# 配套 UC: dark, night, dull colors, low contrast, overcast
```

**冷灰半厚涂**
```text
masterpiece, best quality, very aesthetic, incredibly absurdres, high complexity,
1.2::artist:ebora::, 1.0::artist:wanke::, 0.8::artist:ciloranko::, 0.7::artist:xipa::, 0.6::artist:freng::, 0.5::artist:toi8::,
-3::artist collaboration::, -1::flat color::,
1.15::thin lineart, fine lineart, semi-impasto brushwork, soft brush::,
1.15::soft overcast daylight, window light, cool ambient light::, 1.0::rim light, haze, floating dust::, 0.9::bloom::, 0.7::cool shadow, soft shadow::,
1.2::detailed hair, detailed eyes, delicate eyelashes, hair strands::, 1.15::detailed skin, soft skin shading, matte skin, subsurface scattering::
# 可选镜头词: 0.9::depth of field, bokeh::
```

**暖阳柔线薄涂**
```text
masterpiece, best quality, very aesthetic, absurdres,
1.15::artist:yutokamizu::, 1.0::artist:tsunako::, 0.9::artist:kokosando::, 0.8::artist:deyui::, 0.7::artist:fymrie::,
-3::artist collaboration::, -1::flat color::,
1.0::delicate lineart, thin lineart, soft outline::,
1.1::soft window light, warm sunlight, sunbeams, light rays, lens flare, rainbow flare, light leak, bloom::,
1.05::soft shadows, pastel colors, warm color palette, gentle gradient shading, luminous::,
1.1::detailed eyes, sparkling eyes, eye highlights, detailed eyelashes::, 1.15::detailed hair strands, soft hair shading::,
1.1::soft skin shading, smooth skin, natural blush, detailed face::
# 可选镜头词: 0.95::warm bokeh, blurry background, depth of field::
```

**写实哑光皮肤**
```text
masterpiece, best quality, very aesthetic, absurdres,
1.2::artist:nixeu::, 1.1::artist:jiaopiupiu::, 0.9::artist:kurono mitsuki::, 0.8::artist:akita hika::, 0.6::artist:yunsang::,
-3::artist collaboration::, -4::realistic face, realistic nose::, -1.8::sweat, oily skin, glossy skin, specular highlights on skin::, -2.5::flat color::, -2::simple illustration::, -1.5::beauty filter::,
1.3::realistic skin texture, detailed skin, skin pores, fine skin grain, subtle skin texture::,
1.2::matte skin, soft skin shading, natural skin sheen, gentle skin highlights::,
1.2::blush, flushed skin, rosy skin, natural redness::,
1.4::subsurface scattering::
```

## 八、发布前自检清单

- [ ] 画风串里已剥离角色、发色瞳色、服装、动作与场景词？
- [ ] `depth of field`、`bokeh` 等镜头词已单独标注为可选？
- [ ] 画师名已核对有效，数字结尾的画师名在 `::` 前留了空格？
- [ ] 整条串统一用空格分隔 tag，没有无规律混用下划线？
- [ ] 行内负权重（`-w::tag::`）已单独一行，与 UC 裸词区分清楚？
- [ ] 光影倾向与负向词一致（柔光不混硬光、晴空搭配暗色调 UC）？
- [ ] 质量块位置统一，没有遗漏或前后颠倒？
- [ ] 对照测试保持了固定种子、参数与单一变量？

## 九、配套技能（法典库，必读）

本技能给的是**方法**；底下的事实、词表与语料在配套技能 **`nai-codex`** 里——用之前先调它，不要凭印象写画师名或光影词：

- 查画师属于哪个子风格、实测出现次数/均权：`node <nai-codex>/scripts/query.mjs style <画师名>`
- 查某个画法家族的实测画师池：`node <nai-codex>/scripts/query.mjs stylegroup <子风格关键词>`
- 查构图/姿势/表情/多人互动/光影 tag：`node <nai-codex>/scripts/query.mjs tag <关键词>`
- 查所长 N5 法典完整提示词与角色栏：`node <nai-codex>/scripts/query.mjs codex <关键词>`
- 查社区图包 4096 条完整提示词与角色栏：`node <nai-codex>/scripts/query.mjs pack <关键词>`
- 查 1564 条实测画师串原文：`node <nai-codex>/scripts/query.mjs strings <画师名或条目 id>`
- 查画风组词典 1659 条复合画师串：`node <nai-codex>/scripts/query.mjs groups <关键词>`

查名体检用 `nai-codex/scripts/check-string.mjs`（14708 个 n5 名字，空格写法；`nai-artist-string` 里那份是同一个）。

本技能 `references/` 还有深挖文档（01–12）：16 维反推 v2、光影 8 组件 × 三层融合、社区 4096 条统计、渡鸦构图鉴、构图风格模板 64 条、解构原典、画风组 1659、Q 版表情包。需要细节时再读，日常四层速查够用。

## 十、和配套技能 `nai-codex` 的分工

- **本技能**：怎么想、怎么拆、怎么搭、怎么验（方法 + 流程 + 自查）。
- **`nai-codex`**：所有事实、词表、语料与量测数据（画师词典 14685 / 40 子风格 / 1564 实测串 / 所长 N5 法典 433 / 社区 4096 / 渡鸦 7887 / 衡鲍手册 / 课件）。
- 用法：先 `node <nai-codex>/scripts/query.mjs stylegroup <画法家族>` 拿候选画师 → `style <画师名>` 看归属与权重 → `check-string.mjs` 查名 → 再按本技能四层/16 维写串。
- 没有 `nai-codex` 时，本技能仍能独立工作，但只能靠四层速查与人工经验：画师名务必核对目标模型名册，别凭印象写。
