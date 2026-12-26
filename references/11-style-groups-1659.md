# 画风组词典 · 1659 条复合画师串（artist_nai5_personal 2026）

来源：`https://naitag.com/?c=artist_nai5_personal`（naitag 资产 `artist_nai5_personal.json`，v2026，31896 条 = 单画师词典 30237 + **画风组词典 1659**）
本地：`E:\DSH-Workspace\research\naitag\learn-20261226\artist_nai5_personal.json`（21MB，完整版）
分析：`analyze_stylegroups.mjs`、`stylegroups_analysis.txt`

**它是什么**：社区作者自己维护的「**复合画风组**」——一条 = 2–30 位画师 + 可选风格词 + 可选质量词，按作者给出的目的（笔触 / 厚涂 / 风格化 / 渐变 / shiny skin）分组。是我们「画风串」的现成配方库。

---

## 一、四个子集（写法各不相同）

| 子集 | 条数 | 字符中位 | 画师中位 | 画师上限 | 写法特点 |
|---|---:|---:|---:|---:|---|
| W.O.F V5画风栈堆迭代 Ver_1.0 | 159 | 430 | 8 | 31 | `<artist>…</artist><style>…</style>` XML 块（155/159 用） |
| NAI5F画风合集 | 802 | 442 | 6 | 34 | 扁平行，`artist:` 前缀 + 权重 + 质量/风格词混排 |
| N5混合画师串例图集 | 308 | 149 | 4 | 30 | 短串，**按用途分 5 组**：笔触 49 / 风格化 80 / 厚涂 69 / 渐变 65 / shiny skin 43 |
| 浅熠画风分享 | 390 | 124 | 4（无前缀） | — | **裸名权重** `0.6::name ::`，无 `artist:` 前缀 |

## 二、全局统计（1659 条）

- 字符：p25 141 / 中位 276 / p75 481 / max 2169
- 画师数：p25 0 / 中位 4 / p75 8 / max 34；**完全无 `artist:` 的 587 条**（主要是「浅熠画风分享」的裸名写法）
- 语法：加权 1575（95%）· year 825（50%）· 负权重 727（44%）· 质量词 777（47%）· `artist collaboration` 484（29%）· 圆括号 1292（78%）· 花括号 110 · 方括号 75 · XML 块 155（9%）
- 加权块：平均 5.6 块/条；块内 item 中位 1（绝大多数一块只包一个 tag，少量大块包 20+ 个画师）
- **artist-only 83 条**（纯画师串，没风格词）· **画师+风格词 991 条** · 无画师 585 条（多为纯风格词串）

## 三、画师权重分布（正权重，5869 个）

p10 0.3 / p25 0.5 / **中位 0.75** / p75 1.0 / p90 1.4 / max ~2–3（脏数据有 375）

高频档位：0.8(686) · 0.5(562) · 0.6(509) · 0.7(461) · 0.4(332) · 0.9(325) · 1.2(300) · 1(269) · 0.3(267) · 1.5(206) · 1.1(206) · 0.2(169) · 1.3(129) · 0.65(114) · 0.75(99) · 1.4(95) · 2(89) · 0.55(86) · 0.45(77)

→ 和 4096 社区实测一致：**0.5–0.8 是主体，主锚 1.2–1.5 是少数，2.0 有但不多**。

## 四、画风组词典里最高频的画师（top 60）

freng 171 · healthyman 136 · ie (raarami) 108 · wagashi (dagashiya) 102 · tianliang duohe fangdongye 94 · mx2j 91 · imamura ryou 87 · gogalking 83 · shinjiro 80 · ebora 77 · hiro (dismaless) 74 · ciloranko 73 · channel (caststation) 68 · yoneyama mai 63 · lunch (shin new) 57 · chen bin 55 · pumpkinspicelatte 51 · na tarapisu153 49 · xipa 47 · quasarcake 45 · teshima nari 43 · ningen mame 43 · ratatatat74 42 · wanke 42 · rella 40 · mika pikazo 40 · misaka 12003-gou 39 · wlop 39 · konya karasue 38 · ask (askzy) 35 · inoue kiyoshirou 35 · deyui 34 · ohisashiburi 34 · typehatena 34 · blue gk 34 · mignon 33 · yamamoto souichirou 32 · solipsist 32 · rusellunt 32 · noyu 31 · modare 30 · kanzarin 29 · horikoshi kouhei 29 · hintobento 29 · qiandaiyiyu 29 · dorontabi 28 · marushin 28 · himemura saki 26 · re0n 26 · muchi maro 25 · mikozin 25 · doremi 25 · meion 25 · pigeon666 25 · sohn woohyoung 24 · 96yottea 23 · baffu 23 · ramanda 23 · as109 23 · mimoza 22

## 五、风格词频次（1659 条内）

| 词 | 次数 | 词 | 次数 |
|---|---:|---|---:|
| illustration | 369 | depth of field | 103 |
| highres | 372 | shiny skin | 91 |
| absurdres | 424 | photorealistic | 66 |
| high complexity | 288 | anime coloring | 63 |
| ultra complexity | 98 | fine fabric emphasis | 61 |
| no text | 200 | cinematic lighting | 58 |
| realistic | 189 | cel shading | 56 |
| 3d | 114 | clean lineart | 39 |
| flat color | 235 | painterly | 35 |
| sketch | 35 | chibi | 33 |
| watercolor | 24 | rim light | 22 |
| limited palette | 14 | dramatic lighting | 14 |
| pale skin | 11 | soft lighting | 12 |
| depthness | 61 | messy draft / messy lines | 6 / 7 |

