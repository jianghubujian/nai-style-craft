# 渡鸦的构图鉴 · 构图串词典（7887 条）

来源：`https://naitag.com/?c=raven_composition`（naitag 资产 `raven_composition.json`，作者 渡鸦，版本 2026.11.26）
本地：`E:\DSH-Workspace\research\naitag\learn-20261226\raven_composition.json`
分析输出：`raven_composition_analysis.txt`、`raven_focus_full.txt`

**它是什么**：一份**按图索词的构图/互动/光色词典**——7887 条，每条 = 一张例图 + 1–2 个 tag + 一句中文释义。
不是成品 prompt，是「构图串的零件库」。

## 一、数据形态（先看规矩）

| 项 | 数值 |
|---|---|
| 条目 | 7887（全部带图） |
| 顶层分类 | 40 个 |
| 每条 tag 数 | 平均 1.64（大部分只 1 个 tag） |
| 下划线写法 | 6546 条（83%） |
| 空格写法 | 501 条（6%） |
| 多 tag 条目 | 373 条（5%） |
| 评级 | 全部 safe |

**tag 写法**：以 `underscore` 为主（`dutch_angle`、`holding_book`、`pov_hands`），少量用空格。NAI 两种都吃，但统一用下划线更贴近词典原形。

## 二、顶层 40 类（按条目数）

角色图鉴 3294（最大，角色服装/发型）· 背景 336 · 裙子 224 · 身份设定 204 · **物体互动 196** · 面部表情 186 · 发饰 174 · 头饰 160 · 袜子 147 · 套装 142 · 裤子 141 · **画风 139** · **手势 138** · 发型 134 · **多人互动 125** · **色彩光影 123** · 鞋子 121 · 面部配饰 118 · 日常行为 117 · **腿部姿势与移动 116** · 传统服饰 111 · 身体配饰 108 · 秋季穿搭 100 · 颈部配饰 99 · 衬衫 97 · 手部配饰 96 · 上衣 96 · 泳装 88 · **视角构图 86** · **手臂姿势 78** · 礼服 70 · 耳饰 69 · 二创属性 67 · 秋季课堂 63 · 武器 62 · 眼睛 61 · 身体部位 61 · 二次元属性 59 · **姿势-基础姿势 55** · 招牌梗 26

**和「构图 / 互动 / 光色」直接相关的五块**：视角构图 86 + 姿势-基础姿势 55 + 手臂姿势 78 + 腿部姿势与移动 116 + 手势 138 + 多人互动 125 + 物体互动 196 + 色彩光影 123 = **817 条**。这是这次重点学的部分。

## 三、视角构图（86 条）

### 镜头视角（32）

| 中文 | tag | 中文 | tag |
|---|---|---|---|
| 荷兰角 / 倾斜 | `dutch_angle` | 俯视 | `from_above` |
| 仰视 | `from_below` | 背面 | `from_behind` |
| 侧面 | `from_side` | 正面直拍 | `straight-on` |
| 横躺构图 | `sideways` | 颠倒倒立 | `upside-down` |
| 侧脸 | `profile` | 多人侧脸 | `group_profile` |
| 第一人称 | `pov` | 女性视角 | `female_pov` |
| POV 双手 | `pov_hands` | POV 腿部 | `pov_legs` |
| POV 胯下 | `pov_crotch` | POV 胸口 | `pov_breasts` |
| POV 影子 | `pov_shadow` | 穿衣影子梗 | `dressed_shadow_(meme)` |
| 眼镜视角 | `eyewear_view` | 猫眼小孔 | `pov_peephole` |
| 隔床视角 | `pov_across_bed` | 隔桌视角 | `pov_across_table` |
| 约会视角 | `pov_dating` | 门口视角 | `pov_doorway` |
| 腿间视角 | `view_between_legs` | 牵绳视角 | `viewer_on_leash` |
| 半水下镜头 | `partially_underwater_shot` | 对镜自拍 | `mirror_selfie` |
| 从内往外拍 | `from_inside` | 从外往内拍 | `from_outside` |
| 望向里面 | `looking_inside` | 望向外面 | `looking_outside` |

**POV 写法要点**：`pov` 本身只定视角，要配 `pov_hands` / `pov_legs` / `pov_crotch` / `pov_breasts` / `pov_shadow` 中的一个告诉模型「观察者的身体哪部分入镜」。`pov_peephole` 是猫眼、`pov_across_bed` 是隔着床。

