# 衡鲍 · NovelAI Tag 参考手册（9 表 332 行）

> 数据：`tutorials_hengbao_tag_manual.json`（作者 衡鲍，`衡鲍_NovelAI_Tag参考手册.xlsx`）。
> 这是「逐层写画风」的词库：介质感 → 光影结构 → 色彩签名 → 线稿决策 → 人物设定。
> 每个 tag 后面跟中文含义 + 识别/说明。词表里出现的权重写法是手册口径的旧式 `(artist:名字:1.0)`，NAI5 实写时换成 `1.0::artist:名字::`。

## 一、介质感（Rendering Medium）
场景说明：第一层：介质感 (Rendering Medium) — 告诉模型「这张图是用什么画的」

### 数字类

- `digital art` — 数字插画（通用）｜颜色平滑，无物理材质感｜绝大多数现代二次元｜可省略，为默认值
- `clean digital art` — 干净数字插画｜线条流畅，无杂质颗粒｜商业插画风格｜配合clean lineart使用
### 线稿/墨水类

- `ink` — 墨线风格｜线条有浓淡变化，末端有锋｜传统日本漫画｜配合monochrome或彩色均可
- `ink sketch` — 墨水素描｜有笔触感，线条不完全均匀｜速写/概念草稿感｜配合rough/sketch系tag
- `manga` — 漫画风格｜网点、对话框、黑白线稿｜少年/少女漫画｜通常搭配monochrome
- `crosshatching` — 交叉排线｜用平行/交叉线表现明暗｜西洋素描/铜版画感｜写实方向使用
- `brushwork` — 笔刷质感｜可见的笔刷方向和压感变化｜国风/书法感插画｜配合traditional media
- `calligraphy style` — 书法风格｜笔势流动感，线条极有韵律｜中国风/日本风｜配合ink
### 水彩/水墨类

- `watercolor` — 水彩｜颜色有晕染、水渍、纸张纹理｜清新插画/儿童绘本感｜配合color bleed/wet media
- `wet on wet` — 湿画法｜颜色互相渗透，边界模糊｜水彩中最湿润的效果｜配合watercolor
- `color bleed` — 颜色渗透｜颜色越出边界的效果｜手作/温暖氛围｜配合watercolor/ink
- `sumi-e` — 水墨画｜黑白墨色，留白大，笔墨简练｜东亚传统绘画感｜配合monochrome
- `ink wash` — 墨染｜墨色浓淡渐变，有水的流动感｜中国风/禅意｜配合traditional media
### 油画/厚涂类

- `oil painting` — 油画｜颜色厚重，笔触明显，色彩浓郁｜写实/古典画风｜配合impasto/painterly
- `impasto` — 厚涂油画｜颜料明显堆叠，3D质感强｜表现主义风格｜配合oil painting
- `painterly` — 绘画感（通用）｜明显笔触，不依赖线条｜广义厚涂/无线画风｜最常用的无线稿风格标记
- `acrylic paint` — 丙烯颜料｜颜色鲜艳且哑光，干燥感｜现代插画/街头艺术感｜配合bold colors
- `gouache` — 不透明水彩/蛋彩｜颜色平整不透明，有哑光感｜扁平插画/复古海报｜配合flat color/muted
### 铅笔/色铅笔类

- `pencil drawing` — 铅笔画｜灰色调，可见笔触方向，有纸张感｜素描/草稿感｜配合sketch/rough
- `colored pencil` — 彩色铅笔｜颜色略显干燥，有蜡质颗粒感｜温暖手作感｜配合grainy texture
- `charcoal drawing` — 木炭画｜深黑色，大面积暗部，有晕开感｜写实素描/戏剧性强｜配合high contrast
- `pastel` — 粉彩｜颜色柔和粉嫩，有粉末质感｜少女风/梦幻感｜配合soft colors/dreamy
### 印刷/复古类

- `risograph` — 孔版印刷｜颜色分层，有印刷偏移感，半色调｜独立出版/复古感｜配合limited palette
- `retro print` — 复古印刷｜颜色褪色，有年代感｜昭和/70年代感｜配合faded/muted
- `screen print` — 丝网印刷｜颜色平实，层次分明，有套版感｜波普艺术感｜配合flat color/bold
- `halftone` — 半色调网点｜用小圆点构成图像（漫画常见）｜漫画/波普风格｜配合manga/retro
### 3D/特殊类

- `3d render` — 3D渲染｜有景深、体积光、材质反射｜游戏CG/概念设计｜配合volumetric lighting
- `cel shading 3d` — 卡通3D渲染｜3D建模+动漫上色风格｜现代3D动画感｜配合cel shading
- `low poly` — 低多边形｜几何感强，三角面可见｜极简/游戏资源风格｜配合geometric
- `pixel art` — 像素画｜可见像素格子，复古游戏感｜8-bit/16-bit游戏风｜配合retro/game style
- `ukiyo-e` — 浮世绘｜日本传统木版画，平涂+线条+特定色系｜江户时代日本画风｜配合woodblock/traditional
- `concept art` — 概念设计图｜快速表达，有绘画感但偏设计｜游戏/电影概念设计｜配合painterly/rough

