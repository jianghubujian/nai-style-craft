# nai-style-craft · NAI 画风串工坊

给 NovelAI V5 用的画风串实战技能：**四层速查（画法/光影/质感/质量）→ 写成品画师串 → 分层写光影 → /试绘 十组抽卡 → 定稿入库**。

**一个文件夹装齐全部东西**：`SKILL.md`（方法 + 流程）、`references/`（十二篇细节文档）、`codex/`（内置法典库：画师词典、实测画师串、社区提示词、构图鉴 + 查询脚本）、以及 `install.ps1` / `install.sh`（一键安装）。不需要再单独下载 `nai-codex`。

## 安装（一步）

把整个 `nai-style-craft` 文件夹拿到手（下载 zip 或 `git clone`），然后：

**Windows**：双击 `install.cmd`，或：

```powershell
.\install.ps1
```

**macOS / Linux / Git Bash**：

```bash
./install.sh
```

两者默认装到 `~/.dsh/skills/nai-style-craft/`（DSH / 类 Claude Code 的技能目录），装完会自检 `SKILL.md`、`codex/` 和查询脚本是否齐、打好文件数。要装到别的目录：`install.ps1 -Dest <目录>` / `./install.sh <目录>`。

**不想用脚本**也很简单——整个文件夹复制过去就行：

```text
~/.dsh/skills/
  └─ nai-style-craft/
       ├─ SKILL.md          ← 主入口
       ├─ references/       ← 12 篇细读文档
       ├─ codex/            ← 法典库（数据 + query.mjs）
       └─ install.ps1 / install.sh
```

确认 `~/.dsh/skills/nai-style-craft/SKILL.md` 存在，重开一个会话即可。

> 以前装过独立的 `nai-codex`？它已经被内置进 `codex/`，旧的可以删：`install.ps1 -CleanOldCodex` 或 `CLEAN_OLD_CODEX=1 ./install.sh`。

## 装完验证

```bash
cd ~/.dsh/skills/nai-style-craft
node codex/scripts/query.mjs style freng          # 画师子风格 + 实测权重
node codex/scripts/check-string.mjs "1.15::artist:ningen mame::, -3::artist collaboration::"
```

`codex/scripts/` 按自身位置找 `codex/data/`，整个文件夹搬到哪都能跑。

## 这是什么

拿到一张喜欢的图，普通做法是「照着写几个 tag 试试」。这套流程把画风拆成 **画法 / 光影 / 质感 / 质量四层**，快照走四层，高精度复刻时再展开成 16 维取证（`references/05`），用对照实验把它定下来。

核心约定：**画风串只写画风**。人物、服装、姿势、场景、镜头全部剃掉，另写在正文/角色栏里——这样一串能换任何主体复现。

## 方法

### 快速档（日常）

按四层拆：画法层（线条粗细/软硬、上色、笔触）→ 光影层（光源方向、光比、色温、光斑）→ 质感层（皮肤哑光/油亮、头发透光、布料）→ 质量层（精细度、年份）。先出 1 条主方案 + 2–3 个替换方向，固定种子单一变量。

### 高精度档（参考 `references/05-multidim-style-reverse.md`）

**三尺度观察**：缩略 5% / 眯眼看明暗骨架 → 100% 裁切看线稿、阴影、材质 → 300–400% 像素看线宽、线色、笔触、颗粒

**16 维取证**（每维写证据 + 0–3 分 + 候选 tag）：

| 组 | 维 |
|---|---|
| 画法骨架 | D1 媒介与时代 · D2 线稿语言 · D3 上色结构 · D4 笔触肌理 · D5 边缘语言 · D6 形状与比例 |
| 光色系统 | D7 色彩签名 · D8 明度结构 · D9 光影设计 · D10 材质与透射 |
| 画面组织 | D11 细节密度 · D12 构图与镜头 · D13 完成度与精度 |
| 身份签名 | D14 画师签名 / 流派原型 |
| 元维 | M1 内容库存（进正文） · M2 生成参数 |

**六个硬门槛**：D1 / D2 / D3 / D7 / D9 / D14 ≥2 才许进精修。光影 D9 另拆 8 组件（光源类型 / 方向 / 硬度光比 / 色温色比 / 轮廓光 / 体积介质 / 受光材质 / 光效后期），门槛 ≥2.5。

**三轮闭环**：Stage 1 抽卡 10 组（每组成品 5–8 位画师串，直接供挑选）→ Stage 2 消融 6–8 版 → Stage 3 精修 2–4 版/轮（只修最低分 1–2 维）→ Stage 4 迁移测试 2 版。

**可算的总分**：单维 0–3 分，硬门槛维权重 1.5、其余 1.0，总相似度 = Σ(w×s) / Σ(w×3)。

## 怎么用

把参考图丢给助手，说 `/试绘`；或者直接问：

- 「帮我写一条画风串：冷灰半厚涂」
- 「这条串为什么出噪点？」
- 「我想复刻这张图的打光」

## 文件

