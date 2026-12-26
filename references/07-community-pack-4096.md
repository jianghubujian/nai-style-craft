# nai5_community_pack 4096 条实测规律（2026-12-26）

数据源：`nai5_community_pack`（naitag v5 社区图包，v2 assets，release r-595c9da2e534）
本地：`E:\DSH-Workspace\research\naitag\learn-20261226\nai5_community_pack.json`
完整分析：`learnings-from-4096-pack.md` 与 7 个 `analyze_*.mjs` 脚本 + 7 个 `community_pack_*.txt` 输出。

这是**量出来的**，不是印象。写画风串、光影段、构图词、负向时的数值都以这份为准。

---

## 一、规模骨架（4096 条）

| 指标 | 数值 |
|---|---|
| 平均长度 | 720 字符；中位 626；p25 447 / p75 884 |
| 逗号原子数 | 平均 38；中位 33；p75 47 |
| 画师数/条 | 中位 6；p25 1；p75 9；最大 34 |
| 权重和（仅加权块） | 中位 4.3；p75 11.0 |
| 有角色分栏 | 3197（78%）：1 栏 1513 / 2 栏 1030 / 3 栏 379 / 4 栏 139 / 5+ 约 130 |
| 角色栏均长 | 306 字符；带场景词 36%；带质量词 0.5% |
| 有 negative | 4083；中位 75 词（p25 47 / p75 103） |
| 有 year | 3275（80%） |
| 加权语法 | 3903（95%）；行内负权重 3054（75%） |
| 英文长句 >60 词 | 1282（31%） |
| `<artist>` / `<style>` 块 | 172 / 206（4% / 5%） |

## 二、区块顺序（五等分存在率）

| 类别 | Q1 | Q2 | Q3 | Q4 | Q5 |
|---|---:|---:|---:|---:|---:|
| artist | 2733 | 2450 | 1335 | 694 | 733 |
| quality | 1084 | 1780 | 2079 | 2133 | 1724 |
| light | 434 | 617 | 925 | 1085 | 1047 |
| comp | 530 | 716 | 1052 | 1367 | 1798 |
| style | 716 | 787 | 1035 | 1173 | 965 |
| role | 1541 | 283 | 382 | 235 | 210 |

→ 主流顺序：**人数/主体 → 画师串 + year → 质量块 → 画法/风格 → 光影 → 构图/视角/背景**。
画师位置中位 0.06（靠前）；质量最后出现位置中位 0.74；光影中位 0.57；构图最靠后。

## 三、权重数值（实测）

- 画师权重：p10 0.3 / p25 0.5 / **中位 0.7** / p75 1.0 / p90 1.4
- 画师最常用档：0.5 / 0.8 / 0.6 / 0.7 / 1.2 / 0.4 / 0.9 / 1.5 / 0.3 / 1.0 / 1.1 / 0.2
- 光影块权重：p10 0.2 / **中位 1.0** / p75 1.5 / p90 2.0（敢给到 1.5–2.0）
- 质量块权重：中位 1.5 / p75 2.0 / p90 3.0
- `::` 块多只包 1 个 tag（中位 1，p90 2）

**和旧口径的差别**：画师辅料以 0.5–0.8 为主，主锚 1.2–1.5 是少数但存在；画师数可到 6–9 位；权重和到 10+ 也常见。

## 四、画师头部（提及次数 / 4096 条中）

freng 616 · healthyman 457 · ie 416 · gogalking 403 · mx2j 348 · wagashi 297 · lunch 280 · ebora 245 · channel 237 · qiandaiyiyu 236 · hiro 226 · imamura ryou 205 · mikozin 201 · shinjiro 186 · ratatatat 168 · wanke 165 · yoneyama mai 149 · mika pikazo 148 · sohn woohyoung 141 · inoue kiyoshirou 138 · typehatena 138 · ningen mame 133 · xipa 133

## 五、光影词表（条目出现次数，全体 4096）

dark 213 · high contrast 190 · night 160 · cinematic lighting 159 · dim lighting 135 · soft lighting 126 · subsurface scattering 123 · dramatic lighting 104 · rim lighting 104 · backlighting 93 · bloom 83 · specular highlights 79 · spotlight 75 · dynamic lighting 73 · dark background 71 · volumetric lighting 64 · low contrast 64 · soft glow 62 · flashlight 60 · dappled sunlight 53 · shadow 51 · dramatic shadows 40 · glowing 34 · light particles 33

**六组高频搭配（共现次数）**：

| 组 | 组合 | 次数 |
|---|---|---:|
| 戏剧对比 | dramatic lighting + high contrast + rim lighting + specular highlights | 88/78/77/72/70 |
| 柔光低对比 | soft lighting + low contrast + soft glow / bloom | 63/62/62 |
| 暗夜低光 | dark + dim lighting + night + deep shadow | 65/37 |
| 聚光 | spotlight + flashlight + rim lighting + high contrast | 60/55 |
| 逆光 | backlighting + dynamic lighting + shadow | 47/34 |
| 体积光 | cinematic lighting + volumetric lighting + dark + light particles | 28 |