### 画面大小（20）

`portrait`（胸像）/ `upper_body` / `cowboy_shot`（七分身）/ `full_body` / `wide_shot` / `very_wide_shot` / `lower_body` / `close-up` / `feet_out_of_frame` / `head_out_of_frame` / `eyes_out_of_frame` / `foot_out_of_frame` / `knees_out_of_frame` / `cropped_legs` / `cropped_torso` / `cropped_arms` / `cropped_shoulders` / `cropped_head` / `cut-in`（插入特写）/ `split_crop`（分割裁切）

**「出画」类**是构图裁切的关键：`feet_out_of_frame`（脚出画但基本全身）、`head_out_of_frame`（只拍颈部以下）、`knees_out_of_frame`（大腿中部裁掉）、`cropped_*`（某部位没画完）。比只写 `close-up` 精确得多。

### 透视深度（11）

`perspective` / `foreshortening` / `fisheye` / `vanishing_point` / `forced_perspective` / `atmospheric_perspective` / `variations`（同一角色不同版本并排）/ `depth_of_field` / `bokeh` / `blurry_foreground` / `blurry_background`

### 布局风格（23）

`lineup`（横排列队）/ `column_lineup`（竖列）/ `circle_formation`（围圈）/ `side-by-side` / `opposing_sides`（对立两侧）/ `symmetry` / `rotational_symmetry` / `polar_opposites`（极端对比）/ `negative_space` / `split_screen` / `split_theme` / `before_and_after` / `comparison` / `age_comparison` / `size_comparison` / `height_chart` / `reference_sheet` / `bust_chart` / `multiple_views` / `group_picture` / `everyone` / `absolutely_everyone` / `tachi-e`（立绘）

**多人构图就靠这一组**：`lineup`（横排）、`side-by-side`（并排）、`opposing_sides`（两侧对立）、`symmetry`（镜像对称）、`circle_formation`（围圈）、`group_picture`（合影）、`comparison`（并排对比）、`size_comparison`（体型对比）、`height_chart`（身高表）。

## 四、物体互动（196 条）

8 个子类，核心是 **`holding_<物体>`** 的命名法：

| 子类 | 条数 | 代表 tag |
|---|---:|---|
| 通用持物 / 拿取 | 12 | `holding`, `two-handed`, `between_fingers`, `grabbing`, `carrying`, `carrying_over_shoulder`, `carrying_under_arm`, `reaching_for`, `picking_up`, `putting_down`, `passing`, `offering` |
| 书写 / 纸张 / 电子设备 | 33 | `holding_book`, `holding_letter`, `holding_scroll`, `holding_map`, `holding_photo`, `holding_card`, `holding_pen`, `holding_pencil`, `holding_phone`, `holding_tablet_pc`, `holding_laptop`, `holding_controller`, `holding_camera`, `holding_microphone`, `holding_flashlight` |
| 饮食 / 餐具 / 容器 | 26 | `holding_food`, `holding_drink`, `holding_cup`, `holding_bottle`, `holding_bowl`, `holding_plate`, `holding_chopsticks`, `holding_fork`, `holding_spoon`, `holding_ice_cream_cone`, `holding_bento`, `holding_teapot`, `holding_frying_pan`, `holding_spatula` |
| 日用品 / 衣物 / 装饰 | 35 | `holding_bag`, `holding_basket`, `holding_box`, `holding_broom`, `holding_comb`, `holding_towel`, `holding_pillow`, `holding_umbrella`, `holding_fan`, `holding_mask`, `holding_mirror`, `holding_key`, `holding_wallet`, `holding_money`, `holding_gift`, `holding_balloon`, `holding_flower`, `holding_bouquet`, `holding_ribbon`, `holding_jewelry`, `holding_unworn_clothes`, `holding_headphones` |
| 工具 / 运动 / 户外 | 29 | `holding_hammer`, `holding_screwdriver`, `holding_wrench`, `holding_scissors`, `holding_needle`, `holding_shovel`, `holding_axe`, `holding_chainsaw`, `holding_mop`, `holding_watering_can`, `holding_fishing_rod`, `holding_rope`, `holding_leash`, `holding_oar`, `holding_racket`, `holding_baseball_bat`, `holding_skateboard`, `holding_surfboard`, `holding_dumbbell` |
| 武器 / 战斗持物 | 21 | `holding_weapon`, `holding_sword`, `holding_knife`, `holding_bow_(weapon)`, `holding_arrow`, `holding_shield`, `holding_staff`, `holding_wand`, `holding_spear`, `holding_gun`, `holding_rifle`, `holding_pistol`, `holding_whip`, `dual_wielding`, `wielding`, `brandishing`, `aiming`, `drawing_weapon`, `sheathing`, `unsheathing` |
| 生物 / 玩具 / 特殊物件 | 23 | `holding_animal`, `holding_creature`, `holding_doll`, `holding_stuffed_toy`, `holding_toy`, `holding_skull`, `holding_bone`, `holding_heart`, `holding_orb`, `holding_gem`, `holding_star`, `holding_candle`, `holding_lantern`, `holding_glowstick`, `holding_flag`, `holding_sign`, `holding_trophy`, `holding_crown`, `holding_scepter`, `holding_cross` |
| 操作 / 推动 / 投掷 | 17 | `throwing`, `catching`, `tossing`, `pulling`, `pushing`, `dragging`, `lifting`, `lowering`, `raising`, `closing`, `turning`, `pressing`, `poking`, `tapping`, `touching`, `squeezing`, `pinching` |

