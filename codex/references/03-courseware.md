# NAI 课件词表（构图视角 + 常见画风）

> 来源：某单机游戏爱好者《零基础二次元AI绘画教程》PPT —— `tutorials_composition.json`（27 页）与 `tutorials_style.json`（48 页）。
> 课件用的是 anima / SDXL 系模型，提示词要按 NAI5 语法改写（`::` 权重、空格分隔）后使用。

## 一、构图与视角（27 页）

### （封面/目录）
  - 注：二次元AI绘画 零基础教程 如何控制构图和视角 图片和教程制作 某单机游戏爱好者 全网同名，我bilibili 和pixiv都叫这个
  - 注：各类二次元特化模型 如SDXL ,光辉系模型（IL），anima,novelai等 （本期除结尾外，生成的图片均来自anima v1.0模型，未使用任何lora） 模型之间有差异，如果没跑出来 需要适当增加权重
  - 注：1.垂直方位视角 2.水平方位视角 3.镜头距离 4.特殊镜头视角
  - 注：将以上的常见提示词进行组合，达成特定的构图效果
  - 注：群号在我的蓝P主页有写
  - 注：本PPT由 某单机游戏爱好者 制作 如有问题，请打开https://www.pixiv.net/users/69762664，主页有QQ群号，可以进群咨询

### 1. 垂直方位视角
- 第4页：`from above`（俯视） `directly above`（正上方俯视） `bird's-eye view`（鸟瞰视角） `high angle`（高角度俯视）
  - 注：作用和from above 通常没太大区别
- 第5页：`directly above`
- 第6页：`from below`（仰视） `directly below`（正下方仰视） `low angle`（低角度仰视）
  - 注：作用和from below 通常没太大区别
- 第7页：`directly below`

### 2. 水平方位视角
- 第8页：`front view`（正面视角） `side view`
  - 注：写了side view 之后 有时会出现这样的身体转，但是头没转的情况 此时应该加上looking to the side 来避免这样的问题
- 第10页：`profile`（侧面特写） `from behind`（背面视角）
  - 注：角色的脸就不会背对着我们
  - 注：可以用from behind,looking back的组合，做出背身回看的效果

### 3. 镜头距离
  - 注：适合全身或者半身 1024×1024 适合半身，面部特写 1216×832 适合侧躺，双人上半身 画面的构图不同，应该对画布尺寸进行调整
  - 注：1216×832 错误的尺寸导致面部缺少细节 画面的构图不同，应该对画布尺寸进行调整
- 第14页：`close-up`（特写） `extreme close-up`（极度特写）
  - 注：close-up ＋特定部位 focus 的组合有很多，比如 mouth focus、hand focus 等。
- 第17页：`upper body`（上半身） `lower body`（下半身）
- 第18页：`full body`（全身）
- 第19页：`head only`（只生成头部） `cowboy shot`（七分身 / 牛仔镜头（卡在膝盖或大腿中部））
  - 注：七分身/牛仔镜头（卡在膝盖或大腿中部）
- 第20页：`wide shot`（广角/远景（人物占比较小，强调环境））

### 4. 特殊镜头视角
- 第21页：`dynamic angle`（动态视角） `dutch angle`（倾斜视角）
  - 注：效果很随机 倾斜视角
- 第22页：`foreshortening`（收缩透视） `fisheye`（鱼眼镜头）
- 第23页：`fisheye`（鱼眼镜头）

## 二、常见画风（48 页，10 章）

### （封面/目录）
  - 注：二次元AI绘画 零基础教程 画风的提示词 图片和教程制作 某单机游戏爱好者 全网同名，我bilibili 和pixiv都叫这个
  - 注：建议使用novelai 各类二次元特化模型 如SDXL ,光辉系模型（IL），anima等，不能完全复现，需要借助Lora 模型之间有差异，如果没跑出来 需要适当增加权重
  - 注：画风提示词 光线和色调 通用质量词 人物动作场景 .......
  - 注：1. 平涂 2. 厚涂/油画/水彩 3. 游戏画风 4. 动漫画风 5. 水墨 6. 铅笔和线稿风格 7. 3D，真实 8. 像素 9. 漫画 10. Q版人物
  - 注：群号在我的蓝P主页有写
  - 注：本PPT由 某单机游戏爱好者 制作 如有问题，请打开https://www.pixiv.net/users/69762664，主页有QQ群号，可以进群咨询

### 1. 平涂
- 第5页：`flat color`（色块平涂） `clear lines`（清晰的线条） `sharp outlines`（清晰的轮廓线） `artist:ixy`
  - 注：线稿清晰，色块分明 通用提示词
