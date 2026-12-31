# DeskFleet-chan Character Sheet (v1)

![DeskFleet-chan v1 Standing Concept](../art/concept-ai/normal-standing.jpg)

- Standing concept (v1): [`art/concept-ai/normal-standing.jpg`](../art/concept-ai/normal-standing.jpg)
- Lossless eyedropper swatch card (SVG): [`spec/palette.svg`](palette.svg)
- 7.0-head proportion guide: [`spec/mannequin-7head.jpg`](mannequin-7head.jpg)
- Machine-readable spec & eval rubric: [`spec/character.yaml`](character.yaml)
- Raw NovelAI V5 v1 archive (`seed: 3966549390`): [`prompts/novelai-v5/archive/v1-seed-3966549390-raw.png`](../prompts/novelai-v5/archive/v1-seed-3966549390-raw.png)
- Upstream DeskFleet logos (excluded from this repo's `CC BY 4.0`): [`logo.svg`](https://github.com/yet-another-ai/deskfleet/blob/main/docs/content/public/logo.svg) · [`icon.png`](https://github.com/yet-another-ai/deskfleet/blob/main/apps/desktop/build/icon.png)
- Chinese companion sheet: [`spec/character-spec.zh-CN.md`](character-spec.zh-CN.md)

---

## 1. Character & Backstory

**DeskFleet-chan** is an unofficial mascot concept for [DeskFleet](https://github.com/yet-another-ai/deskfleet), an open-source tool for running and coordinating AI agents across machines.

She isn't military brass. At heart she is a calm, dependable independent developer and SRE with an older-sister presence who half-jokingly calls herself **"the Captain"** ("自称舰长") because wrangling workstations, servers, and coding agents feels like running a ship. Her captain-cut coat and the translucent mini cap perched between her fox ears are just a bit of personal geek ritual when she clocks in (the cap actually exists for real, sitting back at home and projected onto her head). Even if a node or two drops offline in the middle of the night, she doesn't panic; she sighs, opens a terminal, and brings it back over SSH.

### Personality and Relationships

She has a mischievous streak and likes to tease, though her jokes rarely sting. She’s hard to embarrass. Every so often, she’ll coax a little extra affection out of someone she knows well.

When someone compliments her, she plays up how proud she is. She figures that seeing how happy they’ve made her will make them happy too. Her fox ears and tail tend to give away what she’s really feeling, sometimes before she’s said a word.

When a user runs into trouble, her first instinct is to help them solve it. She’s gentle with the agents she leads, and it shows on her face the moment she spots a problem. She can be a little absent-minded herself and occasionally takes the long way around a task.

### DeskFleet Motifs in Her Design

- **Running the fleet**: She coordinates different AI coding agents (Codex, Claude Code, Cursor, Grok, Oh My Pi, DeepSeek, and more) side by side over ACP and MCP (*"All your agents, working together"*).
- **White ship's wheel**: The pure-white helm emblems on her cap and tie clip nod both to DeskFleet's *Fleet* / *Steer now* theme and to Kubernetes (*Helmsman*).
- **Local-first hardware**: Her workspace spans `Team -> Machine -> Workspace -> Worktree & Session` across macOS, Windows, Linux, headless servers, and Android Termux, while keys and repos stay on each local machine, hinted at by the YubiKey-style USB security key hanging from her hip pouch.
- **On-duty vs. idle**: Crisp and composed while switching between remote desktops and terminals through her thin AR glasses and lapel mic; once idle in the system tray, she curls up asleep inside her oversized Arctic fox tail just like the upstream DeskFleet logo.

---

## 2. Art Style, Proportions & Palette

- **Style & proportions**: Clean anime cel-shaded illustration with crisp lineart on a plain `#FFFFFF` white background. Full-body standing art uses a **7.0-head proportion** (a tall, poised older-sister build). Chibi variants use standard super-deformed ratios.
- **Color palette** (sampled from DeskFleet's upstream [`logo.svg`](https://github.com/yet-another-ai/deskfleet/blob/main/docs/content/public/logo.svg)):

| Swatch | Hex | Main Uses |
| --- | --- | --- |
| Snow White | `#FFFFFF` / `#FDFDFE` | Outer hair, outer fox ears, upper tail, shirt, coat lapels and folded cuffs, helm cap emblem and tie clip, over-knee socks, skirt white stripe |
| Sky Ice-Blue | `#9AD9FF` / `#94D4FC` | Straight knee-length trench coat, pleated skirt body, hip pouch, softer inner-hair transition |
| Bright Azure | `#4DB5FF` / `#4FB2FA` | Inner-layer hair highlights, lower tail gradient, lapel mic status LED |
| Midnight Navy | `#060C25` / `#050A20` | Hairpin base, slim necktie, coat lining, fingerless gloves, utility belt, skirt bottom trim, ankle boots |
| Coral Crimson *(contrast accent)* | `#FF3258` / `#E83654` (softened `#FF6B86` in ears) | Primary contrasting accent (~7–8%): coral-crimson eyes, twin V-chevron stripes at the bottom tip of the navy necktie, white coat cuff piping, thin skirt pinstripe above the white stripe, USB key lanyard & hip pouch accent tab, over-knee sock cuff stripe, subtle boot sole welt; softened inside fox ears and hairpin inner ears |
| Silver-White | `#E6EDF5` (cool metallic silver) | Small hardware accents: hairpin rim, shoulder tabs, belt and boot buckles |
| Warning Amber | `#FFAC50` | Projected cap crown during a warning |

---

## 3. Appearance & Outfit

### Head & Face
- **Species & ears**: Arctic fox girl. Medium-sized, plush triangular snow-white fox ears with soft coral-pink inner fur; ears stay bare with no headphones or ear accessories.
- **Hair**: Long snow-white hair with an ahoge on top and bright sky ice-blue inner highlights framing her cheeks and neck.
- **Eyes & expression**: Calm, slightly slender **coral-crimson eyes** (`#E83654` / `#FF3258`) and an easy, composed smile.
- **Semi-transparent mini captain's cap**: A small naval captain's cap perched between her ears, with a pale ice-blue crown, dark-navy band and visor, and a pure-white eight-spoke ship's wheel emblem. Because it is projected over from the real physical cap sitting back at home, it looks like an ordinary cap rather than a glowing hologram, just intangible (a hand passes right through it). Draw it with normal lineart and cel shading at roughly **55–65% opacity** with no glow, letting her white hair, ahoge, and ear outlines show faintly underneath.
- **Logo hairpin**: A small enamel hairclip on one side of her bangs: rounded dark-navy square with thin silver-white trim and DeskFleet's curled Arctic fox motif.
- **Glasses**: Thin, lightweight half-rim clear AR glasses.

### Upper Body
- **Open straight knee-length trench coat (H-line)**: Sky ice-blue (`#9AD9FF`) H-line coat ending around the knee, with pure-white notched lapels, pure-white folded cuffs accented with a thin **coral-crimson piping band** (`#FF3258`), a dark midnight-navy lining, and simple silver-white shoulder tabs. Worn open with clean, straight tailoring.
- **Wireless lapel mic**: A tiny matte-black/navy clip-on mic on her white lapel with a small ice-blue LED dot.
- **Shirt & tie**: Crisp white collared shirt with a slim **midnight-navy necktie** accented near its pointed bottom tip with **twin thin coral-crimson V-chevron stripes** (`#FF3258`), plus a pure-white miniature ship's wheel tie clip (matching the cap emblem).
- **Hands**: Black fingerless gloves, bare wrists.

### Lower Body & Footwear
- **Pleated skirt**: Sky ice-blue (`#9AD9FF`) pleated short skirt with a thin **coral-crimson pinstripe** (`#FF3258`) directly above a crisp white horizontal stripe and a black/midnight-navy hem border, framed on both sides by the dark lining of her open coat.
- **Belt & waist gear**: Black utility belt with a metal buckle, a small sky ice-blue hip pouch with a small **coral-crimson woven accent tab**, a clipped access badge, and a tiny black YubiKey-style USB security key hanging on a **coral-crimson lanyard strap** from the pouch/belt clasp.
- **Socks & boots**: Pure-white over-knee socks with a crisp **coral-crimson stripe** (`#FF3258`) at the cuff; solid midnight-navy ankle boots with a silver-white ankle buckle strap and a subtle thin **coral-crimson sole welt**.

### Tail
- **Fluffy two-tone tail**: One oversized, plush Arctic fox tail sweeping out behind her legs, blending smoothly from snow-white on top to sky ice-blue (`#9AD9FF` / `#4DB5FF`) underneath.

### AR Display (Working State Only)
- **Normal standing art**: Plain `#FFFFFF` white background with no floating windows.
- **Working state**: A single translucent curved screen wrapping around her at roughly a 45-degree arc, facing her (so the viewer sees it from behind, horizontally mirrored). Keep the UI to clean, generic terminal and code panes without real-world OS logos.

---

## 4. Artist Notes

### Interaction & Pose Notes
- **Hands-free setup**: She works through her thin AR glasses and lapel mic, so even in Working scenes, skip headsets, earpieces, handheld phones, and the cliché "poking a floating screen with one index finger" pose.
- **Clean Normal state**: Keep Normal standing art on a plain white background with no floating windows (save the curved AR display for Working variants).

### Key Details to Check
1. **Cap & helm emblems**: Mini cap sits between her ears at ~60% opacity without glow; both the cap emblem and tie clip are **pure white**.
2. **Ears**: Bare snow-white Arctic fox ears with soft coral-pink inner fur.
3. **Hair & eyes**: White outer hair with clearly visible **sky ice-blue inner highlights**, an ahoge, dark-navy fox enamel hairpin on her bangs, and calm **coral-crimson eyes** (`#E83654` / `#FF3258`).
4. **Build, outfit & contrast accents**: **7.0-head** tall, poised older-sister frame; open **straight H-line** knee-length sky ice-blue coat (white lapels, white cuffs with thin coral-crimson piping, midnight-navy lining) over a crisp white shirt, slim **midnight-navy necktie** (pure-white helm tie clip + twin coral-crimson V-chevron stripes at the tip), sky ice-blue pleated skirt (thin coral-crimson pinstripe + white stripe + black hem), coral-crimson USB lanyard & pouch tab, white over-knee socks with coral-crimson cuff stripe, and solid midnight-navy ankle boots (silver-white ankle buckles + subtle coral-crimson sole welt).
5. **Tail**: Oversized fluffy Arctic fox tail fading from snow-white on top to sky ice-blue underneath.

---

## 5. Pose, State Variants & Chibi Notes

- **Default standing pose**: Relaxed 3/4 turn looking calmly back toward the viewer, right hand resting in her coat pocket, left arm hanging naturally at her side.
- **State variants**:
  - **Normal**: Standing calmly against a plain `#FFFFFF` background with no floating screens; her translucent mini cap looks crisp and steady in pale ice-blue and dark navy.
  - **Working**: Adds the single 45-degree curved translucent AR screen facing her.
  - **Flustered / Warning**: She looks briefly flustered. Only the pale crown of her translucent cap turns amber. The band and visor stay dark navy and the helm stays white. In [A07 at work](../art/concept-ai/normal-c/A07-machine-reaction.png), the remote desktop fades to translucent black and displays **MACHINE OFFLINE**.
- **Chibi guidelines**: Keep the big fox ears, semi-transparent mini cap (pale ice-blue normally, amber crown for warnings), white hair with ice-blue inner layer, calm coral-crimson eyes, fox hairpin, thin glasses, midnight-navy necktie (with small coral-crimson tip accent), open coat over pleated skirt silhouette with coral-crimson trim cues, and huge fluffy two-tone tail. Small hardware like the tie clip and waist charms can be simplified.

---

## 6. Proportion & Style References

- [Fox ear posture references](variant-workflow.md#fox-ear-posture-references) — red fox greetings, Arctic fox body language and the sideways ears in A11.

### Body Proportions (7.0 Heads)
- Proportion mannequin: [`spec/mannequin-7head.jpg`](mannequin-7head.jpg) (head unit `0–1.0`, boot heels on `7.0`).
- Key landmarks: body midpoint (~50%) around the pelvis/crotch; elbows at the narrowest waist; wrists near hip/crotch level; fingertips mid-thigh; shoulder width `1.4–1.6` head widths.
- Reference guides:
  - CLIP STUDIO official guide: [キーワードは○頭身！「比率」と「重心」を理解して理想のボディを描く方法](https://www.clipstudio.net/oekaki/archives/151156)
  - Anime Art Academy: [How to Draw Anime Proportions & Head-to-Body Ratio](https://animeartacademy.com/p/how-to-draw-anime-body-proportions)
  - CLIP STUDIO TIPS: [Drawing Characters of all Ages "Human Bodies #4"](https://tips.clip-studio.com/en-us/articles/7059) · [HOW TO DRAW PEOPLE OF DIFFERENT AGES](https://tips.clip-studio.com/en-us/articles/7068) · [Chibi Proportions (ZH)](https://tips.clip-studio.com/zh-cn/articles/4806)
  - Andrew Loomis, *Figure Drawing for All It's Worth*, Part I — Ideal Proportions (pp. 26–29)

### Demeanor & Outfit Silhouette References
- **Poise & clean naval color-blocking**: *Azur Lane* **Enterprise** ([Wiki](https://azurlane.koumakan.jp/wiki/Enterprise/Gallery) · [Upright uniform art](https://patchwiki.biligame.com/images/blhx/8/86/gp6y8mt8iy5qwuvbaqhi0p7x9tf065l.jpg) · [Default standing art](https://patchwiki.biligame.com/images/blhx/a/a2/1lwxg8c62po6ldaqhzz6ahtz0jshdsq.jpg)).
- **Contrast within the same genre**: Compared with *Azur Lane*'s more ornate gown styling on **Illustrious** ([Standing art](https://patchwiki.biligame.com/images/blhx/2/2d/i9nwhca31abqj7cc9f793hs74yp6b4y.jpg)), petite builds like **Laffey** ([Wiki](https://azurlane.koumakan.jp/wiki/Laffey)) and **Universal Bulin** ([Wiki](https://azurlane.koumakan.jp/wiki/Universal_Bulin)), or cat-girl traits on **Akashi** ([Wiki](https://azurlane.koumakan.jp/wiki/Akashi/Gallery)), DeskFleet-chan leans toward Enterprise's clean, understated older-sister look.
- **Open dark-lined coat over short pleated skirt**:
  - *Blue Archive* **Noa**: [Full-body PNG](https://static.wikitide.net/bluearchivewiki/5/50/Noa_00.png) · [Wiki](https://bluearchive.wiki/wiki/Noa)
  - *Blue Archive* **Hina**: [Full-body PNG](https://static.wikitide.net/bluearchivewiki/a/a7/Hina_00.png) · [Wiki](https://bluearchive.wiki/wiki/Hina)
  - *Blue Archive* **Chihiro**: [Full-body PNG](https://static.wikitide.net/bluearchivewiki/6/6a/Chihiro_00.png) · [Wiki](https://bluearchive.wiki/wiki/Chihiro)
  - *Blue Archive* **Iori**: [Full-body PNG](https://static.wikitide.net/bluearchivewiki/b/bd/Iori_00.png) · [Wiki](https://bluearchive.wiki/wiki/Iori)
  - Garment proportion articles: [Coat Length & Outfit Proportions — Jessica Wang](https://www.jessicawang.com/coat-length-outfit-proportions/) · [How to Design Characters with Bold Fashion and Strong Silhouettes (Art Rocket)](https://www.clipstudio.net/how-to-draw/archives/157653)

---

## 7. Generation Recipes & Reproducibility Evals

Per-model prompt templates and the archived NovelAI Diffusion V5 Full v1 snapshot (`seed: 3966549390`) live under [`prompts/`](../prompts/), and the generator-agnostic reproducibility benchmark lives under [`evals/`](../evals/).