## 六、四套现成模板（直接抄结构）

### A · W.O.F 栈堆式（XML 块 + 大杂烩）
```text
<artist>
0.7::artist:na_tarapisu153 ::, 0.6::artist:ie_(raarami)::, 0.8::artist:iisan_(zvemsv420vuqzzb)::, 0.7::artist:yamamoto_souichirou::, 0.8::artist:healthyman::, 1::artist:ashima_(roro046)::, 0.7::artist:ciloranko::, 0.6::artist:tianliang_duohe_fangdongye::
</artist>
<style>
2::chibi::, chibi_only, year 2026, year 2025, best quality, amazing quality, highres, incredibly absurdres, -3::artist collaboration::, very aesthetic, masterpiece, -5::artist collaboration::, year 2025, year 2024, year 2026, underexposure, -2::overexposure::, very aesthetic, masterpiece, no text
</style>
```
特点：`<artist>` 8 位；`<style>` 里质量词 + 负向压制 + 年份**重复堆**（作者自己也没清干净）；一条能塞下 30 位。

### B · 混合画师串（按用途分组）
```text
# 笔触 001
0.6::artist:rimukoro, ::0.75::artist:na_tarapisu153, ::0.65::artist:toma_(toma50)::, 0.55::fuyukawa_kagari::, 0.45::zuo_daoxing::, 0.35::zhibuji_loom::, 0.3::artist:mikozin::, 0.2::imazawa::, 0.2::artist:sos_adult,::

# 风格化 002
2::artist:channel_(caststation)::,artist:nyalia::,3::blue archive game cg::,3::kupa_(jesterwii) ::,yutokamizu,1::mx2j::,doremi (doremi4704),0.6::mignon::

# shiny skin 002
1.9::artist:takano_suzu::,1.4::artist:marushin_(denwa0214)::,1.2::artist:ie (raarami),1.0::artist:exabyte_(parallax05)::,1.0::artist:onedoo::,1.0::artist:geulimykun::,0.3::artist:freng::, 0.8::artist:derauea::
```
特点：权重梯度拉得开（0.2 → 2）；`笔触` 组只用 0.2–0.75 的细梯度；`风格化` 敢给 3.0、把游戏 CG 词当锚；`shiny skin` 组给到 1.9。

### C · 浅熠画风（裸名权重，最干净）
```text
0.6::risui_(suzu_rks) ::, 0.6::riri ::, 0.6::rokita ::, 0.5::yuyu_(yuyuworks) ::, 0.5::ido_(teketeke) ::
```
特点：**没有 `artist:` 前缀**，名字用下划线；纯画师串、不带任何风格词/质量词——最适合当「主画风锚」直接接我们自己的 `<style>`。

### D · NAI5F 画风合集（扁平一条，风格词混排）
```text
0.4::artist:channel_(caststation)::, 0.4::artist:baffu, artist:wagashi (dagashiya)::, 0.3::anime coloring::, 0.5::cel shading::, 0.4::anime coloring::, year 2025,year 2026,-2.0:: shiny skin::, , very aesthetic, amazing quality, no text,
```
特点：画师 + 风格词都写权重；负权重 `-2.0:: shiny skin::`；同一 tag 会重复出现（`anime coloring` 两次）。

## 七、可落地的新规矩（补进我们的方法）

1. **复合画风组的画师数按用途定**：笔触/渐变组 4–8 位（中位 4）；整串叠加组 8–12 位（W.O.F 中位 8、max 31）；大于 15 位多半是求「平均」而非「主锚」。
2. **画师权重中位 0.75 ≥ 我们之前用的 0.5–0.8**；梯度可以拉到 0.2–1.5，`shiny skin` 组到 1.9，极少数 2–3。
3. **裸名权重（不加 `artist:`）确实可用**——浅熠 390 条全这么写；我们之前默认「写 `artist:` 更稳」，实际两者都行。下划线名（`na_tarapisu153`、`ie_(raarami)`）在这一批里大量出现，说明 NAI5 解析下划线也没问题（之前「下划线换空格」的规矩偏保守，可放宽，但带数字名字仍留空格）。
4. **按「用途」分组比按「风格」分组更实用**：笔触 / 厚涂 / 风格化 / 渐变 / shiny skin 五组。以后搭串可以直接说「我要一个笔触组打底 + 一个风格化锚 + 0.6 shiny skin 调味」。
5. **权重梯度要敢拉**：同一个串里 0.2、0.6、1.0、1.9 同时存在是常态——主锚 1.2–1.9、辅料 0.2–0.5，不是我们之前「全串 0.6–0.9 平坡」。
6. **质量词/年份/负向可跟画师混在一行**，不必拆成块（NAI5F 合集 802 条全是扁平行式）；XML 块是其中一种写法（W.O.F 专用）。
7. **负向压制词范围**：`artist collaboration`（29%）、`flat color`、`simple illustration`、`shiny skin`（有人反向压它）、`overexposure`、`highly finished`、`no text`、`no watermark`。
8. **chibi / 3D / realistic / depth of field / fine fabric emphasis** 是这批画风组里最常用的「风格标签」——说明这 1659 条不只是画师名堆叠，还带着目的词。

## 八、注意

- 这批数据里**脏数据不少**：重复 tag、重复 year、`artist collaboration` 写两次（-3 和 -5）、权重 375、`artist:name,` 带逗号、括号残片。抄之前先清一遍。
- 「浅熠画风分享」的 `artist med 0` 是因为它没写 `artist:` 前缀，不是没有画师。
- 这批都是社区作者的个人配方，**没有绝对对错**——按目的取舍。
