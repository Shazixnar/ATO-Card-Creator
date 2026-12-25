/* AtO Custom 中文语言层 — 由 revive 项目生成 */
(function () {
  'use strict';
  const DICT = {
  "loading...": "加载中……",
  "Across the Obelisk": "横跨方略",
  "Custom Content Creator:": "自定义内容编辑器：",
  "Cards & Items": "卡牌与物品",
  "New Card": "新建卡牌",
  "Already exists!": "已存在！",
  "Blank Card": "空白卡牌",
  "Vanilla Template": "原版卡牌模板",
  "Custom Template": "自定义模板",
  "JSON Entry": "粘贴 JSON",
  "Invalid JSON!": "JSON 无效！",
  "Make Copy": "创建副本",
  "Overwrite": "覆盖",
  "Create": "创建",
  "Sprite Library": "卡图库",
  "Secret Sisters": "Secret Sisters",
  "Personal": "个人",
  "Help": "帮助",
  "UPDATED FOR SANDS OF ULMININ (pog)": "已更新至《乌尔米宁之沙》(pog)",
  "Custom card/item creator for use with": "自定义卡牌/物品编辑器，配合",
  "Obeliskial Options": "Obeliskial Options 使用",
  "Please ping @stiffmeds in the": "遇到问题、有疑问或需要协助制作内容，请在",
  "AtO Discord": "AtO Discord",
  "if you find any issues, have any questions, or would like assistance in creating content.": "中 @stiffmeds。",
  "More features and custom content types coming": "更多功能和自定义内容类型即将推出",
  "Soon": "敬请期待",
  "The Basics": "基础教程",
  "Install": "安装",
  "Obeliskial Content": "Obeliskial Content",
  "The easiest way to use the custom content creator is to": "最简单的用法是",
  "add a new card": "新建一张卡牌",
  "and use a vanilla card as the template.": "并以一张原版卡牌为模板。",
  "When you are happy with your card (and its upgrades, which can be viewed from the": "对卡牌（及其升级版，可在",
  "card list": "卡牌列表",
  "download it": "中查看）满意后，点击下载，",
  "and extract it to": "然后解压到",
  "Across the Obelisk\\BepInEx\\config\\TESTING\\": "Across the Obelisk\\BepInEx\\config\\TESTING\\",
  "Multiplayer": "多人游戏",
  "You": "你",
  "probably": "很可能",
  "need to all have the exact same custom content. For now, I recommend zipping your entire \"Obeliskial_importing\" folder and sharing that :).": "们需要拥有完全相同的自定义内容。目前建议把整个 \"Obeliskial_importing\" 文件夹打包分享给队友 :)。",
  "Missing Features": "尚未实现的功能",
  "pls!!": "求实现！！",
  "Full review of ? text (and ideally adding to all?)": "全面审查 ? 文本（最好能加到所有地方？）",
  "Examples for help modal.": "帮助弹窗里加示例。",
  "Integrate special values into aura/curse/damage/healing sections.": "把特殊值整合进光环/诅咒、伤害、治疗分区。",
  "Class changes don't appear to respect lock?": "修改职业时似乎不遵守锁定？",
  "\"Easy card creator\": datalist with \"deal damage\", \"apply auracurse\", etc for easy card creation? ideal.": "“简易制卡”：用带“造成伤害”“施加光环诅咒”等选项的 datalist 快速建卡？理想。",
  "ideally": "理想情况下",
  "Check whether \"Transform\" text should only be if dispels too? I feel like it should be.": "检查“转化”文本是否只应在同时驱散时显示？我觉得应该是。",
  "Some error handling for invalid file upload?": "给无效文件上传加一点错误处理？",
  "Add links on the card directing to correct accordion?": "在卡牌上加跳转到对应折叠面板的链接？",
  "Put a warning on id if already exists in vanilla?": "ID 与原版重复时给出警告？",
  "Commit an actual 15 minutes to weeding out more invalid card combinations, like ondraw/anyone/anywhere.": "花 15 分钟认真清理更多无效卡牌组合，比如抽牌时/任意人/任意地点。",
  "Fit (boxfit?) card names in card list.": "卡牌列表里的卡名自适应（boxfit？）。",
  "Add a datalist for discover card IDs.": "给“发现卡牌”的 ID 加 datalist。",
  "Hover-card for AddCardList.": "AddCardList 加悬停卡面预览。",
  "Hide \"per energy used\" for [all except CastCard?].": "除 CastCard 外隐藏“每消耗 1 点能量”？",
  "When creating upgrades, check if card.UpgradesTo1/2/Rare exist in customCards [and... delete?].": "创建升级版时检查 UpgradesTo1/2/Rare 是否存在于自定义卡牌中［以及……删除？］。",
  "maybe later": "也许以后",
  "Missing Card Class: Pet.": "缺少卡牌职业：宠物。",
  "Add missing effects to the game: GoldGainQuantity, ShardGainQuantity.": "给游戏补上缺失的效果：GoldGainQuantity、ShardGainQuantity。",
  "Better description text spacing (e.g. Requires aligned top).": "改进描述文字间距（例如 Require 顶对齐）。",
  "Dropper button for upgradea/b/rare (click on this then on card list item to assign?)": "升级 A/B/稀有 的拖放按钮（先点它再点卡牌列表项来指定？）",
  "Multiple card upload previews.": "多张卡牌上传预览。",
  "Move cards into IndexedDB.": "把卡牌移入 IndexedDB。",
  "A less accordion-based UI :).": "少一点折叠面板的界面 :)。",
  "Preview sounds and effects.": "预览音效和特效。",
  "Custom sounds and effects.": "自定义音效和特效。",
  "Summon NPC: I think this will be very difficult to implement on the hero side, so don’t hold your breath!": "召唤 NPC：英雄侧实现起来应该很难，别抱太大期望！",
  "Jump: hide +50% for damaging/healing cards, hide +0% (and the select element?) for non-damaging/healing?": "跳跃：伤害/治疗牌隐藏 +50%，非伤害/治疗牌隐藏 +0%（以及下拉框？）",
  "Let me know if you think anything else is missing!": "如果你觉得还缺什么，欢迎告诉我！",
  "Known Issues": "已知问题",
  "Description sometimes drifts off the bottom of the card. Just reload the card (e.g. by changing to another and back) and it": "描述有时会跑到卡面下方。重新载入卡牌（比如切到另一张再切回来）",
  "may": "通常",
  "fix itself :D": "就能修复 :D",
  "Description spacing is also a little funny. Low prior to fix, though.": "描述间距也有点奇怪，不过优先级较低。",
  "Jump cards dealing no damage still show (+0%)": "不造成伤害的跳跃牌仍显示 (+0%)",
  "X Splash cards (from blobs) use the wrong description text? idk how u messed this up": "X 溅射牌（来自史莱姆）用了错误的描述文本？不知道你怎么搞错的",
  "Card does not work: Red Storm": "卡牌无效：Red Storm",
  "Sharing Is Caring shows \"Purge your block\" - probs shouldn't??": "Sharing Is Caring 显示“净化你的格挡”——应该不该？",
  "Surprise Gift Box, Void Memory, Broken Item have no description text": "Surprise Gift Box、Void Memory、Broken Item 没有描述文本",
  "Can't add Location sprite for items (but given they're all automatically unlocked, this is probs unnecessary)": "物品无法添加地点贴图（不过它们都是自动解锁的，应该也不需要）",
  "Settings": "设置",
  "Side Menu Hover": "侧边菜单悬停",
  "Show Advanced Properties": "显示高级属性",
  "Clear ALL data": "清除全部数据",
  "feel free to suggest more?": "欢迎继续提建议？",
  "preferred auto-upgrade order? o:": "偏好的自动升级顺序？o:",
  "Loading card & item creator...": "正在加载卡牌与物品编辑器……",
  "General Info": "基本信息",
  "Name": "名称",
  "ID": "ID",
  "Sprite": "卡图",
  ".png": ".png",
  "Class / Item Slot": "职业 / 物品槽位",
  "Upgraded?": "已升级？",
  "Upgrades": "升级",
  "Base Card": "基础卡牌",
  "Upgrades to A": "升级为 A",
  "Upgrades to B": "升级为 B",
  "Upgrades to Corrupted": "升级为腐化",
  "Rarity": "稀有度",
  "No": "否",
  "On draw": "抽到时",
  "On end turn": "回合结束时",
  "Auto-play": "自动打出",
  "Types": "类型",
  "Add/Remove Type…": "添加/移除类型…",
  "None": "无",
  "Requires...": "需要……",
  "Resources": "资源",
  "Gold": "金币",
  "Shards": "碎片",
  "Innate": "固有",
  "Vanish": "消耗",
  "Cursed": "诅咒",
  "Energy & Target": "能量与目标",
  "Energy": "能量",
  "Cost": "费用",
  "Recharge": "充能",
  "Anyone": "任意角色",
  "Self": "自身",
  "Any Hero": "任意英雄",
  "Other Hero": "其他英雄",
  "Any Monster": "任意怪物",
  "All Heroes": "全体英雄",
  "All Monsters": "全体怪物",
  "Global": "全局",
  "Target Type": "目标类型",
  "Target Position": "目标位置",
  "Repeat": "重复",
  "No Repeat": "不重复",
  "Overcharge": "过载",
  "Repeat X": "重复 X 次",
  "Repeat Up To X": "最多重复 X 次",
  "How many times?": "多少次？",
  "% increase per jump": "每次跳跃提升 %",
  "Same": "相同",
  "Random": "随机",
  "Repeat Target": "重复目标",
  "Overcharge (per energy)": "过载（每点能量）",
  "Aura/Curse 1": "光环/诅咒 1",
  "Aura/Curse 2": "光环/诅咒 2",
  "Damage": "伤害",
  "Healing": "治疗",
  "Passive Stats & Effects": "被动属性与效果",
  "Max HP": "最大生命",
  "Amount": "数值",
  "Speed": "速度",
  "Energy per Turn": "每回合能量",
  "Damage Resistances": "伤害抗性",
  "Type 1": "类型 1",
  "Percent": "百分比",
  "Type 2": "类型 2",
  "Type 3": "类型 3",
  "Flat Damage Bonus": "固定伤害加成",
  "Percent Damage Bonus": "百分比伤害加成",
  "Convert Damage To...": "转化伤害为……",
  "Type": "类型",
  "Bonus Healing Done": "治疗加成",
  "Flat": "固定值",
  "Bonus Healing Received": "受到治疗加成",
  "Bonus Charges": "额外层数",
  "Immunities": "免疫",
  "+Max Charges": "+最大层数",
  "+%Healing/Resistances Per Charge": "每层 +% 治疗/抗性",
  "Special Effect": "特殊效果",
  "Aura/Curse": "光环/诅咒",
  "Max Charges": "最大层数",
  "+% Resistances": "+% 抗性",
  "+% Healing Received": "+% 受到治疗",
  "Shop Discount": "商店折扣",
  "Gold/Shards Retained": "保留金币/碎片",
  "100% Success Single Character Event Rolls": "单人事件判定 100% 成功",
  "Trigger Conditions": "触发条件",
  "Target": "目标",
  "Activation": "激活时机",
  "Amount to Trigger": "触发数值",
  "Any": "任意",
  "Card Type": "卡牌类型",
  "Below X% HP": "生命低于 X%",
  "Every Round": "每回合",
  "Every X Rounds": "每 X 回合",
  "On Round X": "在第 X 回合",
  "Frequency": "频率",
  "Every...": "每……",
  "Max Times Per Combat": "每次战斗最多次数",
  "Max Times Per Turn": "每回合最多次数",
  "Destroy": "销毁",
  "Never": "从不",
  "After X Uses": "使用 X 次后",
  "Start of Hero Turn": "英雄回合开始",
  "End of Hero Turn": "英雄回合结束",
  "Condition": "条件",
  "How many uses?": "使用多少次？",
  "When Triggered...": "触发时……",
  "Card Cost Reduction": "卡牌费用降低",
  "Cards to Reduce": "要降低费用的牌",
  "Cost Reduction": "费用降低",
  "Highest Cost": "最高费用",
  "Lowest Cost": "最低费用",
  "Permanently": "永久",
  "Only if cost ≥": "仅当费用 ≥",
  "Gain Energy": "获得能量",
  "Draw": "抽牌",
  "per energy used": "每消耗 1 点能量",
  "Discover": "发现",
  "By Type": "按类型",
  "Duplicate Played Card": "复制打出的牌",
  "From List": "从列表",
  "Discover What?": "发现什么？",
  "Cards": "卡牌",
  "Add/Remove Card…": "添加/移除卡牌…",
  "Add to Hand": "加入手牌",
  "Add to Deck": "加入牌库",
  "Cast": "施放",
  "Action": "动作",
  "No Change": "不改动",
  "Cost 0": "费用变为 0",
  "Cost 0 this turn": "本回合费用变为 0",
  "Reduce by 1": "费用 -1",
  "Reduce by 1 this turn": "本回合费用 -1",
  "Reduce by 2": "费用 -2",
  "Reduce by 2 this turn": "本回合费用 -2",
  "Reduce by 3": "费用 -3",
  "Reduce by 3 this turn": "本回合费用 -3",
  "Reduce by 4": "费用 -4",
  "Reduce by 4 this turn": "本回合费用 -4",
  "Reduce by 5": "费用 -5",
  "Reduce by 5 this turn": "本回合费用 -5",
  "Reduce by 6": "费用 -6",
  "Reduce by 6 this turn": "本回合费用 -6",
  "Reduce by 7": "费用 -7",
  "Reduce by 7 this turn": "本回合费用 -7",
  "Reduce by 8": "费用 -8",
  "Reduce by 8 this turn": "本回合费用 -8",
  "Reduce by 9": "费用 -9",
  "Reduce by 9 this turn": "本回合费用 -9",
  "Damage Target": "伤害目标",
  "Damage Target 2": "伤害目标 2",
  "Discovery Enchantment": "发现型附魔卡",
  "No ItemEnchantment (discovery card)": "不写 ItemEnchantment（发现型卡）",
  "X Aura/Curse": "X 光环/诅咒",
  "Damage X 1": "伤害 X 1",
  "Damage X 2": "伤害 X 2",
  "Use": "启用",
  "Source": "来源",
  "Multiplier": "倍率",
  "Heal Target": "治疗目标",
  "Heal Self": "治疗自身",
  "Apply Aura/Curse 1 to...": "施加光环/诅咒 1 给……",
  "Apply Aura/Curse 2 to...": "施加光环/诅咒 2 给……",
  "Apply Aura/Curse 3 to...": "施加光环/诅咒 3 给……",
  "Dispel": "驱散",
  "Chance": "概率",
  "Draw, Look, Discard & Discover": "抽牌、查看、弃牌与发现",
  "Draw Cards": "抽牌",
  "Look": "查看",
  "Discard": "弃牌",
  "Discard Cards": "弃置卡牌",
  "Discard Pile": "弃牌堆",
  "Top of Deck": "牌库顶",
  "Place": "放置",
  "Discover Cards": "发现卡牌",
  "Choose": "选择",
  "What?": "什么？",
  "From Where?": "从哪里？",
  "To Where?": "到哪里？",
  "Damage & Healing": "伤害与治疗",
  "Damage 1": "伤害 1",
  "Sides": "额外目标",
  "Ignore Block": "无视格挡",
  "Damage 2": "伤害 2",
  "Vampirism": "吸血",
  "Percentage": "百分比",
  "Self Health Loss": "自身生命损失",
  "Auras & Curses": "光环与诅咒",
  "Apply Aura 1 to…": "施加光环 1 给……",
  "Apply Curse 1 to…": "施加诅咒 1 给……",
  "Apply Aura 2 to…": "施加光环 2 给……",
  "Apply Curse 2 to…": "施加诅咒 2 给……",
  "Apply Aura 3 to…": "施加光环 3 给……",
  "Apply Curse 3 to…": "施加诅咒 3 给……",
  "Dispel from Target": "从目标驱散",
  "Auras": "光环",
  "Curses": "诅咒",
  "Dispel from…": "从……驱散",
  "Increase Target’s": "提升目标的",
  "Reduce Target’s": "降低目标的",
  "Transfer": "转移",
  "Steal": "偷取",
  "Audiovisual Effects": "视听效果",
  "SoundPreAction": "前置音效",
  "SoundPreActionFemale": "前置音效（女声）",
  "Sound": "音效",
  "Item Sound": "物品音效",
  "EffectPreAction": "前置特效",
  "EffectCaster": "施法者特效",
  "EffectCasterRepeat": "施法者重复特效",
  "EffectCastCenter": "施法中心特效",
  "EffectTarget": "目标特效",
  "EffectItemOwner": "物品持有者特效",
  "EffectTrail": "轨迹特效",
  "EffectTrailAngle": "轨迹角度",
  "Repeat Trail": "重复轨迹",
  "X Equals": "X 等于",
  "Choose one source per effect. The preview labels distinct formulas X, Y and Z. Most modifiers are percentages (50 = ×0.5). Total curse charges use a direct multiplier.": "每项效果可选一个来源。预览用 X、Y、Z 区分不同公式。多数倍率按百分比填写（50 表示 ×0.5），目标诅咒总层数直接填写倍数。",
  "New cards should use one X source per effect instead.": "新卡建议改为每个效果各自使用一个 X 来源。",
  "Special Value 1": "特殊值 1",
  "Special Value": "特殊值",
  "Modifier": "修正值",
  "Aura": "光环",
  "Aura 2": "光环 2",
  "Aura 3": "光环 3",
  "Curse": "诅咒",
  "Curse 2": "诅咒 2",
  "Curse 3": "诅咒 3",
  "Heal": "治疗",
  "Health Loss": "生命损失",
  "Special Value 2": "特殊值 2",
  "Special Value Global": "全局特殊值",
  "Draw Card": "抽牌",
  "Energy Recharge": "能量充能",
  "Advanced": "高级",
  "These are dangerous for you to touch, and should be ignored by most users. Explanations to come :D Check the": "这些属性改动有风险，大多数用户可以忽略。说明以后再补 :D 请参考",
  "CardData tab": "CardData 标签页",
  "of the": "中的",
  "DataText Reference": "DataText 参考表",
  "to see how these properties are used for vanilla cards.": "了解这些属性在原版卡牌中的用法。",
  "SummonAura": "召唤光环",
  "SummonAura2": "召唤光环 2",
  "SummonAura3": "召唤光环 3",
  "SummonAuraCharges": "召唤光环层数",
  "SummonAuraCharges2": "召唤光环层数 2",
  "SummonAuraCharges3": "召唤光环层数 3",
  "SummonUnit": "召唤单位",
  "SummonUnitNum": "召唤单位数量",
  "EffectPostCastDelay": "施放后特效延迟",
  "EffectPostTargetDelay": "目标特效延迟",
  "EffectRepeatDelay": "重复特效延迟",
  "EffectTrailSpeed": "轨迹速度",
  "Pet Model": "宠物模型",
  "Pet Offset": "宠物偏移",
  "Pet Size": "宠物大小",
  "Pull Target": "拉拽目标",
  "Push Target": "推开目标",
  "Card Number": "卡牌编号",
  "Description": "描述",
  "Description ID": "描述 ID",
  "Energy Cost For Show": "显示用能量费用",
  "Energy Reduction Permanent": "永久能量减免",
  "Energy Reduction Temporal": "临时能量减免",
  "Exhaust Counter": "耗尽计数",
  "Fluff": "修饰文本",
  "Fluff Percent": "修饰文本百分比",
  "Max In Deck": "牌库中最大数量",
  "SKU (DLC)": "SKU（DLC）",
  "Is Pet Attack": "是否为宠物攻击",
  "Is Pet Cast": "是否为宠物施法",
  "Lazy": "延迟加载",
  "Modified By Trait": "被天赋修改",
  "Move To Center": "移至中央",
  "Pet Front": "宠物在前",
  "Pet Invert": "宠物翻转",
  "Playable": "可打出",
  "Show In Tome": "在图鉴中显示",
  "Starter": "起始牌",
  "Visible": "可见",
  "Corrupted": "腐化",
  "End Turn": "结束回合",
  "Energy Reduction To Zero Permanent": "永久降至 0 费用",
  "Energy Reduction To Zero Temporal": "临时降至 0 费用",
  "Flip Sprite": "翻转卡图",
  "Kill Pet": "杀死宠物",
  "Only In Weekly": "仅在每周挑战中",
  "Self Kill (hidden) (seconds)": "自毁（隐藏）（秒）",
  "Drop Only (does not appear in shop)": "仅掉落（不出现在商店）",
  "QuestItem": "任务物品",
  "OnlyAddItemToNPCs": "仅添加给 NPC",
  "EffectCasterDelay": "施法者特效延迟",
  "EffectTargetDelay": "目标特效延迟",
  "Close": "关闭",
  "File Upload": "文件上传",
  "clear JSON input": "清空 JSON 输入",
  "Paste JSON here...": "在此粘贴 JSON……",
  "control for uploading sprites": "上传卡图的控件",
  "upload sprite": "上传卡图",
  "Lock the card with its upgrades, so that changing this value will change it for all of them.": "将卡牌与其升级版锁定，修改此值会同步修改所有升级版。",
  "Warrior/Mage/Healer/Scout can be crafted in the forge by the respective class; items can be found in shops. Boon/Injury/Special/ Enchantment can only be added by other cards or items.": "战士/法师/治疗者/斥候可由对应职业在锻造台制作；物品可在商店找到。祝福/伤病/特殊/附魔只能由其他卡牌或物品添加。",
  "Doesn't appear to actually function ingame :(.": "看起来在游戏里实际不起作用 :(。",
  "Recharge: energy gain when card is played.": "充能：打出卡牌时获得的能量。",
  "AtO only shows descriptions for once per combat, but there's code suggesting this works with other values. Untested.": "游戏只为“每场战斗一次”显示描述，但代码显示其他值也可能有效，未测试。",
  "AtO only shows descriptions for 1-3 times per turn, but there's code suggesting this works with other values. Untested.": "游戏只为“每回合 1-3 次”显示描述，但代码显示其他值也可能有效，未测试。",
  "Reduces card cost after initial draw at start of turn.": "回合开始初次抽牌后降低卡牌费用。",
  "Discard takes priority over vanish if you set both (I think?). Set discard to -1 to allow user to discard any number of seen cards.": "同时设置时弃牌优先于消耗（大概？）。将弃牌设为 -1 可让玩家弃掉任意数量的已见牌。",
  "I have no idea what will happen if you select 'None' or 'All' as the damage type.": "我不知道把伤害类型选成 None 或 All 会发生什么。",
  "Percentage of damage done that user will heal for.": "按造成伤害的百分比回血。",
  "Ignores block.": "无视格挡。",
  "Removes this number of auras/curses, starting from the top left. Set to -1 to remove all.": "从左上角开始移除对应数量的光环/诅咒，设为 -1 可全部移除。",
  "Percentage increase, same as Yogger’s meat.": "百分比提升，和 Yogger 的肉一样。",
  "Percentage decrease, same as Yogger’s meat.": "百分比降低，和 Yogger 的肉一样。",
  "Repeat the visual effect on the caster?": "在施法者身上重复播放特效？",
  "Maybe puts the visual effect in the middle? But not sure. Holy Nova and Ball Lightning use this.": "也许把特效放在中间？不确定。圣光新星和闪电球用了这个。",
  "Side Menu": "侧边菜单",
  "Preview": "预览",
  "Preview sound": "试听音效",
  "Play full sound": "试听整段音效",
  "Preview effect": "预览特效",
  "Effect preview": "特效预览",
  "Choose an effect to preview": "选择一个特效即可即时预览",
  "No preview for this effect": "该特效暂无可用预览资源",
  "approximate preview": "近似预览",
  "static frame": "静态帧",
  "Stop": "停止",
  "Card List": "卡牌列表",
  "Error reading file: ": "读取文件出错：",
  "sprite with this name already exists. do you want to overwrite?": "同名卡图已存在，是否覆盖？",
  "Are you sure?": "确定吗？",
  "Create Upgrades: are you sure?": "创建升级版：确定吗？",
  "CARD: ": "卡牌：",
  "Unable to retrieve vanilla card sprite: ": "无法获取原版卡牌卡图：",
  "! Error: ": "！错误：",
  "Curse Spell": "诅咒法术",
  "Friend (not self)": "队友（不含自己）",
  "Aura Curse Yours": "你身上的光环/诅咒",
  "Aura Curse Target": "目标身上的光环/诅咒",
  "Your Speed": "你的速度",
  "Your Missing Health": "你缺失的生命",
  "Cards Discarded By This": "由此弃置的卡牌",
  "Cards Vanished By This": "由此消耗的卡牌",
  "Cast Card": "施放卡牌",
  "After Casting Card": "施放卡牌后",
  "When Hand Emptied": "手牌清空时",
  "Applies Aura/Curse...": "施加光环/诅咒……",
  "Blood For Blood": "以血还血",
  "Book of the Dead": "亡者之书",
  "Child of the Storm": "风暴之子",
  "Command and Conquer": "指挥征服",
  "Cull the Weak": "屠宰弱者",
  "Curse of Agony": "痛苦诅咒",
  "Curse of Decay": "腐朽诅咒",
  "Curse of Elements": "元素诅咒",
  "Curse of Exhaustion": "力竭诅咒",
  "Curse of Fragility": "脆弱诅咒",
  "Curse of Madness": "疯狂诅咒",
  "Curse of Shadows": "暗影诅咒",
  "Curse of Torment": "折磨诅咒",
  "Curse of Vulnerability": "易伤诅咒",
  "Curse of Weakness": "虚弱诅咒",
  "Cursed Card": "诅咒卡牌",
  "Dinner is Ready!": "晚餐准备好了！",
  "Energy Shield": "能量护盾",
  "Fan the Flames": "煽风点火",
  "Feed The Rich": "劫富",
  "Fists of the Damned": "被诅咒者的铁拳",
  "Flaming Aura": "烈焰光环",
  "Give To The Poor": "济贫",
  "Gold and Shards": "金币与碎片",
  "Hide and Seek": "捉迷藏",
  "Hit and Run": "打带跑",
  "Let the Feast Begin!": "盛宴开始！",
  "Mark the Prey": "标记猎物",
  "Praise the Sun": "赞美太阳",
  "Protect from Evil": "辟邪",
  "Purge the Weak": "净化弱者",
  "Purge the Wicked": "净化邪恶",
  "Save It For Later": "留到以后",
  "Sea Curse": "海洋诅咒",
  "Sharing Is Caring": "分享即关怀",
  "Silencing Aura": "沉默光环",
  "Slice and Dice!": "碎尸万段！",
  "The Anvil": "铁砧",
  "The Chosen One": "天选之子",
  "The Dark One": "黑暗之人",
  "The Defiler": "亵渎者",
  "The Encyclopedia": "百科全书",
  "The Hunt": "狩猎",
  "The Juggernaut": "主宰",
  "The One": "唯一",
  "The Polluter": "污染者",
  "The Porcupine": "豪猪",
  "The Proficient": "熟练者",
  "The Wall": "壁垒",
  "The Wolfslayer": "屠狼者",
  "Undying Will": "不屈意志",
  "Winter Is Coming": "凛冬将至",
  "All damage": "全部伤害",
  "damage": "伤害",
  "When you die, retain an additional": "死亡时额外保留",
  "gold and shards": "金币与碎片",
  "on monsters have": "怪物身上的",
  "on heroes have": "英雄身上的",
  "all resist and": "全部抗性与",
  "Transform damage to": "转化伤害为",
  "[Damage with hit]": "[命中时伤害]",
  "[When hit]": "[受击时]",
  "[When you block]": "[格挡时]",
  "[When you heal a hero]": "[治疗英雄时]",
  "[When healed]": "[被治疗时]",
  "[When evaded]": "[闪避时]",
  "Card": "卡牌",
  "Card + Upgrades": "卡牌及升级版",
  "All Cards": "全部卡牌",
  "Download": "下载",
  "Delete": "删除",
  "Back": "后排",
  "Yes": "是",
  "Anywhere": "任意位置",
  "Info": "信息",
  "Characters": "角色",
  "Content": "内容",
  "Language": "语言",
  "Chinese interface": "中文界面",
  "Changes take effect immediately": "切换后立即生效",
  "Automatically creates upgrades based on current card. Very basic.": "根据当前卡牌自动创建升级版（功能很基础）。",
  "Delete: yes or no?": "删除：确定吗？",
  "Delete all: yes or no?": "全部删除：确定吗？",
  "Deal": "造成",
  "HP": "生命",
  "Upgrades": "升级",
  "and extract it to": "然后解压到",
  "add a new card": "新建一张卡牌",
  "all resist and": "全部抗性与",
  "card list": "卡牌列表",
  "download it": "点击下载，",
  "extra discount": "额外折扣",
  "gold and shards": "金币与碎片",
  "healing received per charge": "每层受到治疗",
  "of your HP": "你的生命",
  "When you die, retain an additional": "死亡时额外保留",
  "The easiest way to use the custom content creator is to": "最简单的用法是",
  "When you are happy with your card (and its upgrades, which can be viewed from the": "对卡牌（及其升级版，可在",
  "All damage": "全部伤害",
  "All heroes recover": "全体英雄恢复",
  "All resistances": "全部抗性",
  "lowest HP hero recovers": "生命最低的英雄恢复",
  "lowest HP monster recovers": "生命最低的怪物恢复",
  "recover": "恢复",
  "resurrect with": "复活并恢复",
  "When you play a": "当你打出一张",
  "You lose": "你失去",
  "Lasts 1 use": "持续 1 次使用",
  "Lasts one turn": "持续 1 回合",
  "Once per combat": "每场战斗一次",
  "Twice per combat": "每场战斗两次",
  "Thrice per combat": "每场战斗三次",
  "1 time/turn": "每回合 1 次",
  "Combat end": "战斗结束时",
  "Combat start": "战斗开始时",
  "Every turn": "每个回合",
  "First turn": "首回合",
  "OC": "过载",
  "When you evade": "闪避时",
  "Jump (+X%)": "跳跃（+X%）",
  "Ignore block": "无视格挡",
  "Self heal": "自身治疗",
  "Heal sides": "治疗侧边目标",
  "Purge": "净化",
  "Purge all": "净化全部",
  "Dispel all": "驱散全部",
  "Discard any of them": "可弃掉其中任意数量",
  "Max. charges": "最大层数",
  "Chain": "连锁",
  "Front": "前排",
  "Middle": "中排",
  "Lose": "失去",
  "Escapes": "逃脱",
  "Immortal": "不朽",
  "Elemental Proliferation": "元素扩散",
  "Double target": "双倍目标",
  "Triple target": "三倍目标",
  "Double your": "使你的数值翻倍",
  "Triple your": "使你的数值变为三倍",
  "Kill hero's pet (": "杀死英雄的宠物（",
  "100% success in single character event rolls": "单人事件判定 100% 成功",
  "(no name)": "（未命名）",
  // 卡面目标/类型标签（由 Enums.CardTypeFull / CardTargetPosition 拼出，整段匹配）
  "Hero": "英雄", "Unit": "单位", "Other Monster": "其他怪物",
  "Front Hero": "前排英雄", "Front Monster": "前排怪物", "Front Unit": "前排单位",
  "Middle Hero": "中排英雄", "Middle Monster": "中排怪物", "Middle Unit": "中排单位",
  "Back Hero": "后排英雄", "Back Monster": "后排怪物", "Back Unit": "后排单位",
  "Flask": "药瓶", "Echo Spell": "回响法术", "Buff": "增益", "Debuff": "减益",
  "Select sprite...": "选择卡图……",
  "No card found": "没有匹配的卡牌",
  "Search": "搜索"
};
  if (window.ATO_CUSTOM_EXTRA_DICT) Object.assign(DICT, window.ATO_CUSTOM_EXTRA_DICT);
  // 德语层：界面文案 / 枚举 / 描述短语由 i18n-de.js 提供（术语对齐游戏官方德语包），
  // 卡名由 i18n-cards-de.js 提供（直接取自游戏 resources.assets 的官方 de_cards）。
  const DE = window.ATO_DICT_DE || {};
  if (window.ATO_ENUM_DE) {
    Object.keys(window.ATO_ENUM_DE).forEach(function (k) { DE[k] = window.ATO_ENUM_DE[k]; });
  }
  const extraLabels = {
    'Card set': ['套组', 'Kartenset'],
    'Default set': ['默认套组', 'Standardset'],
    'New card set': ['新建套组', 'Neues Kartenset'],
    'Manage card set': ['管理当前套组', 'Aktuelles Set verwalten'],
    'Set name': ['套组名称', 'Setname'],
    'Create and switch': ['创建并切换', 'Erstellen und wechseln'],
    'Copy and switch': ['复制并切换', 'Kopieren und wechseln'],
    'Rename set': ['重命名', 'Umbenennen'],
    'Duplicate set': ['复制套组', 'Set kopieren'],
    'Delete set': ['删除套组', 'Set löschen'],
    'Cancel': ['取消', 'Abbrechen'],
    'Clear current set': ['清空当前套组', 'Aktuelles Set leeren'],
    'Clear all cards and images in this set?': ['确认清空当前套组的所有卡牌和图片？', 'Alle Karten und Bilder dieses Sets entfernen?'],
    'Start empty. Your current set stays saved in this browser.': ['创建空白套组。当前套组会保存在这个浏览器里，随时可以切回。', 'Mit einem leeren Set beginnen. Das aktuelle Set bleibt in diesem Browser gespeichert.'],
    'Card sets are saved in this browser. Export each set for backup.': ['套组自动保存在这个浏览器里。备份时请分别导出各套组。', 'Sets werden in diesem Browser gespeichert. Zur Sicherung jedes Set einzeln exportieren.'],
    'Cards and custom images are copied. Changes stay separate.': ['复制当前套组的卡牌和自定义图片。修改副本不会影响原套组。', 'Karten und eigene Bilder werden kopiert. Änderungen bleiben getrennt.'],
    'This permanently deletes its cards and images. Type the set name to confirm.': ['删除后将失去这套卡牌和自定义图片。请输入完整套组名称确认。', 'Karten und Bilder werden dauerhaft gelöscht. Zur Bestätigung den Setnamen eingeben.'],
    'Enter the exact set name.': ['请输入与当前套组完全一致的名称。', 'Den genauen Setnamen eingeben.'],
    'Enter a set name.': ['请输入套组名称。', 'Einen Setnamen eingeben.'],
    'A set with that name already exists.': ['该套组名称已存在，请换个名称。', 'Ein Set mit diesem Namen existiert bereits.'],
    'Saving card set': ['正在保存套组', 'Set wird gespeichert'],
    'Loading card set': ['正在切换套组', 'Set wird geladen'],
    'Saved in this browser': ['已保存在当前浏览器', 'In diesem Browser gespeichert'],
    'Card set not saved': ['套组未保存', 'Set nicht gespeichert'],
    'Retry save': ['重试保存', 'Erneut speichern'],
    'Unable to read the selected image.': ['图片读取失败，请检查 PNG 文件。', 'Das ausgewählte Bild konnte nicht gelesen werden.'],
    'Cannot import these files. Check the card JSON and images.': ['导入失败，请检查卡牌 JSON 和图片文件。', 'Import fehlgeschlagen. Bitte Karten-JSON und Bilder prüfen.'],
    'This set changed in another tab. Export your edits before reloading.': ['另一个标签页已修改此套组。请先导出当前编辑的卡牌，再刷新页面。', 'Das Set wurde in einem anderen Tab geändert. Vor dem Neuladen die Änderungen exportieren.'],
    'Save failed. Keep this page open and export your edits.': ['保存失败，请保留本页面并先导出卡牌备份。', 'Speichern fehlgeschlagen. Diese Seite offen lassen und Änderungen exportieren.'],
    'Cannot open this card set. Check browser storage and reload.': ['无法打开套组，请检查浏览器的存储权限和剩余空间后刷新。', 'Set nicht verfügbar. Browserspeicher und Berechtigungen prüfen und neu laden.'],
    'Immortal (cannot be killed)': ['永恒（不会被杀死）', 'Unsterblich (kann nicht getötet werden)'],
    'Innate to this pet': ['该宠物天生具备此效果', 'Angeborene Eigenschaft dieses Begleiters'],
    'Requires Obeliskial Content with PetImmortal support': ['需要支持 PetImmortal 的 Obeliskial Content', 'Benötigt Obeliskial Content mit PetImmortal-Unterstützung'],
    'Specific aura or curse': ['指定光环或诅咒', 'Einzelne Aura oder einzelner Fluch'],
    'Reduce on self': ['减少自身状态', 'Bei dir verringern'],
    'Spellsword is always cleared after damage.': ['法术之剑在伤害结算后全部清除，不能按比例减少。', 'Zauberschwert wird nach dem Schaden vollständig entfernt.'],
    '0 or 100 clears the selected status. Choose None to disable.': ['填 0 或 100 会清除所选状态。选「无」关闭效果。', '0 oder 100 entfernt den Status. „Keine“ deaktiviert den Effekt.'],
    'Increase': ['增加', 'Erhöhen'], 'Reduce': ['减少', 'Verringern'], 'Recipient': ['作用对象', 'Empfänger'],
    'Set increase': ['设置增幅', 'Übernehmen'], 'Stack adjustments': ['指定层数增减', 'Stapel anpassen'],
    'Uses a status slot and an X formula. +100% doubles the stacks.': ['占用一个状态栏位和一个 X 公式。增加 100% 即翻倍。', 'Belegt einen Statusplatz und eine X-Formel. +100 % verdoppelt die Stapel.'],
    'Add adjustment': ['添加增减', 'Anpassung hinzufügen'], 'Remove adjustment': ['移除此项', 'Anpassung entfernen'],
    'Adjustment': ['增减方式', 'Anpassung'], 'Stacks': ['层数', 'Stapel'],
    'Reduction leaves at least one stack on self. Increase applies your stacks plus the amount to the target.': ['减少自身层数时至少保留 1 层。增加时，向目标施加自身层数与填写层数之和。', 'Beim Verringern bleibt dir mindestens ein Stapel. Beim Erhöhen erhält das Ziel deine Stapel plus den eingetragenen Wert.'],
    'Select an aura or curse.': ['请先选择光环或诅咒。', 'Wähle eine Aura oder einen Fluch.'],
    'No free status slot. Existing effects were kept.': ['没有空闲的同类状态栏位。已保留原有效果。', 'Kein passender Statusplatz frei. Die Effekte bleiben unverändert.'],
    'No free X formula. Existing effects were kept.': ['没有空闲的 X 公式。已保留原有效果。', 'Keine X-Formel frei. Die Effekte bleiben unverändert.'],
    'Apply to target': ['对目标施加', 'Auf das Ziel anwenden'],
    'Your stacks': ['自身层数', 'Eigene Stapel'], 'Target stacks': ['目标层数', 'Stapel des Ziels'],
    'Reduce your': ['减少自身的', 'Verringere eigene'], 'Convert all curses into': ['将所有诅咒转化为', 'Verwandle alle Flüche in'],
    'Stacks of Stolen Auras': ['偷取的光环总层数', 'Stapel gestohlener Auren'], 'Stolen Auras': ['偷取的光环数量', 'Gestohlene Auren'],
    'Transferred Curses': ['转移的诅咒数量', 'Übertragene Flüche'], 'Purged Auras': ['净化的光环数量', 'Entfernte Auren'],
    'Sacrificed Health': ['献祭的生命值', 'Geopferte LP'], 'Total Curse Charges on Target': ['目标诅咒总层数', 'Fluchstapel des Ziels'],
    'Cards Played Last Turn': ['上回合打出的牌数', 'Im letzten Zug gespielte Karten'], 'Nightmare Echoes played': ['打出的梦魇回响数量', 'Gespielte Albtraumechos'],
    'Add to top of deck': ['置于牌堆顶', 'Oben aufs Deck legen'], 'Add to discard pile': ['放入弃牌堆', 'Auf den Ablagestapel legen'],
    'Magic Knight': ['魔法骑士', 'Magieritter'], 'Dust': ['粉尘', 'Staub'], 'Cardrandom': ['随机卡牌', 'Zufällige Karte'],
    'How many turns?': ['持续回合数', 'Anzahl der Züge'], 'Uses (0 = unlimited)': ['触发次数（0 为不限）', 'Einsätze (0 = unbegrenzt)'],
    'Spellsword': ['法术之剑', 'Zauberschwert'], 'Infuse': ['灌注', 'Einflößen'],
    'Haste': ['急速', 'Eile'], 'Daze': ['晕眩', 'Benommenheit'], 'Insane': ['疯狂', 'Wahnsinn'], 'Chill': ['冰冻', 'Frost'],
    'Invulnerable (unremovable)': ['无敌（不可移除）', 'Unverwundbarkeit (nicht entfernbar)'],
    'Lucky Scarab': ['幸运圣甲虫', 'Glücksskarabäus'], 'Resonance': ['共鸣', 'Resonanz'],
    'Blue Rune': ['蓝色符文', 'Blaue Rune'], 'Green Rune': ['绿色符文', 'Grüne Rune'], 'Red Rune': ['红色符文', 'Rote Rune'],
    'Blunt Resist': ['打击抗性', 'Schlagwiderstand'], 'Cold Resist': ['寒冰抗性', 'Kältewiderstand'],
    'Fire Resist': ['火焰抗性', 'Feuerwiderstand'], 'Holy Resist': ['神圣抗性', 'Heiligwiderstand'],
    'Lightning Resist': ['闪电抗性', 'Blitzwiderstand'], 'Mind Resist': ['心灵抗性', 'Psychowiderstand'],
    'Piercing Resist': ['刺击抗性', 'Stichwiderstand'], 'Shadow Resist': ['暗影抗性', 'Schattenwiderstand'],
    'Slashing Resist': ['斩击抗性', 'Schnittwiderstand'], 'Stanza': ['诗节', 'Strophe'],
    'Enemy Stanza I': ['敌方诗节 I', 'Gegnerische Strophe I'], 'Enemy Stanza II': ['敌方诗节 II', 'Gegnerische Strophe II'],
    'Enemy Stanza III': ['敌方诗节 III', 'Gegnerische Strophe III'], 'Stealth Bonus': ['潜行加成', 'Tarnbonus'],
    'Exhaust': ['衰竭', 'Erschöpfung'], 'Exposed': ['揭穿', 'Entblößt'], 'Leech': ['吸血', 'Saugen'],
    'Paralyze': ['麻痹', 'Lähmung'], 'Reloading': ['重新加载中', 'Nachladen'], 'Rust': ['锈蚀', 'Rost'],
    'Sight (hero)': ['预见（英雄）', 'Sicht (Held)'], 'Sleep': ['睡眠', 'Schlaf'],
    'Hero with least Block': ['格挡最低的英雄', 'Held mit dem geringsten Block'],
    'SelfEnemy (??? e.g. Hexproof)': ['自身（敌方）', 'Selbst (Gegner)'],
    'Applies a curse': ['施加诅咒时', 'Beim Verfluchen'], 'Combat corruption round start': ['腐化战斗轮开始时', 'Rundenbeginn im Verderbniskampf'],
    'Leech explosion': ['吸血引爆时', 'Bei Saugen-Explosion'], 'Character killed': ['角色死亡时', 'Beim Tod eines Charakters'],
    'Combat card played': ['打出战斗牌时', 'Beim Ausspielen einer Kampfkarte'], 'Block depleted': ['格挡耗尽时', 'Wenn der Block aufgebraucht ist'],
    'After dealing cards': ['发牌后', 'Nach dem Austeilen'], 'Physical damage taken': ['受到物理伤害时', 'Bei physischem Schaden'],
    'Elemental damage taken': ['受到元素伤害时', 'Bei Elementarschaden'], 'Mystical damage taken': ['受到神秘伤害时', 'Bei mystischem Schaden'],
    'Manual activation': ['手动触发', 'Manuelle Aktivierung'], 'Overhealed': ['受到过量治疗时', 'Bei Überheilung'],
    'Automatic pet activation': ['宠物自动触发时', 'Bei automatischer Haustieraktivierung'], 'After casting an Echo Spell': ['施放回响法术后', 'Nach einem Echozauber'],
    'Echo Spell (overpowered)': ['回响法术（强化）', 'Echozauber (verstärkt)'], 'Echo Spell (economy)': ['回响法术（节能）', 'Echozauber (sparsam)'],
    'Aura/Curse 2': ['光环／诅咒 2', 'Aura/Fluch 2'], 'Aura/Curse 3': ['光环／诅咒 3', 'Aura/Fluch 3'],
    'Item caster effect': ['物品施放者特效', 'Gegenstandseffekt beim Anwender'], 'Item target effect': ['物品目标特效', 'Gegenstandseffekt beim Ziel'],
    'Alternate art · preview only': ['同名卡图 · 仅供预览', 'Alternativbild · Nur Vorschau'], 'No original art available': ['暂无原图', 'Kein Originalbild verfügbar']
  };
  Object.assign(extraLabels, window.ATO_EFFECTS.labels);
  for (const [key, labels] of Object.entries(extraLabels)) {
    DICT[key] = labels[0];
    DE[key] = labels[1];
  }
  const ATTRS = ['placeholder', 'title', 'aria-label', 'data-bs-title', 'data-bs-content', 'alt'];
  const SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEMPLATE: 1 };
  // 语言：'en' | 'zh' | 'de'。切换靠 localStorage + reload，所以页面生命周期内不会变。
  function readLang() {
    const v = localStorage.getItem('atoCustomLangV3');
    if (v === 'zh' || v === 'de' || v === 'en') return v;
    // 兼容旧版本只存 zh/en 的键
    return localStorage.getItem('atoCustomLangV2') === 'zh' ? 'zh' : 'en';
  }
  const lang = readLang();
  const enabled = lang === 'zh';     // 中文专属逻辑：中文搜索、中文名提示等
  const localized = lang !== 'en';   // 是否做显示翻译（中文或德语）

  function norm(s) {
    return String(s).replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
  }
  const NDICT = {};
  Object.keys(DICT).forEach(function (k) { NDICT[norm(k)] = DICT[k]; });
  const NDICT_DE = {};
  Object.keys(DE).forEach(function (k) { NDICT_DE[norm(k)] = DE[k]; });

  // 卡面目标标签由「位置 + 单位类型」拼成（Slowest Monster / Least HP Hero …），
  // 两个词都来自 Enums，单独出现时另有词条，组合形式在这里统一拼。
  const POS_ZH = {
    Front: '前排', Middle: '中排', Back: '后排', Random: '随机', Anywhere: '任意',
    Slowest: '速度最慢', Fastest: '速度最快', 'Least HP': '生命最低', 'Most HP': '生命最高'
  };
  const SIDE_ZH = { Hero: '英雄', Monster: '怪物', Unit: '单位' };
  // 带「的」更符合中文语序：速度最慢的怪物 / 生命最高的英雄
  const POS_DE = { Slowest: 1, Fastest: 1, 'Least HP': 1, 'Most HP': 1 };
  const POS_SIDE_RE = /^(Front|Middle|Back|Random|Anywhere|Slowest|Fastest|Least HP|Most HP)\s+(Hero|Monster|Unit)$/;
  // 德语要按名词性别变格，逐词拼会出错（Langsamste Held ✗），所以整组列出。
  const POS_SIDE_DE = {
    Front: { Hero: 'Held (vorne)', Monster: 'Monster (vorne)', Unit: 'Einheit (vorne)' },
    Middle: { Hero: 'Held (mitte)', Monster: 'Monster (mitte)', Unit: 'Einheit (mitte)' },
    Back: { Hero: 'Held (hinten)', Monster: 'Monster (hinten)', Unit: 'Einheit (hinten)' },
    Random: { Hero: 'Zufälliger Held', Monster: 'Zufälliges Monster', Unit: 'Zufällige Einheit' },
    Anywhere: { Hero: 'Held (beliebig)', Monster: 'Monster (beliebig)', Unit: 'Einheit (beliebig)' },
    Slowest: { Hero: 'Langsamster Held', Monster: 'Langsamstes Monster', Unit: 'Langsamste Einheit' },
    Fastest: { Hero: 'Schnellster Held', Monster: 'Schnellstes Monster', Unit: 'Schnellste Einheit' },
    'Least HP': { Hero: 'Held mit wenigsten LP', Monster: 'Monster mit wenigsten LP', Unit: 'Einheit mit wenigsten LP' },
    'Most HP': { Hero: 'Held mit meisten LP', Monster: 'Monster mit meisten LP', Unit: 'Einheit mit meisten LP' }
  };

  // ---- 名词层：卡名 / 卡图名（仅用于显示）----
  // 游戏靠英文 key 识别内容（Id / Sprite / 枚举值），所以这一层只做「显示翻译」：
  // 表单里的 Name、写进 JSON 的字段、select 的 value 永远是英文原文。
  const ZH_CARD = window.ATO_CARD_ZH || {};
  // 官方语言包没覆盖的新卡（Sands of Ulminin 等）用补充译名补上，键为 slug 名。
  if (window.ATO_CARD_ZH_EXTRA) {
    Object.keys(window.ATO_CARD_ZH_EXTRA).forEach(function (k) { ZH_CARD[k] = window.ATO_CARD_ZH_EXTRA[k]; });
  }
  const ZH_CARD_EN = window.ATO_CARD_EN_ZH || {};
  const assets = window.ATO_VANILLA_ASSETS;
  Object.assign(ZH_CARD, assets.zh.cards, window.ATO_GAME_DATA.titles);
  const ZH_SPRITE = Object.assign(window.ATO_SPRITE_ZH || {}, assets.zh.sprites);
  const DE_CARD = Object.assign(window.ATO_CARD_DE || {}, assets.de.cards, window.ATO_GAME_DATA.german);
  function slugKey(s) {
    return String(s == null ? '' : s).toLowerCase().replace(/[^a-z0-9]/g, '');
  }
  // 原版卡表里有一批带 mnp / v2mnp 后缀的条目，去掉后缀再查一次能多覆盖一部分。
  function nameKeys(name, id) {
    const keys = [];
    const reference = String(name || '').match(/^rptd_c_(.+)_name$/);
    if (reference) keys.push(reference[1]);
    if (id) keys.push(String(id).toLowerCase());
    if (name) keys.push(slugKey(name));
    const stripped = [];
    for (const k of keys) {
      const s = k.replace(/(v2)?mnp[ab]?$/, '');
      if (s && s !== k && keys.indexOf(s) < 0 && stripped.indexOf(s) < 0) stripped.push(s);
    }
    return keys.concat(stripped);
  }
  function cardNameZh(name, id) {
    const raw = (name == null ? '' : String(name));
    if (!localized || !raw) return raw;
    const keys = nameKeys(raw, id);
    if (lang === 'de') {
      // 德语只认官方 de_cards 表：用户自建卡的名字没有德语来源，必须原样显示，
      // 也不能落到通用词表（否则起名 "Speed" 会被翻成 Tempo）。
      for (const k of keys) { if (k && DE_CARD[k]) return DE_CARD[k]; }
      return raw;
    }
    for (const k of keys) { if (k && ZH_CARD[k]) return ZH_CARD[k]; }
    if (ZH_CARD_EN[raw]) return ZH_CARD_EN[raw];
    for (const k of keys) { if (k && ZH_SPRITE[k]) return ZH_SPRITE[k]; }
    const nk = norm(raw);
    if (nk && Object.prototype.hasOwnProperty.call(NDICT, nk)) return NDICT[nk];
    return raw;
  }
  function spriteNameZh(name, key) {
    const raw = (name == null ? '' : String(name));
    if (!localized) return raw;
    const k = String((key || name || '')).toLowerCase();
    if (lang === 'de') {
      const de = assets.de.sprites[k] || DE_CARD[k] || DE_CARD[slugKey(k)] || DE_CARD[slugKey(raw)];
      return de || raw;
    }
    const zh = ZH_SPRITE[k] || ZH_SPRITE[slugKey(k)] || ZH_CARD[slugKey(k)] || ZH_SPRITE[slugKey(raw)];
    return zh || raw;
  }
  window.atoCardName = cardNameZh;

  window.atoSpriteName = spriteNameZh;
  window.atoIsZh = function () { return enabled; };

  // 少量带数字的运行时描述（卡牌预览由 JS 拼出来）用规则兜底。
  const RULES = [
    [/^Deal\s+(\d+|X)\s+damage$/i, '造成 $1 点伤害'],
    [/^Heal\s+(\d+|X)\s+HP$/i, '恢复 $1 点生命'],
    [/^Lose\s+(\d+|X)\s+HP$/i, '失去 $1 点生命'],
    [/^Draw\s+(\d+|X)\s+cards?$/i, '抽 $1 张牌'],
    [/^(\d+|X)\s+damage$/i, '$1 点伤害']
  ];
  // 德语语序不同（数量在前、名词在后），规则单独一套。
  const RULES_DE = [
    [/^Deal\s+(\d+|X)\s+damage$/i, 'Verursacht $1 Schaden'],
    [/^Heal\s+(\d+|X)\s+HP$/i, 'Heilt $1 LP'],
    [/^Lose\s+(\d+|X)\s+HP$/i, 'Verliert $1 LP'],
    [/^Draw\s+(\d+|X)\s+cards?$/i, 'Zieht $1 Karten'],
    [/^(\d+|X)\s+damage$/i, '$1 Schaden']
  ];

  // 卡牌预览的描述是由「文字片段 + 图标 + 数字」拼出来的（Deal / <span>10</span> / 图标），
  // 所以这里按「整段文本节点」做短语级对照，再用数字规则兜底，最后才落到词级替换。
  const DESC_DICT = {
    "Deal": "造成", "Apply": "施加", "Grant": "给予", "Gain": "获得", "You gain": "你获得",
    "You suffer": "你承受", "Suffer": "承受", "Heal": "治疗", "Self heal": "自我治疗",
    "recover": "恢复", "recover +": "恢复 +",
    "All heroes recover": "所有英雄恢复", "All heroes recover +": "所有英雄恢复 +",
    "lowest HP hero recovers": "生命最低的英雄恢复", "lowest HP hero recovers +": "生命最低的英雄恢复 +",
    "lowest HP monster recovers": "生命最低的怪物恢复", "lowest HP monster recovers +": "生命最低的怪物恢复 +",
    "Draw": "抽", "Discard": "弃掉", "Vanish": "消耗", "Put": "放置", "Place": "放置",
    "Shuffle": "洗入", "Summon": "召唤", "Purge": "净化", "Purge your": "净化你的",
    "Dispel": "驱散", "Dispel your": "驱散你的", "Steal": "窃取", "Transfer": "转移",
    "Transform": "转化", "Transform damage to": "将伤害转化为", "Ignore block": "无视格挡",
    "Immortal": "不朽", "Max HP": "最大生命", "HP": "生命", "X HP": "X 生命",
    "Lose": "失去", "Lose X HP": "失去 X 生命", "You lose": "你失去",
    "Speed": "速度", "Target loses": "目标失去", "Target sides": "目标两侧",
    "All damage": "所有伤害", "All resistances": "所有抗性", "all resist and": "所有抗性且",
    "Max. charges": "最大充能", "charges": "充能", "Requires": "需要", "Look": "查看",
    "Pick": "选择", "Discover": "发现", "Duplicate": "复制", "Reveal": "展示",
    "Put a copy of it into your hand": "将复制放入你的手牌",
    "into your hand": "放入你的手牌", "put it into your hand": "放入你的手牌",
    "on top of your deck": "置于你的牌堆顶", "place it on top of your deck": "置于你的牌堆顶",
    "and put it at top of target's deck": "并置于目标牌堆顶",
    "and shuffle it in target's deck": "并洗入目标牌堆", "and vanish": "并消耗",
    "until discarded": "直到被弃掉", "extra discount": "额外折扣", "gold and shards": "金币与碎片",
    "healing received per charge": "每层充能获得的治疗", "of your HP": "你的生命",
    "random hero gains": "随机英雄获得", "resurrect with": "以……复活", "resurrect with +": "以……复活 +",
    "When you die,": "当你死亡时，", "When you die, retain an additional": "当你死亡时，额外保留",
    "When you play a": "当你打出", "If you play a": "如果你打出", "Split your": "平分你的",
    "Double target": "双倍目标", "Triple target": "三倍目标",
    "Double your": "使你的数值翻倍", "Triple your": "使你的数值变为三倍",
    "Escapes": "逃脱", "Immune to:": "免疫：", "Cast card": "打出牌",
    "Discard any of them": "弃掉其中任意张", "Discard X": "弃掉 X 张", "Draw X": "抽 X 张",
    "Heal X": "治疗 X", "Vanish X": "消耗 X", "Self heal X": "自我治疗 X",
    "Heal sides": "治疗两侧", "Heal yourself for": "你恢复",
    "Increase aura charges by": "光环充能增加", "Reduce aura charges by": "光环充能减少",
    "Increase curse charges by": "诅咒充能增加", "Reduce curse charges by": "诅咒充能减少",
    "Reduce the cost of": "降低费用", "Merge": "融合", "Attach": "附加",
    "- Repeat": "- 重复", "- Chain": "- 连锁", "- Jump": "- 跳跃",
    "- Lasts": "- 持续", "- Lasts 1 use -": "- 持续 1 次 -", "- Lasts one turn -": "- 持续 1 回合 -",
    "- Once per combat -": "- 每场战斗一次 -", "- Twice per combat -": "- 每场战斗两次 -",
    "- Thrice per combat -": "- 每场战斗三次 -",
    "[1 time/turn]": "[每回合 1 次]",
    "[Combat start]": "[战斗开始]", "[Combat end]": "[战斗结束]",
    "[Every round]": "[每回合]", "[Every turn]": "[每回合]", "[First turn]": "[首回合]",
    "[When hit]": "[受击时]", "[When evaded]": "[被闪避时]", "[When healed]": "[被治疗时]",
    "[When you block]": "[当你格挡时]", "[When you evade]": "[当你闪避时]",
    "[When you heal a hero]": "[当你治疗英雄时]", "[Damage with hit]": "[命中时造成伤害]",
    "[Damaged by others": "[被他人伤害", "[OC]": "[过载]", "[OC] Deal": "[过载] 造成", "[OC] Heal": "[过载] 治疗",
    "[The next": "[下一个", "you monster!": "你这个怪物！", "Kill hero's pet (you monster!)": "杀死英雄的宠物（你这个怪物！）",
    "(cost": "（费用", "(cost 0": "（费用 0", "(cost reduced by": "（费用降低"
  };
  const DESC_NDICT = {};
  Object.keys(DESC_DICT).forEach(function (k) { DESC_NDICT[norm(k)] = DESC_DICT[k]; });
  const DESC_DICT_DE = window.ATO_DESC_DE || {};
  const DESC_NDICT_DE = {};
  Object.keys(DESC_DICT_DE).forEach(function (k) { DESC_NDICT_DE[norm(k)] = DESC_DICT_DE[k]; });
  const phrases = {
    'into your discard pile': ['放入你的弃牌堆', 'auf deinen Ablagestapel'],
    'All monsters recover': ['所有怪物恢复', 'Alle Monster erhalten'],
    '[For every 1 charge of': ['[每施加 1 层', '[Pro Ladung'],
    '[When you apply': ['[当你施加', '[Beim Anwenden von'], '[When you play a': ['[当你打出', '[Beim Ausspielen von'],
    '[Damaged by others]': ['[受到他人伤害时]', '[Bei Schaden durch andere]'],
    'For every': ['每消耗 1 点', 'Pro verbrauchter'], 'used:': ['时：', ':'], 'or': ['或', 'oder'],
    'heal done': ['治疗量', 'Gewirkte Heilung'], 'heal received': ['受到的治疗', 'Erhaltene Heilung'],
    'resistance': ['抗性', 'Widerstand'], 'regeneration': ['再生', 'Regeneration'], 'per hero': ['每名英雄', 'pro Held'],
    'chance to: dispel': ['概率驱散', 'Chance auf Auflösung'], 'that leaves your hand empty': ['后手牌为空', 'und danach keine Handkarten mehr hast'],
    'on monsters have': ['在怪物身上', 'auf Monstern hat'], 'on heroes have': ['在英雄身上', 'auf Helden hat'],
    'on heroes give': ['在英雄身上提供', 'gewährt Helden'], 'charged on monsters explode at': ['在怪物身上的引爆层数为', 'auf Monstern explodiert bei'],
    'into your deck': ['洗入你的牌堆', 'in dein Deck'], 'into target\'s deck': ['洗入目标牌堆', 'ins Deck des Ziels'],
    'on top of target\'s deck': ['置于目标牌堆顶', 'oben auf das Deck des Ziels'], 'on target\'s discard pile': ['置于目标弃牌堆', 'auf den Ablagestapel des Ziels'],
    'from your hand': ['从你的手牌中', 'aus deiner Hand'], 'in your hand': ['在你手牌中', 'auf deiner Hand'],
    'from your hand on top of your deck': ['从手牌置于牌堆顶', 'aus deiner Hand oben auf dein Deck'],
    'from your hand and put it at top of target\'s deck': ['从手牌置于目标牌堆顶', 'aus deiner Hand oben auf das Deck des Ziels'],
    'from your hand and shuffle it in target\'s deck': ['从手牌洗入目标牌堆', 'aus deiner Hand ins Deck des Ziels mischen'],
    'from your discard pile and place it': ['从弃牌堆取出并放置', 'vom Ablagestapel nehmen und ablegen'],
    'from your discard pile and place it on top of your deck': ['从弃牌堆置于牌堆顶', 'vom Ablagestapel oben auf dein Deck legen'],
    'from your vanish pile and put it into your hand': ['从消耗堆放入手牌', 'vom Verschwindenstapel auf die Hand nehmen'],
    'from your draw pile and put them into your hand': ['从抽牌堆放入手牌', 'vom Ziehstapel auf die Hand nehmen'],
    'and place them into your hand': ['并放入手牌', 'und auf die Hand nehmen'], 'and shuffle them into your deck': ['并洗入牌堆', 'und ins Deck mischen'],
    'Reduce the cost of the highest cost': ['降低费用最高的', 'Verringere die Kosten der teuersten'],
    'Reduce the cost of the lowest cost': ['降低费用最低的', 'Verringere die Kosten der billigsten'],
    '(X = your': ['（X = 自身', '(X = eigene'], '(X = target': ['（X = 目标', '(X = Ziel'], '(X = rune': ['（X = 符文层数', '(X = Runenladungen']
  };
  const targets = {
    'all monsters': ['所有怪物', 'alle Monster'], 'all heroes': ['所有英雄', 'alle Helden'],
    'a random monster': ['随机怪物', 'ein zufälliges Monster'], 'a random hero': ['随机英雄', 'einen zufälligen Helden'],
    'a random character': ['随机角色', 'einen zufälligen Charakter'], 'the current target': ['当前目标', 'das aktuelle Ziel'],
    'the hero with least Block': ['格挡最低的英雄', 'den Helden mit dem geringsten Block'],
    'the highest HP monster': ['生命最高的怪物', 'das Monster mit den meisten LP'], 'the lowest HP monster': ['生命最低的怪物', 'das Monster mit den wenigsten LP'],
    'the highest HP hero': ['生命最高的英雄', 'den Helden mit den meisten LP'], 'the lowest HP hero': ['生命最低的英雄', 'den Helden mit den wenigsten LP']
  };
  for (const [key, names] of Object.entries(targets)) {
    phrases['Apply to ' + key] = ['对' + names[0] + '施加', 'Effekt auf ' + names[1] + ':'];
    phrases['Deal to ' + key] = ['对' + names[0] + '造成', 'Schaden an ' + names[1] + ':'];
  }
  for (const [key, pair] of Object.entries(phrases)) {
    DESC_NDICT[key] = pair[0];
    DESC_NDICT_DE[key] = pair[1];
  }
  const variablePhrases = [
    [/^- Lasts (\d+) turns? -$/, '- 持续 $1 回合 -', '- Hält $1 Züge -'],
    [/^- Lasts (\d+) uses? -$/, '- 持续 $1 次 -', '- Hält $1 Einsätze -'],
    [/^- Chain (\d+) -$/, '- 连锁 $1 -', '- Kette $1 -'], [/^- Jump (\d+) (\([+-]?\d+%\)) -$/, '- 跳跃 $1 $2 -', '- Sprung $1 $2 -'],
    [/^\[Every (\d+) rounds?\]$/, '[每 $1 轮]', '[Alle $1 Runden]'], [/^\[For every (\d+) charges? of$/, '[每施加 $1 层', '[Pro $1 Ladungen'],
    [/^\[The next \((\d+)\)$/, '[接下来 $1 张', '[Die nächsten $1'], [/^\[Damaged by others (.+)\]$/, '[受到他人伤害时 $1]', '[Bei Schaden durch andere $1]'],
    [/^(-?\d+%?) HP$/, '$1 生命', '$1 LP'], [/^Heal yourself for (\d+%) of the damage done$/, '恢复所造成伤害的 $1', 'Heile dich um $1 des verursachten Schadens'],
    [/^Steal (\d+) auras?$/, '窃取 $1 个光环', 'Stiehl $1 Auren'], [/^Transfer (\d+) curses?$/, '转移 $1 个诅咒', 'Übertrage $1 Flüche'],
    [/^Discard up to (\d+) of them$/, '最多弃掉其中 $1 张', 'Wirf bis zu $1 davon ab'], [/^Vanish up to (\d+) of them$/, '最多消耗其中 $1 张', 'Lass bis zu $1 davon verschwinden'],
    [/^Increase aura charges by (\d+%)$/, '光环层数增加 $1', 'Auraladungen +$1'], [/^Increase curse charges by (\d+%)$/, '诅咒层数增加 $1', 'Fluchladungen +$1'],
    [/^Reduce aura charges by (\d+%)$/, '光环层数减少 $1', 'Auraladungen −$1'], [/^Reduce curse charges by (\d+%)$/, '诅咒层数减少 $1', 'Fluchladungen −$1'],
    [/^and place (\d+) into your hand$/, '并将 $1 张放入手牌', 'und $1 auf die Hand nehmen'], [/^and place (\d+) on top of your deck$/, '并将 $1 张置于牌堆顶', 'und $1 oben auf dein Deck legen'],
    [/^and shuffle (\d+) into your deck$/, '并将 $1 张洗入牌堆', 'und $1 ins Deck mischen'], [/^and (\d+)$/, '以及 $1', 'und $1'],
    [/^from your draw pile and put (\d+) into your hand$/, '从抽牌堆中选 $1 张放入手牌', 'vom Ziehstapel und nimm $1 auf die Hand'],
    [/^from your draw pile and place (\d+) on top of your deck$/, '从抽牌堆中选 $1 张置于牌堆顶', 'vom Ziehstapel und lege $1 oben auf dein Deck'],
    [/^Reduce the cost of the \((\d+)\) highest cost$/, '降低费用最高的 $1 张', 'Verringere die Kosten der $1 teuersten'],
    [/^Reduce the cost of the \((\d+)\) lowest cost$/, '降低费用最低的 $1 张', 'Verringere die Kosten der $1 billigsten'],
    [/^\(with cost ≥ (\d+)\)$/, '（费用 ≥ $1）', '(Kosten ≥ $1)'], [/^in your hand by (\d+)$/, '的手牌费用 $1 点', 'auf deiner Hand um $1'],
    [/^in your hand by (\d+) until discarded$/, '的手牌费用 $1 点，直到弃掉', 'auf deiner Hand um $1 bis zum Abwerfen'],
    [/^by (\d+) until discarded$/, '降低 $1 点，直到弃掉', 'um $1 bis zum Abwerfen'], [/^\(X = rune (×[\d.]+)\)$/, '（X = 符文层数 $1）', '(X = Runenladungen $1)']
  ];

  // 带数字/变量的片段：先整段匹配，避免被词级规则拆坏。
  const DESC_RULES = [
    [/^-\s*Repeat\s+(\d+)\s*-$/, '- 重复 $1 -'],
    [/^-\s*Repeat up to\s+(\d+)\s*-$/, '- 最多重复 $1 次 -'],
    [/^\[Every\s+(\d+)\s+turns?\]$/, '[每 $1 回合]'],
    [/^\[On turn\s+(\d+)\]$/, '[第 $1 回合]'],
    [/^\[(\d+)\s+times?\/turn\]$/, '[每回合 $1 次]'],
    [/^\[The next\s+[\(（]?(\d+)/, '[接下来 $1'],
    [/^\[The next\s+/, '[接下来'],
    [/^\[Damaged by others\s*/i, '[被他人伤害'],
    [/^Deal\s+(\d+|X)\s+damage$/i, '造成 $1 点伤害'],
    [/^Heal\s+(\d+|X)\s+HP$/i, '恢复 $1 点生命'],
    [/^Lose\s+(\d+|X)\s+HP$/i, '失去 $1 点生命'],
    [/^Draw\s+(\d+|X)\s+cards?$/i, '抽 $1 张牌'],
    [/^(\d+|X)\s+damage$/i, '$1 点伤害']
  ];

  // 词级兜底：整段没对上时才用，防止出现整句英文。
  const DESCRIPTION_RULES = [
    [/\bcharges\b/gi, '充能'], [/\bApply\b/g, '施加'], [/\bto all\b/gi, '对所有'],
    [/\bThe next\b/g, '下个'], [/\bskills?\b/gi, '技能'], [/\bspells?\b/gi, '法术'],
    [/\bheroes?\b/gi, '英雄'], [/\benemies\b/gi, '敌人'], [/\bmonsters?\b/gi, '怪物'],
    [/\benergy\b/gi, '能量'], [/\bdamage\b/gi, '伤害'], [/\bheal(?:ing)?\b/gi, '治疗'],
    [/\bblock(?:ed|s)?\b/gi, '格挡'], [/\bdraw\b/gi, '抽牌'], [/\bdiscard\b/gi, '弃牌'],
    [/\brandom\b/gi, '随机'], [/\bturn\b/gi, '回合'], [/\bcombat\b/gi, '战斗'],
    [/\bHP\b/g, '生命'], [/\bcards?\b/gi, '卡牌'], [/\bturns?\b/gi, '回合']
  ];
  // 德语描述：片段顺序与中文不同，整段规则单独一套（数字在前、名词在后）。
  const DESC_RULES_DE = [
    [/^-\s*Repeat\s+(\d+)\s*-$/, '- $1 Mal wiederholen -'],
    [/^-\s*Repeat up to\s+(\d+)\s*-$/, '- bis zu $1 Mal wiederholen -'],
    [/^\[Every\s+(\d+)\s+turns?\]$/, '[Alle $1 Züge]'],
    [/^\[On turn\s+(\d+)\]$/, '[In Zug $1]'],
    [/^\[(\d+)\s+times?\/turn\]$/, '[$1 Mal/Zug]'],
    [/^\[The next\s+[\(（]?(\d+)/, '[Die nächsten $1'],
    [/^\[The next\s+/, '[Die nächste'],
    [/^Deal\s+(\d+|X)\s+damage$/i, 'Verursacht $1 Schaden'],
    [/^Heal\s+(\d+|X)\s+HP$/i, 'Heilt $1 LP'],
    [/^Lose\s+(\d+|X)\s+HP$/i, 'Verliert $1 LP'],
    [/^Draw\s+(\d+|X)\s+cards?$/i, 'Zieht $1 Karten'],
    [/^(\d+|X)\s+damage$/i, '$1 Schaden']
  ];
  // 德语词级兜底：只替换少量高频名词，避免破坏德语语序。
  const DESCRIPTION_RULES_DE = [
    [/\bdamage\b/gi, 'Schaden'], [/\bhealing\b/gi, 'Heilung'], [/\bheroes\b/gi, 'Helden'],
    [/\bmonsters?\b/gi, 'Monster'], [/\benemies\b/gi, 'Gegner'], [/\benergy\b/gi, 'Energie'],
    [/\bcombat\b/gi, 'Kampf'], [/\brandom\b/gi, 'zufällig']
  ];
  function translateDescription(text) {
    const raw = String(text);
    const key = norm(raw);
    if (!key) return raw;
    const T = lang === 'de' ? DESC_NDICT_DE : DESC_NDICT;
    const R = lang === 'de' ? DESC_RULES_DE : DESC_RULES;
    const W = lang === 'de' ? DESCRIPTION_RULES_DE : DESCRIPTION_RULES;
    let out = null;
    if (Object.prototype.hasOwnProperty.call(T, key)) out = T[key];
    if (out === null) {
      const summon = key.match(/^Summon (?:(\d+) )?([a-z0-9_]+)$/i);
      const cost = key.match(/^\(cost (reduced by )?(\d+)( and vanish)?( until discarded| this turn)?\)$/);
      const action = key.match(/^(Draw|Discard|Discover|Look|Reveal|Shuffle|Pick|Put|Place|Gain|Vanish) (\d+)$/);
      if (summon && Object.hasOwn(assets[lang].summons, summon[2])) {
        const unit = (summon[1] ? summon[1] + ' ' : '') + assets[lang].summons[summon[2]];
        out = lang === 'zh' ? '召唤' + unit : 'Beschwöre ' + unit;
      } else if (cost) {
        const duration = cost[4] === ' until discarded' ? ['，直到弃掉', ' bis zum Abwerfen'] : cost[4] ? ['，本回合', ' in diesem Zug'] : ['', ''];
        out = lang === 'zh' ? '（费用' + (cost[1] ? '降低 ' : ' ') + cost[2] + (cost[3] ? '，消耗' : '') + duration[0] + '）'
          : '(Kosten ' + (cost[1] ? '−' : '') + cost[2] + (cost[3] ? ', Verschwinden' : '') + duration[1] + ')';
      } else if (action) {
        out = (T[action[1]] || tr(action[1])) + ' ' + action[2];
      } else {
        for (const rule of variablePhrases) {
          if (rule[0].test(key)) { out = key.replace(rule[0], rule[lang === 'zh' ? 1 : 2]); break; }
        }
      }
    }
    if (out === null) {
      for (const rule of R) {
        const m = key.match(rule[0]);
        if (m) { out = key.replace(rule[0], rule[1]); break; }
      }
    }
    if (out === null) {
      const exact = tr(raw);
      if (exact !== raw) return exact;
      let v = raw;
      for (const rule of W) v = v.replace(rule[0], rule[1]);
      return v;
    }
    const lead = raw.match(/^\s*/)[0];
    const tail = raw.match(/\s*$/)[0];
    return lead + out + tail;
  }

  function tr(s) {
    if (!localized || s == null) return s;
    const T = lang === 'de' ? NDICT_DE : NDICT;
    const raw = String(s);
    const key = norm(raw);
    if (!key) return raw;
    let out = Object.prototype.hasOwnProperty.call(T, key) ? T[key] : null;
    if (out === null) {
      const paren = key.match(/^(.+?)\s*\(([^()]+)\)$/);
      if (paren) {
        const insideKey = norm(paren[2]);
        const inside = Object.prototype.hasOwnProperty.call(T, insideKey) ? T[insideKey]
          : ((lang === 'zh' && window.ATO_CARD_EN_ZH && window.ATO_CARD_EN_ZH[paren[2]]) || '');
        if (inside) out = paren[1] + (lang === 'de' ? ' (' + inside + ')' : '（' + inside + '）');
      }
    }
    if (out === null) {
      // 目标位置 + 单位类型：Slowest Monster → 速度最慢的怪物 / Langsamstes Monster
      const ps = key.match(POS_SIDE_RE);
      if (ps) {
        out = lang === 'de' ? POS_SIDE_DE[ps[1]][ps[2]]
          : POS_ZH[ps[1]] + (POS_DE[ps[1]] ? '的' : '') + SIDE_ZH[ps[2]];
      }
    }
    if (out === null) {
      // 类型/目标标签带 aux 后缀时是 "Melee Attack [...]" 这种整体文本，
      // 先拆掉标记、翻译前段、再把标记接回去。
      const aux = key.match(/^(.+?)\s*\[\.\.\.\]$/);
      if (aux) {
        const inner = tr(aux[1]);
        if (inner !== aux[1]) out = inner + ' [...]';
      }
    }
    if (out === null) {
      const rules = lang === 'de' ? RULES_DE : RULES;
      for (let i = 0; i < rules.length; i++) {
        const m = key.match(rules[i][0]);
        if (m) { out = key.replace(rules[i][0], rules[i][1]); break; }
      }
    }
    if (out === null) return raw;
    const lead = raw.match(/^\s*/)[0];
    const tail = raw.match(/\s*$/)[0];
    return lead + out + tail;
  }

  function isSkipped(node) {
    if (!node) return false;
    const el = node.nodeType === 1 ? node : node.parentElement;
    if (!el) return false;
    if (SKIP_TAGS[el.tagName]) return true;
    if (!el.closest) return false;
    // 卡名/卡图名由各自的显示函数翻译（含用户自建卡），这里再走一遍词表会把
    // 自定义名字拆坏（例如 "Dragon Test Card" 里的 Card 被换成「卡牌」）。
    return !!(el.closest('[data-ato-skip]') || el.closest('.boxfit_card_name, .ato-combobox-name'));
  }

  function translateNode(node) {
    if (!node || isSkipped(node)) return;
    if (node.nodeType === 3) {
      // 只有描述区做「短语级」翻译：以前用 foreignObject 判断，会把卡名也卷进去。
      const inDesc = node.parentElement && node.parentElement.closest && node.parentElement.closest('.svg-text-description, .boxfit_card_description, .boxfit_item_description');
      // 描述区先按短语对照（Deal/Apply/Repeat…），再走通用词表兜底；
      // 英文界面时两个函数都不生效，避免英文描述被翻译污染。
      let v = (localized && inDesc) ? translateDescription(node.nodeValue) : node.nodeValue;
      v = tr(v);
      if (v !== node.nodeValue) node.nodeValue = v;
      return;
    }
    if (node.nodeType !== 1) return;
    for (const a of ATTRS) {
      if (node.hasAttribute && node.hasAttribute(a)) {
        const old = node.getAttribute(a);
        const v = tr(old);
        if (v !== old) node.setAttribute(a, v);
      }
    }
  }

  function apply(root) {
    root = root || document;
    if (root.nodeType === 3) { translateNode(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (isSkipped(root)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null);
    const list = [];
    while (walker.nextNode()) list.push(walker.currentNode);
    for (const n of list) translateNode(n);
  }

  function setLang(next) {
    next = (next === 'zh' || next === 'de') ? next : 'en';
    if (next === lang) return;
    localStorage.setItem('atoCustomLangV3', next);
    localStorage.removeItem('atoCustomLangV2');
    localStorage.removeItem('atoCustomLang');
    // 任何语言切换都重载：卡图/卡牌下拉的本地化文本在页面初始化时按语言生成。
    location.reload();
  }
  // 兼容旧调用（true = 中文 / false = 英文）
  function setEnabled(next) { setLang(next ? 'zh' : 'en'); }

  function setupLanguageControl() {
    const sel = document.getElementById('select_language');
    if (sel) {
      sel.value = lang;
      sel.addEventListener('change', function () { setLang(sel.value); });
      sel.setAttribute('data-ato-skip', '');
    }
  }

  function boot() {
    apply(document);
    setupLanguageControl();
    const mo = new MutationObserver(function (records) {
      for (const r of records) {
        if (r.type === 'characterData') translateNode(r.target);
        else if (r.type === 'attributes' && r.target && ATTRS.indexOf(r.attributeName) >= 0) translateNode(r.target);
        else if (r.addedNodes) for (const n of r.addedNodes) apply(n);
      }
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });

    const rawAlert = window.alert, rawConfirm = window.confirm, rawPrompt = window.prompt;
    window.alert = function (m) { return rawAlert(tr(String(m))); };
    window.confirm = function (m) { return rawConfirm(tr(String(m))); };
    window.prompt = function (m, d) { return rawPrompt(tr(String(m)), d); };
    window.__atoI18N = {
      tr: tr,
      apply: apply,
      setEnabled: setEnabled,
      setLang: setLang,
      lang: function () { return lang; },
      isEnabled: function () { return localized; }
    };
    window.atoLang = function () { return lang; };
    window.atoIsLocalized = function () { return localized; };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
