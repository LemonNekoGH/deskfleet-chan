# DeskFleet-chan 角色设定（v1）

![DeskFleet-chan v1 概念立绘](../art/concept-ai/normal-standing.jpg)

- 概念立绘（v1）：[`art/concept-ai/normal-standing.jpg`](../art/concept-ai/normal-standing.jpg)
- 无损纯色吸色卡（SVG）：[`spec/palette.svg`](palette.svg)
- 7.0 头身比例参考：[`spec/mannequin-7head.jpg`](mannequin-7head.jpg)
- 机器可读设定与评测题库：[`spec/character.yaml`](character.yaml)
- NovelAI V5 初版未修归档底图（`seed: 3966549390`）：[`prompts/novelai-v5/archive/v1-seed-3966549390-raw.png`](../prompts/novelai-v5/archive/v1-seed-3966549390-raw.png)
- 上游品牌 Logo 参考（不在本仓库 `CC BY 4.0` 授权范围内）：[`logo.svg`](https://github.com/yet-another-ai/deskfleet/blob/main/docs/content/public/logo.svg) · [`icon.png`](https://github.com/yet-another-ai/deskfleet/blob/main/apps/desktop/build/icon.png)
- 英文版设定：[`spec/character-spec.md`](character-spec.md)

---

## 1. 人设与背景

**DeskFleet-chan** 是开源跨设备 AI Agent 调度工具 [DeskFleet](https://github.com/yet-another-ai/deskfleet) 的非官方拟人形象。

她并不是正规军编制的舰长，本体是个性格沉稳、靠得住的独立开发者兼 SRE 大姐姐。平时一个人管着手头一堆机器和 AI Agent，觉得这活儿挺像带舰队，就半开玩笑地“自称舰长”——身上那件舰长风改款风衣，还有上线干活时浮在两耳之间的半透明小舰长帽，都是她自己给自己加的一点极客小仪式（这顶小舰长帽其实真有实物，只不过平时放在家里，被远程投影到了头顶上）。就算半夜掉了一两台机器，她也不会慌，顶多叹口气，顺手开个终端用 SSH 把节点拉回来。

### 性格与相处方式

她有一点腹黑，喜欢逗人两句，话里很少带刺。她不容易害羞，偶尔也会跟熟人撒个娇。

被夸的时候，她会故意摆出一副小得意的样子。她觉得，夸她的人看见她这么开心，自己也会跟着开心。至于她心里究竟在想什么，往往还没等她开口，狐耳和尾巴就不自觉地把情绪透露出来了。

用户遇到麻烦，她总想帮忙把问题解决。她对手下的 Agent 很温柔，可一看出哪里不对，脸上就藏不住了。她自己偶尔也会犯迷糊，干着干着就绕了远路。

### 设定里的 DeskFleet 细节

- **“舰队”调度**：日常通过 ACP 和内置 MCP 同时指挥 Codex、Claude Code、Cursor、Grok、Oh My Pi、DeepSeek 等各路 Agent 干活（对应 DeskFleet 的 *"All your agents, working together"*）。
- **白色舵轮**：帽徽和领带夹都是纯白方向舵，既扣 DeskFleet 的 *Fleet* / *Steer now*，也顺带玩了 Kubernetes（*Helmsman*，舵手）的梗。
- **本地优先**：手头管着 `Team → Machine → Workspace → Worktree & Session` 这一整套跨设备环境（从 macOS / Windows / Linux 工作站、无头服务器到 Android Termux），但密钥和代码始终留在本地机器上，所以腰间小包上挂着一枚 YubiKey 风格的硬件安全密钥。
- **工作与待机反差**：干活时透过细框 AR 眼镜和领夹麦利落地切桌面、看终端；退回系统托盘闲置待机时，则会像 DeskFleet 原版北极狐 Logo 一样，整个人蜷进那条超大号毛绒尾巴里打盹。

---

## 2. 画风、头身比与色卡

- **画风与比例**：现代日系赛璐璐立绘，纯白底（`#FFFFFF`），线条干净利落。正比全身立绘统一按 **7.0 头身**来画，走修长稳重的大姐姐体态；Q 版按常规低头身处理即可。
- **色卡**（取色自 DeskFleet 上游 [`logo.svg`](https://github.com/yet-another-ai/deskfleet/blob/main/docs/content/public/logo.svg)）：

| 名称 | 色值（Hex） | 主要部位 |
| --- | --- | --- |
| 雪白 | `#FFFFFF` / `#FDFDFE` | 外层长发、狐耳外侧、尾巴上半段、白衬衫、风衣翻领与挽起的袖口、舵轮帽徽与领带夹、过膝袜、裙摆白条 |
| 天空冰蓝 | `#9AD9FF` / `#94D4FC` | 及膝直筒风衣、百褶裙主体、腰侧小包、内层挑染浅色过渡 |
| 亮天蓝 | `#4DB5FF` / `#4FB2FA` | 头发内层挑染、尾巴下半段渐变、领夹麦指示灯 |
| 午夜深蓝 | `#060C25` / `#050A20` | Logo 发卡底色、细领带、风衣内衬、露指手套、腰带、裙摆深色底边、短靴 |
| 珊瑚绯红（对比点缀色） | `#FF3258` / `#E83654`（耳内压柔为 `#FF6B86`） | 主对比色（约 7%–8% 面积）：珊瑚绯红瞳色、深蓝领带底端双道 V 形细红纹、白袖口细滚边、裙摆白条上方细红线、腰间 USB 密钥红挂绳与腰包红标、过膝袜口红线、短靴鞋底细红沿边；压柔后用于狐耳内侧与发卡小狐狸内耳 |
| 银白色 | `#E6EDF5`（冷调金属银白） | 少量五金点缀：发卡细边、肩章、腰带与短靴金属扣 |
| 告警琥珀橙 | `#FFAC50` | 告警时的投影舰长帽帽顶 |

---

## 3. 外观与服装细节

### 头部与面部
- **种族与狐耳**：北极狐娘。头顶一对中等大小、毛茸茸的三角形雪白北极狐耳，内侧是柔和的珊瑚粉绒毛；耳部保持干净，不戴耳机或耳饰。
- **发型**：雪白长发，头顶有一根呆毛；头发内层是亮眼的天空冰蓝挑染（脸侧和脖颈两侧能看到明显的冰蓝内层）。
- **眉眼与神态**：清澈偏修长的**珊瑚绯红眼睛**（`#E83654` / `#FF3258`），神情放松沉稳，嘴角带着淡淡的从容微笑。
- **半透明迷你舰长帽**：落在两只狐耳正中间的小号海军舰长帽，淡冰蓝帽顶、深午夜蓝帽墙与帽檐，正面一枚纯白色八辐方向舵帽徽。因为设定上是把放在家里的实物帽子投影了过来，它外观就是一顶普通的帽子，只是没有实体，手伸过去会直接穿过。画的时候不需要加霓虹发光特效，按普通赛璐璐线稿与固有色画好后，把整顶帽子压到约 **55%–65% 不透明度**即可，能隐约透出底下的白发、呆毛和狐耳轮廓。
- **Logo 发卡**：别在一侧刘海上的金属珐琅小发卡，午夜深蓝圆角方形底配银白细边，图案是蜷成一团的北极狐。
- **眼镜**：轻薄的细半框透明 AR 眼镜。

### 上装与手部
- **敞穿及膝直筒风衣（H 型）**：天空冰蓝（`#9AD9FF`）H 型直筒长风衣，下摆到膝盖附近；纯白翻领、纯白微挽袖口（带一道利落的**珊瑚绯红细滚边** `#FF3258`），深午夜蓝内衬，肩部有极简银白肩章。平时自然敞开穿，剪裁干净利落。
- **无线领夹麦**：白色翻领上夹着一枚很小的哑光黑/深蓝无线领夹麦，带一点冰蓝指示灯。
- **衬衫与领带**：纯白翻领衬衫配**午夜深蓝细领带**，领带底部贴合尖端带**双道珊瑚绯红 V 形细纹**（`#FF3258`），领带上别一枚纯白色迷你舵轮领带夹（与帽徽同色）。
- **手部**：戴黑色露指手套，手腕不戴饰物。

### 下装、腰带与鞋袜
- **百褶裙**：天空冰蓝（`#9AD9FF`）短款百褶裙，裙摆下方有一道纯白横条，白条正上方紧贴一道**珊瑚绯红细线**（`#FF3258`），最底边压一圈黑/午夜深蓝收边；敞穿的深色内衬风衣刚好在两侧把裙子衬出来。
- **腰带与挂件**：黑色机能腰带（金属方扣），腰侧挂一个带**珊瑚绯红小织标**的天空冰蓝小包、一张门禁权限卡，包扣/腰带环上用一条**珊瑚绯红细挂绳**吊着一枚小巧的黑色 YubiKey 风格 USB 硬件安全密钥。
- **袜子与短靴**：纯白过膝袜，袜口有一道利落的**珊瑚绯红细线**（`#FF3258`）；脚穿纯午夜深蓝短靴，脚踝处带一圈银白金属扣带，鞋底沿边带一圈极细的**珊瑚绯红边线**。

### 尾巴
- **双色毛绒大尾巴**：身后探出一条很大、蓬松微翘的北极狐尾，上半段雪白，往下自然过渡成天空冰蓝（`#9AD9FF` / `#4DB5FF`）。

### AR 屏幕（仅工作态）
- **日常立绘（Normal）**：纯白底，无悬浮屏。
- **工作状态（Working）**：身前展开一块约 45 度微弧环绕她的半透明曲面屏，正面朝向她自己（观众看到的是屏幕背面，文字与窗口呈水平镜像）；界面画成简洁的终端与代码分栏即可（不带现实操作系统 Logo）。

---

## 4. 绘制要点

### 交互与构图注意
- **免提交互**：她平时靠细框 AR 眼镜和领夹麦干活，画工作态时也不要给她加头戴耳机、耳麦或手持手机，同时避开“抬手伸一根食指去戳悬浮屏”的套路动作。
- **日常态留白**：普通立绘（Normal）保持纯白背景，不加悬浮小窗（曲面屏只在工作态出现）。

### 容易忽略的细节（核对用）
1. **帽子与舵轮**：小舰长帽落在两耳之间，约 60% 半透明且不发光；帽徽与领带夹上的方向舵均为**纯白色**。
2. **狐耳**：雪白北极狐耳 + 柔和珊瑚粉内绒毛，耳部不戴任何饰品。
3. **发色与瞳色**：外层白发，**内层有明显的天空冰蓝挑染**，头顶带呆毛，刘海别着深蓝北极狐珐琅发卡，搭配沉稳的**珊瑚绯红瞳色**（`#E83654` / `#FF3258`）。
4. **体态、服装与对比色呼应**：正比立绘为 **7.0 头身**修长成熟的大姐姐体态；H 型直筒天空冰蓝风衣（白翻领 / 带珊瑚红细滚边的白袖口 / 深蓝内衬）敞穿，内搭白衬衫、**午夜深蓝细领带**（纯白舵轮领夹 + 尖端双道珊瑚红 V 纹）、冰蓝百褶裙（珊瑚红细线 + 白条 + 黑底边）、腰间红挂绳与腰包红标、带珊瑚红袜口线的纯白过膝袜，以及纯午夜深蓝短靴（银白脚踝扣带 + 鞋底细红沿边）。
5. **尾巴**：超大蓬松北极狐尾，上雪白、下天空冰蓝自然渐变。

---

## 5. 站姿、状态差分与 Q 版

- **默认站姿**：放松的三分之四侧身回眸（3/4 站姿），右手随手插在风衣口袋里，左手自然垂在身侧。
- **状态差分**：
  - **普通（Normal）**：纯白底无屏幕，神态从容；头顶半透明小舰长帽线条清晰稳定，保持淡冰蓝与深蓝配色。
  - **工作（Working）**：加上身前 45 度环绕的半透明 AR 曲面屏。
  - **掉线微慌（Flustered / Warning）**：她难得露出一丝慌张。半透明舰长帽只有浅色帽顶变为琥珀橙，帽带和帽檐保持深蓝，舵徽保持纯白。[A07 工作中掉线](../art/concept-ai/normal-c/A07-machine-reaction.png)时，远程桌面变为半透明黑底，显示 **MACHINE OFFLINE**。
- **Q 版要点**：保留大狐耳、半透明小舰长帽（常态冰蓝 / 告警时仅帽顶变橙）、外白内冰蓝挑染、珊瑚绯红瞳色、Logo 发卡、细框眼镜、深蓝细领带（尖端红纹点缀）、风衣叠百褶裙的层次与珊瑚红细节呼应，以及超大双色毛绒尾巴；舵轮领带夹与腰间细小挂件可以适当简化。

---

## 6. 比例与画风参考

- [狐狸耳位参考](variant-workflow.md#fox-ear-posture-references) · 赤狐打招呼时的「飞机耳」、北极狐压低耳朵时的姿态，以及 A11 如何用耳位表现无奈。

### 头身与人体比例
- 比例底图：[`spec/mannequin-7head.jpg`](mannequin-7head.jpg)（头顶至下巴为 `0–1.0`，鞋跟落在 `7.0` 线）。
- 关键节点：全身中点（50%）在胯/裆部附近；手肘对齐腰最细处；手腕在胯部高度；指尖到大腿中段；肩宽约 `1.4–1.6` 个头宽。
- 参考资料：
  - CLIP STUDIO 官方教程：[キーワードは○頭身！「比率」と「重心」を理解して理想のボディを描く方法](https://www.clipstudio.net/oekaki/archives/151156)
  - Anime Art Academy：[How to Draw Anime Proportions & Head-to-Body Ratio](https://animeartacademy.com/p/how-to-draw-anime-body-proportions)
  - CLIP STUDIO TIPS：[Drawing Characters of all Ages "Human Bodies #4"](https://tips.clip-studio.com/en-us/articles/7059) · [HOW TO DRAW PEOPLE OF DIFFERENT AGES](https://tips.clip-studio.com/en-us/articles/7068) · [如何绘制Q版人物身体比例](https://tips.clip-studio.com/zh-cn/articles/4806)
  - Andrew Loomis, *Figure Drawing for All It's Worth*, Part I — Ideal Proportions (pp. 26–29)

### 气质与服装剪影参考
- **神态与干练舰长风色块**：《碧蓝航线》企业（Enterprise）（[Bilibili 图鉴](https://wiki.biligame.com/blhx/%E4%BC%81%E4%B8%9A) · [英文 Wiki 画廊](https://azurlane.koumakan.jp/wiki/Enterprise/Gallery) · [军装直立图](https://patchwiki.biligame.com/images/blhx/8/86/gp6y8mt8iy5qwuvbaqhi0p7x9tf065l.jpg) · [默认立绘](https://patchwiki.biligame.com/images/blhx/a/a2/1lwxg8c62po6ldaqhzz6ahtz0jshdsq.jpg)）。
- **同题材区分参考**：相比《碧蓝航线》里偏华丽礼服感的光辉（[官方立绘](https://patchwiki.biligame.com/images/blhx/2/2d/i9nwhca31abqj7cc9f793hs74yp6b4y.jpg)）、偏娇小体型的拉菲（[Wiki](https://azurlane.koumakan.jp/wiki/Laffey)）与泛用型布里（[Wiki](https://azurlane.koumakan.jp/wiki/Universal_Bulin)），或猫娘设定的茗/明石（[Wiki](https://azurlane.koumakan.jp/wiki/Akashi/Gallery)），本角色更接近企业那种简洁干练的大姐姐路线。
- **敞穿长外套 × 短百褶裙层次参考**：
  - 《蔚蓝档案》生盐诺亚（深色内衬敞穿长外套配短百褶裙）：[全身立绘 PNG](https://static.wikitide.net/bluearchivewiki/5/50/Noa_00.png) · [Wiki](https://bluearchive.wiki/wiki/Noa)
  - 《蔚蓝档案》空崎日奈：[全身立绘 PNG](https://static.wikitide.net/bluearchivewiki/a/a7/Hina_00.png) · [Wiki](https://bluearchive.wiki/wiki/Hina)
  - 《蔚蓝档案》各务千寻：[全身立绘 PNG](https://static.wikitide.net/bluearchivewiki/6/6a/Chihiro_00.png) · [Wiki](https://bluearchive.wiki/wiki/Chihiro)
  - 《蔚蓝档案》银镜伊织：[全身立绘 PNG](https://static.wikitide.net/bluearchivewiki/b/bd/Iori_00.png) · [Wiki](https://bluearchive.wiki/wiki/Iori)
  - 外套长度与穿搭比例资料：[Coat Length & Outfit Proportions — Jessica Wang](https://www.jessicawang.com/coat-length-outfit-proportions/) · [絶対領域 — KAI-YOU.net](https://kai-you.net/word/%E7%B5%B6%E5%AF%BE%E9%A0%98%E5%9F%9F) · [角色服装：基础知识 (CLIP STUDIO TIPS)](https://tips.clip-studio.com/zh-cn/articles/9551) · [How to Design Characters with Bold Fashion and Strong Silhouettes (Art Rocket)](https://www.clipstudio.net/how-to-draw/archives/157653) · [CONOMi 穿搭专栏](https://www.conomi.jp/f/column-2026-6) · [Kanko 学生服专栏](https://shop.kanko-gakuseifuku.co.jp/blog/feature/1116/)

---

## 7. 生成配方与可复现性评测

分模型的提示词模板、初版 NovelAI Diffusion V5 Full 归档参数（`seed: 3966549390`）与手修对照说明见 [`prompts/`](../prompts/)；与具体生图模型解耦的还原度评测套件见 [`evals/`](../evals/)。