**怎么用**：`holding_*` 只说明「拿着什么」，**动作阶段与方向**要配上面 12+17 个动词（`reaching_for` / `passing` / `offering` / `picking_up` / `putting_down` / `lifting` / `pressing`）。想要「手与物体的接触」再加 `between_fingers` / `two-handed` / `grabbing`。

## 五、色彩光影（123 条）

12 个子类：

| 子类 | 条数 | 代表 tag |
|---|---:|---|
| 单色主题 | 12 | `pink_theme` `red_theme` `orange_theme` `brown_theme` `yellow_theme` `green_theme` `aqua_theme` `blue_theme` `purple_theme` `black_theme` `grey_theme` `white_theme` |
| 黑白与局部上色 | 9 | `monochrome` `greyscale` `lineart` `partially_colored` `greyscale_with_colored_background` `monochrome_background` `spot_color` `multiple_monochrome` `limited_palette` |
| 整体色调与配色 | 14 | `dark` `muted_colors` `pale_colors` `sepia` `pastel_colors` `high_contrast` `saturated` `colorful` `neon_palette` `saturated_background` `split_theme` `hue_shifting` `multiple_theme_colors` |
| 配色关系与颜色规则 | 12 | `cool_colors` `warm_colors` `analogous_colors` `complementary_colors` `color_guide` `color_drain` `color_connection` `color_coordination` `color-coded` `palette_swap` `color_switch` `rainbow_order` |
| 滤镜与色彩后期 | 8 | `gradient_filter` `inverted_colors` `vignetting` `double_exposure` `overexposure` `chromatic_aberration` `heavy_chromatic_aberration` `iridescent` |
| 上色与绘画技法 | 7 | `colored_lineart` `color_trace` `flat_color` `blending` `anime_coloring` `watercolor_effect` `ligne_claire` |
| 光照方向 | 4 | `backlighting` `overlighting` `sidelighting` `underlighting` |
| 光线形态与光学效果 | 15 | `bloom` `spotlight` `light_rays` `sunbeam` `dim_lighting` `moonlight` `sunlight` `crack_of_light` `dappled_sunlight` `caustics` `refraction` `chiaroscuro` `muzzle_flash` `subsurface_scattering` `ultraviolet_light` |
| 时段光线 | 9 | `morning` `dawn` `twilight` `sunrise` `day` `evening` `sunset` `dusk` `night` |
| 自然光源 | 8 | `sun` `moon` `fire` `embers` `lightning` `aurora` `star_(sky)` `starry_sky` |
| 人工光源 | 17 | `stage_lights` `ceiling_light` `chandelier` `lamppost` `candlelight` `glowstick` `torch` `flashlight` `lantern` `wooden_lantern` `lamp` `wall_lamp` `desk_lamp` `oil_lamp` `floor_lamp` `floodlights` `glowing_headgear` |
| 阴影与暗部 | 8 | `shade` `tree_shade` `shadow` `colored_shadow` `window_shadow` `darkness` `silhouette` `see-through_silhouette` |