## 二、光影结构（Shading Architecture）
场景说明：第二层：光影结构 (Shading Architecture) — 控制「立体感是怎么来的」

### 阴影类型（最核心）

- `cel shading` — 赛璐璐上色｜硬边｜标准动漫｜阴影像被刀切出来
- `hard shadow` — 硬边阴影｜极硬｜动漫/漫画｜阴影边缘无过渡
- `soft shading` — 软边渐变阴影｜软边｜写实/厚涂｜阴影边缘有渐变
- `gradient shadow` — 渐变阴影｜极软｜CG/写实插画｜阴影完全靠渐变过渡
- `airbrush shading` — 气笔上色｜极软扩散｜梦幻/少女漫画｜阴影像被喷上去的
- `flat shading` — 扁平上色｜无阴影｜极简/扁平设计｜几乎没有立体感
- `form shading` — 随形阴影｜跟随轮廓｜写实｜阴影形状跟随身体弯曲
- `stylized shadow` — 风格化阴影｜几何形状｜概念/艺术风｜阴影是刻意的几何形
### 光源类型

- `front lighting` — 正面光｜—｜肖像/证件照感｜脸部均匀明亮
- `side lighting` — 侧面光｜—｜戏剧/立体感｜一侧亮一侧暗
- `backlighting` — 逆光｜—｜剪影/大气感｜轮廓发光，正面暗
- `rim lighting` — 边缘光｜—｜科幻/夜景｜轮廓有细光边
- `volumetric lighting` — 体积光/丁达尔光｜—｜大气/史诗感｜光束可见，像穿过雾
- `dappled light` — 斑驳光影｜—｜树荫/室外｜光斑散落在人物上
- `dramatic lighting` — 戏剧性光｜—｜高对比场景｜极强的明暗对比
- `ambient light` — 环境光｜—｜柔和场景｜无明显光源，均匀
- `neon lighting` — 霓虹灯光｜—｜赛博朋克｜多色彩有色光源
- `candlelight` — 烛光｜—｜温暖/古典感｜暖橙色点光源
### 阴影颜色偏向（签名色系）

- `cool shadows` — 冷色阴影｜—｜清爽/冷感｜阴影偏蓝或青
- `warm shadows` — 暖色阴影｜—｜温暖感｜阴影偏橙或棕
- `purple shadows` — 紫色阴影｜—｜幻想/女性向｜阴影偏紫
- `blue-tinted shadows` — 蓝调阴影｜—｜夜晚/冷峻｜阴影偏深蓝
- `magenta shadows` — 品红阴影｜—｜特定画师签名色｜阴影偏品红
- `green-tinted shadows` — 绿调阴影｜—｜自然/毒物主题｜阴影偏绿
- `colored shadow` — 有色阴影（通用）｜—｜任何有色光源场景｜阴影不是灰/黑色
### 高光类型

- `specular highlight` — 镜面高光｜—｜光滑表面｜小而亮的反光点
- `soft highlight` — 柔和高光｜—｜哑光表面｜大而漫散的亮区
- `rim highlight` — 轮廓高光｜—｜逆光效果｜边缘的一条细亮线
- `subsurface scattering` — 次表面散射｜—｜皮肤/玉/蜡｜光从内部透出的感觉
### 对比度控制

- `high contrast` — 高对比度｜—｜戏剧/强烈风格｜亮部极亮，暗部极暗
- `low contrast` — 低对比度｜—｜柔和/梦幻｜整体亮度差异小
- `deep shadows` — 深重阴影｜—｜暗调风格｜暗部占比大且深
- `light and airy` — 轻盈明亮｜—｜清新/白昼感｜整体高调，阴影少

## 三、色彩签名（Color Signature）
场景说明：第三层：色彩签名 (Color Signature) — 还原「颜色的偏移方向和整体气质」

### 问一：整体色温（暖/冷）

- `warm color palette` — 暖色调（通用）｜问一｜整体感觉有黄/橙/红成分｜vivid / golden hue
- `cool color palette` — 冷色调（通用）｜问一｜整体感觉有蓝/青/紫成分｜desaturated / teal tones
- `golden hue` — 金色色调｜问一｜整体偏琥珀/金黄｜warm highlights / sepia
- `amber tones` — 琥珀色调｜问一｜偏橙黄，像午后阳光｜warm color palette
- `teal tones` — 青蓝色调｜问一｜偏青绿蓝，冷静感｜cool color palette / desaturated
- `sepia` — 棕褐色调｜问一｜复古褪色的暖棕｜faded / analog / retro
- `monochrome` — 单色调｜问一｜只用黑白灰或单色渐变｜ink / manga
- `duotone` — 双色调｜问一｜只用两种颜色构成画面｜retro print / risograph
### 问二：饱和度（鲜艳/灰蒙）

