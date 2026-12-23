# Across the Obelisk 卡牌编辑器（在线版）

> 在浏览器里制作《Across the Obelisk》的自定义卡牌 / 物品，导出可直接给 Obeliskial Content 使用的 JSON 与图片。

**在线使用：** <https://shazixnar.github.io/ATO-Card-Creator/>

> 首次打开需要下载约 10 MB 脚本和 100 多张卡图，视网络 5~15 秒（之后走浏览器缓存，基本秒开）。首次进入会弹一个帮助窗口，点右上角关闭即可。

打开即用，不需要安装任何东西。原站 `code.secretsisters.gay` 已停服，这个版本是从作者公开源码重建并修复的离线/在线可用版本。

---

## 能做什么

- **创建 / 编辑卡牌与物品**：费用、类型、稀有度、目标、升级变体（A / B / Rare）、附魔、固有和消耗等属性
- **从原版卡起步**：搜索 1.8.0.1 导出的 8,510 条卡牌模板（含升级和变体），另保留 248 条历史模板。
- **附魔与状态**：支持 88 个光环和诅咒，兼容 `Auracurse` 和 `AuraCurse` 两种字段拼写。触发条件、自身效果、目标效果各可填三项。持续回合数与使用次数可以同时设置。
- **附魔动态 X 伤害**：在物品/附魔面板配置 `DttSpecialValues1/2`（目标/自身光环层数等来源与倍率），导出的 JSON 可直接被 Obeliskial Content 识别

### 高级卡牌效果（1.8.0.1）

在「光环与诅咒」上方打开「高级卡牌效果」，按显示名称或英文字段名搜索。这里可以设置诗节和领奏条件、下一张牌、团队效果、职业卡池、召唤、回响与模仿等。选择物品或附魔卡后还能设置额外触发条件、状态转换、伤害来源和随机选项。

勾选逐段编辑后，该类效果优先使用高级栏的顺序、目标、条件和独立 X 公式。关闭后恢复基础栏。

普通效果的预览随属性更新，无需手填说明。模板和导入卡已有的专用说明 ID、参数、关键词 `KeyNotes`、关联卡和原有规则会随卡保存，不提供单独的说明设置。游戏会优先使用 `DescriptionID` 对应的专用文本，因此大幅改动机制时，原卡的固定文案可能不再适用。

卡面不额外显示 `KeyNotes` 关键词摘要。导出时会保留原有提示词，并按当前效果补齐状态、消耗、固有、重复、X 来源和附魔等提示，清理空值与重复项。此前删除过提示字段的卡，重新导出即可补回可由属性推导的提示；专用脚本独有的提示仍需原模板提供。卡牌底部的类型和附加类型标记仍会显示，左侧类型汇总随当前卡和升级变体同步。

导入包含新字段的 JSON 时请配套使用支持 `NativeEffects` 的 Obeliskial Content。部分选项来自当前游戏的数据类型，原版卡尚未采用，实际触发取决于游戏逻辑。`charm` 暂用替代图标。

### 普通卡牌的 X 数值

从原版模板或新版 JSON 创建卡牌时，编辑器会读取每项效果的 `SpecialValue`，将来源、状态和倍率填入特殊值 1、2 或全局栏。第二段伤害也可以使用第一个来源，第一段伤害也可以使用第二个来源。每项效果只需勾选一个来源。

预览用 X、Y、Z 区分不同公式，共用同一公式的效果使用同一个字母。多数倍率按百分比填写，例如 `50` 表示 ×0.5。目标诅咒总层数用直接倍数，例如 `0.45`。导出仍使用旧版字段名，实际可用的效果组合取决于 Obeliskial Content 版本。

### 指定光环或诅咒

在「光环与诅咒 → 指定光环或诅咒」中单独设置，不影响全体光环或诅咒的比例。

