# 表情包 / Q 版 画风串 速查

来源：从已落盘的 naitag 数据里摘的实存条目（不是凭空编的），并全部核对过 NAI v5 名册。
依据：
- `suozhang_nai5.json`「画风搜集 / Q版画风1」（NF3 时代配方，14 步参数）
- `suozhang_nai5.json`「各式场景/场景/表情包/搞怪」25 条（表情包**场景**，不是纯画风）
- `jiegou_yuandian.json` 第4卷「可可爱爱表情包」、第6卷「物化魔法」
- `artist_nai5_personal.json`「画风组词典」里的 chibi 配方（W.O.F 048 / 122 / 012 / 027 / 034 / 124）

**结论先说**：naitag 里**没有「表情包」专属画风串**——「表情包」在法典里是一个**场景分类**（搞怪场景 + 文字气泡），不是一种画风。Q 版画风串只有 1 条老的（Q版画风1）+ 几条 W.O.F 画风组里的 chibi 配方。下面把可用的都整理出来了。

---

## 一、最直接的：Q版画风1（法典原文，NAI3 时代）

```text
1.1::,artist:luncun (lunchekin)::, 1.3::jihecchi::, 0.4::artist:remsrar::, 0.25::artist:bbuny::, -3::text,artist collaboration::, 1.4::thick lineart::, 1.5::highres::, 1.3::best quality::, aesthetic, best illustration, absurdres, masterpiece, rating:general, 0.location, -2::blurry,faceless,monochrome,multiple views,realistic,nsfw,uncensored,sketch::
```

- 参数：**14 步** · k_euler_ancestral (karras) · Prompt Guidance 4.5 · Rescale 0.22
- 特点：`1.4::thick lineart::` + `1.5::highres::`；负向狠（blurry/faceless/monochrome/multiple views/realistic/nsfw/sketch）
- ⚠️ 三个名字名册里查不到：`luncun (lunchekin)`、`jihecchi`、`bbuny`（名单无）——**直接抄有噪声风险**，用前先换成能查到的名字。

## 二、W.O.F 画风组里的 chibi 配方（这些是 NAI5 时代的）

### 048 · 水粉/丙烯 chibi
```text
<artist>
artist:miratsu (miratsu169)
</artist>
<style>
painterly gouache illustration, gouache, acrylic, expressive brushwork, impasto, thick paint, painterly texture, 5::chibi, chibi_only::
</style>
```
→ 画风：水粉手绘 + 粗笔触 + chibi。`5::chibi, chibi_only::` 高权重。

### 122 · 简约 chibi（负向很系统）
```text
<artist>
artist:miratsu (miratsu169), artist:monyami
</artist>
<style>
-2::flat_color::, -7::artist_collaboration::, -2::character_doll::, -5::backlight::, 6::chibi, chibi only::, very aesthetic, masterpiece, no text
</style>
```
→ 负向组合：压 flat_color / artist_collaboration / character_doll / backlight；`6::chibi, chibi only::`。

### 012 / 027 · no lineart chibi（极简 + 无瞳孔）
```text
<artist>
1.5::artist:nagakiras2::, 1.1::artist:harukui::, 0.8::artist:eta::, 1.1::artist:kazutake_hazano::, 1.3::artist:lobelia (saclia)::, 0.8::artist:ezu (e104mjd)::, 0.6::artist:hyatsu::, 0.7::artist:dolphro-kun::
</artist>
<style>
best quality, amazing quality, very aesthetic, absurdres, masterpiece, no text, minimalism, 1.3::no lineart::, 2::chibi, chibi only::, 2::no_pupils::, -2::artist collaboration::, year 2025, year 2024, 2D anime style, gloomy and eerie atmosphere, deep shadows, cold lighting, polished
</style>
```
（027 与 012 同画师，style 换成「GalGame UI, cute Q-version chibi style, simplified details, clean and bright atmosphere, simple flat colors, clean translucent HUD panels…」——Q版游戏 UI 向）

### 034 · 粗线 chibi + 详细背景
```text
<artist>
0.6::artist:dorkdragoon::, 0.8::artist:miratsu (miratsu169)::, artist:ozu (oz_yarimasu)
</artist>
<style>
year 2025, year 2026, detailed background, very aesthetic, masterpiece, cinematic lighting, no text, thick lineart, chibi only, -1::high contrast::
</style>
```