- `vivid` — 鲜艳（通用）｜问二｜颜色「跳」出来，很抢眼｜saturated / rich colors
- `saturated` — 高饱和｜问二｜颜色浓郁，纯度高｜vivid / bold colors
- `rich colors` — 浓郁色彩｜问二｜颜色厚实有重量感｜oil painting / saturated
- `muted colors` — 低饱和/灰蒙｜问二｜颜色像被加了灰，不鲜艳｜desaturated / faded
- `desaturated` — 去饱和｜问二｜接近灰色，颜色很淡｜muted / washed out
- `faded` — 褪色感｜问二｜像放久了的照片｜analog / film grain / retro
- `washed out` — 洗白感｜问二｜整体偏白/过曝感｜faded / soft lighting
- `pastel colors` — 马卡龙色调｜问二｜颜色浅淡柔和，像粉笔｜soft / dreamy / cute
- `earthy tones` — 大地色系｜问二｜棕、绿、米等自然色｜painterly / nature themes
- `neon colors` — 荧光色｜问二｜极度鲜艳，有发光感｜cyberpunk / dark background
### 问三：签名色写法（颜色偏移）

- `warm highlights, cool shadows` — 暖高光冷阴影｜问三｜亮部偏黄，暗部偏蓝｜最常见色温对比写法
- `warm light, magenta shadows` — 暖光品红阴影｜问三｜阴影带品红/玫红｜特定画师签名风格
- `warm light, purple shadows` — 暖光紫色阴影｜问三｜阴影带紫调｜幻想/少女向常见
- `cool light, warm shadows` — 冷光暖阴影｜问三｜月光/夜晚场景｜夜景/逆光场景
- `chromatic aberration in shadows` — 阴影色差｜问三｜暗部有额外颜色信息｜画面有「染色感」时
- `pink color grading` — 粉色调色｜问三｜整体被粉调滤镜覆盖｜少女感/梦幻感
- `teal color grading` — 青色调色｜问三｜整体被青调滤镜覆盖｜赛博/冷峻感
- `orange and teal` — 橙青对比调色｜问三｜好莱坞大片式调色｜电影感/CG感
- `split toning` — 分离调色｜问三｜亮部/暗部各自不同颜色｜时尚摄影感
### 整体气质类（氛围tag）

- `dreamy` — 梦幻感｜—｜柔焦、色彩柔和、有光晕｜pastel / soft / glow
- `ethereal` — 空灵感｜—｜高亮调，颜色淡，有透明感｜white / light / airy
- `melancholic` — 忧郁感｜—｜低饱和，偏冷，光线暗｜desaturated / cool / low contrast
- `vibrant` — 活力感｜—｜高饱和，高对比，明亮｜vivid / high contrast
- `dark atmosphere` — 暗黑氛围｜—｜整体低调，暗部大｜deep shadows / low key
- `cinematic` — 电影感｜—｜宽幅比例，调色有质感｜film grain / color grading
- `retro` — 复古感｜—｜颜色褪色，有年代感｜faded / sepia / grain
- `gothic` — 哥特感｜—｜深色、紫/红/黑配色｜dark / dramatic / Victorian

## 四、线稿决策（Lineart Decision）
场景说明：第四层：线稿决策 (Lineart Decision) — 控制「两个物体之间的边界怎么处理」

### 问一：有没有独立线稿

- `lineart` — 有线稿（通用）｜问一｜有清晰的线条划出轮廓｜cel shading / anime
- `outlined` — 有轮廓线｜问一｜所有物体有清楚边框｜thick outlines / bold
- `no lineart` — 无线稿｜问一｜靠颜色对比区分边界｜painterly / no outline
- `no outline` — 无轮廓线｜问一｜完全无线条，颜色融合｜soft shading / painterly
- `color-defined edges` — 颜色定义边缘｜问一｜边界靠颜色过渡区分｜painterly / impressionist
### 问二：外轮廓vs内部线粗细

- `thick outlines` — 厚重轮廓线｜问二｜外边缘线明显粗且深｜bold lineart / anime
- `bold outline` — 粗轮廓（强调版）｜问二｜外轮廓极粗，视觉冲击强｜comic / western cartoon
- `heavy lineart` — 重线稿｜问二｜整体线条都粗而深｜manga / retro anime
- `thin lines` — 细线稿｜问二｜线条纤细，几乎可见边界｜delicate / shoujo
- `fine lines` — 精细线｜问二｜线条极细极均匀｜mechanical / technical
- `delicate lineart` — 精致线稿｜问二｜细腻，内外等粗｜shoujo manga / elegant
- `uniform line weight` — 等粗线稿｜问二｜内外线条粗细相同｜shounen style
- `variable line weight` — 粗细变化线｜问二｜线条有粗有细，有压感｜ink / traditional
### 问三：线条颜色