| 文件 | 内容 |
|---|---|
| `SKILL.md` | 主流程：四层速查（+可选 6 门槛）、画风串写法、负权重与 UC 区分、防噪声铁律、光影配方、构图骨架、/试绘 十组成品画师串抽卡（+可选精修闭环）、自检清单、内置法典库接法 |
| `references/01-string-construction.md` | 画风串构造详解 + 常见跑偏与修法 |
| `references/02-trial-workflow.md` | `/试绘` 十组成品画师串抽卡流程 + 实测记录（= v2 的 Stage 1） |
| `references/03-lighting-and-lora.md` | 五套光影配方 + 从 LoRA 提炼光影 |
| `references/04-composition.md` | 构图骨架速查 |
| `references/05-multidim-style-reverse.md` | 16 维风格反推 v2：三尺度观察 → 取证 → 锚定 → 构建 → 三轮闭环 → Style DNA 卡片 |
| `references/06-light-and-fusion.md` | 光影专题：D9 的 8 组件取证 × 三层融合（环境光/主光/受光）+ 四步对照 + 6 套配方 |
| `references/07-community-pack-4096.md` | nai5_community_pack 4096 条实测：区块顺序、权重数值、光影六组搭配、构图词表、行内负权重、负向骨架、参数 |
| `references/08-raven-composition.md` | 渡鸦构图鉴 7887 条：视角构图 / 物体互动 / 色彩光影 / 姿势 / 手势 / 多人互动，附「构图串」拼法 |
| `references/09-composition-style-templates.md` | 构图风格 64 条场景模板（凉夏之夜）：景别 1.2–1.3 / 光 1.5 / 背景 1.2–1.4 的权重分档 + 8 类场景范例 + 模板公式 |
| `references/10-jiegou-yuandian.md` | 解构原典 274 条（NAI3 时代法术总集）：分卷语法演化、3 条构图经验、6 条可复用成品片段、旧写法避坑 |
| `references/11-style-groups-1659.md` | 画风组词典 1659 条复合画师串（W.O.F / NAI5F / 混合画师串 / 浅熠）：四套组串模板、权重分布、用途分组、裸名权重可用的证据 |
| `references/12-chibi-sticker-pack.md` | 表情包 / Q 版画风串速查：法典「表情包/搞怪」25 条 + W.O.F 的画师名核对 + 拼法 |
| `codex/CODEX.md` | 内置法典库入口：检索命令 + 核心规律 + 与画风工坊接法 |
| `codex/README.md` | 法典库说明与数据口径 |
| `codex/data/` | 10 个语料库 JSON（约 15 MB）：画师词典 / 子风格 / 实测串 / 所长法典 / 社区包 / 构图鉴 / 画风组 / 解构原典 |
| `codex/scripts/query.mjs` | 检索脚本：style / stylegroup / tag / codex / pack / strings / groups |
| `codex/scripts/check-string.mjs` + `artist_names_n5.txt` | 查名体检（14708 个 n5 名字） |
| `codex/references/` | 四篇长文：子风格词典 / 衡鲍手册 / 课件词表 / 渡鸦构图鉴 |
| `install.ps1` / `install.cmd` | Windows 一键安装 |
| `install.sh` | macOS / Linux / Git Bash 一键安装 |

## 内置法典库 `codex/`

事实、词表与语料都在 `codex/` 里（画师词典 14685 / 40 子风格 / 1564 实测串 / 所长 N5 法典 433 条 / 社区 4096 条 / 渡鸦 7887 条 / 衡鲍手册 / 课件），带 `query.mjs` 检索——**装这一个文件夹就全有了**：

```bash
node codex/scripts/query.mjs stylegroup 冷灰半厚涂   # 某子风格的实测画师池
node codex/scripts/query.mjs style freng             # 画师归属与实测权重
node codex/scripts/query.mjs tag dutch_angle         # 构图/光影/姿势/表情 tag
node codex/scripts/query.mjs codex 画风               # 法典完整提示词
node codex/scripts/query.mjs pack 多人互动            # 社区图包完整提示词
node codex/scripts/check-string.mjs "<串>"           # 查名体检（14708 个 n5 名字）
```

以上命令在技能根目录（`~/.dsh/skills/nai-style-craft/`）下执行。原 `nai-codex` 仓库：<https://github.com/jianghubujian/nai-codex>（已被内置，无需单独安装）。

## 几条必记

1. 画风串里不出现角色 / 服装 / 场景词——那些另放。
2. 带数字的画师名，权重闭合前留一个空格：`0.7::artist:pigeon666 ::`。
3. 画风块放最前，构图句压短；负向与正向成对。
4. 光影是第二重要维度：先定光源有出处、暗部有环境色、受光有衰减、光比跟情绪走。
5. 社区 4096 条实测：画师中位 6 位 / 权重中位 0.7；构图词放最后；行内负权重是主流；year 写两年；角色栏不放质量词。

## 定稿串示例（节选）

- **晴空粉彩逆光**：`sushispin + miv4t + konya karasue + rella + ciloranko`
- **冷灰半厚涂**：`ebora + wanke + ciloranko + xipa + freng + toi8`
- **暖阳柔线薄涂**：`yutokamizu + tsunako + kokosando + deyui + fymrie`
- **写实哑光皮肤**：`nixeu + jiaopiupiu + kurono mitsuki + akita hika + yunsang`
- **烟花夜色**：`ohisashiburi`（1.2）+ 暗夜柔光细线段
- **绿发龙角抱云朵**：`sushispin`（1.2）+ `ciloranko`（0.5），细线柔光粉彩（用户拍板第 20 版）

完整串见 `SKILL.md`。

## 数据来源

- naitag 画师词典（14685 位画师 / 10 父类 40 子风格 / 1564 条实测画师串）
- 所长 N5 常规法典 433 条、解构原典 274 条、衡鲍 Tag 手册 332 行、构图/画风课件
- nai5_community_pack 4096 条提示词（4083 带负向）

## 许可

MIT，见 `LICENSE`。