**关键新词（之前没用过的）**：`hue_shifting`（明暗往色相偏移而不是只变亮暗）、`colored_shadow`（彩色阴影）、`window_shadow`（窗影）、`crack_of_light`（缝隙光）、`caustics`、`refraction`、`see-through_silhouette`、`ligne_claire`（干净线条平涂）、`color_trace`（线色融进色块）、`subsurface_scattering`、`overlighting`（顶光）、`underlighting`（底光）。

## 六、人物相关构图（重点学的另一块）

### 姿势-基础姿势（55 条）

- **基础体位（13）**：`standing` `sitting` `kneeling` `on_one_knee` `lying` `on_back` `on_side` `on_stomach` …
- **坐姿 / 蜷缩（10）**：`seiza` `wariza`（鸭子坐）`yokozuwari`（横坐）`indian_style`（盘腿）`lotus_position` `butterfly_sitting` `figure_four_sitting` `hugging_own_legs` …
- **全身姿态 / 支撑（18）**：`all_fours` `top-down_bottom-up` `prostration` `chest_stand` `cowering` `crucifixion` `faceplant` `fighting_stance` …
- **头部姿态（4）**：`head_down` `head_tilt` `head_back` `turning_head`
- **躯干 / 倾斜（10）**：`arched_back` `bent_back` `bent_over` `leaning` `leaning_back` `leaning_forward` `leaning_to_the_side` `slouching`

### 手臂姿势（78 条）

- **手臂整体位置（18）**：`arm_up` `arms_up` `hand_up` `hands_up` `arm_at_side` `arms_at_sides` `arm_behind_head` `arms_behind_head`
- **头脸 / 头发位置（14）**：`hand_to_head` `hand_in_own_hair` `hands_in_own_hair` `hand_on_own_head` `hands_on_own_head` `hand_on_own_face` `hands_on_own_face` `hand_on_own_cheek`
- **胸腹 / 腰胯位置（6）**：`hand_on_own_chest` `hands_on_own_chest` `hand_on_own_stomach` `hand_on_own_hip` `hands_on_own_hips`
- **自身手臂 / 口袋（9）**：`hand_on_own_arm` `hands_on_own_arms` `hand_on_own_elbow` `hand_on_own_wrist` `holding_own_wrist` `hands_in_opposite_sleeves` `hand_in_pocket` `hands_in_pocket`
- **腿部 / 坐姿手位（18）**：`hand_on_own_thigh` `hands_on_own_thighs` `hand_on_own_knee` `hands_on_own_knees` `hand_on_own_leg` `hands_on_own_leg` `hands_on_own_legs` `hand_on_own_ankle`
- **支撑 / 接触表面（13）**：`arm_rest` `arms_on_knees` `elbow_on_knee` `elbows_on_knees` `elbow_on_thigh` `elbows_on_thighs` `arm_on_knee` `arm_on_thigh`

### 腿部姿势与移动（116 条）

- **地面移动（14）**：`walking` `running` `marching` `hiking` `skipping` `stepping` `stomping` `crawling`
- **跳跃 / 落下（8）**：`jumping` `hopping` `pouncing` `landing` `dive` `diving` `falling` `fainting`
- **空中 / 漂浮（4）**：`floating` `flying` `flapping` `launching`
- **旋转 / 摆动 / 失衡（11）**：`rolling` `spinning` `swinging` `swaying` `bouncing` `flailing` `shaking` `trembling`
- **水中移动（8）**：`swimming` `freediving` `wading` `surfing` `splashing`
- **运动型移动（8）**：`skating` `figure_skating` `skiing` `rowing` `racing` `dancing` `pole_dancing`
- **踢击 / 战斗步法（8）**：`kicking` `flying_kick` `drop_kick` `kneeing` `kicking_viewer` `high_kick` `fighting_stance`
- **踩踏 / 脚部互动（5）**：`stomping_viewer` `stepping_on_viewer` `stepped_on` `standing_on_person` `standing_on_another's_head`
- **腿部整体位置（11）**：`legs_together` `legs_apart` `crossed_legs` `crossed_ankles` `legs_folded` `leg_up` `legs_up` `leg_lift`
- **膝盖位置 / 屈腿（5）**：`knee_up` `knees_up` `knees_to_chest` `knees_apart_feet_together` `knees_together_feet_apart`
- **跪姿 / 蹲姿 / 地面支撑（4）**：`kneeling` `one_knee` `squatting` `all_fours`
- **坐姿 / 盘腿（6）**：`seiza` `wariza` `yokozuwari` `indian_style` `butterfly_sitting` `hugging_own_legs`
- **腿部手扶 / 抓握（5）**：`holding_own_leg` `hand_on_own_leg` `hand_on_own_knee` `hands_on_own_knees` `hands_on_feet`
- **分腿 / 柔韧姿势（9）**：`spread_legs` `split` `sitting_split` `standing_split` `legs_over_head` `flexible` `upright_straddle` `stretching`
- **站姿 / 特殊腿姿（3）**：`watson_cross` `captain_morgan_pose` `pigeon-toed`
- **脚部 / 脚踝姿态（7）**：`tiptoes` `plantar_flexion` `dorsiflexion` `feet_up` `heels_up` `feet_up_heels_up` `toe-point`