### 124 · 软萌向（mafuyu (chibi21) 等）
```text
<artist>
0.4::artist:deyui::, 0.2::artist:cynical (llcbluckg c004)::, 0.4::artist:hiroyama hiroshi::, 0.5::artist:mafuyu (chibi21)::, 0.6::artist:BUNBUN::, 0.6::artist:mojo (mojoawa)::, 0.6::artist:Tsunako::
</artist>
<style>
4k, Year 2026, Year 2025, -1::Watermark::, 1::official art::, very aesthetic, masterpiece, no text
</style>
```

**名册核对（2026-12-26）**：
- ✅ 在名册：`miratsu (miratsu169)`、`monyami`、`harukui`、`eta`、`kazutake hazano`、`hyatsu`、`dolphro-kun`、`mafuyu (chibi21)`、`lobelia (saclia)`、`ezu (e104mjd)`、`shion (mirudakemann)`、`remsrar`
- ❌ 不在名册：`nagakiras2`、`luncun (lunchekin)`、`jihecchi`、`bbuny`、`dorkdragoon`、`ozu (oz_yarimasu)`、`mafuyu (chibi21)` 的另一种写法 `mafuyu_(chibi21)`（下划线变体不在，空格版在）
- 注意：名单里的空格/括号写法要照抄，`miratsu_(miratsu169)` 不在名单，`miratsu (miratsu169)` 在。

## 三、表情包 = 场景，不是画风（法典「表情包/搞怪」25 条）

这一组全是**内容 prompt**，用 `speech bubble` / `text:` / `chibi` / `meme` 这些**内容词**做表情包：

| 招数 | 写法（法典原文） |
|---|---|
| 气泡台词 | `speech bubble, speech bubble text:我可以侵犯你吗？` |
| 图内大字 | `text: 电所有人前列腺!`；`white chinese text:现在就是很后悔，非常的后悔。` |
| 举牌文字 | `holding big sign text "不卖,纯站街",text: 不卖,纯站街` |
| 极简 Q 版头像 | `1girl,2::chibi only::,white background,2::upper body,face focus::,one eye closed,open mouth,smile` |
| 舔屏梗 | `1girl,close up,portrait,{{{chibi}}},meme,face on glass,closed mouth,long tongue,lick viewers,saliva,hands press glass` |
| 漫画两格 | `两格漫画,清晰的漫画边框分隔开两格` |
| 搞怪烧烤 | `2girls,chibi,一个角色一脸坏笑地站在烤架旁…drama screencap` |

**jiegou 的「可可爱爱表情包」**：
```text
{mint_(arknights)}, artstyle, 1girl, wariza, chibi, grey_hair, long_hair, smile, from_front, paw_pose, best quality, amazing quality, very aesthetic, absurdres
```
→ 关键：`wariza`（鸭子坐）+ `chibi` + `from_front` + `paw_pose`（猫爪手）。这张就是 Q 版表情包的标准配方。

## 四、拼一条能用的「表情包画风串」（基于上面证据）

```text
<artist>
0.8::artist:miratsu (miratsu169)::, 0.6::artist:monyami::, 0.4::artist:mafuyu (chibi21)::
</artist>

<style>
1.3::thick lineart, clean lineart, flat color, cel shading::,
1.1::chibi, chibi only, simplified details::,
1.0::white background, simple background, upper body, face focus, from_front::,
1.0::cute, bright colors, pastel colors, no text::
</style>

-3::artist collaboration::, -2::realistic::, -2::character_doll::
```

**表情包场景补词**（需要哪句加哪句，不属画风）：
```text
speech bubble, speech bubble text:"…", text:"…", holding a sign, white background, wariza, paw_pose, :3, ><, squinting, sweatdrop, blush stickers, chibi only
```

## 五、一句话回答

**没有现成的「表情包画风串」**；法典里「表情包」是场景类，Q 版画风串只有 Q版画风1（NAI3 老配方，且 3 个画师名查不到）和 W.O.F 的几条 chibi 配方（NAI5，其中 048/122 可用性较好）。要稳定的表情包风格，建议用「W.O.F chibi 配方 + 表情包场景补词」拼，而不是等现成的。