- **减少自身状态**选「疯狂」并填 `70`，即可配置「心与魂」的效果。选定状态后 `0` 或 `100` 都会清除该状态，选「无」关闭。法术之剑由游戏在伤害结算后全部清除，不支持按比例减少。
- **增加**选择状态和作用对象，填增幅后点「设置增幅」。例如目标流血 `+30%`、自身格挡 `+100%`。编辑器会配置对应的状态和 X 公式。点击已有增幅可修改，点 × 删除。没有空闲栏位时保留原设置。
- **指定层数增减**支持多行，按顺序写入 `AuraCurseReduceIncreaseDatas`。原版减少时自身至少保留 1 层，增加时向目标施加自身现有层数加上填写的数值。若只想固定施加 3 层，在上方普通光环或诅咒栏填 `3` 即可。
- 自身百分比、指定层数增减和仅作用于施法者的 X 公式需要支持这些字段的 Obeliskial Content 导入器。旧版可能把百分比减少当成完全清除。

### 附魔 X 伤害怎么填

1. 把卡片类型设为 `Enchantment`，触发器按需要选 `Hitted` / `Damaged` 等。
2. 在新增的 **Damage X 1 / Damage X 2** 区勾选 `Use`，`Source` 选择 `Target Aura/Curse Charges` 或 `Your Aura/Curse Charges`，再填 `Multiplier`。
3. 在同一个 **X Aura/Curse** 下拉里选择要读哪一层数，例如 `spark`、`wet`、`mark`。这个字段会写成 `AuraCurseSetted`，即使触发器不是 `AuraCurseSet` 也能正确导出。
4. `Damage Target` 的类型必须选成实际伤害类型（如 `Lightning`），不能是 `None`；否则游戏里不会出现 X 伤害行。
5. 升级 A/B 时，X 倍率会自动分别 `+0.05 / +0.10`，也可以手动覆盖。

- **附魔卡带发现效果**：附魔类型卡（`Enchantment`）也能配置原版 `Enchant Weapons` 那套 `AddCard / AddCardChoose / AddCardList / AddCardType`，在附魔模式下会显示 **Draw, Look, Discard & Discover** 分区
  - 勾选 **Discovery Enchantment** 后按 `Enchant Weapons` 模式导出：不写 `ItemEnchantment`、不挂载到人物、`Playable`，由发现字段生成描述；是否消耗由 **Vanish** 复选框决定，不强制勾选。持续性附魔则不要勾选。
- **实时卡面预览**：卡图、卡框、描述、目标标签即时渲染，所见即所得
- **卡图选择**：2,385 张卡图，支持中文、英文和德语搜索，也可以上传自己的卡图。39 条原本缺图的模板已按同 ID 补图。另有 169 条只显示同名版本的预览图，20 条标记为暂无原图。仅供预览的图片不会写入 `Sprite` 或 ZIP，如需使用请在卡图列表中手动选择。
- **音效 / 特效预览**：卡牌本体与附魔各自保存施放者和目标特效。没有本地动画的特效仍可选择并导出 ID，预览区会提示暂无预览。
- **卡牌音效与物品音效分开**：`Sound` / `SoundPreAction` 写入卡牌本体（`CardDataNew.sounds`），`Item Sound` 写入物品/附魔本体（`ItemData.ItemSound`）。附魔卡两者可以分别设置，互不覆盖。
- **升级版本联动**：同一张卡的基础 / A / B / 腐化版本共用卡图与视听效果——`Sound`、`SoundPreAction`、`SoundPreActionFemale`、施法者/目标/弹道特效、`EffectTrailAngle`、动作与翻面等字段，改动任意一个版本都会同步到其余三个（与卡图联动行为一致）。像卡图一样，这样可以避免升级版在战斗里突然没声音或换了特效。
- **中 / 英 / 德三语界面**：右上角语言菜单可随时切换，中文与德语显示本地化卡名、卡面描述与全部界面文案，**写进 JSON 的 ID、CardName、Sprite、枚举值始终是英文**，游戏识别不受影响
- **导出成包**：生成 `cards.json` + 图片 + 可直接放进 mod 的压缩包

## 数据存在哪里（重要）

