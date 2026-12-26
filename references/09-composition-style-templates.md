# 构图风格 · 场景模板 64 条（composition_style）

来源：`https://naitag.com/?c=composition_style`（naitag 资产 `composition_style.json`，作者 **凉夏之夜**，v2025.10.19，64 条）
本地：`E:\DSH-Workspace\research\naitag\learn-20261226\composition_style.json`
分析：`analyze_composition_style.mjs`、`composition_style_analysis.txt`、`composition_style_dump.txt`（64 条全文）

**和上一份「渡鸦构图鉴」的区别**：
- 渡鸦那 7887 条是**词库**（1–2 个 tag + 中文释义，按图索词）；
- 这份 64 条是**模板**（整段成品 prompt，带完整场景/光线/氛围）。

## 一、数据形态

| 项 | 数值 |
|---|---|
| 条目 | 64（全部横图 901×616 或竖图 616×901，一张一张按图配文） |
| 字符长度 | p25 459 / 中位 471 / p75 489 / 最长 553 |
| 加权条目 | 64/64（100%） |
| 加权块数 | 186 个，平均 2.91/条 |
| 权重取值 | 只有 4 档：**1.2（79）· 1.5（45）· 1.3（42）· 1.4（20）** |
| 权重和 / 条 | 中位 4.0（p25 3.9 / p75 4.0 / max 4.2）——非常稳 |
| 角色分栏 | 4 条用 `角色1:` / `角色2:`（全是双人场景） |
| 带氛围词 | 61/64（95%） |

**权重分档跟功能强相关**（实测）：
- **镜头/景别**块：多为 1.2–1.3（1.2:45 / 1.3:26 / 1.4:4 / 1.5:11——其中 1.5 那 11 个多是「光照+镜头」混写）
- **光照/氛围**块：主要 1.5（25）与 1.4（10）——**光比镜头权重大**
- **背景**块：多为 1.2（11）
- 其余（动作/服装）多为 1.2–1.3

## 二、模板结构（64 条全都是这个顺序）

```text
[场景/地点 无权重英文句], 
[景别+机位 权重 1.2–1.3],
[人物动作 + 表情 + 服装 无权重],
[光/氛围 权重 1.5],
[背景/环境/收尾 权重 1.2–1.4]
```

**四个特征**：
1. **开头先写地点**，不写 `1girl`: 用 "sitting in a small wooden boat on a calm canal" 这种自然语言整句开场（64 条里 63 条如此）。
2. **景别/机位单独给权重**（1.2–1.3），且写成短语：`medium shot, eye-level` / `close-up on her face` / `cowboy shot, three-quarter view` / `from a low angle`。
3. **光/氛围给最高权重 1.5**——这是最重要的发现：不是「画风词」也不是「画师」，而是**光**在这套模板里被当成最高优先级。
4. **背景/环境用 1.2–1.4 收尾**，句子里带「blurred / bokeh / visible in the background / in the distance」来说空间层次。
5. 自然语言整句，不用 tag 堆叠；每条都带 1–2 个氛围词（atmospheric, romantic, slice of life, cinematic）。

## 三、八类场景模板（各取 1 条原文）

### 1. 运河小船（水/花/倒影）
```text
sitting in a small wooden boat on a calm canal, 1.3::medium shot, eye-level::, trailing her fingertips in the water with a dreamy, serene smile, wearing a pretty pink dress, 1.5::the cherry blossom trees on both banks form a spectacular pink tunnel overhead, covering the sky::, 1.4::the water surface is covered with floating petals and perfectly reflects the pink blossoms, creating an overwhelmingly romantic and magical atmosphere::
```

### 2. 夜市/祭典（人群/灯笼/霓虹）
```text
in a bustling, narrow old street with stone stairs at night, reminiscent of Jiufen, Taiwan, 1.2::medium shot, from a slightly high angle::, holding a bowl of hot taro ball soup with a happy and curious expression, wearing a simple dress and a jacket, 1.5::the entire scene is illuminated by the iconic warm, red glow from hundreds of traditional paper lanterns hanging overhead::, 1.2::the background is a dense crowd of people and traditional teahouses, creating a lively, festive, and nostalgic atmosphere::
```

### 3. 咖啡馆/书店（窗光/静物）
```text
working as a clerk in a cozy bookstore, 1.3::close-up, from the side::, arranging books neatly on a wooden bookshelf with a gentle, kind smile, wearing a canvas apron over a long-sleeve dress, 1.5::warm afternoon sunlight slants through a large window, creating beautiful, visible light beams and highlighting floating dust particles::, 1.2::the background is filled with tall, blurry bookshelves, creating a scholarly and peaceful atmosphere, slice of life::
```