- `black lineart` — 黑色线稿｜问三｜纯黑色线条｜默认，不需要特别写
- `colored lineart` — 有色线稿｜问三｜线条带颜色（非纯黑）｜彩色线稿风格
- `color-matched lines` — 颜色匹配线｜问三｜线条颜色与区域颜色相近｜法式BD漫画风
- `multicolored lineart` — 多色线稿｜问三｜不同区域线条不同颜色｜特定画师风格
- `white outline` — 白色轮廓｜问三｜深色背景上用白线｜暗调风格/夜晚场景
- `glowing outline` — 发光轮廓｜问三｜线条有光晕效果｜幻想/魔法/赛博
### 问四：线条质感（硬/抖）

- `clean lines` — 干净线条｜问四｜流畅，无抖动，无杂线｜商业插画/标准动漫
- `smooth lines` — 顺滑线条｜问四｜极度流畅均匀｜CG/数字插画
- `tapered lines` — 末端收尖的线｜问四｜线条末端有收笔尖角｜很多日系画师特征
- `sketchy` — 草稿感线条｜问四｜有手绘抖动感，线条不精确｜概念草图/casual风
- `rough lines` — 粗糙线条｜问四｜线条有明显不规则感｜手作/raw风格
- `hand-drawn feel` — 手绘感｜问四｜有手的温度，不追求完美｜indie插画/zine风格
- `scratchy lines` — 划痕感线条｜问四｜线条有短促叠加感｜蚀刻版画/素描

## 五、通用人设tag
场景说明：第五层 · 第一控制层：通用英文描述tag — 描述「特征类别」，无法精确到具体画法

### 眼睛 · 大小与形状

- `large eyes` — 大眼睛｜眼睛｜眼睛占比大
- `small eyes` — 小眼睛｜眼睛｜眼睛偏小
- `narrow eyes` — 细长眼｜眼睛｜眼型横向拉长
- `wide eyes` — 圆眼睛｜眼睛｜眼型偏圆
- `upturned eyes` — 上挑眼｜眼睛｜眼尾向上
- `drooping eyes` — 下垂眼｜眼睛｜眼尾向下
- `half-closed eyes` — 半睁眼｜眼睛｜上眼睑遮住一半瞳孔
- `closed eyes` — 闭眼｜眼睛｜眼睛完全闭合
- `winking` — 眨眼/单眼｜眼睛｜单只眼闭合
### 眼睛 · 瞳孔与高光

- `detailed eyes` — 精细眼部｜眼睛｜瞳孔/虹膜有细节
- `sparkling eyes` — 闪亮眼睛｜眼睛｜眼中有多个高光点
- `empty eyes` — 空洞眼神｜眼睛｜无高光，无神
- `glowing eyes` — 发光眼睛｜眼睛｜眼睛本身发光
- `heterochromia` — 异色瞳｜眼睛｜左右眼颜色不同
### 鼻子

- `dot nose` — 点状鼻子｜鼻子｜只有一两个点表示鼻孔
- `button nose` — 小圆鼻｜鼻子｜小而圆的鼻子
- `no nose` — 无鼻子｜鼻子｜省略鼻子（极简风格）
- `realistic nose` — 写实鼻子｜鼻子｜有鼻梁、鼻翼等结构
- `upturned nose` — 朝天鼻｜鼻子｜鼻尖向上翘
### 嘴唇

- `small mouth` — 小嘴｜嘴｜嘴型偏小
- `thin lips` — 薄唇｜嘴｜嘴唇轮廓薄
- `full lips` — 丰唇｜嘴｜嘴唇饱满厚实
- `glossy lips` — 光泽唇｜嘴｜嘴唇有水光高光
- `parted lips` — 微张嘴｜嘴｜嘴唇微微分开
- `open mouth` — 张嘴｜嘴｜嘴明显张开
- `tongue out` — 伸出舌头｜嘴｜舌头伸出
### 脸型

- `round face` — 圆脸｜脸型｜脸型圆润，下巴钝
- `pointy chin` — 尖下巴｜脸型｜下巴尖锐
- `square jaw` — 方下巴｜脸型｜下巴/颌骨方正
- `soft features` — 柔和五官｜脸型｜整体轮廓圆润无棱角
- `sharp features` — 立体五官｜脸型｜颧骨/下巴有棱角感
- `baby face` — 娃娃脸｜脸型｜幼态，圆润，眼睛大
- `mature face` — 成熟脸｜脸型｜轮廓成熟，五官立体
### 发型（通用结构）

- `short hair` — 短发｜头发｜发长在肩上
- `medium hair` — 中发｜头发｜发长在肩附近
- `long hair` — 长发｜头发｜发长过肩
- `very long hair` — 超长发｜头发｜发长到腰或更下
- `twin tails` — 双马尾｜头发｜两侧各扎一束
- `ponytail` — 马尾｜头发｜后方扎成一束
- `braid` — 编发｜头发｜头发编织
- `bob cut` — 波波头｜头发｜下巴长度齐发
- `bangs` — 刘海｜头发｜额前有发
- `hair over one eye` — 遮眼发｜头发｜头发遮住一只眼睛
- `hair spread out` — 散开的头发｜头发｜头发向外铺开（躺姿）