### 手势（138 条）

根 71 条 + 6 个子类：
- **双手 / 组合（12）**：`air_quotes` `circle_hands` `clenched_hands` `cupping_hands` `double_finger_gun` `double_finger_heart` `double_thumbs_down` `double_thumbs_up`
- **单指 / 指向（11）**：`index_finger_raised` `middle_finger` `pinky_out` `thumbs_up` `thumbs_down` `pointing` `pointing_at_self` `pointing_at_viewer`
- **双指 / 三指（15）**：`crossed_fingers` `finger_gun` `finger_heart` `shaka_sign` `two-finger_salute` `v` `gyaru_v` `inward_v`
- **张手 / 掌部（11）**：`claw_pose` `facepalm` `open_hand` `reaching` `salute` `spread_fingers` `stop_(gesture)` `straight-arm_salute`
- **握拳 / 弯指（9）**：`clenched_hand` `curled_fingers` `dojikko_pose` `fig_sign` `fist_pump` `paw_pose` `power_fist` `raised_fist`
- **身体礼仪 / 其他（9）**：`bowing` `curtsey` `shrugging` `victory_pose` `no_(gesture)` `hat_tip` `stroking_own_chin` `carry_me`
- **根（71）**：`sword_fingers` `kuji-in` `finger_gun_to_own_head` `finger_counting` `ok_sign_over_eye` `middle_w` `finger_to_mouth` `pinky_to_mouth` …

**规律**：`v` 与 `victory_pose` 不同（前者是手势，后者是全身姿势）；`pointing_at_viewer` 是「指向观众」的袖珍版。

### 多人互动（125 条）

8 个子类：
- **站位 / 靠近 / 依靠（12）**：`side-by-side` `back-to-back` `face-to-face` `front-to-back` `behind_another` `leaning_on_person` `head_on_another's_shoulder` `head_on_another's_head`
- **牵手 / 手臂（21）**：`holding_hands` `interlocked_fingers` `handshake` `high_five` `fist_bump` `pinky_swear` `hand_on_another's_arm` `hands_on_another's_arm`
- **拥抱 / 贴靠（13）**：`hug` `mutual_hug` `hug_from_behind` `hug_from_side` `surprise_hug` `forced_hug` `rejected_hug` `imminent_hug`
- **头脸 / 身体触碰（27）**：`headpat` `guided_headpat` `patting` `cheek_pinching` `cheek_poking` `nose_poking` `hand_on_another's_head` `hands_on_another's_head`
- **背负 / 抱起 / 支撑（13）**：`carrying_person` `carrying_multiple_people` `princess_carry` `piggyback` `fireman's_carry` `shoulder_carry` `armpit_carry` `baby_carry`
- **坐卧 / 群体互动（11）**：`sitting_on_lap` `lap_pillow` `head_in_lap` `sleeping_together` `huddling` `group_hug` `group_hugging` `forming_a_circle`
- **亲昵 / 浪漫（14）**：`kiss` `kissing` `kiss_on_cheek` `cheek_kiss` `forehead_kiss` `hand_kiss` `indirect_kiss` `imminent_kiss`
- **嬉闹 / 对抗（14）**：`tickling` `noogie` `play_fighting` `arm_wrestling` `wrestling` `pillow_fight` `chasing` `pushing_away`

**关键**：多人互动的 tag 里带 `'` 的（`head_on_another's_shoulder`）要在 NAI 里照写，或者用中文/空格版；`mutual_` / `imminent_` / `forced_` / `rejected_` 这类前缀是**动作方向**，选对才不会画出反效果。