**无画师（纯画法驱动）730 条里的光影**：night 38 / dark 27 / high contrast 25 / dim lighting 24 / cinematic lighting 23 / soft lighting 12 / backlighting 12 / bloom 9 / lamplight 9 / dark room 9 / bokeh 8 / lens flare 8 / dramatic lighting 7 / volumetric lighting 7 / light particles 7 / deep shadow 7 / cold ambient light 5 / overhead light 5 / morning sunlight 5

## 六、构图词表（条目出现次数）

multiple views 837 · depth of field 466 · simple background 373 · indoors 311 · from side 231 · full body 228 · white background 217 · cowboy shot 216 · from above 213 · looking at viewer 209 · outdoors 173 · dutch angle 160 · upper body 156 · close-up 156 · from below 145 · pov 138 · blurry background 134 · wide shot 119 · dynamic angle 117 · comic 110 · 2koma 99 · bed 74 · from behind 63 · face focus 63 · perspective 58 · foreshortening 53 · side view 50 · letterboxed 49

组合：`from side + close up + face focus`、`dutch angle + dynamic angle + foreshortening`、`cowboy shot + upper body + looking at viewer`、`multiple views + 2koma + comic`、`from above/from below + full body`、`depth of field + blurry background + simple background`。

## 七、质量词与 year

- year 主流写两年：`year 2025, year 2026`（903）或反序（532）；单写（496/286）；三年连写（118/80）
- 质量块频次：very aesthetic 3135（77%）· masterpiece 2834（69%）· best quality 2378（58%）· amazing quality 1607 · highres 1456 · high complexity 1164 · best illustration 1073 · absurdres 990 · incredibly absurdres 873
- ≥4 质量词：2694/4096（66%）
- 常见整块：`best quality, amazing quality, very aesthetic, highres, incredibly absurdres`（102）

## 八、行内负权重（写在正向里的压制）

| 词 | 次数 | 最常见权重 |
|---|---:|---|
| artist collaboration | 1991 | -3(613) / -1(553) / -2(315) / -6(174) |
| simple illustration | 832 | -3(324) / -1(324) |
| censored | 716 | -1(507) / -2(97) |
| multiple views | 676 | -1(389) / -2(135) |
| flat color | 487 | -1(285) / -2(120) |
| blurry | 256 | -2(133) |
| monochrome | 209 | -3(91) / -1(71) |
| official art | 181 | -2(88) |
| upscaled | 175 | -2(102) |
| muted color | 121 | -1(101) |
| greyscale | 118 | -1(51) / -3(43) |
| jaggy lines | 111 | -1(60) |
| official style | 107 | -1(53) |
| signature | 104 | -3.0(41) |
| text | 83 | -1(31) |

## 九、负向提示词骨架

- 83% 条目共用同一长骨架（lowres → … → blank page）
- 第二组结构词：bad anatomy 3135 / bad hands 3131 / disfigured 2647 / blurry 2604 / bad proportions 2547 / mutation 2487 / extra digits 2448 / deformed 2409
- 负向画师名：milkpanda 1946 / xinzoruo 1552 / kurukurumagical 1259 / bkub 494 / nameo 418 / bb 313 / gaoo 282 / neocoill 191 / yukito 186 / konoshige 124 / ratatatat74 87 / yuno385 83 / kanon 77 / dairi 62
- `artist collaboration` 在 negative 里 2055 次（50%）

## 十、参数（note 字段）

28 步 Euler A cfg 6.0（285）· 28 步 Euler A cfg 7.0（233）· 28 步 Euler A cfg 5.0（224）· 23 步 Euler A cfg 7.0（166）· 20 步 Euler A cfg 5.0（107）· 18 步 Euler A cfg 6.0（89）
主流 20–28 步、Euler A、cfg 5–7；尺寸常见 1024×1536。

## 十一、可直接照用的模板

```text
1girl, solo, [主体/角色简述],

[画师串 4–8 位，辅料 0.5–0.8，主锚 1.0–1.5],

year 2025, year 2026,

best quality, amazing quality, very aesthetic, highres, incredibly absurdres, masterpiece, high complexity,

[画法/风格词：anime coloring / flat color / cel shading / shiny skin / jaggy lines / ...],

[光影组：任选一档——dramatic lighting + high contrast + rim lighting / soft lighting + low contrast + soft glow / dark + dim lighting + night / backlighting + volumetric lighting ...],

[构图组：from above / cowboy shot / close-up / dutch angle / depth of field / simple background ...],

-3::artist collaboration::, -1::censored::, -2::multiple views::, -1::flat color::

[长句描述空间/动作，可选]

negative: 标准长骨架 + bad anatomy/bad hands + 负向画师名（如 artist:milkpanda）
```

## 十二、对 v2 的修订点

1. 画师数 4–6 → **4–8**（中位 6，p75 9）
2. 画师权重：辅料 0.5–0.8 为主（中位 0.7），主锚 1.0–1.5 少数但存在
3. 光影块权重 1.0–1.5（可到 2.0），质量块 1.5–2.0
4. 行内负权重是主流（75%），别只写 UC
5. 区块顺序：主体 → 画师 → 质量 → 画法 → 光影 → 构图（**构图放最后**）
6. year 写两年
7. 角色栏 1–2 栏占多数；可塞场景/动作，别塞质量词
8. 长句放在画风段之后是安全的（31% 条这么做）