## 五、日语形状tag 核心
场景说明：第五层 · 第二控制层：日语专用形状tag ★ 精确编码「具体画法」—— 这层是还原画师脸部特征的核心 为什么日语tag更精确？这些词在日本插画社区是统一的专业术语，模型从大量标注了这些tag的图中，学到了精确的形状编码——不只是「特征类别」，而是「具体的弯曲方式和比例」。

### 眼型 · 眼尾方向（最关键分类）

- `tareme` — 垂眼（たれ目）｜眼型｜眼尾向下倾斜，下眼睑有明显弧度｜比drooping eyes更精确定义了角度和弧线
- `tsurime` — 吊眼（つり目）｜眼型｜眼尾向上翘起，外眦上扬｜比upturned eyes更精确定义了上眦角度
- `tareme tsurime` — 内垂外吊混合｜眼型｜内眼角低、外眼角高，整体斜向上｜独特混合眼型，极具个性
- `jitome` — 凝视眼（じと目）｜眼型｜上眼睑极平，半闭，有压迫感的凝视｜区别于half-closed的「平直上眼睑」是关键
- `tare jitome` — 垂型凝视眼｜眼型｜jitome的眼型+眼尾向下｜结合tareme的柔和与jitome的冷漠
- `tsuri jitome` — 吊型凝视眼｜眼型｜jitome的眼型+眼尾向上｜结合tsurime的锐利与jitome的压迫感
### 眼型 · 眼皮与开合

- `half-closed eyes` — 半闭眼｜眼皮｜上眼睑遮住瞳孔约1/3-1/2｜通用词，但搭配tareme/tsurime可精确化
- `bedroom eyes` — 魅眼｜眼皮｜眼睑略垂，有情色感的半睁｜比half-closed更强调「性感感」
- `sleepy eyes` — 困倦眼｜眼皮｜眼皮沉重感，略不对称｜强调「困」的状态感
- `sharp eyes` — 锐眼｜眼皮｜眼睑拉紧，目光聚焦｜强调「紧绷」的眼部肌肉状态
- `innocent eyes` — 无辜眼｜眼皮｜眼睑放松，眼睛圆而大｜强调「防御全无」的感觉
- `sanpaku` — 三白眼｜眼皮｜虹膜偏上，下方露出眼白｜特定的眼球位置，非眼型
- `sanpaku (upper)` — 上三白眼｜眼皮｜虹膜偏下，上方露出眼白｜极少见，更强烈的异常感
### 瞳孔形状

- `slit pupils` — 竖状瞳孔｜瞳孔｜瞳孔为竖向椭圆或线｜比cat eyes更精确定义瞳孔形状
- `heart-shaped pupils` — 心形瞳孔｜瞳孔｜瞳孔呈爱心形状｜精确形状，通用描述不可替代
- `star-shaped pupils` — 星形瞳孔｜瞳孔｜瞳孔呈星星形状｜精确形状
- `cross-shaped pupils` — 十字瞳孔｜瞳孔｜瞳孔呈十字形｜精确形状
- `flower pupils` — 花形瞳孔｜瞳孔｜瞳孔呈花朵形状｜精确形状
- `spiral pupils` — 螺旋瞳孔｜瞳孔｜瞳孔呈漩涡形｜精确形状
- `ringed pupils` — 环状瞳孔｜瞳孔｜瞳孔有同心圆环状纹理｜强调虹膜的纹理，非瞳孔形状
- `no pupils` — 无瞳孔｜瞳孔｜只有颜色，无瞳孔形状｜极简眼部，高光为主
- `square pupils` — 方形瞳孔｜瞳孔｜瞳孔呈方形｜精确形状
- `heterochromia iridum` — 虹膜异色（完整术语）｜瞳孔｜左右眼虹膜颜色完全不同｜比heterochromia更专业
- `central heterochromia` — 中央异色｜瞳孔｜同一只眼，瞳孔周围有不同颜色环｜极精确的虹膜分色方式
### 眼部高光（直接影响「眼神」的感觉）

- `sparkling eyes` — 多点闪光眼｜高光｜眼中有多个不规则高光点｜通用词已有效，但强度不同
- `glittery eyes` — 闪亮眼（强化版）｜高光｜比sparkling更多、更密的高光｜强调「闪耀」程度更高
- `no highlight` — 无高光｜高光｜眼睛完全无反光点｜明确排除高光，非常精确
- `catchlight` — 单点高光｜高光｜只有一个圆形高光点｜写实眼睛的标准高光
- `reflected light in eyes` — 眼中有物体倒影｜高光｜瞳孔中可见特定场景/物体｜环境叙事技巧
- `starry eyes` — 星点眼｜高光｜眼中高光呈星形或散点如星空｜与sparkling的区别在于「形状」
- `watery eyes` — 水汪汪眼｜高光｜眼睛湿润感，高光大而柔软｜强调「湿润」质感
- `shiny eyes` — 亮眼｜高光｜整体光泽感强，虹膜有光｜通用高亮眼睛
### 眼距与眼部比例