### 面部表情（186 条）

- **情绪 / 基础（57）**：`angry` `annoyed` `blush` `blush_stickers` `embarrassed` `full-face_blush` `nose_blush` `bored` …
- **笑容 / 得意（17）**：`smile` `light_smile` `grin` `evil_smile` `evil_grin` `crazy_smile` `forced_smile` `sad_smile`
- **眼部表情 / 眼型（28）**：`closed_eyes` `one_eye_closed` `blinking` `half-closed_eyes` `narrowed_eyes` `wide-eyed` `squinting` `rolling_eyes`
- **特殊瞳孔（14）**：`heart-shaped_pupils` `star-shaped_pupils` `cross-shaped_pupils` `x-shaped_pupils` `diamond-shaped_pupils` `flower-shaped_pupils` `butterfly-shaped_pupils` `fish-shaped_pupils`
- **眉眼 / 嘴部（29）**：`clenched_teeth` `open_mouth` `closed_mouth` `parted_lips` `pout` `puffy_cheeks` `raised_eyebrow` `raised_eyebrows`
- **颜文字 / 漫画（41）**：`;)` `:d` `;d` `xd` `d:` `:3` `;3` `x3`

## 七、怎么拼一条「构图串」

按「相机 → 景别 → 布局 → 姿势（基础/手臂/腿/手）→ 物体互动 → 多人互动 → 表情 → 光色」顺序组装；因社区实测「构图词放最后」，建议整段放提示词尾部：

```text
<相机> <景别> <布局>，
<基础姿势> + <手臂/手/腿各 1 个>，
<物体互动：holding_X + 动作动词>，
<多人互动：站位 + 接触动词>，
<表情 1–2 个>，
<色彩光影 2–4 个>
```

**示例（双人书桌场景）**：
```text
pov_across_table, upper_body, opposing_sides,
sitting, leaning_forward, hand_on_own_cheek,
holding_pen, writing, holding_notebook,
face-to-face, eye_contact,
light_smile, half-closed_eyes,
desk_lamp, warm_colors, depth_of_field, blurry_background
```

**示例（仰望俯拍）**：
```text
from_below, full_body, legs_apart, standing,
hand_on_own_hip, arm_up,
holding_balloon, holding_bouquet,
spread_fingers, open_mouth, wide-eyed,
sunbeam, backlighting, light_rays, pastel_colors
```

## 八、和之前学的东西怎么接

| 来源 | 管什么 | 怎么配合 |
|---|---|---|
| 16 维反推 v2 | 画风、光影、构图维度取证 | 构图串填 D12（构图与镜头）+ D9 光影的色光词 |
| 光影 8 组件 | 光影三层 | 本词典「色彩光影」123 条 = D9 的现成词库，`光照方向` 4 条补 L2、`光线形态` 15 条补 L6、`阴影暗部` 8 条补 L3/L5 |
| 社区 4096 条 | 区块顺序 | 构图词放最后（Q5 峰值），构图串正好填这个位置 |
| 画风串 | 只写画风（不含构图） | 构图串是独立的另一段，别混进 `<style>` |

**注意**：构图鉴里有一些词和画风词重叠（`flat_color`、`anime_coloring`、`colored_lineart`），这些仍归画风块，不放进构图串。

## 九、立即可用的 40 个新词（之前少用的）

**镜头类**：`straight-on` `sideways` `upside-down` `group_profile` `pov_hands` `pov_legs` `pov_shadow` `eyewear_view` `pov_peephole` `pov_across_table` `pov_doorway` `view_between_legs` `partially_underwater_shot` `mirror_selfie` `from_inside` `from_outside`
**景别类**：`feet_out_of_frame` `head_out_of_frame` `eyes_out_of_frame` `knees_out_of_frame` `cropped_legs` `cut-in`
**布局类**：`lineup` `opposing_sides` `symmetry` `rotational_symmetry` `polar_opposites` `circle_formation` `reference_sheet` `bust_chart` `tachi-e`
**光色类**：`hue_shifting` `colored_shadow` `window_shadow` `crack_of_light` `caustics` `refraction` `see-through_silhouette` `ligne_claire` `color_trace` `overlighting` `underlighting`
**动作类**：`carrying_over_shoulder` `carrying_under_arm` `passing` `offering` `wielding` `brandishing` `aiming` `drawing_weapon` `sheathing`
