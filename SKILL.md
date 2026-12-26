---
name: nai-style-craft
description: NAI 画风串 / 画师串的实战构建与复刻流程：16 维风格反推（三尺度观察→取证打分→画师锚定→分维构建→三轮残差闭环）+ 四层速查 + 组串与权重分区 + 查名与防噪声 + 光影配方 + 构图骨架 + 「/试绘」对照 → 定稿入库。用于从参考图反推可复用的画风串、搭画师串、修花屏噪点、写光影段、做画风 A/B 对照实验。中文触发：画风串、画师串、试绘、/试绘、反推画风、画风复刻、光影配方、质量词、画风不对、噪点花屏、构图、权重、极光旧梦、naitag。
---

# NAI 画风串工坊（style craft）

一套从参考图出发、能落地复现画风的流程。核心信条：**画风串只写画风——把人物、服装、姿势、场景、镜头全剃干净**，剩下的才是别人拿去也能用的东西。

## 一、画风串的拆解（v2 十六维 → v1 四层速查）

**推荐走 v2**（完整版见 `references/05-multidim-style-reverse.md`）：三尺度观察（缩略 5% / 100% 裁切 / 300–400% 像素）→ 14 个风格维 + 2 个元维取证打分 → 6 个硬门槛（D1 媒介 / D2 线稿 / D3 上色 / D7 色彩 / D9 光影 / D14 画师签名）先过 → 画师锚定 → 分维构建 → 三轮闭环（粗筛 10 版 → 消融 6–8 版 → 精修 2–4 版/轮）→ Style DNA 卡片。每维 0–3 分，总相似度 = Σ(w×s)/Σ(w×3)。

以下四层是 v2 的快速档（等价于 D2/D3/D4 + D9 + D10 + D13），赶时间时用：

看一张参考图，按四层拆，逐层写下对应的 tag 组：

| 层 | 抓什么 | 怎么写 |
|---|---|---|
| 画法层 | 线条粗细/软硬、上色是平涂还是半厚涂、笔触 | `thin clean lineart, soft painterly shading, flat color, visible brushwork` |
| 光影层 | 主光源方向、光比、色温、光斑/光晕 | 见「四、光影配方」 |
| 质感层 | 皮肤哑光还是油亮、头发透光、布料/金属 | `matte skin, subsurface scattering, translucent hair` |
| 质量层 | 精细度、分辨率、年份 | `masterpiece, best_quality, very_aesthetic, absurdres, year_2025` |

**剃除清单**（这些一律不进画风串）：人数与角色名、发色瞳色、服装、姿势与动作、地点与道具、天气与时段、人物朝向、镜头景深（`depth of field` 属于场景侧）。人物与动作永远另写在正文或角色栏里。

## 二、一条完整画风串的写法

```text
<质量块>
<画师串（带权重）>, <负权重压制>,
<画法层：线稿/上色/笔触>,
<光影层：主光 + 色温 + 光斑 + 后期>,
<质感层：皮肤/头发/材质>,
<必要的调节词>
```

### 权重与分区

| 站位 | 权重 | 作用 |
|---|---:|---|
| 主锚 | 1.0–1.2 | 定「这是什么画法」，1 位 |
| 骨架辅 | 0.6–0.9 | 结构稳定 / 笔触质感，1–2 位 |
| 光色位 | 0.3–0.6 | 拉冷压色 / 环境光，1 位 |
| 调味位 | 0.2–0.4 | 微调，0–2 位 |

画师 **4–8 位**最稳（社区 4096 条实测中位 6 位、p75 9 位）；权重总和 4–10，社区 p75 已到 11。超过 10 位容易糊。
- 权重必须分档，整串裸 tag 没分量：`1.2::tag, tag::` 整块加权。
- **画风块提到提示词最前面**，并把构图长句压成短句——长句会抢走画风词的注意力。
- 负权重压制单独一行，别塞进画师串：`-3::artist collaboration::, -1::flat color::`。

### 常用负权重

| 想守住什么 | 负向压制 |
|---|---|
| 画风统一 | `-3::artist collaboration::` |
| 画风不跑偏（平涂党） | `-1::flat color::`、`-1::cel shading::` |
| 不油亮 | `-1.8::sweat, oily_skin, glossy_skin, specular_highlights::` |
| 不要写实脸 | `-4::realistic_face, realistic_nose::` |
| 不收硬光 | `-1::harsh_lighting, high_contrast::` |
| 不跑阴天 | `dark, night, dull colors, low contrast, overcast` |