### 4. 自然/四季（日照/花海/落叶）
```text
standing in a vibrant maple forest in autumn, 1.2::medium shot, eye-level::, tilting her face up towards the sun with her eyes closed and a pure, happy smile, wearing a light dress and an open beige jacket, 1.5::sunlight filters through the fiery red maple leaves overhead, casting a beautiful, warm, dappled light across her face and clothes::, 1.3::the air is filled with slowly falling red leaves, the ground is covered in a thick carpet of leaves, rich autumn colors, peaceful and heartwarming atmosphere::
```

### 5. 夜晚/人造光（霓虹/台灯/灯笼）
```text
at an elegant outdoor film festival at night in autumn, 1.3::close-up on her face::, sitting in the audience and turning back with a gentle, dreamy smile, wearing a glamorous champagne-colored evening gown, 1.5::her face is softly illuminated by the cinematic light from the giant movie screen (off-screen), which reflects in her eyes::, 1.2::the visible beam of light from a projector cuts through the dark air behind her, romantic, magical atmosphere, bokeh background of other people::
```

### 6. 雨天/水汽（反射/倒影/雨幕）
```text
sitting alone in a bus shelter during a heavy summer thunderstorm, 1.2::medium shot, from within the shelter::, looking out at the rain with a calm and focused expression, her school bag beside her, wearing a short-sleeved school uniform, 1.5::a torrential downpour creates a curtain of rain just outside the shelter, blurring the street scene::, 1.3::reflections of streetlights and car headlights shimmer on the wet road, creating a strong contrast between the safe interior and the stormy exterior, atmospheric, cinematic::
```

### 7. 雪景/冬季（冷暖对比）
```text
inside a cozy wooden cabin at a mountain resort in Taiwan at night, 1.3::medium shot, eye-level::, curled up in a soft armchair wrapped in a wool blanket, cupping a warm mug with a comfortable expression, wearing a chunky turtleneck sweater, 1.5::the crackling fireplace is the only main light source, casting a warm, flickering glow on the entire scene::, 1.2::through the large window beside her, the moonlit, colorful autumn forest is visible, creating a strong contrast between the cold outside and the warmth inside, extremely cozy atmosphere::
```

### 8. 双人场景（角色分栏）
```text
2girls, sitting close together on a sofa, 1.3::close-up on their faces::, afternoon sunlight from a window, warm and soft atmosphere, tangled earphone cable, shallow depth of field, cozy living room background, intimate, heartwarming moment, 角色1: gently putting one of her earbuds into the other girl's ear, a gentle, smiling expression with eyes closed, 角色2: looking slightly surprised, blushing, wide-eyed, slightly parted lips,
```

## 四、怎么写自己的模板（按这 64 条总结的公式）

```text
<场景开场：in/at/on + 地点 + 时段>,
1.2–1.3::<景别>, <机位/角度>:: ,
<动作进行时 + 表情 + 服装，自然语言>,
1.5::<光的来源 + 光的色温 + 光的方向 + 光落在哪（脸/发梢/水面/衣料）>:: ,
1.2–1.4::<背景/环境 + 空间层次（blurred/bokeh/in the distance） + 氛围词>::,
```

**四条铁律**：
1. **光给最高权重（1.5）**：把「什么光、从哪来、什么色温、照在什么上」写进 1.5 块。
2. **景别单独加权（1.2–1.3）**，写法是 `medium shot, eye-level` / `close-up on her face`。
3. **结尾必须收**（1.2–1.4 的背景块 + 氛围词）；空着尾巴画面会散。
4. **自然语言整句**，别写成逗号 tag 串；主语用 her/her face。

## 五、和另两份「构图」资料怎么配合

| 资料 | 是什么 | 怎么用 |
|---|---|---|
| 渡鸦构图鉴 7887 条 | **词库**（`dutch_angle`、`holding_book`、`pov_hands`） | 拼构图串用，放提示词末尾；精确到「哪个手势、哪个景别、哪个布局」 |
| 本份 构图风格 64 条 | **完整模板**（场景+光+景别+氛围整段） | 照抄场景骨架；重点是「光 1.5 + 景别 1.3」的权重分档 |
| 社区 4096 条 | **区块顺序实测** | 画师 → 质量 → 画法 → 光影 → 构图（最后） |

**合成一套「构图串三段」**：
```text
<场景骨架：自然语言一句，含地点+时段>           # 本份模板
<景别/机位 1.2-1.3::…::, <光 1.5::…::>       # 本份模板权重法
<构图词典 tag：dutch_angle, cowboy_shot, holding_X …>   # 渡鸦构图鉴
```

## 六、三条值得记的写法

1. **光给 1.5、景别给 1.2–1.3** —— 这是 64 条里 100% 一致的规律，比我们之前「光影块 1.0–1.2」更敢给。
2. **「光落在哪」要具体**：`light reflects in her eyes` / `dappled light across her face and clothes` / `rim light on her hair and silhouette` / `the water surface perfectly reflects…` —— 不是泛泛的 `cinematic lighting`。
3. **景别写法带「主体归属」**：`close-up on her face` / `close-up on her face and the teacup` / `close-up on their faces` —— 比裸 `close-up` 更定得住构图。