- 第6页：`lineart`（让线条更有张力） `thick lineart \thick lines`（更粗的线条） `thin lines`（细线条） `colored lineart`（或） `colorful lines`（彩色线条）
- 第7页：`artist:ganaishoten`
- 第8页：`ree_(re-19)` `sskitaco` `emesan_desu`

### 2. 厚涂/油画/水彩
- 第9页：`thick coating`（厚涂） `no lineart`（无线稿） `cinematic lighting`（电影级光影） `faux traditional media`（仿传统媒介）
  - 注：源自传统油画 弱化了线条的存在，色彩层次更丰富，质感更强 非常适合塑造皮肤，光影，布料 通用提示词 其他和光影有关的提示词....以后会专门开一期讲 模仿传统手绘质感
- 第11页：`no lineart`（去掉轮廓线）
  - 注：这样就能像这样 去除轮廓线
- 第12页：`96yottea` `wlop` `nyte tyde`
  - 注：厚涂风格更加依赖厚涂风格的画师串 例如 .......
- 第13页：`oil painting (style)`（油画风格） `brush strokes`（笔触） `palette knife`（调色刀） `canvas texture`（或） `traditional media`（传统媒介）
  - 注：油画风格 笔触 模拟用刮刀作画 模拟油画画布纹理
- 第14页：`vincent van gogh (style)`
  - 注：例如 可以模仿梵高的风格

### 2. 水彩
- 第15页：`watercolor painting`（水彩） `soft color`（柔和的色彩） `color trace`（色彩水渍）

### 3. 游戏画风
- 第16页：`official art`（官方艺术） `game cg`（游戏CG）
  - 注：写上作品的名字 但是有时要加上画师串 或者别的触发词，效果才更好
  - 注：如果你用的是本地模型，可以去LIBLIB或者C站下载星穹铁道画风的lora 这种lora很多，不一定非得是这一个，毕竟liblib要会员才能下载
  - 注：绝区零风格
  - 注：“法典”对此进行了改良 记得写上no halo 防止生成碧蓝档案 角色特有的光环
- 第21页：`artist:sushi yuusha toro` `artist:vanripper`
  - 注：这是blacksouls的画风

### 4. 动漫画风
- 第23页：`official art`（官方艺术） `anime illustration`（动画插画） `anime drawings`（动画作画）
  - 注：写上作品的名字 有时要加上 效果更好 吊带袜天使风格
- 第24页：`JOJO`（的奇妙冒险）
- 第25页：`chainsaw man` `kimetsu no yaiba` `sousou no frieren`
  - 注：电锯人 鬼灭之刃 葬送的芙莉莲 ....... 这些画风都能还原，篇幅原因 不过多展开 海绵宝宝的风格也能还原

### 5. 水墨
- 第27页：`ink wash painting`（水墨） `brush strokes`（笔触） `splashed ink`（泼墨） `negative space`（留白） `dry brush`（枯笔） `monochrome`（单色） `greyscale`（灰调）
  - 注：或chinese ink painting 水墨风格 如果你只想要黑白的画面 应当加入

### 6. 铅笔和线稿风格
- 第28页：`sketch`（线稿） `pencil sketch`（铅笔线稿） `rough sketch`（潦草的线稿） `crosshatching`（交叉排线） `lineart`（可以让线条更有张力）
  - 注：和水墨画一样 加入greyscale，monochrome 避免产生色彩
  - 注：潦草的线稿，传统媒介，单色，凌乱的笔触，交叉排线，纸张纹理，石墨，污迹/晕染
  - 注：钢笔风格

### 7. 3D和真实画风
- 第31页：`blender`（Blender 渲染） `blender (medium)`（Blender 媒介） `photo (medium)`（照片媒介） `photo background`（实拍背景） `nendoroid`（能生成粘土小人）
  - 注：能生成看起来很真实的背景
  - 注：可以在原有的二次元风格提示词的基础上， 适当的掺一些3D风格的提示词 达成特殊的效果

### 8. 像素风格
- 第37页：`pixel`
  - 注：尽可能避免使用画师串，除非这个画师本来就是画像素画的 生成出来的并非纯正的像素，分辨率仍然很高
- 第38页：`pc-98_(style)`（PC-98 风格）

### 9. 漫画风格
- 第41页：`4koma`（四格漫画） `speech bubble`（对话框） `2koma`（二格漫画）
  - 注：greyscale / monochrome 让画面变成黑白；speech bubble 建议和 no text 合用。想要漫画那样的多重视角，负面提示词里不要写 multiple views。
- 第42页：`sound effect`（音效文字）
  - 注：请不要在负面提示词处，写multiple views

### 10. Q版小人
  - 注：如果只想生成头部，写上head only 尽可能避免使用画师串，除非这个画师本来就是画Q版小人的
  - 注：柚子社Q版小人风格