`artist collaboration`（多人协作画）是**负权压制词**，不是质量词；不写画师串时它可以不加。

## 三、防噪声铁律（踩过才知道）

1. **查名**：画师名必须在 NAI v5 名册里，否则静默出噪点。名册与查名脚本在 `nai-artist-string` 技能里；没有就人工核对社区验证过的串。
2. **带数字的画师名，权重闭合前留空格**：
   - ✅ `0.7::artist:pigeon666 ::`
   - ❌ `0.7::artist:pigeon666::`
   否则 NAI 把 `666` 当权重解析，整张图变雪花/色块。
3. **下划线要换成空格**：`kurono mitsuki`、`akita hika`（不是 `kurono_mitsuki`）。
4. **噪声判读**：整张雪花/条纹/绿块 → 先怀疑画师名，再怀疑权重，最后才动 sampler。
5. 一次只改一个变量做对照；对照实验固定种子。

## 四、光影配方（按气质选一组）

> **光影是画风之外第二重要的维度**。D9 拆成 8 个可判分组件（光源类型 / 方向 / 硬度光比 / 色温色比 / 轮廓光 / 体积介质 / 受光材质 / 光效后期）+ 三层融合（环境光 → 主光 → 物体受光）：见 `references/06-light-and-fusion.md`。
> 一条纪律：光影要「融」进画面，不要贴在外面——光源有出处、暗部有环境色、受光有衰减、光比跟情绪走。

**明亮粉彩 · 晴空逆光**（已验证）
```text
1.2::high-key lighting, bright sunlight, strong backlighting, sunbeams, light rays,
lens flare, light leaks, bloom, sparkling light, prismatic light, rainbow flare,
light particles, floating light::,
1.1::vivid pastel colors, airy atmosphere, soft glow, translucent hair,
subsurface scattering, chromatic aberration, bokeh, shallow depth of field::
```
缺 `prismatic light / rainbow flare` 就只剩白，没有通透棱镜感；负向必须压 `dark, night, dull colors, low contrast, overcast`。

**冷暖对撞 · 硬日光**
```text
1.2::dramatic lighting, high contrast, hard light, sharp shadows, chiaroscuro::,
1.35::blown-out sunlight patches, bright white light patches on skin, hard sunlight, dappled sunlight::,
1.1::deep teal shadow, dark blue-green, warm orange highlight::,
0.8::depth of field, bokeh, film grain, vignette::
```

**低饱和冷灰 · 泳池/雨天**
```text
1.2::muted colors, desaturated, low saturation, cool grey-teal palette, cool shadows::,
1.1::backlighting, rim light, hazy atmosphere, soft bloom, bright reflections::,
1.1::painterly water, visible brush strokes, watercolor texture, soft blurry background::
```

**奶油柔光 · 圣诞/室内暖灯**
```text
1.2::soft glowing light, dreamy atmosphere, light bloom, hazy glow, luminous::,
1.1::warm bokeh, glowing orbs, fairy lights, light particles::,
1.05::soft rim light, gentle backlighting, glowing hair edges, translucent hair::,
1.0::soft shadows, pastel colors, warm color palette, soft gradient shading::
```

**极光旧梦式电影光**（从 LoRA 提炼）
```text
1.25::cinematic lighting, film lighting, warm directional light, golden rim light,
rim lighting on hair and shoulders, glowing edge light, backlighting::,
1.2::soft bloom, halation, lens flare, light leaks, volumetric light, god rays, light particles::,
1.15::rich midtones, smooth tonal transition, soft shadow rolloff, warm shadows,
cool shadow fill, cinematic color grading, teal and orange::,
1.1::fine film grain, subtle grain texture, soft vignette, shallow depth of field, bokeh::,
1.0::photographic lighting, realistic light falloff, subsurface scattering::
```

### 从 LoRA 提炼光影（可行做法）
1. `safetensors` 头部读元数据：`base_model`、`ss_base_model_version`、`rank`、`trigger`、`method`（截断 SVD 的 rank 压缩会打折光影强度）。
2. 作者说明里抄「它改了什么」：暖定向光、金轮廓、泛光、中间调、颗粒。
3. 翻成 NAI tag 段，用 2–3 版实跑验证（同构图、只换光段）。
4. Krea2 / SDXL 的 LoRA **不能直接加载进 NAI**；只能当参考渲染器反推。