编辑器用浏览器的 **IndexedDB 本地存储**保存你做的卡，没有账号、没有服务器，别人也看不到你的卡。

- 换电脑、换浏览器、清理浏览器数据、用无痕模式 → **卡会不见**
- 请用页面里的 **导出 / 备份** 功能定期导出，换设备时再导入
- 同一个浏览器同一个域名下数据会自动保存

## 本地运行（可选）

想离线用或自己改代码，把仓库克隆下来，用任意静态服务器打开即可：

```bash
# 方式一：Python
python -m http.server 8080

# 方式二：Node
npx serve .
```

然后访问 <http://localhost:8080/>（会自动跳到编辑器）。

> 不要直接双击 `AtO_Custom.html` 用 `file://` 打开，浏览器会拦截本地资源请求，卡图和数据加载不出来。

## 目录结构

| 路径 | 内容 |
| --- | --- |
| `AtO_Custom.html` / `AtO_Custom.js` | 卡牌编辑器主体 |
| `AtO.html` / `AtO_How_To.html` / `AtO_Seeds.html` | 原站附带的介绍、教程、种子检查页 |
| `AtO_images/card/` | 原版卡图，按小写文件名索引 |
| `vanilla-assets.js` | 模板卡图关联、预览图标记、视听选项及中德译名补充 |
| `AtO_other/vanilla_cards/` | 原版卡牌数据（约 7700 个 JSON，用于模板与搜索） |
| `AtO_sounds/` | 技能音效试听素材 |
| `AtO_fx/` | 技能特效精灵表 |
| `i18n*.js` | 界面与译名表：`i18n.js` 为三语核心，`i18n-de.js` / `i18n-cards-de.js` 为德语界面与卡名（取自游戏官方语言包） |
| `vendor/` | Bootstrap / jQuery / JSZip / FileSaver / Dexie |

## 发布到 GitHub Pages

仓库已按 Pages 的静态站要求整理好（相对路径、大小写一致、`.nojekyll`）：

1. 在 GitHub 新建仓库（例如 `ATO-Card-Creator`），**不要**勾选初始化 README
2. 本地推送：
   ```bash
   git remote add origin https://github.com/<你的用户名>/ATO-Card-Creator.git
   git push -u origin main
   ```
3. 仓库 **Settings → Pages** → Source 选 `Deploy from a branch` → 分支 `main`、目录 `/ (root)` → Save
4. 等 1～2 分钟，访问 `https://<你的用户名>.github.io/ATO-Card-Creator/`

仓库体积约 307 MB，主要是官方卡图与原版卡数据，首次推送会比较慢；之后只推改动。

## 与原站的关系

- 原站：<https://code.secretsisters.gay/AtO_Custom>（已停服）
- 源码：<https://github.com/stiffmeds/secretsisters_code>
- 本仓库在原作者代码基础上做了：游戏 1.7.6 新 schema 兼容、原版卡数据更新到当前版本、中 / 英 / 德三语对照、卡图/卡牌搜索、若干交互与导出问题修复

> 说明：`AtO_other/vanilla_cards/` 的原版卡数据来自游戏内 Obeliskial Essentials 导出，导出时的游戏语言决定了 `Target`、`DescriptionNormalized` 这类**缓存显示字段**的文字（本仓库为中文）。这些字段游戏会在运行时按玩家语言重新生成，导出卡牌留空或保持原样都不影响成卡，关键定义字段（ID / CardName / Sprite / 枚举）始终是英文。

## 致谢与声明

- 原作者 **stiffmeds**（Obeliskial Content / secretsisters_code）
- 站点图标 `favicon.ico` / `icon.png` 取自游戏 `AcrossTheObelisk.exe` 内嵌的官方图标（256×256，生成 16–256 多尺寸 ICO）
- 游戏《Across the Obelisk》由 Dreamsite Games 开发，卡图、音效等素材版权归其所有
- 本项目仅用于玩家自制 mod 的内容创作，请勿用于商业用途
