# 光影配方与 LoRA 提炼

## 一、五套已验证的光影配方

### 1. 明亮粉彩 · 晴空逆光
```text
1.2::high-key lighting, bright sunlight, strong backlighting, sunbeams, light rays,
lens flare, light leaks, bloom, sparkling light, prismatic light, rainbow flare,
light particles, floating light::,
1.1::vivid pastel colors, airy atmosphere, soft glow, translucent hair,
subsurface scattering, chromatic aberration, bokeh, shallow depth of field::
```
要点：`prismatic light / rainbow flare` 是通透感来源；负向必须压 `dark, night, dull colors, low contrast, overcast`。

### 2. 冷暖对撞 · 硬日光
```text
1.2::dramatic lighting, high contrast, hard light, sharp shadows, chiaroscuro::,
1.35::blown-out sunlight patches, bright white light patches on skin, hard sunlight, dappled sunlight::,
1.1::deep teal shadow, dark blue-green, warm orange highlight::,
0.8::depth of field, bokeh, film grain, vignette::
```
要点：`blown-out light patches`（过曝白斑）比「柔和光」更接近硬光质感；青绿 + 暖橙两句必须成对。

### 3. 低饱和冷灰 · 泳池 / 雨天
```text
1.2::muted colors, desaturated, low saturation, cool grey-teal palette, cool shadows::,
1.1::backlighting, rim light, hazy atmosphere, soft bloom, bright reflections::,
1.1::painterly water, visible brush strokes, watercolor texture, soft blurry background::
```
要点：饱和度压到底；负向压 `oversaturated, vivid colors, neon`。

### 4. 奶油柔光 · 室内暖灯
```text
1.2::soft glowing light, dreamy atmosphere, light bloom, hazy glow, luminous::,
1.1::warm bokeh, glowing orbs, fairy lights, light particles::,
1.05::soft rim light, gentle backlighting, glowing hair edges, translucent hair::,
1.0::soft shadows, pastel colors, warm color palette, soft gradient shading::
```
要点：负向压 `harsh_lighting, sharp_shadows, daylight, bright_background, hard_edges`。

### 5. 极光旧梦式电影光
```text
1.25::cinematic lighting, film lighting, warm directional light, golden rim light,
rim lighting on hair and shoulders, glowing edge light, backlighting::,
1.2::soft bloom, halation, lens flare, light leaks, volumetric light, god rays, light particles::,
1.15::rich midtones, smooth tonal transition, soft shadow rolloff, warm shadows,
cool shadow fill, cinematic color grading, teal and orange::,
1.1::fine film grain, subtle grain texture, soft vignette, shallow depth of field, bokeh::,
1.0::photographic lighting, realistic light falloff, subsurface scattering, translucent skin::
```

## 二、从 LoRA 提炼光影（思路）

1. **读元数据**：`.safetensors` 头部 JSON（前 8 字节是 header 长度），关键键：
   - `base_model` / `ss_base_model_version`（krea2、sdxl 等）
   - `ss_network_dim`、`rank_after` / `rank_before`、`reduction_error_mean`（截断压缩会打折强度）
   - `trigger`、`ss_trained_words`
   - `ss_tag_frequency`（若没被清掉，可直接看训练 tag 频次）
2. **看作者说明**：作者通常会写「它改了什么」(暖定向光/金轮廓/泛光/中间调/颗粒)。
3. **翻译成 NAI 段**：一条特征对一行权重，别混成一大串。
4. **实跑验证**：同构图、同种子、只换光段 A/B 两版。
5. **注意**：Krea2 / SDXL 的 LoRA 不能加载进 NAI，只能当参考渲染器；底模不同，光影可迁移但画法不一样。

## 三、光影配方写作要点

- 一条特征一行，每行 3–6 个 tag，用整块权重。
- 光的方向写清楚：`from the left`、`backlighting`、`rim light`。
- 色温写清：`warm directional` vs `cool teal shadow`。
- 后期三件套按需取：`bloom`、`film grain`、`lens flare`。
- 负向与正向成对：要柔就压硬，要暗就压过曝。