## 五、构图骨架（写正文前先想清楚）

1. **先骨架后细节**：画幅 → 主架构（S/L/对角/三角/放射/框景）选一种 → 3–4 个明暗大块 → 唯一主光源 → 才给细节。
2. **一台相机**：一个机位、一个光向；多角色靠遮挡与前后景分层，不靠「都站一排」。
3. **唯一视觉中心**：中心给 1–2 级硬边与峰值纯度，四边四角主动压暗降对比。
4. **色域遮罩**：60% 主调灰 / 30% 环境色 / ≤10% 高纯焦点。先砍一半色相。
5. **多角色**：身份外貌进角色栏（`Character 1/2`），动作场景进主提示词；双栏比单栏一致性好得多。

## 六、「/试绘」反推流程（v2 三轮闭环）

用户发图 + `/试绘` 时照此执行；完整版见 `references/05-multidim-style-reverse.md`：

1. **观测取证**：三尺度（缩略 5% / 100% 裁切 / 300–400% 像素）+ 六观察法，按 16 维表逐维写证据、0–3 分、候选 tag。
2. **硬门槛**：D1 媒介 / D2 线稿 / D3 上色 / D7 色彩 / D9 光影 / D14 画师签名 ≥2 才进下一轮。
3. **画师锚定**：维度画像 → 40 子风格 → 候选锚 → 共现搭档；查名（带数字留空格）。
4. **组装**：`<artist>`（主锚 + 辅料 + year + 负权重）/ `<style>`（画法骨架 + 光色 + 材质 + 组织）/ 正文（内容库存 + 构图）/ 质量块 / UC。
5. **Stage 1 粗筛 10 版**：固定 style 与正文，只换画师锚；同种子同参数（V5 Full、28 步、`k_euler_ancestral`、scale 4、尺寸按参考比例）；逐维打分。
6. **Stage 2 消融 6–8 版**：Top 1–2 锚不动，四组（画法 / 光色 / 材质 / 组织）开或关或权重阶梯，确认关键维。
7. **Stage 3 精修 2–4 版/轮**：只修最低分 1–2 维，每轮只改一处，最多 3 轮；连续两轮提升 <5% 停。
8. **Stage 4 迁移 2 版**：换一套内容重跑，风格仍成立才算干净。
9. **定稿 + Style DNA 卡片**：含每维分、总相似度、种子、参数；存档命名 `风格_序号_主锚.png`；沉淀记忆。

打分：单维 0–3 分，硬门槛维权重 1.5、其余 1.0，总相似度 = Σ(w×s) / Σ(w×3)。

> 分辨率：必须是 64 的倍数，总像素 ≤ 3,145,728。`1216×1216` 与 `1408×1088` 会触发付费 Anlas（约 44–45）；免费档走 `832×1216` / `1216×832`。

## 七、已定稿画风串（可直接取用）

**晴空粉彩逆光**（用户确认最像）
```text
masterpiece, best_quality, very_aesthetic, absurdres, ultra_detailed, high_complexity, year_2025, year_2026,
1.15::artist:sushispin::, 1.05::artist:miv4t::, 0.95::artist:konya karasue::, 0.85::artist:rella::, 0.75::artist:ciloranko::, -3::artist collaboration::, -1::flat color::,
1.15::delicate lineart, thin clean lineart, soft painterly shading, luminous illustration, crisp edges, soft color blending::,
1.2::high-key lighting, bright sunlight, strong backlighting, sunbeams, light rays, lens flare, light leaks, bloom, sparkling light, prismatic light, rainbow flare, light particles, floating light::,
1.1::vivid pastel colors, airy atmosphere, soft glow, translucent hair, subsurface scattering, chromatic aberration, bokeh, shallow depth of field::,
1.0::intricate details, refined details, detailed hair strands, detailed eyes::
```

**冷灰半厚涂**
```text
1.2::artist:ebora::, 1.0::artist:wanke::, 0.8::artist:ciloranko::, 0.7::artist:xipa::, 0.6::artist:freng::, 0.5::artist:toi8::, -3::artist collaboration::, year 2025, -1::flat color::,
1.15::soft overcast daylight, window light, cool ambient light::, 1.0::rim light, haze, floating dust::, 0.9::bloom, depth of field, bokeh::, 0.7::cool shadow, soft shadow::,
1.15::thin lineart, fine lineart, semi-impasto brushwork, soft brush::,
1.2::detailed_hair, detailed_eyes, delicate eyelashes, hair strands::, 1.15::detailed_skin, soft skin shading, matte skin, subsurface scattering::,
2::best quality::, 2::very aesthetic::, 3::incredibly absurdres::, 1.5::masterpiece::, high complexity
```