- `wide-set eyes` — 宽眼距｜眼距｜两眼间距较宽｜通用词，精度足够
- `close-set eyes` — 窄眼距｜眼距｜两眼间距较窄｜通用词，精度足够
- `large irises` — 大虹膜｜比例｜虹膜相对眼白占比大｜控制「瞳孔大」的感觉
- `small irises` — 小虹膜｜比例｜虹膜相对眼白占比小｜会露出更多眼白
### 眉毛

- `thick eyebrows` — 粗眉｜眉毛｜眉毛粗而有存在感｜通用词
- `thin eyebrows` — 细眉｜眉毛｜眉毛极细｜通用词
- `raised eyebrow` — 挑眉｜眉毛｜单侧眉毛上扬｜通用词
- `furrowed brow` — 皱眉｜眉毛｜两眉之间皱起｜通用词
- `arched eyebrows` — 拱形眉｜眉毛｜眉弓弧度大｜通用词
- `flat eyebrows` — 平直眉｜眉毛｜眉毛几乎水平无弧度｜通用词，偏日式
- `angry eyebrows` — 生气眉｜眉毛｜眉毛内侧向上竖起｜通用词
### 发型 · 日语专有结构词

- `ahoge` — 呆毛（アホ毛）｜发型｜头顶有一根或几根独立竖起/弯曲的发丝｜精确描述单根翘发的存在
- `hime cut` — 姬切（姫カット）｜发型｜有整齐水平刘海+两侧垂直直发帘｜非常精确的三部分结构
- `twin drills` — 双钻卷（ツインドリル）｜发型｜两侧头发呈螺旋状钻形卷曲｜比curly hair精确描述卷的「形状」
- `odango` — 丸子头（お団子）｜发型｜头发盘成一个或两个圆形发髻｜描述发髻的圆球形状
- `double bun` — 双丸子头｜发型｜头顶两侧各一个圆形发髻｜odango的对称版本
- `wolf cut` — 狼尾剪｜发型｜分层剪发，后颈处有参差感｜通用词，精度足够
- `blunt bangs` — 齐刘海（ぱっつん）｜刘海｜刘海底部完全水平齐切｜精确描述刘海的「切法」
- `wispy bangs` — 碎刘海｜刘海｜刘海末端参差不齐，有碎发｜描述刘海的「松散感」
- `swept bangs` — 侧扫刘海｜刘海｜刘海整体向一侧倾斜｜描述刘海的「方向」
- `parted bangs` — 分缝刘海｜刘海｜刘海从中间分开｜描述分缝的存在
- `hair between eyes` — 发间遮挡｜刘海｜有头发垂落在两眼之间｜精确位置描述
- `hair over one eye` — 单眼遮发｜刘海｜头发遮住一只眼睛｜通用词，精度足够
- `curtained hair` — 帘式发型｜发型｜中分，头发从两侧向后垂落｜描述「帘」的形状
- `low twin tails` — 低双马尾｜发型｜双马尾位置在耳朵以下｜区别于普通高双马尾
- `high twin tails` — 高双马尾｜发型｜双马尾位置在头顶附近｜区别于低双马尾
- `side ponytail` — 侧马尾｜发型｜马尾在脑袋侧面｜通用词，精度足够
- `low ponytail` — 低马尾｜发型｜马尾在脑袋后方低处｜区别高低位置
- `braided ponytail` — 编发马尾｜发型｜马尾部分是编发｜组合发型描述
### 发丝质感

- `flowing hair` — 飘动的发丝｜发质｜头发有自然流动飘动感｜描述「运动感」
- `fluffy hair` — 蓬松发｜发质｜头发蓬松有体积感｜通用词，精度足够
- `messy hair` — 凌乱发｜发质｜发丝没有整齐排列，有杂乱感｜通用词
- `disheveled hair` — 凌乱（更强）｜发质｜比messy更凌乱，有「被搞乱」的感觉｜强度比messy高
- `glossy hair` — 光泽发｜发质｜头发有明显高光反射，光滑感｜通用词，精度足够
- `wavy hair` — 波浪发｜发质｜头发有波浪形弯曲｜通用词
- `curly hair` — 卷发｜发质｜头发有卷曲｜通用词，通常指大卷
- `straight hair` — 直发｜发质｜头发完全笔直｜通用词
- `spiky hair` — 尖刺发｜发质｜发尾向外尖刺｜通用词
### 特殊眼睛状态

- `crying` — 哭泣｜状态｜眼中有泪水或泪流｜通用词
- `teary eyes` — 含泪眼｜状态｜眼睛湿润但未流泪｜区别于crying
- `blushing` — 脸红｜状态｜脸颊有红晕｜通用词，影响脸部
- `sweat drop` — 冷汗｜状态｜头上有代表尴尬的汗珠｜漫画符号
- `blank stare` — 空洞凝视｜状态｜目光直视前方，无表情｜通用词
- `glaring` — 怒视｜状态｜眉头紧缩，瞪视｜通用词
- `smug` — 得意表情｜状态｜嘴角上扬，眼神有优越感｜通用词

## 五、特殊人物特征
场景说明：萌点 / 兽耳 / 特殊身体特征 — 角色个性化设定tag

### 萌点（Moe Points）

- `fangs` — 虎牙（单根）｜萌点｜上排一颗牙齿突出
- `yaeba` — 八重齿（双虎牙）｜萌点｜上排两侧各一颗突出，比fang更精确
- `vampire fangs` — 吸血鬼尖牙｜萌点｜两颗细长尖牙，比yaeba更尖更长
- `beauty mark` — 美人痣｜萌点｜脸部特定位置的黑痣
- `mole under eye` — 眼下痣｜萌点｜眼角下方的痣
- `freckles` — 雀斑｜萌点｜鼻梁两侧散布的小点
- `blush stickers` — 腮红贴纸｜萌点｜脸颊有装饰性圆形腮红（非真实红晕）
- `blush lines` — 脸部横线｜萌点｜脸颊有几条横线（漫画表现手法）
- `forehead mark` — 额记｜萌点｜额头有特定符号/图案
- `heterochromia` — 异色瞳｜萌点｜左右眼颜色不同
### 兽耳与尾巴

- `cat ears` — 猫耳｜兽耳｜头顶有猫的耳朵
- `dog ears` — 狗耳｜兽耳｜头顶有狗的耳朵（下垂或竖立）
- `fox ears` — 狐耳｜兽耳｜尖而偏长的狐狸耳
- `rabbit ears` — 兔耳｜兽耳｜长而细的兔子耳朵
- `wolf ears` — 狼耳｜兽耳｜比狗耳更尖更大
- `dragon horns` — 龙角｜角｜头部有龙的角
- `demon horns` — 恶魔角｜角｜两侧有弯曲角
- `oni horns` — 鬼角｜角｜日式恶鬼的短粗角
- `cat tail` — 猫尾｜尾巴｜细而有弯曲的猫尾
- `fox tail` — 狐尾｜尾巴｜蓬松的狐狸尾巴（可多条）
- `multiple tails` — 多尾｜尾巴｜有两条以上尾巴（通常3/9条）
- `dragon tail` — 龙尾｜尾巴｜有鳞片的长龙尾
- `wings` — 翅膀（通用）｜翅膀｜背后有翅膀
- `angel wings` — 天使翅膀｜翅膀｜白色羽毛翅膀
- `demon wings` — 恶魔翅膀｜翅膀｜蝙蝠状翅膀
- `dragon wings` — 龙翼｜翅膀｜膜翅，有骨骼结构
### 特殊身体/皮肤特征

- `pointed ears` — 尖耳朵｜耳朵｜耳尖较尖（精灵耳）
- `long ears` — 长耳朵｜耳朵｜耳朵异常细长
- `scales` — 鳞片｜皮肤｜皮肤上有鱼/龙鳞
- `markings` — 纹样｜皮肤｜皮肤上有图案纹路
- `tattoo` — 纹身｜皮肤｜皮肤有纹身图案
- `scar` — 疤痕｜皮肤｜有伤疤
- `pale skin` — 白皙皮肤｜肤色｜皮肤非常白
- `dark skin` — 深色皮肤｜肤色｜皮肤颜色深
- `tan skin` — 小麦肤色｜肤色｜晒黑的自然肤色
- `multicolored skin` — 多色皮肤｜肤色｜皮肤有多种颜色（幻想种族）
### 体型标签

- `petite` — 娇小｜体型｜整体偏小偏瘦
- `tall` — 高挑｜体型｜身材较高
- `athletic build` — 运动体型｜体型｜肌肉感明显但不夸张
- `slender` — 纤细｜体型｜四肢纤长，整体瘦长
- `curvy` — 曲线｜体型｜腰臀曲线明显
- `chibi` — Q版/小人｜体型｜头身比约1:2-1:3，极度Q版
- `deformed (chibi)` — 变形Q版｜体型｜正常比例转Q版的过渡风格
### 头饰与配件

- `hair ornament` — 发饰（通用）｜配件｜头发上有装饰物
- `hair ribbon` — 发带｜配件｜头发上绑着丝带
- `hair bow` — 蝴蝶结发夹｜配件｜头发上有蝴蝶结
- `hairpin` — 发夹｜配件｜小型固定发夹
- `hair flower` — 发花｜配件｜头发上有花朵装饰
- `hair clip` — 发卡｜配件｜各式发卡
- `headband` — 发箍｜配件｜绕头一圈的发箍
- `tiara` — 小皇冠｜配件｜额前的装饰性小冠
- `crown` — 皇冠｜配件｜完整皇冠
- `witch hat` — 女巫帽｜配件｜尖顶宽檐帽
- `beret` — 贝雷帽｜配件｜法式扁平帽
- `cat ear headband` — 猫耳发箍｜配件｜猫耳形状的发箍（非真实兽耳）
- `horns (accessory)` — 角形头饰（非真实角）｜配件｜角造型的装饰物