**暖阳柔线薄涂**
```text
1.15::artist:yutokamizu::, 1.0::artist:tsunako::, 0.9::artist:kokosando::, 0.8::artist:deyui::, 0.7::artist:fymrie::, -3::artist collaboration::, -1::flat color::,
1.1::soft window light, warm sunlight, sunbeams, light rays, lens flare, rainbow flare, light leak, bloom::,
0.95::warm bokeh, blurry background, depth of field::,
1.05::soft shadows, pastel colors, warm color palette, gentle gradient shading, luminous::,
1.1::detailed eyes, golden eyes, sparkling eyes, eye highlights, detailed eyelashes::,
1.15::detailed hair strands, long black hair, glossy hair, soft hair shading::,
1.1::soft skin shading, smooth skin, gentle blush, detailed face, cute::,
1.0::delicate lineart, thin lineart, soft outline::
```

**写实哑光皮肤**
```text
1.3::artist:nixeu, artist:jiaopiupiu::, 1.2::artist:kurono mitsuki, artist:akita hika::, 1.1::artist:yunsang::,
1.3::realistic_skin_texture, detailed_skin, skin_pores, fine_skin_grain, subtle_skin_texture::,
1.2::matte_skin, soft_skin_shading, natural_skin_sheen, gentle_skin_highlights::,
1.45::blush, full-face_blush, flushed_skin, rosy_skin, natural_redness::,
1.4::subsurface_scattering::,
-4::realistic_face, realistic_nose::, -1.8::sweat, oily_skin, glossy_skin, specular_highlights_on_skin::,
-2.5::flat_color::, -2::simple_illustration::, -1.5::beauty_filter::, -3::artist_collaboration::
```

## 八、快速自检清单

- [ ] 画风串里没有任何角色/服装/场景词？
- [ ] 画师名全部在名册里，带数字的留了空格？
- [ ] 画师 4–8 位、权重分档、总和 4–10？
- [ ] 画风块在最前，构图句压短？
- [ ] 负权重压制另起行？
- [ ] 光影组和负向成对（要柔就别加硬光词）？
- [ ] 分辨率是 64 的倍数、没超像素上限？
- [ ] 16 维取证表填了？硬门槛 6 维都 ≥2？
- [ ] 画师锚定走的是子风格 → 候选 → 共现，不是拍脑袋？Stage 1–4 的轮次记录齐？
- [ ] 光影块权重 ≥1.0？行内负权重写了？构图词放最后？

## 参考

- `references/01-string-construction.md` — 画风串构造详解与案例
- `references/02-trial-workflow.md` — /试绘 十版对照完整记录
- `references/03-lighting-and-lora.md` — 光影配方与 LoRA 提炼
- `references/04-composition.md` — 构图骨架速查
- `references/05-multidim-style-reverse.md` — 16 维风格反推 v2（三尺度观察 → 取证 → 锚定 → 构建 → 三轮闭环 → Style DNA 卡片）
- `references/06-light-and-fusion.md` — 光影专题：D9 的 8 组件取证 × 三层融合（环境光/主光/受光）+ 四步对照 + 6 套配方
- `references/07-community-pack-4096.md` — nai5_community_pack 4096 条实测：骨架顺序、权重数值、光影六组搭配、构图词表、行内负权重、负向骨架、参数
- `references/08-raven-composition.md` — 渡鸦构图鉴 7887 条：视角构图 / 物体互动 / 色彩光影 / 姿势 / 手势 / 多人互动，附「构图串」拼法
- `references/09-composition-style-templates.md` — 构图风格 64 条场景模板（凉夏之夜）：景别 1.2–1.3 / 光 1.5 / 背景 1.2–1.4 的权重分档 + 8 类场景范例 + 模板公式
- `references/10-jiegou-yuandian.md` — 解构原典 274 条（NAI3 时代法术总集）：分卷语法演化、3 条构图经验、6 条可复用成品片段、旧写法避坑
- `references/11-style-groups-1659.md` — 画风组词典 1659 条复合画师串（W.O.F/NAI5F/混合画师串/浅熠）：四套组串模板、权重分布、用途分组、裸名权重可用的证据