## 画师串策略（手册口径）
第三控制层：画师串使用策略 — 借风格、借脸型、叠加、排除的完整方法

### 单画师使用

- **完全采用某画师风格**｜写法 (artist:画师名:1.0)｜权重 0.8–1.2｜整体风格向该画师靠拢｜注意 超过1.4开始变形｜★★★★★
- **轻度借用，不想太明显**｜写法 (artist:画师名:0.5)｜权重 0.3–0.6｜只保留该画师最强的特征｜注意 通常是脸和色彩｜★★★★☆
- **只借脸型/人设特征**｜写法 (artist:画师名:0.4)｜权重 0.3–0.5｜脸部特征保留，色彩/风格影响弱｜注意 加上其他风格tag覆盖其余特征｜★★★★☆
- **只借色彩风格，不借线条**｜写法 (artist:画师名:0.5) + 明确线稿tag｜权重 0.4–0.6｜色彩偏移保留，线条被描述tag压住｜注意 线稿tag权重需≥1.0｜★★★☆☆
### 双画师叠加（分工合作）

- **A的色彩 + B的线条（分工）**｜写法 (artistA:0.8), (artistB:0.7)｜权重 各0.6–0.9｜模型在两个坐标点之间插值｜注意 两者特征互补时效果最好｜★★★★★
- **以A为主，B给少量感觉**｜写法 (artistA:1.1), (artistB:0.4)｜权重 主1.0–1.2/辅0.3–0.5｜B在0.5以下时效果像「染色」｜注意 B权重超0.6开始抢主导权｜★★★★☆
- **A脸型 + B整体风格**｜写法 (artistA:0.4), (artistB:0.9)｜权重 A低/B高｜B主导风格，A只贡献人设特征｜注意 A选脸最有辨识度的画师｜★★★★★
- **强制融合两种画风**｜写法 (artistA:0.9), (artistB:0.9)｜权重 两者相当｜模型自动找中间点，结果较随机｜注意 事先测试兼容性｜★★★☆☆
### 用角色名代替画师名控制脸型

- **借角色外观设定而非画法**｜写法 (character:角色名:0.5)｜权重 0.3–0.6｜提取角色外观共识，风格依赖其他tag｜注意 选知名度高的角色效果更稳定｜★★★★☆
- **角色名+画师名双重控制**｜写法 (character:角色名:0.5), (artist:画师名:0.7)｜权重 角色低/画师中｜外观从角色，画法从画师｜注意 两者需要风格兼容｜★★★★★
### 排除特定特征

- **排除画师标志性特征（如过大眼睛）**｜写法 正向写画师名 + (特征描述:1.3)压制｜权重 覆盖tag≥1.2｜高权重描述tag压制画师的默认倾向｜注意 需要测试合适的覆盖力度｜★★★☆☆
- **在negative中使用画师名**｜写法 negative里写 artist:画师名｜权重 —｜排除该画师的视觉特征｜注意 用于排除某种整体风格倾向｜★★★★☆
- **排除特定色彩倾向**｜写法 negative里写 warm color palette等｜权重 —｜明确告诉模型不要这个方向｜注意 比在positive里写反义词效果好｜★★★★☆
### 三画师叠加（进阶）

- **三者分工：色彩/线条/脸型**｜写法 (A:0.4)+(B:0.7)+(C:0.8)｜权重 总权重控制在2.0内｜三个维度各自贡献｜注意 A专门为脸，权重控低｜★★★★☆
- **风格渐变测试（找最佳比例）**｜写法 固定A:1.0，B从0.1每次加0.1测试｜权重 逐步调整｜找到两风格融合的甜蜜点｜注意 每次只改B，其他不动｜★★★★★
### 权重症状速查

- **权重过低（<0.3）**｜写法 (artist:X:0.2)｜权重 <0.3｜效果几乎不可见｜注意 低于0.3基本浪费｜—
- **权重正常（0.6–1.1）**｜写法 (artist:X:0.8)｜权重 0.6–1.1｜风格稳定体现，无变形｜注意 大多数场合的推荐范围｜—
- **权重偏高（1.2–1.4）**｜写法 (artist:X:1.3)｜权重 1.2–1.4｜特征更突出，开始有轻微变形｜注意 适合特别想强调某风格时｜—
- **权重过高（>1.5）**｜写法 (artist:X:1.6)｜权重 >1.5｜人物比例变形，出现奇怪癖好特征｜注意 通常不建议超过1.4｜—
- **叠加总权重过大（>2.5）**｜写法 多个画师权重之和>2.5｜权重 >2.5总和｜画面概念混乱，特征打架｜注意 单期画师串总权重建议≤2.0｜—

> 手册口径与社区实测有冲突（>1.4 变形 / 总权 ≤2.0 vs 社区主锚 1.5–2.0、权重和 p75 11）：实操按「单锚 1.0–1.5 + 辅料 0.4–0.8 + 总权 4–8」折中。
> 手册是权重口径的“保守派”，适合单图保稳；社区数据是“实测派”，适合追风格像度。