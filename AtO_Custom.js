/*
 *    88        88  88888888888  88           88           ,ad8888ba,    
 *    88        88  88           88           88          d8"'    `"8b   
 *    88        88  88           88           88         d8'        `8b  
 *    88aaaaaaaa88  88aaaaa      88           88         88          88  
 *    88""""""""88  88"""""      88           88         88          88  
 *    88        88  88           88           88         Y8,        ,8P  
 *    88        88  88           88           88          Y8a.    .a8P   
 *    88        88  88888888888  88888888888  88888888888  `"Y8888Y"'    
 *    
 *    Feel free to use any code you find here. 
 *    I am a terrible commenter (sorry), so please feel free to ping @stiffmeds in the AtO Discord if you have questions.
 *    PLEASE DON'T JUDGE MY HORRIFIC ASYNC/AWAITS
 */

// var socket = io(); // this will be used when I inevitably get tired of using the data in multiple different places and change to a sql database :D
const delay = ms => new Promise(res => setTimeout(res, ms));
const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));
const bsSideCardShow = new bootstrap.Collapse("#svg_card_side", { toggle: false });
const bsSideCardList = new bootstrap.Collapse("#menu_card_list", { toggle: false });
const defaultCard = {
    "Aura": "",
    "Aura2": "",
    "Aura3": "",
    "AuraCharges": 0,
    "AuraCharges2": 0,
    "AuraCharges3": 0,
    "AuraSelf": "",
    "AuraSelf2": "",
    "AuraSelf3": "",
    "AutoplayDraw": false,
    "CardUpgraded": "No",
    "BaseCard": "",
    "UpgradedFrom": "",
    "UpgradesTo1": "",
    "UpgradesTo2": "",
    "UpgradesToRare": "",
    "CardClass": "Warrior",
    "CardName": "",
    "CardRarity": "Common",
    "CardType": "None",
    "CardTypeAux": [],
    "Curse": "",
    "Curse2": "",
    "Curse3": "",
    "CurseCharges": 0,
    "CurseCharges2": 0,
    "CurseCharges3": 0,
    "CurseSelf": "",
    "CurseSelf2": "",
    "CurseSelf3": "",
    "Damage": 0,
    "DamageSelf": 0,
    "DamageSides": 0,
    "DamageType": "None",
    "Damage2": 0,
    "DamageSelf2": 0,
    "DamageSides2": 0,
    "DamageType2": "None",
    "DamageEnergyBonus": 0,
    "DiscardCard": 0,
    "DiscardCardAutomatic": false,
    "DiscardCardPlace": "Discard",
    "DiscardCardType": "None",
    "DiscardCardTypeAux": [],
    "DispelAuras": 0,
    "DrawCard": 0,
    "EffectCastCenter": false,
    "EffectCaster": "",
    "EffectCasterRepeat": false,
    "EffectPreAction": "",
    "EffectTarget": "",
    "EffectTrail": "",
    "EffectTrailAngle": "Horizontal",
    "AcEnergyBonus": "",
    "AcEnergyBonusQuantity": 0,
    "AcEnergyBonus2": "",
    "AcEnergyBonus2Quantity": 0,
    "EffectRepeat": 1,
    "EffectRepeatTarget": "NeverRepeat",
    "EffectRepeatMaxBonus": 0,
    "EffectRepeatModificator": 0,
    "EffectTrailRepeat": false,
    "EnergyCost": 0,
    "EnergyRecharge": 0,
    "Heal": 0,
    "HealAuraCurseName": "",
    "HealAuraCurseName2": "",
    "HealAuraCurseName3": "",
    "HealAuraCurseName4": "",
    "HealAuraCurseSelf": "",
    "HealAuraCurseSelfPercent": 0,
    "AuraCurseReduceIncreaseDatas": [],
    "HealCurses": 0,
    "HealEnergyBonus": 0,
    "HealSelf": 0,
    "HealSides": 0,
    "ID": "",
    "IgnoreBlock": false,
    "IgnoreBlock2": false,
    "IncreaseAuras": 0,
    "IncreaseCurses": 0,
    "ReduceAuras": 0,
    "ReduceCurses": 0,
    "Innate": false,
    "LookCards": 0,
    "LookCardsDiscardUpTo": 0,
    "LookCardsVanishUpTo": 0,
    "SelfHealthLoss": 0,
    "Sound": "",
    "SoundPreAction": "",
    "SoundPreActionFemale": "",
    "Sprite": "",
    "StealAuras": 0,
    "TransferCurses": 0,
    "TargetPosition": "Anywhere",
    "TargetSide": "Anyone",
    "TargetType": "Single",
    "Vanish": true,
    "GoldGainQuantity": 0,
    "ShardsGainQuantity": 0,
    "HealSelfPerDamageDonePercent": 0,
    "EffectRequired": "",
    "AddCard": 0,
    "AddCardChoose": 0,
    "AddCardCostTurn": false,
    "AddCardFrom": "Deck",
    "AddCardId": "",
    "AddCardList": [],
    "AddCardPlace": "Discard",
    "AddCardReducedCost": 0,
    "AddCardType": "None",
    "AddCardTypeAux": [],
    "AddCardVanish": false,
    "RelatedCard": "",
    "RelatedCard2": "",
    "RelatedCard3": "",
    "AuraChargesSpecialValue1": false,
    "AuraChargesSpecialValue2": false,
    "AuraChargesSpecialValueGlobal": false,
    "AuraCharges2SpecialValue1": false,
    "AuraCharges2SpecialValue2": false,
    "AuraCharges2SpecialValueGlobal": false,
    "AuraCharges3SpecialValue1": false,
    "AuraCharges3SpecialValue2": false,
    "AuraCharges3SpecialValueGlobal": false,
    "CurseChargesSpecialValue1": false,
    "CurseChargesSpecialValue2": false,
    "CurseChargesSpecialValueGlobal": false,
    "CurseCharges2SpecialValue1": false,
    "CurseCharges2SpecialValue2": false,
    "CurseCharges2SpecialValueGlobal": false,
    "CurseCharges3SpecialValue1": false,
    "CurseCharges3SpecialValue2": false,
    "CurseCharges3SpecialValueGlobal": false,
    "DamageSpecialValue1": false,
    "DamageSpecialValue2": false,
    "DamageSpecialValueGlobal": false,
    "Damage2SpecialValue1": false,
    "Damage2SpecialValue2": false,
    "Damage2SpecialValueGlobal": false,
    "HealSelfSpecialValue1": false,
    "HealSelfSpecialValue2": false,
    "HealSelfSpecialValueGlobal": false,
    "HealSpecialValue1": false,
    "HealSpecialValue2": false,
    "HealSpecialValueGlobal": false,
    "SelfHealthLossSpecialGlobal": false,
    "SelfHealthLossSpecialValue1": false,
    "SelfHealthLossSpecialValue2": false,
    "DrawCardSpecialValueGlobal": false,
    "EnergyRechargeSpecialValueGlobal": false,
    "SpecialAuraCurseName1": "",
    "SpecialAuraCurseName2": "",
    "SpecialAuraCurseNameGlobal": "",
    "SpecialValue1": "None",
    "SpecialValue2": "None",
    "SpecialValueGlobal": "None",
    "SpecialValueModifier1": 0,
    "SpecialValueModifier2": 0,
    "SpecialValueModifierGlobal": 0,
    "SummonAura": "",
    "SummonAura2": "",
    "SummonAura3": "",
    "SummonAuraCharges": 0,
    "SummonAuraCharges2": 0,
    "SummonAuraCharges3": 0,
    "SummonUnit": "",
    "SummonUnitNum": 0,
    "EffectPostCastDelay": 0.4,
    "EffectPostTargetDelay": 0.2,
    "EffectRepeatDelay": 0,
    "EffectTrailSpeed": 1,
    "IsPetAttack": false,
    "IsPetCast": false,
    "Item": "",
    "ItemEnchantment": "",
    "Lazy": false,
    "ModifiedByTrait": false,
    "MoveToCenter": false,
    "PetFront": true,
    "PetInvert": true,
    "PetModel": "",
    "PetOffset": "(0.00, 0.00)",
    "PetSize": "(1.00, 1.00)",
    "Playable": true,
    "PullTarget": 0,
    "PushTarget": 0,
    "SelfKillHiddenSeconds": 0,
    "ShowInTome": true,
    "Starter": false,
    "Visible": false,
    "AutoplayEndTurn": false,
    "CardNumber": 0,
    "CardTypeList": [],
    "Corrupted": false,
    "Description": "",
    "DescriptionID": "",
    "EffectRepeatEnergyBonus": 0,
    "EndTurn": false,
    "EnergyCostForShow": 0,
    "EnergyReductionPermanent": 0,
    "EnergyReductionTemporal": 0,
    "EnergyReductionToZeroPermanent": false,
    "EnergyReductionToZeroTemporal": false,
    "ExhaustCounter": 0,
    "FlipSprite": false,
    "Fluff": "",
    "FluffPercent": 0,
    "KillPet": false,
    "MaxInDeck": 0,
    "OnlyInWeekly": false,
    "Sku": ""
};
const defaultItem = {
	"ACG1MultiplyByEnergyUsed": false,
	"ACG2MultiplyByEnergyUsed": false,
	"ACG3MultiplyByEnergyUsed": false,
	"Activation": "Damaged",
	"ActivationOnlyOnHeroes": false,
	"AuraCurseBonus1": "",
	"AuraCurseBonus2": "",
	"AuraCurseBonusValue1": 0,
	"AuraCurseBonusValue2": 0,
	"AuraCurseCustomAC": "",
	"AuraCurseCustomModValue1": 0,
	"AuraCurseCustomModValue2": 0,
	"AuraCurseCustomString": "",
	"AuraCurseGain1": "",
	"AuraCurseGain2": "",
	"AuraCurseGain3": "",
	"AuraCurseGainSelf1": "",
	"AuraCurseGainSelf2": "",
	"AuraCurseGainSelf3": "",
	"AuraCurseGainSelfValue1": 0,
	"AuraCurseGainSelfValue2": 0,
	"AuraCurseGainSelfValue3": 0,
	"AuraCurseGainValue1": 0,
	"AuraCurseGainValue2": 0,
	"AuraCurseGainValue3": 0,
	"AuraCurseImmune1": "",
	"AuraCurseImmune2": "",
	"AuraCurseNumForOneEvent": 0,
	"AuraCurseSetted": "",
	"AuraCurseSetted2": "",
	"AuraCurseSetted3": "",
	"CardNum": 0,
	"CardPlace": "Hand",
	"CardToGain": "",
	"CardToGainList": [],
	"CardToGainType": "None",
	"CardToReduceType": "None",
	"CardsReduced": 0,
	"CastEnchantmentOnFinishSelfCast": false,
	"CastedCardType": "None",
	"ChanceToDispel": 0,
	"ChanceToDispelNum": 0,
	"CharacterStatModified": "None",
	"CharacterStatModified2": "None",
	"CharacterStatModified3": "None",
	"CharacterStatModifiedValue": 0,
	"CharacterStatModifiedValue2": 0,
    "CharacterStatModifiedValue3": 0,
    "CostReduceEnergyRequirement": 0,
	"CostReducePermanent": false,
	"CostReduceReduction": 0,
	"CostReduction": 0,
	"CostZero": false,
	"CursedItem": false,
	"DTTMultiplyByEnergyUsed": false,
	"DamageFlatBonus": "None",
	"DamageFlatBonus2": "None",
	"DamageFlatBonus3": "None",
	"DamageFlatBonusValue": 0,
	"DamageFlatBonusValue2": 0,
	"DamageFlatBonusValue3": 0,
	"DamagePercentBonus": "None",
	"DamagePercentBonus2": "None",
	"DamagePercentBonus3": "None",
	"DamagePercentBonusValue": 0,
	"DamagePercentBonusValue2": 0,
	"DamagePercentBonusValue3": 0,
	"DamageToTarget": 0,
	"DamageToTarget2": 0,
	"DamageToTargetType": "None",
	"DamageToTargetType2": "None",
	"DttSpecialValues1": { "Use": false, "Name": "AuracurseSetCharges", "Multiplier": 0 },
	"DttSpecialValues2": { "Use": false, "Name": "AuracurseSetCharges", "Multiplier": 0 },
	"DestroyAfterUse": false,
	"DestroyAfterUses": 0,
	"DestroyEndOfTurn": false,
	"DestroyStartOfTurn": false,
	"DrawCards": 0,
	"DrawMultiplyByEnergyUsed": false,
	"DropOnly": false,
	"DuplicateActive": false,
    "EffectCaster": "",
    "EffectCasterDelay": 0,
    "EffectItemOwner": "",
    "EffectTarget": "",
    "EffectTargetDelay": 0,
	"EmptyHand": false,
	"EnergyQuantity": 0,
	"ExactRound": 0,
	"HealFlatBonus": 0,
    "HealPercentBonus": 0,
    "HealPercentQuantity": 0,
    "HealPercentQuantitySelf": 0,
	"HealQuantity": 0,
	"HealReceivedFlatBonus": 0,
	"HealReceivedPercentBonus": 0,
	"ID": "",
	"IsEnchantment": false,
	"ItemSound": "",
	"ItemTarget": "CurrentTarget",
	"LowerOrEqualPercentHP": 100,
	"MaxHealth": 0,
	"ModifiedDamageType": "None",
	"NotShowCharacterBonus": false,
	"OnlyAddItemToNPCs": false,
	"PassSingleAndCharacterRolls": false,
	"PercentDiscountShop": 0,
	"PercentRetentionEndGame": 0,
	"Permanent": false,
	"QuestItem": false,
	"ReduceHighestCost": false,
	"ReduceLowestCost": false,
	"ResistModified1": "None",
	"ResistModified2": "None",
	"ResistModified3": "None",
	"ResistModifiedValue1": 0,
	"ResistModifiedValue2": 0,
	"ResistModifiedValue3": 0,
	"RoundCycle": 0,
	"SpriteBossDrop": "",
	"TimesPerCombat": 0,
	"TimesPerTurn": 0,
	"UseTheNextInsteadWhenYouPlay": false,
	"UsedEnergy": false,
	"Vanish": false
};
// 1.7.6 导出的 Item/ItemEnchantment JSON 字段可能显式为 null；
// Object.assign 不会覆盖 null，需按 defaultItem 的类型规范成默认值。
function parseFloatNoNaN(value) {
    var n = parseFloat(value);
    return isNaN(n) ? 0 : n;
}

function normalizeItemSpecialValues(obj) {
    var defaults = { "Use": false, "Name": "AuracurseSetCharges", "Multiplier": 0 };
    var merged = Object.assign({}, defaults, obj || {});
    var name = String(merged.Name || defaults.Name);
    if (!Enums.SpecialValueModifierName || !Object.prototype.hasOwnProperty.call(Enums.SpecialValueModifierName, name)) {
        name = defaults.Name;
    }
    return {
        "Use": merged.Use === true,
        "Name": name,
        "Multiplier": parseFloatNoNaN(merged.Multiplier)
    };
}

const itemFieldNames = new Map(Object.keys(defaultItem).map(key => [key.toLowerCase(), key]));

function normalizeItemObj(obj) {
    var merged = Object.assign({}, defaultItem, obj || {});
    Object.entries(obj || {}).forEach(function ([name, value]) {
        const canonical = itemFieldNames.get(name.toLowerCase());
        if (canonical && canonical !== name && obj[canonical] == null) merged[canonical] = value;
    });
    if (obj && obj.DamageToTarget == null) merged.DamageToTarget = obj.DamageToTarget1;
    if (obj && obj.DamageToTargetType == null) merged.DamageToTargetType = obj.DamageToTargetType1;
    Object.keys(defaultItem).forEach(function (k) {
        if (merged[k] == null) merged[k] = defaultItem[k];
    });
    merged.DttSpecialValues1 = normalizeItemSpecialValues(merged.DttSpecialValues1);
    merged.DttSpecialValues2 = normalizeItemSpecialValues(merged.DttSpecialValues2);
    return merged;
}

function itemSpecialValuesFromFields(prefix) {
    return {
        "Use": $("#check_" + prefix + "_use").is(':checked'),
        "Name": $("#select_" + prefix + "_name").val(),
        "Multiplier": parseFloatNoNaN($("#amount_" + prefix + "_multiplier").val())
    };
}

function dttXUsesAura(sv) {
    return sv?.Use && ["AuracurseSetCharges", "AuraCurseYours", "AuraCurseYoursAddedToBase"].includes(sv.Name);
}

function itemXNeedsAura(item, slot) {
    return dttXUsesAura(item["AuracurseGain" + slot + "SpecialValue"]) || slot === 1 &&
        [item.DttSpecialValues1, item.DttSpecialValues2, item.HealQuantitySpecialValue].some(dttXUsesAura);
}

function isDiscoveryEnchantment() {
    return $("#check_discovery_enchantment").is(':checked');
}

function hasEnchantmentFields() {
    return cardTypes.includes("Enchantment") || (cardTypes[0] === "None" && cardObj.CardType === "None" && !!cardObj.ItemEnchantment);
}

function hasCorruptionItem() {
    return cardTypes.includes("Corruption") || (cardTypes[0] === "None" && cardObj.CardType === "None" && !!cardObj.Item);
}

function bumpItemSpecialValueMultiplier(sv, delta) {
    if (!sv || !sv.Use || !(sv.Multiplier > 0)) return;
    sv.Multiplier = Math.round((sv.Multiplier + delta) * 100) / 100;
}


// I think if I do my enums like this I can do language selection later? .: key is actual JSON-read value, value is lang-based?
const Enums = Object.freeze({
    Aura: {
        bless: "Bless",
        block: "Block",
        buffer: "Buffer",
        courage: "Courage",
        energize: "Energize",
        evasion: "Evasion",
        fast: "Fast",
        fortify: "Fortify",
        furnace: "Furnace",
        fury: "Fury",
        haste: "Haste",
        infuse: "Infuse",
        inspire: "Inspire",
        insulate: "Insulate",
        invulnerable: "Invulnerable",
        invulnerableunremovable: "Invulnerable (unremovable)",
        luckyscarab: "Lucky Scarab",
        mitigate: "Mitigate",
        powerful: "Powerful",
        regeneration: "Regeneration",
        reinforce: "Reinforce",
        bluntresist: "Blunt Resist",
        coldresist: "Cold Resist",
        fireresist: "Fire Resist",
        holyresist: "Holy Resist",
        lightningresist: "Lightning Resist",
        mindresist: "Mind Resist",
        piercingresist: "Piercing Resist",
        shadowresist: "Shadow Resist",
        slashresist: "Slashing Resist",
        resonance: "Resonance",
        runeblue: "Blue Rune",
        runegreen: "Green Rune",
        runered: "Red Rune",
        sharp: "Sharp",
        shield: "Shield",
        spellsword: "Spellsword",
        stanza: "Stanza",
        stanzaenemyi: "Enemy Stanza I",
        stanzaenemyii: "Enemy Stanza II",
        stanzaenemyiii: "Enemy Stanza III",
        stanzai: "Stanza I",
        stanzaii: "Stanza II",
        stanzaiii: "Stanza III",
        stealth: "Stealth",
        stealthbonus: "Stealth Bonus",
        summon: "Summon",
        taunt: "Taunt",
        thorns: "Thorns",
        vitality: "Vitality",
        zeal: "Zeal"
    },
    Curse: {
        bleed: "Bleed",
        burn: "Burn",
        chill: "Chill",
        crack: "Crack",
        dark: "Dark",
        daze: "Daze",
        decay: "Decay",
        disarm: "Disarm",
        doom: "Doom",
        exhaust: "Exhaust",
        exposed: "Exposed",
        fatigue: "Fatigue",
        freeze: "Freeze",
        insane: "Insane",
        leech: "Leech",
        mark: "Mark",
        paralyze: "Paralyze",
        poison: "Poison",
        reloading: "Reloading",
        rust: "Rust",
        sanctify: "Sanctify",
        scourge: "Scourge",
        shackle: "Shackle",
        sight: "Sight",
        sighthero: "Sight (hero)",
        silence: "Silence",
        sleep: "Sleep",
        slow: "Slow",
        spark: "Spark",
        stress: "Stress",
        vulnerable: "Vulnerable",
        weak: "Weak",
        wet: "Wet"
    },
    CardClass: {
        Warrior: "Warrior",
        Mage: "Mage",
        Healer: "Healer",
        Scout: "Scout",
        Boon: "Boon",
        Injury: "Injury",
        Special: "Special",
        //Enchantment: "Enchantment",
        Weapon: "Weapon",
        Armor: "Armor",
        Jewelry: "Jewelry",
        Accesory: "Accessory",
        Pet: "Pet",
        MagicKnight: "Magic Knight",
        Monster: "Monster"/*
        /*Item: "Item",
        MagicKnight: "MagicKnight",
        None: "None"*/
    },
    CardRarity: {
        Common: "Common",
        Uncommon: "Uncommon",
        Rare: "Rare",
        Epic: "Epic",
        Mythic: "Mythic"
    },
    CardType: {
        // None: "None",
        Melee_Attack: "Melee Attack",
        Ranged_Attack: "Ranged Attack",
        // Magic_Attack: "Magic Attack",
        Defense: "Defense",
        Fire_Spell: "Fire Spell",
        Cold_Spell: "Cold Spell",
        Lightning_Spell: "Lightning Spell",
        Mind_Spell: "Mind Spell",
        Shadow_Spell: "Shadow Spell",
        Holy_Spell: "Holy Spell",
        Curse_Spell: "Curse Spell",
        Healing_Spell: "Healing Spell",
        Book: "Book",
        Small_Weapon: "Small Weapon",
        Song: "Song",
        Skill: "Skill",
        // Power: "Power",
        // Attack: "Attack",
        // Spell: "Spell",
        Boon: "Boon",
        Injury: "Injury",
        Weapon: "Weapon",
        Armor: "Armor",
        Jewelry: "Jewelry",
        Accesory: "Accessory",
        Pet: "Pet",
        Corruption: "Corruption",
        Flask: "Flask",
        Echo_Spell: "Echo Spell",
        Enchantment: "Enchantment",
        Food: "Food"
    },
    CardTypeFull: {
        EchoOverpowered: "Echo Spell (overpowered)",
        EchoEconomy: "Echo Spell (economy)",
        Melee_Attack: "Melee Attack",
        Ranged_Attack: "Ranged Attack",
        // Magic_Attack: "Magic Attack",
        Defense: "Defense",
        Fire_Spell: "Fire Spell",
        Cold_Spell: "Cold Spell",
        Lightning_Spell: "Lightning Spell",
        Mind_Spell: "Mind Spell",
        Shadow_Spell: "Shadow Spell",
        Holy_Spell: "Holy Spell",
        Curse_Spell: "Curse Spell",
        Healing_Spell: "Healing Spell",
        Book: "Book",
        Small_Weapon: "Small Weapon",
        Song: "Song",
        Skill: "Skill",
        // Power: "Power",
        Attack: "Attack",
        Spell: "Spell",
        Boon: "Boon",
        Injury: "Injury",
        Weapon: "Weapon",
        Armor: "Armor",
        Jewelry: "Jewelry",
        Accesory: "Accessory",
        Pet: "Pet",
        Corruption: "Corruption",
        Flask: "Flask",
        Echo_Spell: "Echo Spell",
        Enchantment: "Enchantment",
        Food: "Food"
    },
    CardUpgraded: {
        No: "No",
        A: "A (blue)",
        B: "B (yellow)",
        Rare: "Corrupted"
    },
    CardTargetType: {
        Single: "Single",
        SingleSided: "Single Side",
        Global: "Global"
    },
    CardTargetSide: {
        Enemy: "Enemy",
        Friend: "Friend",
        Anyone: "Anyone",
        Self: "Self",
        FriendNotSelf: "Friend (not self)"
    },
    CardTargetPosition: {
        Anywhere: "Anywhere",
        Front: "Front",
        Random: "Random",
        Back: "Back",
        Middle: "Middle",
        Slowest: "Slowest",
        Fastest: "Fastest",
        LeastHP: "Least HP",
        MostHP: "Most HP"
    },
    CardPlace: {
        Discard: "Discard",
        TopDeck: "Top Deck",
        BottomDeck: "Bottom Deck",
        RandomDeck: "Random Deck",
        Vanish: "Vanish",
        Hand: "Hand",
        Cast: "Cast"
    },
    CardFrom: {
        Deck: "Deck",
        Discard: "Discard",
        Game: "Game",
        Hand: "Hand",
        Vanish: "Vanish"
    },
    CardSpecialValue: {
        None: "None",
        AuraCurseYours: "Aura Curse Yours",
        AuraCurseTarget: "Aura Curse Target",
        CardsHand: "Cards Hand",
        CardsDeck: "Cards Deck",
        CardsDiscard: "Cards Discard",
        HealthYours: "Health Yours",
        HealthTarget: "Health Target",
        CardsVanish: "Cards Vanish",
        CardsDeckTarget: "Cards Deck Target",
        CardsDiscardTarget: "Cards Discard Target",
        CardsVanishTarget: "Cards Vanish Target",
        SpeedYours: "Your Speed",
        SpeedTarget: "Target’s Speed",
        SpeedDifference: "Speed Difference",
        MissingHealthYours: "Your Missing Health",
        MissingHealthTarget: "Target’s Missing Health",
        DiscardedCards: "Cards Discarded By This",
        VanishedCards: "Cards Vanished By This",
        StacksOfStolenAuras: "Stacks of Stolen Auras",
        StolenAuras: "Stolen Auras",
        TransferredCurses: "Transferred Curses",
        PurgedAuras: "Purged Auras",
        SacrifiedHealth: "Sacrificed Health",
        TotalCursesTarget: "Total Curse Charges on Target",
        CardsPlayedLastTurn: "Cards Played Last Turn"
    },
    SpecialValueModifierName: {
        RuneCharges: "Rune Charges",
        DamageDealt: "Damage Dealt",
        AuracurseSetCharges: "Target Aura/Curse Charges",
        AuraCurseYours: "Your Aura/Curse Charges"
    },
    DamageType: {
        None: "None",
        Slashing: "Slashing",
        Blunt: "Blunt",
        Piercing: "Piercing",
        Fire: "Fire",
        Cold: "Cold",
        Lightning: "Lightning",
        Mind: "Mind",
        Holy: "Holy",
        Shadow: "Shadow",
        All: "All"
    },
    DamageTypeLazy: {
        None: "None",
        Slashing: "Slashing",
        Blunt: "Blunt",
        Piercing: "Piercing",
        Fire: "Fire",
        Cold: "Cold",
        Lightning: "Lightning",
        Mind: "Mind",
        Holy: "Holy",
        Shadow: "Shadow"
    },
    EffectRepeatTarget: {
        Same: "Same", // same target & default
        Random: "Random", // different target
        Chain: "Chain", // 50% reduction
        NoRepeat: "No Repeat", // jump??
        NeverRepeat: "Never Repeat"
    },
    EffectTrailAngle: {
        Horizontal: "Horizontal",
        Parabolic: "Parabolic",
        Diagonal: "Diagonal",
        Vertical: "Vertical"
    },
    Sound: {
        airswosh: "airswosh (Mental Shake)",
        airswosh2: "airswosh2 (Snipe)",
        angel: "angel (Guardian Angel)",
        arrow1: "arrow1 (Quick Shot)",
        arrow2: "arrow2 (Aimed Shot)",
        ArrowFly2: "ArrowFly2 (Shrapnel Shot)",
        battle: "battle (Battle Shout)",
        battle2: "battle2 (Intimidate)",
        bleed: "bleed (Bleed)",
        bless: "bless (Sacred Ceremony)",
        block: "block (Overcoat)",
        blow: "blow (Pummel)",
        blunt: "blunt (Frozen Bash)",
        blunt2: "blunt2 (Shield Slam)",
        Blunt3: "Blunt3 (Skullsplitter)",
        Blunt4: "Blunt4 (Bludgeon)",
        bluntgore: "bluntgore (Heavy Strike)",
        Bravery: "Bravery (Ivory Tower)",
        bubble: "bubble (Antimagic Field)",
        buff: "buff (Greater Heal)",
        burn: "burn (Inner Fire)",
        caltrops: "caltrops (Palisade)",
        "Cut Flesh 1": "Cut Flesh 1 (Acrobatic Strike)",
        cyclone: "cyclone (Typhoon)",
        dagger: "dagger (Feather Barrage)",
        dagger2: "dagger2 (Feather Barrage)",
        dark: "dark (Demonic Tutor)",
        Dark2: "Dark2 (Unholy Storm)",
        Dark3: "Dark3 (Black Hole)",
        Dark4: "Dark4 (Grand Cross)",
        darkswosh: "darkswosh (Dark Outbreak)",
        dog_whistle: "dog_whistle (Dinner is Ready!)",
        double: "double (Gut Ripper)",
        double2: "double2 (Dual Strike)",
        DragonAttack: "DragonAttack (Frost Breath)",
        drainlife: "drainlife (Vampiric Touch)",
        drink: "drink (Dilute)",
        DrumRoll: "DrumRoll (Heavy Metal)",
        Earth: "Earth (Landslide)",
        Earthquake: "Earthquake (Earthwave)",
        energy: "energy (Innervate)",
        explode: "explode (Cannon Shot)",
        Fear1: "Fear1 (Death's Reach)",
        fireball: "fireball (Fireball)",
        fireball2: "fireball2 (Consecration)",
        FireballTorch: "FireballTorch (Firestorm)",
        fireburn: "fireburn (Emberstorm)",
        fireswosh3: "fireswosh3 (Missile Barrage)",
        firewosh: "firewosh (Combustion)",
        firewosh2: "firewosh2 (Impaling Root)",
        flyup: "flyup (Fly High)",
        giatroar: "giatroar (Moon Beam)",
        glitter: "glitter (Mana Shield)",
        gore: "gore (Blood Infection)",
        guitarriff1: "guitarriff1 (Powerslave)",
        gunshot: "gunshot (Bullet Shot)",
        harpbless: "harpbless (Healing Serenade)",
        heal: "heal (Barrier)",
        heal2: "heal2 (Binding Heal)",
        heal3: "heal3 (Circle of Healing)",
        "Heal 6": "Heal 6 (Curative Therapy)",
        "Heal 9": "Heal 9 (Anthem of Hope)",
        heart: "heart (Life Tap)",
        holy: "holy (Crescent Light)",
        holy2: "holy2 (Celestial Brilliance)",
        holy3: "holy3 (Crescent Light)",
        holy4: "holy4 (Holy Storm)",
        holy5: "holy5 (Penance)",
        holy6: "holy6 (Holy Nova)",
        holylow: "holylow (Holy Aegis)",
        holylow2: "holylow2 (Holy Blast)",
        ice1: "ice1 (Blizzard)",
        ice2: "ice2 (Cyclone Slash)",
        Ice3: "Ice3 (Flash Freeze)",
        Ice4: "Ice4 (Blizzard)",
        icespell: "icespell (Ice Lance)",
        icicle: "icicle (Ice Barrier)",
        invulnerable_sound: "invulnerable_sound (Invulnerable)",
        kiss: "kiss (Bewilder)",
        knifecut: "knifecut (Bloodsucker)",
        Laser: "Laser (Reactive Laser)",
        laugh: "laugh (Sarcastic Sonnet)",
        lava1: "lava1 (Ignite)",
        lava2: "lava2 (Inner Combustion)",
        lighningstrong: "lighningstrong (Electrocute)",
        light: "light (Dawnlight)",
        lightningcast: "lightningcast (Electroshock)",
        magicbad: "magicbad (Curse of Exhaustion)",
        Magicbell1: "Magicbell1 (Magic Devour)",
        Magicbell2: "Magicbell2 (Pandemonium)",
        Magicbell3: "Magicbell3 (Mesmeric Mirage)",
        Magicbellholy: "Magicbellholy (Celestial Toll)",
        magicbubbles: "magicbubbles (Protect from Evil)",
        magicdebuff: "magicdebuff (Broken Bone)",
        magicdispell: "magicdispell (Mass Dispel)",
        Magicshh2: "Magicshh2 (Pernicious Claw)",
        magicsweep: "magicsweep (Detoxify)",
        magicthin: "magicthin (Snatching Claw)",
        magicwater: "magicwater (Healing Rain)",
        metal: "metal (Palisade)",
        meteorite2: "meteorite2 (Meteorite)",
        mind1: "mind1 (Enervate)",
        mind2: "mind2 (Mind Twist)",
        owl_hoot_02: "owl_hoot_02 (Owl Screech)",
        parry: "parry (Deflect)",
        Pistol: "Pistol (Scattershot)",
        poison: "poison (Poison)",
        poison2: "poison2 (Virulent Reaction)",
        punch: "punch (Popcorn Burst)",
        punch2: "punch2 (Blazing Strike)",
        pyro: "pyro (Pyroblast)",
        pyro1: "pyro1 (Divine Ire)",
        pyro2: "pyro2 (Ice Comet)",
        rabid: "rabid (Furious Ylmer)",
        repair: "repair (Dwarf Fortress)",
        roar: "roar (Dragon Roar)",
        roar2: "roar2 (Overbearing Roar)",
        rocks: "rocks (Boulder Throw)",
        scream1: "scream1 (Psychic Scream)",
        scream2: "scream2 (Panic Scream)",
        seawave: "seawave (Geyser)",
        sharpen: "sharpen (Sharpening Cuts)",
        sheep_angry: "sheep_angry (Awful Tantrum)",
        sheep_bite: "sheep_bite (Killer Bite)",
        shieldgood: "shieldgood (Bulwark)",
        shock: "shock (Chain Lightning)",
        sight: "sight (Clairvoyance)",
        slashpoison: "slashpoison (Paralyzing Venom)",
        songbad: "songbad (Eternal Lullaby)",
        songfanfare: "songfanfare (Energizing Serenade)",
        songflute: "songflute (Ballad of Evasion)",
        songgood: "songgood (Ballad of Conquest)",
        songguitar: "songguitar (Song of Quickness)",
        songharp: "songharp (Vitalizing Serenade)",
        sparkle2: "sparkle2 (Fade)",
        sparkle3: "sparkle3 (Spark of Life)",
        Splash: "Splash (Water Jet)",
        sword1: "sword1 (Backstab)",
        sword2: "sword2 (Double Slash)",
        swordfast: "swordfast (Sharpening Cuts)",
        swosh: "swosh (Snipe)",
        swosh3: "swosh3 (Shield Throw)",
        thorns: "thorns (Rain of Thorns)",
        thorns2: "thorns2 (Flower Stream)",
        thorns3: "thorns3 (Thorneater)",
        thunder: "thunder (Crash Lightning)",
        thunder2: "thunder2 (Endless Storm)",
        tranquility: "tranquility (Tranquility)",
        ui_swoosh: "ui_swoosh (Barrage)",
        violin: "violin (Sonar)",
        violin2: "violin2 (Vexing Crescendo)",
        wardrum: "wardrum (Last Stand)",
        waterice: "waterice (Winter Is Coming)",
        waterspell: "waterspell (Water Jet)",
        wbite3: "wbite3 (Vicious Bite)",
        whistle: "whistle (Hurry Up)",
        wind: "wind (Camouflage)",
        Wind2: "Wind2 (Energize)",
        windmind: "windmind (Spectral Missiles)",
        wolf4: "wolf4 (Terrorizing Howl)",
        wroar1: "wroar1 (Wild Roar)",
        yawn: "yawn (Tedious Poem)",
        zap: "zap (Zap)"
    },
    SoundPreAction: {
        "airswosh": "airswosh (Mental Shake)",
        "airswosh2": "airswosh2 (Snipe)",
        "angel": "angel (Heavenly Blessing)",
        "arrow2": "arrow2 (Frost Volley)",
        "battle": "battle (Battle Shout)",
        "battle2": "battle2 (Intimidate)",
        "bless": "bless (Sacred Ceremony)",
        "blunt": "blunt (Steamroller)",
        "blunt2": "blunt2 (Shatter)",
        "bluntgore": "bluntgore (Invigorating Blow)",
        "buff": "buff (Expected Prophecy)",
        "burn": "burn (Cauterize)",
        "caltrops": "caltrops (Palisade)",
        "cyclone": "cyclone (Typhoon)",
        "dagger2": "dagger2 (Feather Barrage)",
        "dark": "dark (Demonic Tutor)",
        "Dark2": "Dark2 (Unholy Storm)",
        "Dark3": "Dark3 (Dreadful Wave)",
        "Dark4": "Dark4 (Grand Cross)",
        "darkswosh": "darkswosh (Dark Outbreak)",
        "double": "double (Gut Ripper)",
        "DragonAttack": "DragonAttack (Frost Breath)",
        "drink": "drink (Baptism)",
        "DrumRoll": "DrumRoll (Heavy Metal)",
        "Earth": "Earth (Landslide)",
        "explode": "explode (Fishplosion)",
        "fireball": "fireball (Fireball)",
        "FireballTorch": "FireballTorch (Firestorm)",
        "fireburn": "fireburn (Disintegrate)",
        "firewosh": "firewosh (Combustion)",
        "firewosh2": "firewosh2 (Impaling Root)",
        "flyup": "flyup (Fly High)",
        "giatroar": "giatroar (Moon Beam)",
        "glitter": "glitter (Mana Shield)",
        "gore": "gore (Knight's Pride)",
        "harpbless": "harpbless (Bewilder)",
        "heal": "heal (Barrier)",
        "heal2": "heal2 (Binding Heal)",
        "heal3": "heal3 (Chain Heal)",
        "Heal 6": "Heal 6 (Curative Therapy)",
        "Heal 9": "Heal 9 (Purging Ray)",
        "heart": "heart (Life Tap)",
        "holy": "holy (Holy Fire)",
        "holy2": "holy2 (Divine Insight)",
        "holy3": "holy3 (Crescent Light)",
        "holy5": "holy5 (Luminous Beam)",
        "holy6": "holy6 (Divine Ire)",
        "holylow": "holylow (Holy Aegis)",
        "holylow2": "holylow2 (Holy Blast)",
        "ice1": "ice1 (Blizzard)",
        "ice2": "ice2 (Cyclone Slash)",
        "Ice4": "Ice4 (Shatter)",
        "icespell": "icespell (Cold Snap)",
        "icicle": "icicle (Ice Barrier)",
        "knifecut": "knifecut (Bloodsucker)",
        "Laser": "Laser (Reactive Laser)",
        "lava1": "lava1 (Blood Infection)",
        "lava2": "lava2 (Living Flame)",
        "lighningstrong": "lighningstrong (Electrocute)",
        "light": "light (Celestial Brilliance)",
        "lightningcast": "lightningcast (Child of the Storm)",
        "magicbad": "magicbad (Dark Pact)",
        "Magicbell1": "Magicbell1 (Magic Devour)",
        "Magicbell2": "Magicbell2 (Pandemonium)",
        "Magicbell3": "Magicbell3 (Mesmeric Mirage)",
        "magicbubbles": "magicbubbles (Protect from Evil)",
        "magicdebuff": "magicdebuff (hanscorr)",
        "magicdispell": "magicdispell (Amplifying Field)",
        "Magicshh2": "Magicshh2 (Pernicious Claw)",
        "magicsweep": "magicsweep (Panacea)",
        "magicthin": "magicthin (Snatching Claw)",
        "magicwater": "magicwater (Healing Rain)",
        "metal": "metal (Protect)",
        "mind1": "mind1 (Weakening Gaze)",
        "mind2": "mind2 (Clairvoyance)",
        "owl_hoot_02": "owl_hoot_02 (Owl Screech)",
        "parry": "parry (Deflect)",
        "poison": "poison (Corrupt Harpoons)",
        "punch2": "punch2 (Blazing Strike)",
        "pyro2": "pyro2 (Ice Comet)",
        "repair": "repair (Dwarf Fortress)",
        "roar": "roar (Cold Breath)",
        "rocks": "rocks (Earth Guard)",
        "scream1": "scream1 (Psychic Scream)",
        "sharpen": "sharpen (Sharpening Cuts)",
        "shock": "shock (Chain Lightning)",
        "sight": "sight (Bad Augury)",
        "slashpoison": "slashpoison (Paralyzing Venom)",
        "songbad": "songbad (Cursenomicon)",
        "songflute": "songflute (Adventure Awaits)",
        "songguitar": "songguitar (Song of Quickness)",
        "songharp": "songharp (Vitalizing Serenade)",
        "sparkle2": "sparkle2 (Enervate)",
        "sparkle3": "sparkle3 (Spark of Life)",
        "Splash": "Splash (Water Jet)",
        "sword1": "sword1 (Cull the Weak)",
        "swordfast": "swordfast (Freezing Slash)",
        "swosh": "swosh (Boulder Throw)",
        "swosh3": "swosh3 (Frozen Tomahawk)",
        "thorns": "thorns (Barkskin)",
        "thorns2": "thorns2 (Flower Stream)",
        "thorns3": "thorns3 (Thorneater)",
        "thunder": "thunder (Crash Lightning)",
        "thunder2": "thunder2 (Endless Storm)",
        "ui_swoosh": "ui_swoosh (Stinger Launcher)",
        "violin": "violin (Sonar)",
        "violin2": "violin2 (Vexing Crescendo)",
        "wardrum": "wardrum (Last Stand)",
        "waterice": "waterice (Squall)",
        "wbite3": "wbite3 (Vicious Bite)",
        "whistle": "whistle (Crab Bait)",
        "wind": "wind (Camouflage)",
        "Wind2": "Wind2 (Burrow)",
        "windmind": "windmind (Mind Visions)",
        "wolf4": "wolf4 (Terrorizing Howl)"
    },
    SoundPreActionFemale: {
        "bree_battleshout": "bree_battleshout (Battle Shout)",
        "bree_intimidate2": "bree_intimidate2 (Intimidate)"
    },
    EffectTrail: {
        "arrow1": "arrow1 (Aimed Shot)",
        "arrow2": "arrow2 (Multishot)",
        "arrow3": "arrow3 (Corrupt Harpoons)",
        "arrow4": "arrow4 (Burning Shot)",
        "arrow5": "arrow5 (Frost Volley)",
        "arrow6": "arrow6 (Snipe)",
        "axe": "axe (Tomahawk)",
        "axe2": "axe2 (Frozen Tomahawk)",
        "bullet": "bullet (Bullet Shot)",
        "bullet2": "bullet2 (Cannon Shot)",
        "coldsparktrail": "coldsparktrail (Cold Spark)",
        "coldtrail1": "coldtrail1 (Ice Lance)",
        "coldtrail2": "coldtrail2 (Frostbolt)",
        "cornietrail": "cornietrail (Popcorn Burst)",
        "cornietrailfire": "cornietrailfire (Popcorn Burst)",
        "dart": "dart (Poison Dart)",
        "elementalbolt": "elementalbolt (Elemental Bolt)",
        "firetrail1": "firetrail1 (Fire Blast)",
        "firetrail2": "firetrail2 (Ignite)",
        "firetrail3": "firetrail3 (Fireball)",
        "firetrail4": "firetrail4 (Pyroblast)",
        "firetrailpet": "firetrailpet (Bouncy Embers)",
        "flask1": "flask1 (Poison Catalyst)",
        "flower": "flower (Flower Shuriken)",
        "holyshadowtrail1": "holyshadowtrail1 (Yin Yang Bolt)",
        "holytrail1": "holytrail1 (Holy Blast)",
        "holytrailt": "holytrailt (Holy Splash)",
        "icytornado": "icytornado (Icy Tornado)",
        "lightningball": "lightningball (Stun Grenade)",
        "lightningtrail1": "lightningtrail1 (Zap)",
        "mindtrail1": "mindtrail1 (Mind Blast)",
        "poisontrail": "poisontrail (Poison Splash)",
        "poisontrail2": "poisontrail2 (Poison Splash)",
        "roottrail": "roottrail (Fungus Root)",
        "sawblade": "sawblade (Saw Blade)",
        "shadowtrail1": "shadowtrail1 (Dark Pact)",
        "shadowtrail2": "shadowtrail2 (Dark Outbreak)",
        "shadowtrail3": "shadowtrail3 (Terrorize)",
        "shadowtrail4": "shadowtrail4 (Ruin Bolt)",
        "shadowtraildrain": "shadowtraildrain (Drain Life)",
        "sheeptrail": "sheeptrail (Awful Tantrum)",
        "shieldtrail": "shieldtrail (Bouncing Shield)",
        "shiv1": "shiv1 (Shiv)",
        "shiv2": "shiv2 (Throw Knife)",
        "shivmind": "shivmind (Shiv)",
        "songtrail1": "songtrail1 (Sonar)",
        "songtrail2": "songtrail2 (Bewilder)",
        "songtrail3": "songtrail3 (Abyssal Sonata)",
        "stonetrail": "stonetrail (Give Fish)",
        "termitestrail": "termitestrail (Blood Infection)",
        "watertrail1": "watertrail1 (Water Jet)"
    },
    Effect: {
        "0": "0 (Ethereal Weapons)",
        "amplify": "amplify (Amplifying Field)",
        "arcane": "arcane (Arcane Conduit)",
        "artillery": "artillery (Heavy Artillery)",
        "barbedwire": "barbedwire (Barbed Wire)",
        "barbercuts": "barbercuts (Barber Cuts)",
        "barkskin": "barkskin (Barkskin)",
        "barkskinboss": "barkskinboss (Barkskin)",
        "bite": "bite (Bite)",
        "blackpyre": "blackpyre (Black Pyre)",
        "bleed": "bleed (Bloodguard)",
        "bless": "bless (Golden Bell)",
        "bless2": "bless2 (Celestial Wrath)",
        "blobimpact": "blobimpact (Bleed)",
        "blossom": "blossom (Blossom)",
        "blowup": "blowup (Unstable Core)",
        "blueburnsmall": "blueburnsmall (Blue Flame)",
        "bluntdown": "bluntdown (Mole Buster)",
        "bluntdowncrack": "bluntdowncrack (Stampede)",
        "bluntdowncrackvul": "bluntdowncrackvul (Ground Slam)",
        "bluntdowninvig": "bluntdowninvig (Invigorating Blow)",
        "bluntdownover": "bluntdownover (Overwhelm)",
        "bluntfront": "bluntfront (Bludgeon)",
        "bluntfrontcrack": "bluntfrontcrack (Siege Breaker)",
        "bluntfrontdaze": "bluntfrontdaze (Maim)",
        "blunthead": "blunthead (Headbutt)",
        "bluntlatcrack": "bluntlatcrack (Pommel)",
        "bluntlatvul": "bluntlatvul (Subjugation)",
        "bluntpunch": "bluntpunch (Whack)",
        "bluntshield": "bluntshield (Shield Bash)",
        "bluntshieldrat": "bluntshieldrat (Royal Ram)",
        "boarshield": "boarshield (Bristly Fur)",
        "bossdark": "bossdark (Anathema)",
        "bossholy": "bossholy (Apotheosis)",
        "bossmind": "bossmind (Abstraction)",
        "buffer": "buffer (Avoidance Collar)",
        "bulletconc": "bulletconc (Concussive Shot)",
        "bulletimpact": "bulletimpact (Bullet Shot)",
        "bulletimpact2": "bulletimpact2 (Cannon Shot)",
        "bulletscat": "bulletscat (Scattershot)",
        "burn": "burn (Itchy Burn)",
        "burnsmall": "burnsmall (Burning Weapons)",
        "caltrops": "caltrops (Caltrops)",
        "chargedclaw": "chargedclaw (Charged Claws)",
        "chilling": "chilling (Chilling Gaze)",
        "circuit": "circuit (Circuit Overload)",
        "coat": "coat (Menacing Roar)",
        "coat2": "coat2 (Coat of Arms)",
        "cocoon": "cocoon (Cocoon)",
        "coldcast3": "coldcast3 (Cold Snap)",
        "coldcast4": "coldcast4 (Ice Fall)",
        "coldcastnovaburst": "coldcastnovaburst (Fishplosion)",
        "coldimpact1": "coldimpact1 (Icicle)",
        "coldimpact2": "coldimpact2 (Cold Rune)",
        "coldimpact2b": "coldimpact2b (Chilling Gaze)",
        "coldimpact3": "coldimpact3 (Flash Freeze)",
        "coldimpactblizz": "coldimpactblizz (Blizzard)",
        "coldimpactcomet": "coldimpactcomet (Ice Comet)",
        "coldimpactsquall": "coldimpactsquall (Squall)",
        "coldimpactwind": "coldimpactwind (Winter Is Coming)",
        "coldmpac2": "coldmpac2 (Icy Splash)",
        "coldslashbleed": "coldslashbleed (Acrobatic Strike)",
        "coldsparkimpact": "coldsparkimpact (Cold Spark)",
        "consecrationimp": "consecrationimp (Consecration)",
        "cornieimpa": "cornieimpa (Popcorn Burst)",
        "cornieimpafire": "cornieimpafire (Popcorn Burst)",
        "courage": "courage (Anthem of Hope)",
        "courageinspire": "courageinspire (Anthem of Hope)",
        "cremation": "cremation (Dark Cremation)",
        "dampen": "dampen (Dampen Magic)",
        "darkembrace": "darkembrace (Dark Embrace)",
        "darklightningimpact": "darklightningimpact (Dark Lightning)",
        "deadlystrikes": "deadlystrikes (Deadly Strikes)",
        "defend": "defend (Helmet)",
        "deflect": "deflect (Deflect)",
        "desecrationimp": "desecrationimp (Dreadful Wave)",
        "disengage": "disengage (Maneuver)",
        "dispel": "dispel (Clarity)",
        "dispelinspire": "dispelinspire (Clarity)",
        "divinepower": "divinepower (Divine Power)",
        "doomsday": "doomsday (Apocalypse)",
        "dragonbite": "dragonbite (Dragon Bite)",
        "dryadcast1": "dryadcast1 (Lunar Grace)",
        "dtheinerbeam": "dtheinerbeam (Reactive Laser)",
        "dtlasers": "dtlasers (Reactive Laser)",
        "dualwield": "dualwield (Double Shot)",
        "eardestroyer": "eardestroyer (Ear Destroyer)",
        "earthwaveimpact": "earthwaveimpact (Shield Slam)",
        "electricweapon": "electricweapon (Electric Weapons)",
        "elementalboltimp": "elementalboltimp (Elemental Bolt)",
        "elementalnovaimp": "elementalnovaimp (Elemental Wave)",
        "energy": "energy (Catharsis)",
        "energyblue": "energyblue (Innervate)",
        "energydelay": "energydelay (Delay Response)",
        "energyinspire": "energyinspire (Meditate)",
        "energyshadow": "energyshadow (Fanaticism)",
        "etherealweapon": "etherealweapon (Ethereal Weapons)",
        "evasion": "evasion (Avoidance Collar)",
        "fatedfuture": "fatedfuture (Fated Future)",
        "feint": "feint (Feint)",
        "fieryshield": "fieryshield (Ardent Guard)",
        "fieryweapon": "fieryweapon (Fiery Weapons)",
        "fireash": "fireash (Ash Storm)",
        "firebrand": "firebrand (Belphyor's Brand)",
        "firebrand2": "firebrand2 (Belphyor's Brand)",
        "fireburst": "fireburst (Lava Bursts)",
        "firecast3": "firecast3 (Solar Flare)",
        "firecast5": "firecast5 (Grimoire of Flames)",
        "fireclaw2": "fireclaw2 (Fire Claw)",
        "firefan": "firefan (Fan the Flames)",
        "fireheal": "fireheal (Cauterize)",
        "fireimpact1": "fireimpact1 (Fire Blast)",
        "fireimpact2": "fireimpact2 (Flare)",
        "fireimpact3": "fireimpact3 (Fireball)",
        "fireimpact4": "fireimpact4 (Pyroblast)",
        "fireimpact6": "fireimpact6 (Combustion)",
        "fireimpactblunt": "fireimpactblunt (Blazing Strike)",
        "fireimpactdisint": "fireimpactdisint (Disintegrate)",
        "fireimpactmeteor": "fireimpactmeteor (Meteorite)",
        "fireimpactnova": "fireimpactnova (Searing Nova)",
        "fireimpactslash": "fireimpactslash (Fire Slash)",
        "fireimpactstorm": "fireimpactstorm (Emberstorm)",
        "fireimpactstrike": "fireimpactstrike (Flamestrike)",
        "firepower": "firepower (Unstable Core)",
        "fireproof": "fireproof (Fireproof)",
        "fireroot": "fireroot (Magma Prison)",
        "firesummon": "firesummon (Summon Imp)",
        "flowerimpact": "flowerimpact (Flower Shuriken)",
        "followup": "followup (Follow-up)",
        "followup2": "followup2 (Perfect Parry)",
        "followupy": "followupy (Feed The Rich)",
        "frostweapon": "frostweapon (Cold Weapons)",
        "furiousylmer": "furiousylmer (Furious Ylmer)",
        "fury": "fury (Berserk Potion)",
        "geyserimpact": "geyserimpact (Geyser)",
        "grandcrossholy": "grandcrossholy (Heresy)",
        "grandcrossholybig": "grandcrossholybig (Crucifixion)",
        "grandcrossholysmall": "grandcrossholysmall (Luminous Barrier)",
        "grandcrossshadow": "grandcrossshadow (Blasphemy)",
        "grandcrossshadowbig": "grandcrossshadowbig (Grand Cross)",
        "grandcrossshadowsmall2": "grandcrossshadowsmall2 (Obscure Barrier)",
        "gravity": "gravity (Crushing Darkness)",
        "green": "green (Sausage Factory)",
        "green2": "green2 (Unwavering)",
        "guard": "guard (Crusader Helmet)",
        "guard2": "guard2 (Protect)",
        "guardianangel": "guardianangel (Guardian Angel)",
        "guardsmall": "guardsmall (Defensive Strategy)",
        "healcast1": "healcast1 (Flash Heal)",
        "healerself": "healerself (Expected Prophecy)",
        "healerself2": "healerself2 (Prescription)",
        "healerself2y": "healerself2y (Give To The Poor)",
        "healimpact1": "healimpact1 (Flash Heal)",
        "healimpact2": "healimpact2 (Bulk Heal)",
        "healimpactbless": "healimpactbless (Benediction)",
        "healimpactchain": "healimpactchain (Binding Heal)",
        "healimpactcourage": "healimpactcourage (Ray of Hope)",
        "healimpactfast": "healimpactfast (Desperate Prayer)",
        "healimpactinspire": "healimpactinspire (Greater Heal)",
        "healimpactsmall": "healimpactsmall (Ankh of Life)",
        "healimpactvitality": "healimpactvitality (Vitalize)",
        "healrain": "healrain (Healing Rain)",
        "healsecondwind": "healsecondwind (Second Wind)",
        "healtotem": "healtotem (Life Totem)",
        "healvac": "healvac (Vaccine)",
        "heart": "heart (Love Enhancer)",
        "heartbattle": "heartbattle (Warcry)",
        "heartcourage": "heartcourage (Unwavering Faith)",
        "heartstock": "heartstock (Stockade)",
        "heavenly": "heavenly (Heavenly Blessing)",
        "heavy": "heavy (Heavy Metal)",
        "heinerbeam2": "heinerbeam2 (Fusion Laser)",
        "heinerbeam2m": "heinerbeam2m (Reactive Laser)",
        "heinerbeamimp": "heinerbeamimp (Heat Laser)",
        "hellfire": "hellfire (Hellfire)",
        "hellflame": "hellflame (Hellflame)",
        "hellflame2": "hellflame2 (Hellflame)",
        "hellmark": "hellmark (Hell Mark)",
        "holybapt": "holybapt (Baptism)",
        "holybeam": "holybeam (Dawn Punishment)",
        "holybeamimp": "holybeamimp (Radiant Burst)",
        "holybeamimp2": "holybeamimp2 (Dawn Punishment)",
        "holycast1": "holycast1 (Dawnlight)",
        "holycast2": "holycast2 (Holy Crusader)",
        "holycast2b": "holycast2b (Divine Retribution)",
        "holycross": "holycross (Divine Retribution)",
        "holycrosssmall": "holycrosssmall (Law of Light)",
        "holydawn": "holydawn (Dawnlight)",
        "holyfireimpact1": "holyfireimpact1 (Holy Fire)",
        "holyimpact": "holyimpact (Holy Splash)",
        "holyimpact1": "holyimpact1 (Flash)",
        "holyimpact2": "holyimpact2 (Dawnlight)",
        "holyimpact3": "holyimpact3 (Holy Blast)",
        "holyimpact4": "holyimpact4 (Celestial Brilliance)",
        "holyimpact5": "holyimpact5 (Crescent Light)",
        "holyimpactstorm": "holyimpactstorm (Holy Storm)",
        "holyinsight": "holyinsight (Divine Insight)",
        "holyoppresion": "holyoppresion (Holy Lance)",
        "holyshadowimpact1": "holyshadowimpact1 (Yin Yang Bolt)",
        "holyshot": "holyshot (Holy Barrage)",
        "holyslash2": "holyslash2 (Sacred Rancor)",
        "holyslashbleed": "holyslashbleed (Holy Slash)",
        "holysymbol": "holysymbol (Holy Symbol)",
        "holysymbol2": "holysymbol2 (Divine Intervention)",
        "iceclawperni": "iceclawperni (Pernicious Claw)",
        "iceclaws": "iceclaws (Frenzied Carnage)",
        "iceclawsbleed": "iceclawsbleed (Flanking Strike)",
        "iceclawsnatch": "iceclawsnatch (Snatching Claw)",
        "icytornado": "icytornado (Cyclone Slash)",
        "ignienchant": "ignienchant (Blue Flame)",
        "inspire": "inspire (Fountain Pen)",
        "insulate": "insulate (Prismatic Field)",
        "intercept": "intercept (Intercept)",
        "invis": "invis (Fade)",
        "invulnerable": "invulnerable (Holy Symbol)",
        "jammer": "jammer (Shield Jammer)",
        "lasers": "lasers (Fusion Laser)",
        "lasersh": "lasersh (Dawn Punishment)",
        "lasersm": "lasersm (Reactive Laser)",
        "laserss": "laserss (Dusk Punishment)",
        "lastguardian": "lastguardian (Last Guardian)",
        "leafclaw": "leafclaw (Thorneater)",
        "leafclawfire": "leafclawfire (Leaf Claw)",
        "lifebloom": "lifebloom (Lifebloom)",
        "lightningcast2": "lightningcast2 (Electricity Manual)",
        "lightningcastbattery": "lightningcastbattery (Child of the Storm)",
        "lightningimpact": "lightningimpact (Electric Splash)",
        "lightningimpact1": "lightningimpact1 (Lightning Rune)",
        "lightningimpact1b": "lightningimpact1b (Electric Weapons)",
        "lightningimpact2": "lightningimpact2 (Charge Battery)",
        "lightningimpact3": "lightningimpact3 (Ball Lightning)",
        "lightningimpact4": "lightningimpact4 (Chain Lightning)",
        "lightningimpact4b": "lightningimpact4b (Thunder Rune)",
        "lightnlightningimpact3ingimpact": "lightnlightningimpact3ingimpact (Electrocute)",
        "mageself": "mageself (Shifting Scroll)",
        "mageself2": "mageself2 (Meditate)",
        "manashield": "manashield (Scroll of Defense)",
        "mark": "mark (Heavy Artillery)",
        "marksight": "marksight (Sneak Peek)",
        "marksightvul": "marksightvul (Intimidate)",
        "mindcast1": "mindcast1 (Silencing Aura)",
        "mindimpact1": "mindimpact1 (Clairvoyance)",
        "mindimpact2": "mindimpact2 (Mind Twist)",
        "mindimpact3": "mindimpact3 (Mind Blast)",
        "mindimpact4": "mindimpact4 (Pandemonium)",
        "mindimpact5": "mindimpact5 (Mesmeric Mirage)",
        "mindimpactener": "mindimpactener (Enervate)",
        "missileimpact": "missileimpact (Missile Barrage)",
        "moonbeamimpact": "moonbeamimpact (Moon Beam)",
        "mooncatalyst": "mooncatalyst (Moon Catalyst)",
        "moonfire": "moonfire (Moonfire)",
        "moonguardcast2": "moonguardcast2 (Moon Guard)",
        "moonguardhero": "moonguardhero (Wolfskin Cloak)",
        "mysticalice": "mysticalice (Mystical Ice)",
        "nightterror": "nightterror (Night Terror)",
        "nukeimpact": "nukeimpact (Tactical Nuke)",
        "onslaught": "onslaught (Grudge)",
        "orange": "orange (Berserker Armor)",
        "orange2": "orange2 (Dark Rancor)",
        "overgrow": "overgrow (Overgrowth)",
        "panacea": "panacea (Panacea)",
        "parry": "parry (Parry)",
        "phoenix": "phoenix (Phoenix)",
        "phoenix2": "phoenix2 (Phoenix)",
        "piegreen1": "piegreen1 (Sharpening Knife)",
        "piegreenback": "piegreenback (Backstab)",
        "piegreenexpose": "piegreenexpose (Expose Armor)",
        "piegreenpoison": "piegreenpoison (Noxious Injection)",
        "pieimpale": "pieimpale (Puncture)",
        "pieimpale2": "pieimpale2 (Impale)",
        "pieimpale3": "pieimpale3 (Impale)",
        "pierupture": "pierupture (Rupture)",
        "poison": "poison (Venom Flask)",
        "poisonblood": "poisonblood (Blood Infection)",
        "poisonburst": "poisonburst (Vile Gas)",
        "poisoncast": "poisoncast (Acid Rain)",
        "poisoncatalyst": "poisoncatalyst (Hatch)",
        "poisonimpact": "poisonimpact (hanscorr)",
        "poisonneuro": "poisonneuro (Neurotoxin)",
        "poisonvirulent": "poisonvirulent (Broodmother)",
        "powerful": "powerful (Archmage Book)",
        "powerfulrat": "powerfulrat (Rings of Power)",
        "powerfultat": "powerfultat (Rings of Power)",
        "praisebeam": "praisebeam (Praise the Sun)",
        "praisethesun": "praisethesun (Praise the Sun)",
        "prismaward": "prismaward (Elemental Ward)",
        "prolifench": "prolifench (Elemental Proliferation)",
        "purple": "purple (Obscure Barrier)",
        "rabid": "rabid (Rabid)",
        "rain": "rain (Rain)",
        "rainthornsimpact": "rainthornsimpact (Rain of Thorns)",
        "rangedimpact1": "rangedimpact1 (Rapid Fire)",
        "rangedimpact2": "rangedimpact2 (Aimed Shot)",
        "rangedimpact3": "rangedimpact3 (Feather Barrage)",
        "rangedimpact4": "rangedimpact4 (Ricochet)",
        "rangedimpact5": "rangedimpact5 (Snipe)",
        "rangedimpact6": "rangedimpact6 (Sniper Shot)",
        "rangedimpact7": "rangedimpact7 (Barrage)",
        "rangedimpactpoison1": "rangedimpactpoison1 (Corrupt Harpoons)",
        "rangedimpactpoison2": "rangedimpactpoison2 (Poison Dart)",
        "rangerself": "rangerself (Ammunition)",
        "rangerself2": "rangerself2 (Ambidextrous)",
        "rapidreaction": "rapidreaction (Hidden Hand)",
        "ratbite": "ratbite (Slave Rats)",
        "redstorm": "redstorm (Dual Wield)",
        "regen": "regen (Encore)",
        "regeneration": "regeneration (Hydra Blood)",
        "reinforcepowerful": "reinforcepowerful (Herding)",
        "repair": "repair (Ironclad)",
        "rootcastylmer": "rootcastylmer (Wild Roots)",
        "rootimpact": "rootimpact (Wild Roots)",
        "rootimpactsmall": "rootimpactsmall (Regrowth)",
        "rootimpale": "rootimpale (Fungus Root)",
        "sacredlightningimpact": "sacredlightningimpact (Sacred Lightning)",
        "safeguard": "safeguard (Entrench)",
        "safeguardinsp": "safeguardinsp (Trustworthy)",
        "sanctuary": "sanctuary (Holy Aegis)",
        "serratedweapons": "serratedweapons (Riposte)",
        "shadowbeam": "shadowbeam (Dusk Punishment)",
        "shadowbeamimp": "shadowbeamimp (Gloomy Burst)",
        "shadowbeamimp2": "shadowbeamimp2 (Dusk Punishment)",
        "shadowcast3b": "shadowcast3b (Infestation)",
        "shadowcondem": "shadowcondem (Condemnation)",
        "shadowench1": "shadowench1 (Yin Ritual)",
        "shadowench2": "shadowench2 (Black Talons)",
        "shadowench3": "shadowench3 (Abyssal Revenge)",
        "shadowench4": "shadowench4 (Cursemancy)",
        "shadowheal": "shadowheal (Shadow Mend)",
        "shadowimpact1": "shadowimpact1 (Dark Pact)",
        "shadowimpact2": "shadowimpact2 (Black Karma)",
        "shadowimpact3": "shadowimpact3 (Dark Outbreak)",
        "shadowimpact4": "shadowimpact4 (Black Hole)",
        "shadowimpact6": "shadowimpact6 (Profane)",
        "shadowimpact7": "shadowimpact7 (Vile Lance)",
        "shadowimpact8": "shadowimpact8 (Ruin Bolt)",
        "shadowimpactdecay": "shadowimpactdecay (Curse of Decay)",
        "shadowimpactdrain": "shadowimpactdrain (Vampiric Touch)",
        "shadowimpactelements": "shadowimpactelements (Curse of Elements)",
        "shadowimpacteye": "shadowimpacteye (Bad Augury)",
        "shadowimpactfragil": "shadowimpactfragil (Curse of Fragility)",
        "shadowimpactslow": "shadowimpactslow (Curse of Exhaustion)",
        "shadowimpactsmall": "shadowimpactsmall (Blackguard)",
        "shadowimpactsmall2": "shadowimpactsmall2 (Cursed Water)",
        "shadowimpactstorm": "shadowimpactstorm (Unholy Storm)",
        "shadowimpactvul": "shadowimpactvul (Candy)",
        "shadowimpactweak": "shadowimpactweak (Curse of Weakness)",
        "shadowmindimpact1": "shadowmindimpact1 (Hallucination)",
        "shadownovaimpact": "shadownovaimpact (Dark Outburst)",
        "shadowoppresion": "shadowoppresion (Caustic Beam)",
        "shadowputre": "shadowputre (Putrefaction)",
        "shadowreach": "shadowreach (Death's Reach)",
        "shadowself": "shadowself (Dark Miasma)",
        "shadowself2": "shadowself2 (Demonic Tutor)",
        "shadowshot": "shadowshot (Dark Shot)",
        "shadowslashh2": "shadowslashh2 (Dark Rancor)",
        "shadowslashpoison": "shadowslashpoison (Shadow Slash)",
        "sharp": "sharp (Sharpen)",
        "Shatter": "Shatter (Cold Snap)",
        "shear": "shear (Shear)",
        "sheepbite": "sheepbite (Killer Bite)",
        "sheepimpact": "sheepimpact (Awful Tantrum)",
        "sheepshield": "sheepshield (Woolly Shell)",
        "shield1": "shield1 (Barrier)",
        "shield2": "shield2 (Save It For Later)",
        "shieldbuffer": "shieldbuffer (Protect from Evil)",
        "shieldcourage": "shieldcourage (Infuse Courage)",
        "shieldheal": "shieldheal (Pain Suppression)",
        "shieldheart": "shieldheart (Holy Aegis)",
        "shieldimpact": "shieldimpact (Bouncing Shield)",
        "shieldwall": "shieldwall (Shield Wall)",
        "shivmindimpact": "shivmindimpact (Ethereal Knives)",
        "sight": "sight (Clairvoyant Scroll)",
        "silentbacklash": "silentbacklash (Silencing Aura)",
        "skillful": "skillful (Skillful)",
        "slashcarnage": "slashcarnage (Gut Ripper)",
        "slashdevast": "slashdevast (Devastate)",
        "slashevisc": "slashevisc (Blade Flurry)",
        "slashfurious": "slashfurious (Unleashed)",
        "slashgreen1": "slashgreen1 (Double Slash)",
        "slashgreenblade1": "slashgreenblade1 (Blade Dance)",
        "slashgreenbleed": "slashgreenbleed (Sickle Slash)",
        "slashgreencorrupt": "slashgreencorrupt (Vile Gash)",
        "slashgreendebil": "slashgreendebil (Debilitate)",
        "slashgreendual": "slashgreendual (Dual Strike)",
        "slashgreenpoison": "slashgreenpoison (Toxic Retaliation)",
        "slashgreenviper": "slashgreenviper (Poisonous Assault)",
        "slashimpact": "slashimpact (Axe Sweep)",
        "slashimpactbleed": "slashimpactbleed (Bloody Cleave)",
        "slashmortal": "slashmortal (Mortal Strike)",
        "slashred1": "slashred1 (Bloodguard)",
        "slashred1parry": "slashred1parry (Perfect Parry)",
        "slashredbleed1": "slashredbleed1 (Wristcutter)",
        "slashredbleed2": "slashredbleed2 (Flay)",
        "slashredbleed3": "slashredbleed3 (Bloodsucker)",
        "slashslow": "slashslow (Hamstring)",
        "slashsweep": "slashsweep (Sweeping Strike)",
        "slashwhirlimpact": "slashwhirlimpact (Whirlwind)",
        "slicemark": "slicemark (Riposte)",
        "slow": "slow (Howl)",
        "slowvul": "slowvul (Terrorizing Howl)",
        "songballad1": "songballad1 (Ballad of Evasion)",
        "songballad2": "songballad2 (Ballad of Conquest)",
        "songcast1": "songcast1 (Panic Scream)",
        "songcast3": "songcast3 (Sonar)",
        "songcast3small": "songcast3small (Heavy Metal)",
        "songimpact1": "songimpact1 (Psychic Scream)",
        "songimpact2": "songimpact2 (Bewilder)",
        "songimpact3": "songimpact3 (Dragon Roar)",
        "songimpact4": "songimpact4 (Payback)",
        "songimpact5": "songimpact5 (Abyssal Sonata)",
        "songimpact5small": "songimpact5small (Sonar)",
        "songimpact5small2": "songimpact5small2 (Heavy Metal)",
        "songimpact6": "songimpact6 (Tedious Poem)",
        "songself": "songself (Tune Up)",
        "songself1a": "songself1a (Melodic Rhythm)",
        "songself2": "songself2 (Music Sheet)",
        "songself3a": "songself3a (Encore)",
        "songsere1": "songsere1 (Vitalizing Serenade)",
        "songsere2": "songsere2 (Healing Serenade)",
        "songsere3": "songsere3 (Energizing Serenade)",
        "sparklat": "sparklat (Storm Ward)",
        "speed1": "speed1 (Cloak of Speed)",
        "speed2": "speed2 (Scroll of Speed)",
        "spellecho": "spellecho (Spell Echo)",
        "spikeshield": "spikeshield (Spiked Shield)",
        "sprout": "sprout (Crescent Moon)",
        "sprout2": "sprout2 (Living Forest)",
        "starfall": "starfall (Starfall)",
        "starfall2": "starfall2 (Starry Night)",
        "stars": "stars (Beer Mug)",
        "stealth": "stealth (Dark Hood)",
        "stealthdispel": "stealthdispel (Vanish)",
        "stealthevasion": "stealthevasion (Blur)",
        "stealthhaste": "stealthhaste (Stalking)",
        "stealthsharp": "stealthsharp (Burrow)",
        "stealthstep": "stealthstep (Shadowstep)",
        "steelforge": "steelforge (Steel Forge)",
        "steelforgem": "steelforgem (Bulwark)",
        "steelskin": "steelskin (Steelskin)",
        "stockades": "stockades (Palisade)",
        "stoneskin": "stoneskin (Stoneskin)",
        "storm": "storm (Endless Storm)",
        "subterfuge": "subterfuge (Hide and Seek)",
        "taim": "taim (Taking Aim)",
        "taim2": "taim2 (Taking Aim)",
        "talons": "talons (Black Talons)",
        "termitesimpact": "termitesimpact (Frenzied Termites)",
        "thechosenone": "thechosenone (Paranoia)",
        "thorns": "thorns (Garden of Thorns)",
        "thornshield": "thornshield (Thousand Needles)",
        "thunderclap": "thunderclap (Thunderclap)",
        "tormentimpact": "tormentimpact (Quill Rain)",
        "toxicrain": "toxicrain (Toxic Rain)",
        "tranquility": "tranquility (Tranquility)",
        "tuskbarrageimp": "tuskbarrageimp (Tusk Barrage)",
        "tuskbarrageimp2": "tuskbarrageimp2 (Stinger Launcher)",
        "tuskcharge": "tuskcharge (Tusk Charge)",
        "unwave": "unwave (Unwavering Faith)",
        "valiant": "valiant (Valiant Defender)",
        "viciousbite": "viciousbite (Vicious Bite)",
        "viciousbite2": "viciousbite2 (Wild Bite)",
        "viciousbite3": "viciousbite3 (Hydra Bite)",
        "vitalitydrain": "vitalitydrain (Vitality Drain)",
        "vulnerable": "vulnerable (Demonic Tutor)",
        "warriorself": "warriorself (Shake it off!)",
        "warriorself2": "warriorself2 (Arsenal)",
        "warriorself2pillage": "warriorself2pillage (Pillage)",
        "warriorself3": "warriorself3 (Last Stand)",
        "waterimpact1": "waterimpact1 (Dilute)",
        "waterimpactsmall": "waterimpactsmall (Bucket)",
        "watering": "watering (Watering)",
        "weak": "weak (Demonic Tutor)",
        "weakvul": "weakvul (Death's Door)",
        "web": "web (Fishing Net)",
        "whiteburn": "whiteburn (White Flames)",
        "whiteburnsmall": "whiteburnsmall (White Flame)",
        "wildhunt": "wildhunt (Wild Hunt)",
        "wildhuntm": "wildhuntm (Wild Hunt)",
        "wolfguard": "wolfguard (Wolf Guard)",
        "yangritual": "yangritual (Lunar Grace)",
        "yangritual2": "yangritual2 (Hydra Blood)",
        "yellow": "yellow (Luminous Barrier)",
        "yoggermeati": "yoggermeati (Cull the Weak)"
    },
    ItemTarget: {
        "Self": "Self",
        "None": "None",
        "LowestBlockHero": "Hero with least Block",
        "RandomHero": "Random Hero",
        "RandomEnemy": "Random Enemy",
        "AllHero": "All Heroes",
        "AllEnemy": "All Enemies",
        "CurrentTarget": "Current Target",
        "SelfEnemy": "SelfEnemy (??? e.g. Hexproof)",
        "HighestFlatHpHero": "Highest HP Hero",
        "LowestFlatHpHero": "Lowest HP Hero",
        "HighestFlatHpEnemy": "Highest HP Enemy",
        "LowestFlatHpEnemy": "Lowest HP Enemy",
        "Random": "Random"
    },
    CharacterStat: {
        "None": "None",
        "Hp": "Hp",
        "Speed": "Speed",
        "Energy": "Energy",
        "EnergyTurn": "Energy per Turn"
    },
    EventActivation: {
        "None": "None",
        "BeginCombat": "Start of Combat",
        "BeginCombatEnd": "End of Combat",
        "BeginRound": "Start of Round",
        "EndRound": "End of Round",
        "BeginTurn": "Start of Turn",
        "EndTurn": "End of Turn",
        // "DrawCard": "Draw Card", // can't actually see code referencing this value?
        // "CastCard": "Cast Card", // no vanilla examples
        "FinishCast": "After Casting Card",  // e.g. thorn proliferation
        "medsEmptyHand": "When Hand Emptied",
        "Hit": "Hits Enemy",
        "Hitted": "Hit By Enemy",
        "Block": "Block Enemy Attack",
        "Blocked": "Attack Blocked by Enemy",
        "Evade": "Evades Enemy Attack",
        "Evaded": "Attack Evaded by Enemy",
        "Heal": "Heals Ally",
        "Healed": "Healed by Ally",
        "AuraCurseSet": "Applies Aura/Curse...",
        "CurseSet": "Applies a curse",
        "CombatCorruptionBeginRound": "Combat corruption round start",
        "OnLeechExplosion": "Leech explosion",
        "CharacterKilled": "Character killed",
        "CastFightCard": "Combat card played",
        "BlockReachedZero": "Block depleted",
        "AfterDealCards": "After dealing cards",
        "PhysicalDamaged": "Physical damage taken",
        "ElementalDamaged": "Elemental damage taken",
        "MysticalDamaged": "Mystical damage taken",
        "Manual": "Manual activation",
        "Overhealed": "Overhealed",
        "PetActivatedAuto": "Automatic pet activation",
        "EchoSpellCastFinish": "After casting an Echo Spell",
        // "CharacterAssign": "CharacterAssign (??)",
        "Damage": "Damages Enemy",
        "Damaged": "Damaged by Enemy",
        "Killed": "On Death" //, // e.g. scroll of resurrection!
        // "CorruptionCombatStart": "Corruption: Start of Combat", // e.g. ironclad
        // "CorruptionBeginRound": "Corruption: Start of Round", // e.g. armageddon, hexproof
        // "PreBeginCombat": "PreBeginCombat (??)", // ?? all of these look like they could be None
        // "BeginTurnCardsDealt": "BeginTurnCardsDealt (??)", // after cards are dealt, e.g. for energy reduction
        // "BeginTurnAboutToDealCards": "BeginTurnAboutToDealCards (??)", // used to add cards to hand? e.g. dart pouch, large pouch, meat bag, searing dagger, stormcaller feather
        // "DestroyItem": "DestroyItem (??)",
        // "DamagedSecondary": "DamagedSecondary (??)",
        // "FinishFinishCast": "FinishFinishCast (??)", // infestation, world in flames?
        // "PreFinishCast": "PreFinishCast (??)", // used to duplicate the card being cast, e.g. double bubble, spell echo, mirror
        // "Resurrect": "Resurrect (??)", // on resurrection?
        // "ItemActivation": "ItemActivation (??)",
        // "TraitActivation": "TraitActivation (??)",
        // "CharacterKilled": "CharacterKilled (??)"
    }
});
const vanillaAssets = window.ATO_VANILLA_ASSETS;
const advancedEffects = window.ATO_EFFECTS;
advancedEffects.extendEnums(Enums);
Object.entries(vanillaAssets.options).forEach(function ([group, names]) {
    names.forEach(function (name) {
        if (!Object.hasOwn(Enums[group], name)) Enums[group][name] = name;
    });
});

const vanillaCardList = {
    "No": {
        "!!a": "a",
        "aa": "aa",
        "aaa": "aaa",
        "absorption": "Absorption",
        "abstraction": "Abstraction",
        "abyssaldivemnp": "Abyssal Dive",
        "abyssalrevenge": "Abyssal Revenge",
        "abyssalsonata": "Abyssal Sonata",
        "abyssalsonataspecial": "Abyssal Sonata",
        "abyssalwrath": "Abyssal Wrath",
        "accelerate": "Accelerate",
        "acidbreath": "Acid Breath",
        "acidrain": "Acid Rain",
        "acidspit": "Acid Spit",
        "acolytetunic": "Acolyte Tunic",
        "acrobaticstrike": "Acrobatic Strike",
        "acrobaticstrikem": "Acrobatic Strike",
        "activecleansingmnp": "Active Cleansing",
        "addcard": "AddCard",
        "adrenaline": "Adrenaline",
        "adultspider": "Adult Spider",
        "advancedhandbook": "Advanced Handbook",
        "adventureawaits": "Adventure Awaits",
        "aegis": "Aegis",
        "aftershock": "Aftershock",
        "agateamulet": "Agate Amulet",
        "aggravatemnp": "Aggravate",
        "aimedshot": "Aimed Shot",
        "aimedshotm": "Aimed Shot",
        "aimedshotmeasy": "Aimed Shot",
        "alarmbell": "Alarm Bell",
        "albatrosspendant": "Albatross Pendant",
        "alchemypot": "Alchemy Pot",
        "alligatorsummoncard": "Summon Hatchlings",
        "allin": "All In",
        "allseeingamulet": "All-seeing Amulet",
        "alpha’sferocitymnp": "Alpha’s Ferocity",
        "amberamulet": "Amber Amulet",
        "ambidextrous": "Ambidextrous",
        "ambush": "Ambush",
        "ambushmnp": "Ambush",
        "amethystring": "Amethyst Ring",
        "ammunitions": "Ammunition",
        "amnesia": "Amnesia",
        "amplify": "Amplify",
        "amplifyingfield": "Amplifying Field",
        "amplifymnp": "Amplify",
        "amplifyv2mnp": "Amplifyv2mnp",
        "amuletofprotection": "Amulet of Protection",
        "amuletofspeed": "Amulet of Speed",
        "amuletofthorns": "Amulet of Thorns",
        "anathema": "Anathema",
        "ancestralaegismnp": "Ancestral Aegis",
        "ancestralcomfortmnp": "Ancestral Comfort",
        "ancestralprayermnp": "Ancestral Prayer",
        "ancientorb": "Ancient Orb",
        "ancientshell": "Ancient Shell",
        "anemicchillnp": "Anemic Chill",
        "anger": "Anger",
        "ankhoflife": "Ankh of Life",
        "anklebite": "Ankle Bite",
        "anklebiteitem": "Ankle Bite",
        "annihilationnp": "Annihilation",
        "annoyingwhistle": "Annoying Whistle",
        "annoyingwhistlem": "Annoying Whistle",
        "annoyingwhistlep": "Annoying Whistle",
        "anointmnp": "Anoint",
        "anthemofhope": "Anthem of Hope",
        "antimagicfield": "Antimagic Field",
        "antimagicfieldspecial": "Antimagic Field",
        "antiquefigurine": "Antique Figurine",
        "antiscorbutic": "Antiscorbutic",
        "apextooth": "Apex Tooth",
        "apocalypse": "Apocalypse",
        "apotheosis": "Apotheosis",
        "aquamarinebracelet": "Aquamarine Bracelet",
        "arbiterofparitymnp": "Arbiter of Parity",
        "arcaneconduit": "Arcane Conduit",
        "arcaneconduitmnp": "Arcane Conduit",
        "arcanedrainnp": "Arcane Drain",
        "arcanereflux": "Arcane Reflux",
        "architectsring": "Architect's Ring",
        "architectssoul": "Architect's Soul",
        "archmagebook": "Archmage Book",
        "arcticblastmnp": "Arctic Blast",
        "arcticwindsmnp": "Arctic Winds",
        "ardentchampion": "Ardent Champion",
        "ardentguard": "Ardent Guard",
        "arenachampion": "Arena Champion",
        "armageddon": "Armageddon",
        "armoredsteel": "Armored Steel",
        "arsenal": "Arsenal",
        "artifactpulsemnp": "Artifact Pulse",
        "ash": "Ash",
        "ashenmadnessmnp": "Ashen Madness",
        "ashestoembersmnp": "Ashes to Embers",
        "ashstorm": "Ash Storm",
        "ashstormcorruption": "Ash Storm",
        "ashstormplus": "Ash Storm",
        "ashy": "Ashy",
        "ashysky": "Ashy Sky",
        "asmody": "Asmody",
        "assassintools": "Assassin Tools",
        "astralblessing": "Astral Blessing",
        "astralhowl": "Astral Howl",
        "astralhowlback": "Astral Howl",
        "astralhowlo": "Astral Howl",
        "astralhowlpet": "Astral Howl",
        "astralmendmnp": "Astral Mend",
        "astralwolf": "Astral Wolf",
        "astralwolfo": "Astral Wolf",
        "atonement": "Atonement",
        "atonementstart": "Atonement",
        "attackcarddiscover": "Attack Cards",
        "attunemnp": "Attune",
        "auraofdevotion": "Aura of Devotion",
        "auraofdevotionmnp": "Aura of Devotion",
        "avoidancecollar": "Avoidance Collar",
        "awfultantrum": "Awful Tantrum",
        "awfultantrumitem": "Awful Tantrum",
        "awfultantrumplus": "Awful Tantrum",
        "axesweep": "Axe Sweep",
        "backbone": "Backbone",
        "backbonem": "Backbone",
        "backlash": "Backlash",
        "backstab": "Backstab",
        "backstabm": "Backstab",
        "badaugury": "Bad Augury",
        "badkid": "Bad Kid",
        "bake": "Bake",
        "bakem": "Bake",
        "balanced": "Balanced",
        "balladofconquest": "Ballad of Conquest",
        "balladofevasion": "Ballad of Evasion",
        "ballistamnp": "Ballista",
        "balllightning": "Ball Lightning",
        "ballofwool": "Ball of Wool",
        "bandages": "Bandages",
        "bandaid": "Band-Aid",
        "bandaidm": "Band-Aid",
        "bane": "Bane",
        "banish": "Banish",
        "banishstart": "Banish",
        "baptism": "Baptism",
        "baptismm": "Baptism",
        "barbedfeathersmnp": "Barbed Feathers",
        "barbedwire": "Barbed Wire",
        "barbedwirem": "Barbed Wire",
        "barbercuts": "Barber Cuts",
        "barkskin": "Barkskin",
        "barkskinplus": "Barkskin",
        "barrage": "Barrage",
        "barricade": "Barricade",
        "barricadem": "Barricade",
        "barrier": "Barrier",
        "barrierm": "Barrier",
        "bass": "Bass",
        "basthetsgrace": "Basthet's Grace",
        "bastion": "Bastion",
        "bastionflownp": "Bastion Flow",
        "batbitemnp": "Bat Bite",
        "batblightmnp": "Bat Blight",
        "batburnmnp": "Bat Burn",
        "batsy": "Batsy",
        "battle-scarredhidemnp": "Battle-Scarred Hide",
        "battleaxe": "Battle Axe",
        "battlehymnmnp": "Battle Hymn",
        "battleplan": "Battle Plan",
        "battleshout": "Battle Shout",
        "beartrap": "Bear Trap",
        "beasttamernp": "Beast Tamer",
        "beermug": "Beer Mug",
        "bell": "Bell",
        "belligerentroarmnp": "Belligerent Roar",
        "belphyorpipe": "Belphyor's Pipe",
        "belphyorsbrand": "Belphyor's Brand",
        "benediction": "Benediction",
        "benedictionmnp": "Benediction",
        "berserkerarmor": "Berserker Armor",
        "berserkerclaw": "Berserker Claw",
        "berserkpotion": "Berserk Potion",
        "betty": "Betty",
        "bewilder": "Bewilder",
        "bewilderspecial": "Bewilder",
        "bigblast": "Big Blast",
        "bigboom": "Big Boom",
        "bigsnowball": "Big Snowball",
        "bindingheal": "Binding Heal",
        "bird": "Bird",
        "birddivemnp": "Bird Dive",
        "birdofprey": "Bird of Prey",
        "bite": "Bite",
        "bitenp": "Bite",
        "blackdeath": "Black Death",
        "blackdeathstart": "Black Death",
        "blackdeck": "Black Deck",
        "blackguard": "Blackguard",
        "blackhole": "Black Hole",
        "blackkarma": "Black Karma",
        "blackpyramid": "Black Pyramid",
        "blackpyre": "Black Pyre",
        "blacksea": "Black Sea",
        "blacktalons": "Black Talons",
        "bladedance": "Blade Dance",
        "bladedancemnp": "Blade Dance",
        "bladeflurry": "Blade Flurry",
        "bladeflurrymnp": "Blade Flurry",
        "bladeflurryv2mnp": "Bladeflurryv2mnp",
        "bladerush": "Blade Rush",
        "bladestorm": "Blade Storm",
        "blasphemy": "Blasphemy",
        "blasphemyeasy": "Blasphemy",
        "blast": "Blast!",
        "blastofregret": "Blast of Regret",
        "blazingcommandmnp": "Blazing Command",
        "blazingnova": "Blazing Nova",
        "blazingshriekmnp": "Blazing Shriek",
        "blazingslash": "Blazing Slash",
        "blazingslashmnp": "Blazing Slash",
        "blazingstrike": "Blazing Strike",
        "blazingstrikeplus": "Blazing Strike",
        "bleed": "Bleed",
        "bleedingblightnp": "Bleeding Blight",
        "bleedout": "Bleed Out",
        "bless": "Bless",
        "blessed": "Blessed",
        "blessedmnp": "Blessed",
        "blessedsteel": "Blessed Steel",
        "blizzard": "Blizzard",
        "blizzardm": "Blizzard",
        "blizzardmm": "Blizzard",
        "block": "Block",
        "blockofregret": "Block of Regret",
        "bloodalchemynp": "Blood Alchemy",
        "bloodamulet": "Blood Amulet",
        "bloodbargainnp": "Blood Bargain",
        "bloodbath": "Bloodbath",
        "bloodblob": "Blood Blob",
        "bloodblobpet": "rptd_c_bloodblob_name",
        "blooddguard": "Bloodguard",
        "bloodfeastmnp": "Blood Feast",
        "bloodfeeding": "Blood Feeding",
        "bloodforblood": "Blood For Blood",
        "bloodforbloodm": "Blood For Blood",
        "bloodforbloodt": "Blood for Blood",
        "bloodfrenzymnp": "Blood Frenzy",
        "bloodgoblet": "Blood Goblet",
        "bloodguardianmnp": "Bloodguardian",
        "bloodinfection": "Blood Infection",
        "bloodlettersfang": "Bloodletter's Fang",
        "bloodlustunleashedmnp": "Bloodlust Unleashed",
        "bloodpuddle": "Blood Puddle",
        "bloodrage": "Bloodrage",
        "bloodrain": "Blood Rain",
        "bloodrainm": "Blood Rain",
        "bloodsausage": "Blood Sausage",
        "bloodseeker": "Bloodseeker",
        "bloodsplash": "Blood Splash",
        "bloodsplashpet": "rptd_c_bloodsplash_name",
        "bloodstone": "Bloodstone",
        "bloodsucker": "Bloodsucker",
        "bloodsuckeritem": "Bloodsucker",
        "bloodsuckeritemb": "Bloodsucker",
        "bloodthirstymnp": "Bloodthirsty",
        "bloodthirstynp": "Bloodthirsty",
        "bloodtornadomnp": "Blood Tornado",
        "bloodycleave": "Bloody Cleave",
        "bloodyfeathers": "Blood Feathers",
        "bloodyretaliation": "Bloody Retaliation",
        "blossom": "Blossom",
        "blossomcharmmnp": "Blossom Charm",
        "blowgun": "Blowgun",
        "blowtorch": "Blowtorch",
        "blowup": "Blow Up!",
        "bludgeon": "Bludgeon",
        "bludgeonm": "Bludgeon",
        "bluedragon": "Blue Dragon",
        "bluefeather": "Blue Feather",
        "blueflame": "Blue Flame",
        "blueprints": "Blueprints",
        "bluff": "Bluff",
        "blunderbluss": "Blunderbuss",
        "blur": "Blur",
        "blurm": "Blur",
        "boar": "Boar",
        "boarchargemnp": "Boar Charge",
        "bomb": "Bomb",
        "bombard": "Bombard",
        "bombardmnp": "Bombard",
        "bomblottery": "Bomb Lottery",
        "bombm": "Bomb",
        "boneclaws": "Bone Claws",
        "boneguard": "Bone Guard",
        "bonering": "Bone Ring",
        "bonestaff": "Bone Staff",
        "bonk": "Bonk",
        "bonkhammer": "Bonk Hammer",
        "bookofnightmares": "Book of Nightmares",
        "bookofthedead": "Book of the Dead",
        "bookworm": "Bookworm",
        "bootsofswiftness": "Boots of Swiftness",
        "boulderthrow": "Boulder Throw",
        "bouncingshield": "Bouncing Shield",
        "bouncyembers": "Bouncy Embers",
        "bouncyembersitem": "Bouncy Embers",
        "bouncyembersplus": "Bouncy Embers",
        "bowling": "Bowling",
        "brainfreeze": "Brain Freeze",
        "brand": "Brand",
        "brandplus": "Brand",
        "brassamulet": "Brass Amulet",
        "brasslantern": "Brass Lantern",
        "breastplate": "Breastplate",
        "brigandarmor": "Brigand Armor",
        "bristlyfur": "Bristly Fur",
        "broccoli": "Broccoli",
        "brokenbone": "Broken Bone",
        "brokenitem": "Broken Item",
        "bronzegear": "Bronze Gear",
        "broodmother": "Broodmother",
        "broodmotherplus": "Broodmother",
        "broodymoodymnp": "Broody Moody",
        "bucket": "Bucket",
        "buffer": "Buffer",
        "bulkheal": "Bulk Heal",
        "bulletshot": "Bullet Shot",
        "bulletshotm": "Bullet Shot",
        "bulwark": "Bulwark",
        "bunny": "Bunny",
        "bunnyhopping": "Bunny Hopping",
        "bunnyhoppingm": "Bunny Hopping",
        "burialmask": "Burial Mask",
        "burn": "Burn",
        "burneditem": "Burned Item",
        "burningartifactmnp": "Burning Artifact",
        "burningblood": "Burning Blood",
        "burningcore": "Burning Core",
        "burningcorem": "rptd_c_burningcore_name",
        "burningjavelin": "Burning Javelin",
        "burningjaveline": "Burning Javelin",
        "burningorb": "Burning Orb",
        "burningshot": "Burning Shot",
        "burningweapons": "Burning Weapons",
        "burntcarp": "Burnt Carp",
        "burrow": "Burrow",
        "butcherblock": "Butcher Block",
        "butchering": "Butchering",
        "butchersknife": "Butcher's Knife",
        "calldrone": "Call Drone",
        "callmechanic": "Call Mechanic",
        "callofthewildnp": "Call of the Wild",
        "caltrops": "Caltrops",
        "camouflage": "Camouflage",
        "camouflagem": "Camouflage",
        "candy": "Candy",
        "cannonshot": "Cannon Shot",
        "cannonshotm": "Cannon Shot",
        "cannonshott": "Cannon Shot",
        "capeofsanity": "Cape of Sanity",
        "captainshowl": "Captain's Howl",
        "captainshowlmnp": "Captain's Howl",
        "captainshowlstart": "Captain's Howl",
        "captainshowlthrone": "Captain's Howl",
        "captainspet": "Captain's pet",
        "captainspresence": "Captain's Presence",
        "captainspresenceblack": "Captain's Presence",
        "captainspresencered": "Captain's Presence",
        "captainspresencewhite": "Captain's Presence",
        "captivatingvoice": "Captivating Voice",
        "cardgainerhealer": "Card Gainer Healer",
        "cardgainermage": "Card Gainer Mage",
        "cardgainerscout": "Card Gainer Scout",
        "cardgainerwarrior": "Card Gainer Warrior",
        "carnage": "Carnage",
        "carnagemnp": "Carnage",
        "carp": "Carp",
        "carrioneater": "Carrioneater",
        "carrot": "Carrot",
        "castling": "Castling",
        "castlingpet": "Castling",
        "cataclysmnp": "Cataclysm",
        "catapult": "Catapult",
        "catharsis": "Catharsis",
        "cauldron": "Cauldron",
        "causticbeam": "Caustic Beam",
        "cauterize": "Cauterize",
        "cauterizemnp": "Cauterize",
        "celestialbrillance": "Celestial Brilliance",
        "celestialbrillancem": "Celestial Brilliance",
        "celestialclawsmnp": "Celestial Claws",
        "celestialtoll": "Celestial Toll",
        "celestialwrath": "Celestial Wrath",
        "chainboltmnp": "Chain Bolt",
        "chainheal": "Chain Heal",
        "chainhealm": "Chain Heal",
        "chainlightning": "Chain Lightning",
        "chainlightningeasy": "Chain Lightning",
        "chainlightningm": "Chain Lightning",
        "chainlightningmg": "Chain Lightning",
        "chainlightningmnp": "Chain Lightning",
        "chainsaw": "Chainsaw",
        "chaliceofkings": "Chalice of Kings",
        "chaliceofqueens": "Chalice of Queens",
        "challengingshout": "Challenging Shout",
        "challengingshoutmnp": "Challenging Shout",
        "champy": "Champy",
        "changecourse": "Change Course",
        "changeweapon": "Change Weapon",
        "chantofaccuracy": "Chant of Accuracy",
        "chantofinitiative": "Chant of Initiative",
        "chantofrenewalmnp": "Chant of Renewal",
        "chaosblob": "Chaos Blob",
        "chaosblobpet": "rptd_c_chaosblob_name",
        "chaosmnp": "Chaos",
        "chaospuddle": "Chaos Puddle",
        "chaossplash": "Chaos Splash",
        "chaossplashpet": "rptd_c_chaossplash_name",
        "chaoticspear": "Chaotic Spear",
        "chaoticwind": "Chaotic Wind",
        "charge": "Charge",
        "chargebattery": "Charge Battery",
        "chargedclaws": "Charged Claws",
        "chargedelixirmnp": "Charged Elixir",
        "chargedlunge": "Charged Lunge",
        "chargedrod": "Charged Rod",
        "chargedtrident": "Charged Trident",
        "charmattackmnp": "Charm Attack",
        "charmedmnp": "Charmed",
        "cheese": "Cheese",
        "chemicalxmnp": "Chemical X",
        "childofthestorm": "Child of the Storm",
        "chill": "Chill",
        "chillingchordmnp": "Chilling Chord",
        "chillinggaze": "Chilling Gaze",
        "chilltothebonemnp": "Chill to the Bone",
        "chompchompmnp": "Chomp Chomp",
        "chompy": "Chompy",
        "chop": "Chop",
        "christmastree": "Christmas Tree",
        "chrysalismnp": "Chrysalis",
        "chumpy": "Chumpy",
        "circleofhealing": "Circle of Healing",
        "circuitoverload": "Circuit Overload",
        "citadel": "Citadel",
        "clairvoyance": "Clairvoyance",
        "clairvoyanceitem": "Clairvoyance",
        "clairvoyanceitemb": "Clairvoyance",
        "clairvoyantscroll": "Clairvoyant Scroll",
        "clarity": "Clarity",
        "classicaimedshot": "Aimed Shot",
        "classiccaptainshowlstart": "Captain's Howl",
        "classicdefend": "Defend",
        "classicexperttrackerstart": "Expert Tracker",
        "classicfollowup": "Follow-up",
        "classicintercept": "Intercept",
        "classicmaneuver": "Maneuver",
        "classicprecisestrike": "Precise Strike",
        "classicrangerarmor": "Ranger Armor",
        "classicrend": "Rend",
        "classicriposte": "Riposte",
        "classicrupture": "Rupture",
        "classicserratedweapons": "Serrated Weapons",
        "classicthunderclap": "Thunderclap",
        "classicvaliantdefender": "Valiant Defender",
        "classicwildhunt": "Wild Hunt",
        "classicwolfguard": "Wolf Guard",
        "cleansingprayer": "Cleansing Prayer",
        "clearinstructions": "Clear Instructions",
        "cleave": "Cleave",
        "clergyamulet": "Clergy Amulet",
        "clever": "Clever",
        "cloackofevasion": "Cloak of Evasion",
        "cloackofspeed": "Cloak of Speed",
        "cloakoffeathersmnp": "Cloak of Feathers",
        "clobber": "Clobber",
        "clone": "Healthy Clone",
        "cloudsong": "Cloudsong",
        "club": "Club",
        "coatofarms": "Coat of Arms",
        "cocoon": "Cocoon",
        "cocoonpet": "Cocoon",
        "coercionmnp": "Coercion",
        "cognitivedrainmnp": "Cognitive Drain",
        "coldbonegoblet": "Cold Bone Goblet",
        "coldbook": "Cold Book",
        "coldbreath": "Cold Breath",
        "coldburst": "Cold Burst",
        "coldfeet": "Cold Feet",
        "coldfront": "Cold Front",
        "coldhands": "Cold Hands",
        "coldlaser": "Cold Laser",
        "coldnova": "Cold Nova",
        "coldnovaally": "Cold Nova",
        "coldrune": "Cold Rune",
        "coldsnap": "Cold Snap",
        "coldspark": "Cold Spark",
        "coldsparkstart": "Cold Spark",
        "coldweapons": "Cold Weapons",
        "collectwaste": "Collect Waste",
        "colorfulpuddle": "Colorful Puddle",
        "colossalblow": "Colossal Blow",
        "combatbandages": "Combat Bandages",
        "combustion": "Combustion",
        "combustionmnp": "Combustion",
        "commandandconquer": "Command and Conquer",
        "compass": "Compass",
        "compassion": "Compassion",
        "compromisemnp": "Compromise",
        "concuss": "Concuss",
        "concussiveshot": "Concussive Shot",
        "concussiveshotm": "Concussive Shot",
        "concussmnp": "Concuss",
        "condemnation": "Condemnation",
        "condemnationm": "Condemnation",
        "conductorscommandmnp": "Conductor's Command",
        "consecrated": "Consecrated",
        "consecration": "Consecration",
        "consecrationesp": "Consecration",
        "consume": "Consume",
        "contaminate": "Contaminate",
        "continuumblade": "Continuum Blade",
        "convictionnp": "Conviction",
        "coolingengine": "Cooling Engine",
        "coolingservos": "Cooling Servos",
        "coordinatingbitemnp": "Coordinating Bite",
        "coralsmash": "Coral Smash",
        "cornstormburst": "Cornstorm Burst",
        "corrosivetouch": "Corrosive Touch",
        "corrosivetoucheasy": "Corrosive Touch",
        "corruptedbenedictionmnp": "Corrupted Benediction",
        "corruptedblade": "Corrupted Blade",
        "corruptedincense": "Corrupted Incense",
        "corruptedincensemnp": "Corrupted Incense",
        "corruptedknife": "Corrupted Knife",
        "corruptedmawmnp": "Corrupted Maw",
        "corruptedplate": "Corrupted Plate",
        "corruptharpoon": "Corrupt Harpoons",
        "corruptharpoonm": "Corrupt Harpoons",
        "corruptingparasitemnp": "Corrupting Parasite",
        "corruption": "Corruption",
        "corsairhat": "Corsair Hat",
        "counterspell": "Counterspell",
        "countsamulet": "Count's Amulet",
        "countscloak": "Count's Cloak",
        "courage": "Courage",
        "crabbait": "Crab Bait",
        "crabbaitplus": "Crab Bait",
        "crack": "Crack",
        "cracklingcallnp": "Crackling Call",
        "craftgem": "Craft: Gem",
        "craftpanacea": "Craft: Panacea",
        "craftpoison": "Craft: Poison",
        "crankcrossbow": "Crank Crossbow",
        "crashlightning": "Crash Lightning",
        "crashlightningh": "Crash Lightning",
        "crashlightningm": "Crash Lightning",
        "crazylook": "Crazy Look",
        "creepynoise": "Creepy Noise",
        "crescendomnp": "Crescendo",
        "crescentlight": "Crescent Light",
        "crescentmoon": "Crescent Moon",
        "crimsonraiment": "Crimson Raiment",
        "cripplingcoldmnp": "Crippling Cold",
        "crossbow": "Crossbow",
        "crosshair": "Crosshair",
        "crosshairm": "rptd_c_crosshair_name",
        "crucifixion": "Crucifixion",
        "crumble": "Crumble",
        "crusaderhelmet": "Crusader Helmet",
        "crushingdarkness": "Crushing Darkness",
        "crushingdownbeatmnp": "Crushing Downbeat",
        "crystalball": "Crystal Ball",
        "crystallization": "Crystallization",
        "crystallize": "Crystallize",
        "cuby": "Cuby",
        "cubyd": "Cuby",
        "culltheweak": "Cull the Weak",
        "culltheweakspecial": "Cull the Weak",
        "cupcake": "Cupcake",
        "cupcakecard": "Cupcake",
        "cupofdeath": "Cup of Death",
        "curativetherapy": "Curative Therapy",
        "cursecatalystnp": "Curse Catalyst",
        "cursedbandages": "Cursed Bandages",
        "cursedcard": "Cursed Card",
        "curseddagger": "Cursed Dagger",
        "cursedjewelersring": "Cursed Jeweler's Ring",
        "cursedlick": "Cursed Lick",
        "cursedmirror": "Cursed Mirror",
        "cursedrelicsmnp": "Cursed Relics",
        "cursedwater": "Cursed Water",
        "cursemancy": "Cursemancy",
        "cursenomicon": "Cursenomicon",
        "curseofagony": "Curse of Agony",
        "curseofbloodnp": "Curse of Blood",
        "curseofdecay": "Curse of Decay",
        "curseofelements": "Curse of Elements",
        "curseofelementsm": "Curse of Elements",
        "curseofexhaustion": "Curse of Exhaustion",
        "curseoffragility": "Curse of Fragility",
        "curseoffragilitym": "Curse of Fragility",
        "curseofmadness": "Curse of Madness",
        "curseofshadows": "Curse of Shadows",
        "curseofshadowsm": "Curse of Shadows",
        "curseoftorment": "Curse of Torment",
        "curseofvulnerability": "Curse of Vulnerability",
        "curseofweakness": "Curse of Weakness",
        "curses": "Curses",
        "custodian": "Custodian",
        "cycloneslash": "Cyclone Slash",
        "cycloneslashspecial": "Cyclone Slash",
        "dagger": "Dagger",
        "daley": "Daley",
        "dampenmagic": "Dampen Magic",
        "dampingfield": "Damping Field",
        "dangerousleapmnp": "Dangerous Leap",
        "dark": "Dark",
        "darkblight": "Dark Blight",
        "darkblob": "Dark Blob",
        "darkblobpet": "rptd_c_darkblob_name",
        "darkblow": "Dark Blow",
        "darkconcoction": "Dark Concoction",
        "darkconstraint": "Dark Constraint",
        "darkcremation": "Dark Cremation",
        "darkembrace": "Dark Embrace",
        "darkesttimes": "Darkest Times",
        "darkflamering": "Darkflame Ring",
        "darkflashitem": "Dark Flash",
        "darkfury": "Dark Fury",
        "darkfuture": "Dark Future",
        "darkgag": "Dark Gag",
        "darkguard": "Dark Guard",
        "darkhood": "Dark Hood",
        "darklightning": "Dark Lightning",
        "darklightningeasy": "Dark Lightning",
        "darkmiasma": "Dark Miasma",
        "darknessfalls": "Darkness Falls",
        "darknessfallsm": "Darkness Falls",
        "darkomen": "Dark Omen",
        "darkoutbreak": "Dark Outbreak",
        "darkoutbreakm": "Dark Outbreak",
        "darkoutburst": "Dark Outburst",
        "darkpact": "Dark Pact",
        "darkpuddle": "Dark Puddle",
        "darkrancor": "Dark Rancor",
        "darkritual": "Dark Ritual",
        "darkshot": "Dark Shot",
        "darkspike": "Dark Spike",
        "darksplash": "Dark Splash",
        "darksplashpet": "rptd_c_darksplash_name",
        "darksuccornp": "Dark Succor",
        "darktide": "Dark Tide",
        "darktorment": "Dark Torment",
        "darktorturemnp": "Dark Torture",
        "darkwisdommnp": "Dark Wisdom",
        "dartbarrage": "Dart Barrage",
        "dartpouch": "Dart Pouch",
        "dash": "Dash",
        "dashmnp": "Dash",
        "dauntless": "Dauntless",
        "dawnlight": "Dawnlight",
        "dawnlightm": "Dawnlight",
        "dawnpunishment": "Dawn Punishment",
        "daze": "Daze",
        "deadlychime": "Deadly Chime",
        "deadlystrikes": "Deadly Strikes",
        "deathbitemnp": "Death Bite",
        "deathcoil": "Death Coil",
        "deathduel": "Death Duel",
        "deathgrip": "Death Grip",
        "deathscaressnp": "Death's Caress",
        "deathsdoor": "Death's Door",
        "deathsembrace": "Death's Embrace",
        "deathsreach": "Death's Reach",
        "deathstoll": "Death's Toll",
        "deathstolleasy": "Death's Toll",
        "deathstollm": "Death's Toll",
        "debilitate": "Debilitate",
        "decay": "Decay",
        "deckofjudgement": "Deck Of Judgement",
        "deepcut": "Deep Cut",
        "deepdarkness": "Deep Darkness",
        "deepdarknessm": "Deep Darkness",
        "deeppuff": "Deep Puff",
        "deeproots": "Deep Roots",
        "defectivesummon": "Defective Summon",
        "defenceresonance": "Defense Resonance",
        "defend": "Defend",
        "defensecarddiscover": "Defence Cards",
        "defensiveauranp": "Defensive Aura",
        "defensivestrategy": "Defensive Strategy",
        "defiledlegacy": "Defiled Legacy",
        "defilementmnp": "Defilement",
        "deflect": "Deflect",
        "deformeditem": "Deformed Item",
        "defrostarcher": "Defrost Archer",
        "defrostarcherm": "Defrost Archer",
        "defrostswordman": "Defrost Swordman",
        "defrostswordmanm": "Defrost Swordman",
        "dejavu": "Deja Vu",
        "delayresponse": "Delay Response",
        "deliciousscent": "Delicious Scent",
        "deliriummnp": "Delirium",
        "demandingcautionmnp": "Demanding Caution",
        "demandobedience": "Demand Obedience",
        "dementia": "Dementia",
        "dementiam": "Dementia",
        "demolishingblow": "Demolishing Blow",
        "demolishingblowmnp": "Demolishing Blow",
        "demonicflame": "Demonic Flame",
        "demonictutor": "Demonic Tutor",
        "demoralizingshout": "Demoralizing Shout",
        "desecration": "Desecration",
        "desertjam": "Desert Jam",
        "desertwhirlwind": "Desert Whirlwind",
        "despair": "Despair",
        "desperateplayer": "Desperate Prayer",
        "desperateprayermnp": "Desperate Prayer",
        "dessert": "Dessert",
        "dessertcard": "Dessert",
        "destiny": "Destiny",
        "destroyergauntlets": "Destroyer Gauntlets",
        "detection": "Detection",
        "deterrentshot": "Deterrent Shot",
        "deterrentshotfloaty": "Deterrent Shot",
        "detoxify": "Detoxify",
        "detoxpotion": "Detox Potion",
        "devastate": "Devastate",
        "devastatem": "Devastate",
        "devastatemm": "Devastate",
        "deviantzealotry": "Deviant Zealotry",
        "diamondring": "Diamond Ring",
        "dilute": "Dilute",
        "dimensionalcleave": "Dimensional Cleave",
        "dimensionalcleavemnp": "Dimensional Cleave",
        "dimensionalcrystal": "Dimensional Crystal",
        "dimensionalshift": "Dimensional Shift",
        "dinnerisready": "Dinner is Ready!",
        "dinnerisreadyplus": "Dinner is Ready!",
        "dirtybandages": "Dirty Bandages",
        "disablemnp": "Disable",
        "disarm": "Disarm",
        "discard": "Discard",
        "discardselect": "DiscardSelect",
        "discharge": "Discharge",
        "dischargem": "Discharge",
        "dischordmnp": "Dischord",
        "disclauncher": "Disc Launcher",
        "discordantwailmnp": "Discordant Wail",
        "disengage": "Disengage",
        "disintegrate": "Disintegrate",
        "disintegratem": "Disintegrate",
        "dislocatedjaw": "Dislocated Jaw",
        "dispelauras": "Dispel Auras",
        "dispelmagic": "Dispel Magic",
        "disruptiveclattermnp": "Disruptive Clatter",
        "disruptiveray": "Disruptive Ray",
        "divinationorb": "Divination Orb",
        "divinechime": "Divine Chime",
        "divineexecutionmnp": "Divine Execution",
        "divinegrace": "Divine Grace",
        "divinegracestart": "Divine Grace",
        "divineguidance": "Divine Guidance",
        "divineinsight": "Divine Insight",
        "divineintervention": "Divine Intervention",
        "divineire": "Divine Ire",
        "divinejustice": "Divine Justice",
        "divineordeal": "Divine Ordeal",
        "divinepardon": "Divine Pardon",
        "divinepower": "Divine Power",
        "divinepowermnp": "Divine Power",
        "divineprotection": "Divine Protection",
        "divinepunishment": "Divine Punishment",
        "divinepurgemnp": "Divine Purge",
        "divineretribution": "Divine Retribution",
        "divineretributionm": "Divine Retribution",
        "divineshield": "Divine Shield",
        "divinesmite": "Divine Smite",
        "divinestrike": "Divine Strike",
        "divinghelmet": "Diving Helmet",
        "divinireprotection": "Holy Symbol",
        "doityourself": "Do it yourself!",
        "doom": "Doom",
        "doomsday": "Doomsday",
        "doublebubble": "Double Bubble",
        "doublechop": "Double Chop",
        "doubleshot": "Double Shot",
        "doubleslash": "Double Slash",
        "doubleslashm": "Double Slash",
        "doublestrike": "Double Strike",
        "doubletrouble": "Double Trouble",
        "doubletroubleplus": "Double Trouble",
        "downpour": "Downpour",
        "downpouritem": "Downpour",
        "dracomancerstaff": "Dracomancer Staff",
        "draconicembrace": "Draconic Embrace",
        "draconicembracemnp": "Draconic Embrace",
        "draculadamage": "Dracula Damage",
        "dragonbite": "Dragon Bite",
        "dragonroar": "Dragon Roar",
        "dragonsalluremnp": "Dragon's Allure",
        "dragonscales": "Dragon Scales",
        "drainingdespair": "Draining Despair",
        "drainlife": "Drain Life",
        "drainlifemnp": "Drain Life",
        "draw": "Draw",
        "drawfromdeck": "Draw From Deck",
        "drawfromgame": "Draw From Game",
        "dreadfulwave": "Dreadful Wave",
        "dreadslash": "Dread Slash",
        "dreambite": "Dream Bite",
        "dreamcatcher": "Dreamcatcher",
        "dreamclaw": "Dream Claw",
        "dreamcocoon": "Dream Cocoon",
        "dreamcut": "Dreamcut",
        "dreamharmony": "Dream Harmony",
        "dreamprison": "Dream Prison",
        "dreamsphere": "Dream Sphere",
        "dreamtuskbarrage": "Dream-Tusk Barrage",
        "drill": "Drill",
        "drinkup": "Drink Up!",
        "drivingtempomnp": "Driving Tempo",
        "drowned": "Drowned",
        "druidicamulet": "Druidic Amulet",
        "drunk": "Drunk",
        "dryadmask": "Dryad Mask",
        "dualstrike": "Dual Strike",
        "dualstrikem": "Dual Strike",
        "dualwield": "Dual Wield",
        "ducttape": "Duct Tape",
        "dungtoss": "Dung Toss",
        "duplicate": "Duplicate",
        "durandal": "Durandal",
        "duskforgedarmor": "Duskforged Armor",
        "duskpunishment": "Dusk Punishment",
        "dustboots": "Dustboots",
        "dustdevil": "Dust Devil",
        "dustdevilring": "Dustdevil Ring",
        "dwarffortress": "Dwarf Fortress",
        "dwarvenhelmet": "Dwarven Helmet",
        "dwarvenwarcry": "Dwarven Warcry",
        "dwarvenwarcryboss": "Dwarven Warcry",
        "dynamite": "Dynamite",
        "eardestroyer": "Ear Destroyer",
        "earshredder": "Ear Shredder",
        "earthenslammnp": "Earthen Slam",
        "earthguard": "Earth Guard",
        "earthquake": "Earthquake",
        "earthquakeeasy": "Earthquake",
        "earthwave": "Earthwave",
        "earthwaveplus": "Earthwave",
        "eavesdrop": "Eavesdrop",
        "echoadaptation": "Echo Adaptation",
        "echoedguard": "Echoed Guard",
        "echoedhunt": "Echoed Hunt",
        "echoedhuntstart": "Echoed Hunt",
        "echoesofmadnessmnp": "Echoes of Madness",
        "echoesofpower": "Echoes of Power",
        "echoingmind": "Echoing Mind",
        "echoingscreamsmnp": "Echoing Screams",
        "echoingtantrum": "Echoing Tantrum",
        "echolocationnp": "Echolocation",
        "echoofyou": "Echo of You",
        "eclipseritualmnp": "Eclipse Ritual",
        "eclipsingwingsmnp": "Eclipsing Wings",
        "edgeoffury": "Edge of Fury",
        "eeriering": "Eerie Ring",
        "eggshell": "Eggshell",
        "eldritchcloak": "Eldritch Cloak",
        "eldritchdischarge": "Eldritch Discharge",
        "eldritchdischargestart": "Eldritch Discharge",
        "eldritchrestart": "Eldritch Restart",
        "eldritchring": "Eldritch Ring",
        "eldritchsword": "Eldritch Sword",
        "eldritchwand": "Eldritch Wand",
        "electricblob": "Electric Blob",
        "electricblobpet": "rptd_c_electricblob_name",
        "electricdischarge": "Electric Discharge",
        "electricdischargemnp": "Electric Discharge",
        "electricitymanual": "Electricity Manual",
        "electricnova": "Electric Nova",
        "electricpuddle": "Electric Puddle",
        "electricpulse": "Electric Pulse",
        "electricsaw": "Electric Saw",
        "electricsplash": "Electric Splash",
        "electricsplashpet": "rptd_c_electricsplash_name",
        "electricweapons": "Electric Weapons",
        "electrified": "Electrified",
        "electrocute": "Electrocute",
        "electrocution": "Electrocution",
        "electroshock": "Electroshock",
        "elementalbolt": "Elemental Bolt",
        "elementalboltmnp": "Elemental Bolt",
        "elementalfurymnp": "Elemental Fury",
        "elementalnova": "Elemental Wave",
        "elementalnovaspecial": "Elemental Wave",
        "elementalnovaspecialb": "Elemental Wave",
        "elementalproliferation": "Elemental Proliferation",
        "elementalward": "Elemental Ward",
        "elementalwardmnp": "Elemental Ward",
        "eludemnp": "Elude",
        "elvenagility": "Elven Agility",
        "elvencuirass": "Elven Cuirass",
        "elvenquiver": "Elven Quiver",
        "embersofdefense": "Embers of Defense",
        "embersofpower": "Embers of Power",
        "embersofspeed": "Embers of Speed",
        "emberstorm": "Emberstorm",
        "emberstormmnp": "Emberstorm",
        "emberstormspecial": "Emberstorm",
        "emeraldnecklace": "Emerald Necklace",
        "emeraldstaff": "Emerald Staff",
        "empower": "Empower",
        "enchantment": "Enchantment",
        "enchantment2": "Enchantment2",
        "enchantweapons": "Enchant Weapons",
        "encore": "Encore",
        "endlessabyss": "Endless Abyss",
        "endlessbag": "Endless Bag",
        "endlessstorm": "Endless Storm",
        "endurepain": "Endure Pain",
        "energize": "Energize",
        "energizingserenade": "Energizing Serenade",
        "energylaser": "Energy Laser",
        "energyrecharge": "Energy Recharge",
        "energyshield": "Energy Shield",
        "enervate": "Enervate",
        "enervatemnp": "Enervate",
        "enervatingpulsemnp": "Enervating Pulse",
        "enfeeble": "Enfeeble",
        "engraved": "Engraved",
        "enhancementinjectionmnp": "Enhancement Injection",
        "enkindlemnp": "Enkindle",
        "enlightened": "Enlightened",
        "enrage": "Enrage",
        "ensnaringbloommnp": "Ensnaring Bloom",
        "entanglingroots": "Entangling Roots",
        "entanglingrootseasy": "Entangling Roots",
        "entomb": "Entomb",
        "entrench": "Entrench",
        "entrenchm": "Entrench",
        "equivalentexchange": "Equivalent Exchange",
        "erraticgashmnp": "Erratic Gash",
        "escapecrystal": "Fly Away",
        "escapegold": "Fly Away",
        "escapejade": "Fly Away",
        "escapescourge": "Fly Away",
        "essencedrain": "Essence Drain",
        "eternalcandle": "Eternal Candle",
        "eternallullaby": "Eternal Lullaby",
        "eternalrecall": "Eternal Recall",
        "eternalvigormnp": "Eternal Vigor",
        "ethereal": "Ethereal",
        "etherealcloakmnp": "Ethereal Cloak",
        "etherealknives": "Ethereal Knives",
        "etherealweapons": "Ethereal Weapons",
        "evanescence": "Evanescence",
        "evaporate": "Evaporate",
        "evasion": "Evasion",
        "evasivemaneuver": "Evasive Maneuver",
        "eviscerate": "Eviscerate",
        "evisceratemnp": "Eviscerate",
        "evocation": "Evocation",
        "excaliburn": "Excaliburn",
        "executioner’sclawmnp": "Executioner’s Claw",
        "exhaust": "Exhaust",
        "exorcisemnp": "Exorcise",
        "exoticspices": "Exotic Spices",
        "expectedprophecy": "Expected Prophecy",
        "experimentationmnp": "Experimentation",
        "experttracker": "Expert Tracker",
        "experttrackerstart": "Expert Tracker",
        "exploitopenings": "Exploit Openings",
        "explosivegift": "Explosive Gift",
        "explosiveshot": "Explosive Shot",
        "exposearmor": "Expose Armor",
        "exposeweaknessmnp": "Expose Weakness",
        "exsanguinatenp": "Exsanguinate",
        "extragunpowder": "Extra Gunpowder",
        "fade": "Fade",
        "faeborgscale": "Faeborg Scale",
        "faithring": "Faith Ring",
        "falconshot": "Falcon Shot",
        "falconshotstart": "Falcon Shot",
        "fallenpromise": "Fallen Promise",
        "familyjewels": "Family Jewels",
        "fanaticism": "Fanaticism",
        "fanoficicles": "Fan of Icicles",
        "fanofknives": "Fan of knives",
        "fanofknivesmnp": "Fan of knives",
        "fantheflames": "Fan the Flames",
        "fantheflamesm": "Fan the Flames",
        "farshot": "Far Shot",
        "fast": "Fast",
        "fastandfurious": "Fast and Furious",
        "faststrike": "Fast Strike",
        "fatedfuture": "Fated Future",
        "fatigue": "Fatigue",
        "fearlessness": "Fearlessness",
        "fearlessnessally": "Fearlessness",
        "featherbarrage": "Feather Barrage",
        "featherearring": "Feather Earrings",
        "featheredarmor": "Feathered Armor",
        "featheredbastionmnp": "Feathered Bastion",
        "feedbackloop": "Feedback Loop",
        "feedbackloopmnp": "Feedback Loop",
        "feedtherich": "Feed The Rich",
        "feint": "Feint",
        "fenny": "Fenny",
        "ferallungemnp": "Feral Lunge",
        "feralrippingmnp": "Feral Ripping",
        "feralsuppressionmnp": "Feral Suppression",
        "fervency": "Fervency",
        "fervencyally": "Fervency",
        "ferventprotection": "Fervent Protection",
        "ferventring": "Fervent Ring",
        "fieryblow": "Fiery Blow",
        "fierycoat": "Fiery Coat",
        "fieryfist": "Fiery Fist",
        "fieryjabs": "Fiery Jabs",
        "fieryjabsplus": "Fiery Jabs",
        "fierynova": "Fiery Nova",
        "fierynovam": "Fiery Nova",
        "fieryshield": "Fiery Shield",
        "fieryshieldm": "Fiery Shield",
        "fieryshieldstart": "Fiery Shield",
        "fierywand": "Fiery Wand",
        "fieryweapons": "Fiery Weapons",
        "fieryweaponsm": "Fiery Weapons",
        "finalmovementmnp": "Final Movement",
        "findweakness": "Find Weakness",
        "fireball": "Fireball",
        "fireballm": "Fireball",
        "fireballmeasy": "Fireball",
        "fireblast": "Fire Blast",
        "firebolt": "Fire Bolt",
        "firebook": "Fire Book",
        "firebrand": "Fire Brand",
        "fireclaw": "Fire Claw",
        "firecrackers": "Firecrackers",
        "fireember": "Fire Ember",
        "fireemberitem": "Fire Ember",
        "fireemberm": "Fire Ember",
        "fireemberplus": "Fire Ember",
        "fireinthehole": "Fire in the Hole!",
        "firelaser": "Fire Laser",
        "fireproof": "Fireproof",
        "firerune": "Fire Rune",
        "fireslash": "Fire Slash",
        "firestorm": "Firestorm",
        "firestormm": "Firestorm",
        "fireweaver’schantmnp": "Fireweaver’s Chant",
        "firstaid": "First Aid",
        "fishbone": "Fishbone",
        "fishbonecard": "Fishbone",
        "fishbonesoup": "Fishbone Soup",
        "fishcage": "Fish Cage",
        "fishingnet": "Fishing Net",
        "fishingnetm": "Fishing Net",
        "fishingrod": "Fishing Rod",
        "fishplosion": "Fishplosion",
        "fistofthedamned": "Fists of the Damned",
        "flail": "Flail",
        "flameball": "Fireball",
        "flameballbelphplus": "Fireball",
        "flamedancer": "Flame Dancer",
        "flamehoarding": "Flame Hoarding",
        "flamerelic": "Flame Relic",
        "flamerelicmnp": "Flame Relic",
        "flamestorm": "Flame Storm",
        "flamestrike": "Flamestrike",
        "flamingaura": "Flaming Aura",
        "flamingsword": "Flaming Sword",
        "flamy": "Flamy",
        "flankingmaneuvermnp": "Flanking Maneuver",
        "flankingstrike": "Flanking Strike",
        "flankingstrikem": "Flanking Strike",
        "flare": "Flare",
        "flash": "Flash",
        "flashfreeze": "Flash Freeze",
        "flashfreezem": "Flash Freeze",
        "flashfreezemm": "Flash Freeze",
        "flashfreezemnp": "Flash Freeze",
        "flashheal": "Flash Heal",
        "flashitem": "Flash",
        "flay": "Flay",
        "floaty": "Floaty",
        "flowerfield": "Flower Field",
        "flowershuriken": "Flower Shuriken",
        "flowerstream": "Flower Stream",
        "fluffy": "Fluffy",
        "flute": "Flute",
        "flyhigh": "Fly High",
        "flyhighplus": "Fly High",
        "flynest": "Fly Nest",
        "flynestplus": "Fly Nest",
        "focusedheatmnp": "Focused Heat",
        "focusfiremnp": "Focus Fire",
        "focusheal": "Focus Heal",
        "focushealmnp": "Focus Heal",
        "fogofforfeituremnp": "Fog of Forfeiture",
        "followup": "Follow-up",
        "forbiddenfeastnp": "Forbidden Feast",
        "forbiddenpower": "Forbidden Power",
        "foresight": "Foresight",
        "forestallies": "Forest Allies",
        "forestallya": "Forest Ally",
        "forestallyb": "Forest Ally",
        "forestallyc": "Forest Ally",
        "forestbanner": "Forest Banner",
        "forestcrown": "Forest Crown",
        "fork": "Fork",
        "forstbite": "Wild Hunt",
        "fortify": "Fortify",
        "fortunetelling": "Fortune Telling",
        "fouleruption": "Foul Eruption",
        "foulremedy": "Foul Remedy",
        "fountainpen": "Fountain Pen",
        "fourleafclover": "Four Leaf Clover",
        "fractalgazemnp": "Fractal Gaze",
        "franticrhythmmnp": "Frantic Rhythm",
        "frayingsanitymnp": "Fraying Sanity",
        "freelover": "Free Lover",
        "freezecorruption": "Freeze",
        "freezingink": "Freezing Ink",
        "freezingrefrainmnp": "Freezing Refrain",
        "freezingslash": "Freezing Slash",
        "frenziedcarnage": "Frenzied Carnage",
        "frenziedtermites": "Frenzied Termites",
        "frenziedtermitespet": "rptd_c_frenziedtermites_name",
        "frenziedtermitesplus": "Frenzied Termites",
        "frenzymnp": "Frenzy",
        "freshmeat": "Fresh Meat!",
        "freshmeatstart": "Fresh Meat!",
        "freshmeatyogger": "Fresh Meat!",
        "friendlytadpole": "Friendly Tadpole",
        "frightened": "Frightened",
        "frighteningroarmnp": "Frightening Roar",
        "frogsongmnp": "Frog Song",
        "frogstrikemnp": "Frog Strike",
        "frontlineascensionmnp": "Frontline Ascension",
        "frostaxe": "Frost Axe",
        "frostaxes": "Frost Axes",
        "frostbitearrowmnp": "Frostbite Arrow",
        "frostbolt": "Frostbolt",
        "frostboltm": "Frostbolt",
        "frostbreath": "Frost Breath",
        "frostbreathm": "Frost Breath",
        "frostburnedsoulsmnp": "Frostburned Souls",
        "frostdischarge": "Frost Discharge",
        "frostfirering": "Frostfire Ring",
        "frostguard": "Frostguard",
        "frostharpoon": "Frost Harpoon",
        "frostnova": "Frost Nova",
        "frostnovam": "Frost Nova",
        "frostrune": "Frost Rune",
        "frostrunem": "Frost Rune",
        "frostvolley": "Frost Volley",
        "frostweapons": "Frost Weapons",
        "frozenarrows": "Frozen Arrows",
        "frozenbash": "Frozen Bash",
        "frozencarp": "Frozen Carp",
        "frozenheirloom": "Frozen Heirloom",
        "frozenorb": "Frozen Orb",
        "frozenpufferfish": "Frozen Pufferfish",
        "frozenpulsemnp": "Frozen Pulse",
        "frozentear": "Frozen Tear",
        "frozentomahawk": "Frozen Tomahawk",
        "fungaloutbreak": "Fungal Outbreak",
        "fungusroot": "Fungus Root",
        "fungussurge": "Fungus Surge",
        "furiouscarp": "Furious Carp",
        "furiousflurrymnp": "Furious Flurry",
        "furiousscreechmnp": "Furious Screech",
        "furiousslash": "Furious Slash",
        "furiousslashm": "Furious Slash",
        "furiousylmer": "Furious Ylmer",
        "furnace": "Furnace",
        "fury": "Fury",
        "fusionlaser": "Fusion Laser",
        "futureghost": "Future Ghost",
        "gardenofthorns": "Garden of Thorns",
        "garnetearrings": "Garnet Earrings",
        "gatlinggun": "Gatling Gun",
        "gauntlets": "Gauntlets",
        "getout": "Get Out!",
        "geyser": "Geyser",
        "geyserm": "Geyser",
        "ghostcaptain": "Ghost Captain",
        "ghostlydashmnp": "Ghostly Dash",
        "gihlrunestone": "Gihl Runestone",
        "gildedplate": "Gilded Plate",
        "givefish": "Give Fish",
        "givetothepoor": "Give To The Poor",
        "glacialhammer": "Glacial Hammer",
        "glacialspikemnp": "Glacial Spike",
        "glacialvolleymnp": "Glacial Volley",
        "gladiatorhelmet": "Gladiator Helmet",
        "gloom": "Gloom",
        "gloomyburst": "Gloomy Burst",
        "gloves": "Gloves",
        "glovesofagility": "Gloves of Agility",
        "goblinamulet": "Goblin Amulet",
        "godlystrength": "Godly Strength",
        "goggles": "Goggles",
        "goldcard": "Gold",
        "goldchain": "Gold Chain",
        "goldenbell": "Golden Bell",
        "goldenchalice": "Golden Chalice",
        "goldencloak": "Golden Cloak",
        "goldencross": "Golden Cross",
        "goldenharp": "Golden Harp",
        "goldenlaurel": "Golden Laurel",
        "goldring": "Gold Ring",
        "goldyshardscard": "Gold and Shards",
        "goldyshardscardb": "Gold and Shards",
        "goodkid": "Good Kid",
        "gorge": "Gorge",
        "gourmetmeat": "Gourmet Meat",
        "grandcross": "Grand Cross",
        "grandcrossm": "Grand Cross",
        "grandcrossmnp": "Grand Cross",
        "graspheart": "Grasp Heart",
        "gravitywell": "Gravity Well",
        "gravitywelleasy": "Gravity Well",
        "greaterheal": "Greater Heal",
        "greaterhealthpotion": "Greater Health Potion",
        "greatermanapotion": "Greater Mana Potion",
        "greendragon": "Green Dragon",
        "grimoireofflames": "Grimoire of Flames",
        "grindingwheel": "Grinding Wheel",
        "grindingwheelmnp": "Grinding Wheel",
        "groundslam": "Ground Slam",
        "groundslamm": "Ground Slam",
        "grouptherapy": "Group Therapy",
        "grudge": "Grudge",
        "grudgem": "Grudge",
        "guard": "Guard",
        "guardianangel": "Guardian Angel",
        "guardian’sshieldmnp": "Guardian’s Shield",
        "guardmnp": "Guard",
        "gunshot": "Gunshot",
        "gunshotitem": "Gunshot",
        "gunshotscout": "Gunshot",
        "gutripper": "Gut Ripper",
        "hailstorm": "Hailstorm",
        "hallucinatemnp": "Hallucinate",
        "hallucination": "Hallucination",
        "hammerofjustice": "Hammer of Justice",
        "hamstring": "Hamstring",
        "handbook": "Handbook",
        "harbingerofdeath": "Harbinger of Death",
        "hardening": "Hardening",
        "hardshell": "Hard Shell",
        "harley": "Harley",
        "harshcauterization": "Harsh Cauterization",
        "harvest": "Harvest",
        "harvesterofsouls": "Harvester of Souls",
        "haste": "Haste",
        "hatch": "Hatch",
        "hatchcorrupt": "Hatch",
        "hatchplus": "Hatch",
        "hauntingcursemnp": "Haunting Curse",
        "hauntingsong": "Haunting Song",
        "hauntnp": "Haunt",
        "hawkeye": "Hawkeye",
        "headbutt": "Headbutt",
        "headbuttm": "Headbutt",
        "headbuttmm": "Headbutt",
        "heal": "Heal",
        "healcurses": "Heal Curses",
        "healingbook": "Healing Book",
        "healingflasks": "Healing Flasks",
        "healingpotionmnp": "Healing Potion",
        "healingrain": "Healing Rain",
        "healingrainm": "Healing Rain",
        "healingrainmq": "Healing Rain",
        "healingserenade": "Healing Serenade",
        "healingserenadem": "Healing Serenade",
        "healingtonicmnp": "Healing Tonic",
        "healingtotem": "Healing Totem",
        "healingtotemh": "Healing Totem",
        "healingtotemm": "Healing Totem",
        "healmnp": "Heal",
        "healthpotion": "Health Potion",
        "heartamulet": "Heart Amulet",
        "heartbreakermnp": "Heartbreaker",
        "heartofthorns": "Heart of Thorns",
        "heartseekermnp": "Heartseeker",
        "heatassimilation": "Heat Assimilation",
        "heatassimilationitem": "Heat Assimilation",
        "heatlaser": "Heat Laser",
        "heatlaserm": "Heat Laser",
        "heatlaserstart": "Heat Laser",
        "heatretentionmnp": "Heat Retention",
        "heatshield": "Heater Shield",
        "heatsurge": "Heat Surge",
        "heattransfer": "Heat Transfer",
        "heattransferm": "rptd_c_heattransfer_name",
        "heatwave": "Heat Wave",
        "heatwavem": "Heat Wave",
        "heavenlyarmaments": "Heavenly Armaments",
        "heavenlyblessing": "Heavenly Blessing",
        "heavenlyblessingm": "Heavenly Blessing",
        "heavenlyjustice": "Heavenly Justice",
        "heavenlyprotection": "Heavenly Protection",
        "heavenpillarslammnp": "Heaven Pillar Slam",
        "heavy": "Heavy",
        "heavyartillery": "Heavy Artillery",
        "heavybelt": "Heavy Belt",
        "heavymetal": "Heavy Metal",
        "heavypackage": "Heavy Package",
        "heavystrike": "Heavy Strike",
        "heavyweaponry": "Heavy Weaponry",
        "hellblade": "Hellblade",
        "hellfire": "Hellfire",
        "hellflame": "Hellflame",
        "hellmark": "Hell Mark",
        "hellmarkitem": "Hell Mark",
        "helmet": "Helmet",
        "helpinghand": "Helping Hand",
        "helpme": "Help Me!",
        "helpmeeasy": "Help Me!",
        "hemocraftrenewalmnp": "Hemocraft Renewal",
        "heraldofdawn": "Herald of Dawn",
        "heraldofdusk": "Herald of Dusk",
        "herding": "Herding",
        "heresy": "Heresy",
        "herodamage": "HeroDamage",
        "heronscourage": "Herons's Courage",
        "hexproof": "Hexproof",
        "hexstormmnp": "Hexstorm",
        "hiddenhand": "Hidden Hand",
        "hiddenweapon": "Hidden Weapon",
        "hideandseek": "Hide and Seek",
        "highdamagecard": "High Damage",
        "hightchancellorstaff": "High Chancellor Staff",
        "hightide": "High Tide",
        "hitandrun": "Hit and Run",
        "hitandrunm": "Hit and Run",
        "hitnp": "Hit",
        "hoarfrostritualmnp": "Hoarfrost Ritual",
        "holyaegis": "Holy Aegis",
        "holybarrage": "Holy Barrage",
        "holyblast": "Holy Blast",
        "holyblob": "Holy Blob",
        "holyblobpet": "rptd_c_holyblob_name",
        "holybook": "Holy Book",
        "holycleave": "Holy Cleave",
        "holycrusader": "Holy Crusader",
        "holyfire": "Holy Fire",
        "holygrail": "Holy Grail",
        "holyhammer": "Holy Hammer",
        "holyhatchery": "Holy Hatchery",
        "holylance": "Holy Lance",
        "holylanceeasy": "Holy Lance",
        "holynight": "Holy Night",
        "holynova": "Holy Nova",
        "holynovam": "Holy Nova",
        "holynovamally": "Holy Nova",
        "holypuddle": "Holy Puddle",
        "holyripple": "Holy Ripple",
        "holyrune": "Holy Rune",
        "holyrush": "Holy Rush",
        "holyslash": "Holy Slash",
        "holyslashm": "Holy Slash",
        "holyslashw": "Holy Slash",
        "holysmite": "Holy Smite",
        "holysmiteitem": "Holy Smite",
        "holysmitem": "Holy Smite",
        "holysmitemc": "Holy Smite",
        "holysplash": "Holy Splash",
        "holysplashpet": "rptd_c_holysplash_name",
        "holystorm": "Holy Storm",
        "holystormm": "Holy Storm",
        "holysymbol": "Holy Symbol",
        "holytransfusionmnp": "Holy Transfusion",
        "holywater": "Holy Water",
        "honedinstinctmnp": "Honed Instinct",
        "honorable": "Honorable",
        "hornethelmet": "Horned Helmet",
        "hot-headedmnp": "Hot-headed",
        "hound": "Hound",
        "hourglassofdeath": "Hourglass of Death",
        "howl": "Howl",
        "howlhound": "Howl",
        "howlpet": "Howl",
        "howlwolf": "Howl",
        "hunterscharm": "Hunter's Charm",
        "huntersfang": "Hunter's Fang",
        "huntersmark": "Hunter's Mark",
        "hunterswhip": "Hunter's Whip",
        "hunter’scommandmnp": "Hunter’s Command",
        "huntingglintmnp": "Hunting Glint",
        "huntingring": "Hunting Ring",
        "hurryup": "Hurry Up",
        "hurryupitem": "Hurry Up",
        "hurryupm": "Hurry Up",
        "hydrabite": "Hydra Bite",
        "hydrablood": "Hydra Blood",
        "hydraegg": "Hydra Egg",
        "hypnoshell": "Hypno Shell",
        "hypnotism": "Hypnotism",
        "hypnotismeasy": "Hypnotism",
        "hypnotismenchant": "Hypnotism",
        "hypotermia": "Hypothermia",
        "icebarrier": "Ice Barrier",
        "icebarrierm": "Ice Barrier",
        "icebreaker": "Icebreaker",
        "iceclaws": "Ice Claws",
        "icecomet": "Ice Comet",
        "icecometm": "Ice Comet",
        "icefall": "Ice Fall",
        "icefallh": "Ice Fall",
        "icelance": "Ice Lance",
        "icelancem": "Ice Lance",
        "iceorb": "Ice Orb",
        "icepalace": "Ice Palace",
        "iceprison": "Ice Prison",
        "iceshot": "Ice Shot",
        "iceshotm": "Ice Shot",
        "icicle": "Icicle",
        "iciclebarrage": "Icicle Barrage",
        "iciclelauncher": "Icicle Launcher",
        "iciclelaunchereasy": "Icicle Launcher",
        "iciclelauncheritem": "Icicle Launcher",
        "icyblob": "Icy Blob",
        "icyblobpet": "rptd_c_icyblob_name",
        "icyblow": "Icy Blow",
        "icyheadbutt": "Icy Headbutt",
        "icypuddle": "Icy Puddle",
        "icysplash": "Icy Splash",
        "icysplashpet": "rptd_c_icysplash_name",
        "icytornado": "Icy Tornado",
        "icytornadoeasy": "Icy Tornado",
        "icytotemmnp": "Icy Totem",
        "icyveins": "Icy Veins",
        "icywand": "Icy Wand",
        "ignidohscore": "Ignidoh's Core",
        "igniscloack": "Ignis Cloak",
        "ignite": "Ignite",
        "ignitearmormnp": "Ignite Armor",
        "ignitethegrassmnp": "Ignite the Grass",
        "ignitioncatalystmnp": "Ignition Catalyst",
        "imbuedshieldnp": "Imbued Shield",
        "immolate": "Immolate",
        "immortal": "Immortal",
        "immunityspellmnp": "Immunity Spell",
        "impale": "Impale",
        "impalem": "Impale",
        "impalingroot": "Impaling Root",
        "impalingrootm": "Impaling Root",
        "impenetrablemnp": "Impenetrable",
        "impiousburst": "Impious Burst",
        "improvedfireball": "Improved Fireball",
        "improvedlaser": "Improved Laser",
        "improvedrapidfire": "Improved Rapid Fire",
        "impstatuette": "Imp Statuette",
        "indictmentmnp": "Indictment",
        "indomitable": "Indomitable",
        "inevitabledoommnp": "Inevitable Doom",
        "infectiousgroovemnp": "Infectious Groove",
        "infernalmarkmnp": "Infernal Mark",
        "inferno": "Inferno",
        "infernoburstmnp": "Inferno Burst",
        "infernom": "Inferno",
        "infestation": "Infestation",
        "infuriate": "Infuriate",
        "infuriatem": "Infuriate",
        "infusecourage": "Infuse Courage",
        "infusedgem": "Infused Gem",
        "inkrain": "Ink Rain",
        "inkshot": "Ink Shot",
        "inkshotitem": "Ink Shot",
        "inkshotk": "Ink Shot",
        "inkshotpet": "Ink Shot",
        "inky": "Inky",
        "innercombustion": "Inner Combustion",
        "innerfire": "Inner Fire",
        "innervate": "Innervate",
        "insane": "Insane",
        "insanityresonance": "Insanity Resonance",
        "insanitysonata": "Insanity Sonata",
        "inspire": "Inspire",
        "instability": "Instability",
        "insulate": "Insulate",
        "insulatearmormnp": "Insulate Armor",
        "intercept": "Intercept",
        "intervenemnp": "Intervene",
        "intimidate": "Intimidate",
        "intimidatem": "Intimidate",
        "intothevoid": "Into the Void",
        "invigoratingblow": "Invigorating Blow",
        "invisibility": "Invisibility",
        "invisibilitym": "Perfect Invisibility",
        "invulnerable": "Invulnerable",
        "ironclad": "Ironclad",
        "ironfortress": "Iron Fortress",
        "ironkanabo": "Iron Kanabo",
        "ironstancemnp": "Iron Stance",
        "ironwand": "Iron Wand",
        "irritatingbark": "Irritating Bark",
        "itchyburn": "Itchy Burn",
        "ivorytower": "Ivory Tower",
        "jadering": "Jade Ring",
        "jaggedskin": "Jagged Skin",
        "jaggedskinmnp": "Jagged Skin",
        "jelly": "Jelly",
        "jewelersring": "Jeweler's Ring",
        "jinglebell": "Jingle Bell",
        "jollyroger": "Jolly Roger",
        "joy": "Joy",
        "judgementboltmnp": "Judgement Bolt",
        "judicationnp": "Judication",
        "justicarring": "Justicar Ring",
        "justifiremnp": "Justifire",
        "khhhhmnp": "Growl",
        "kickdustmnp": "Kick Dust",
        "kill": "Kill",
        "killerbite": "Killer Bite",
        "killerinstinc": "Killer Instinct",
        "killerinstincstart": "Killer Instinct",
        "killone": "Killone",
        "killpet": "Kill Pet",
        "kindle": "Kindle",
        "kindlem": "Kindle",
        "kingmaker": "Kingmaker",
        "kingschallengemnp": "Kingschallengemnp",
        "kingscrown": "Kingscrown",
        "kingspresence": "King's Presence",
        "kiteshield": "Heater Shield",
        "knifebarrage": "Knife Barrage",
        "knightspride": "Knight's Pride",
        "krakensushi": "Kraken Sushi",
        "krakensushicard": "Kraken Sushi",
        "landslide": "Landslide",
        "landslideeasy": "Landslide",
        "lanternfestival": "Lantern Festival",
        "lapisnecklace": "Lapis Necklace",
        "largepouch": "Large Pouch",
        "largeshield": "Kite Shield",
        "lash": "Lash",
        "lastdawn": "Last Dawn",
        "lastguardian": "Last Guardian",
        "lasthope": "Last Hope",
        "lastrequiem": "Last Requiem",
        "lastreward": "Last Reward",
        "laststand": "Last Stand",
        "laststrawmnp": "Last Straw",
        "latchonnp": "Latch on",
        "lavablob": "Lava Blob",
        "lavablobpet": "rptd_c_lavablob_name",
        "lavabomb": "Lava Bomb",
        "lavabombm": "Lava Bomb",
        "lavabursts": "Lava Bursts",
        "lavacrystal": "Lava Crystal",
        "lavaeruption": "Lava Eruption",
        "lavaorb": "Lava Orb",
        "lavapotion": "Lava Potion",
        "lavapuddle": "Lava Puddle",
        "lavasplash": "Lava Splash",
        "lavasplashpet": "rptd_c_lavasplash_name",
        "lavaspray": "Lava Spray",
        "lawofdarkness": "Law of Darkness",
        "lawoflight": "Law of Light",
        "layonhands": "Lay on Hands",
        "layonpaws": "Lay on Paws",
        "layonpawsstart": "Lay on Paws",
        "leadthechargemnp": "Lead the Charge",
        "leafclaw": "Leaf Claw",
        "leafclawplus": "Leaf Claw",
        "leapingstrikemnp": "Leapingstrikemnp",
        "leapslam": "Leap Slam",
        "leatherarmor": "Leather Armor",
        "leatherboots": "Leather Boots",
        "leathergloves": "Leather Gloves",
        "lethalshot": "Lethal Shot",
        "lethargy": "Lethargy",
        "letthefeastbegin": "Let the Feast Begin!",
        "liante": "Lianty",
        "librarian": "Librarian",
        "lichstouch": "Lich's Touch",
        "lifebindersashes": "Lifebinder's Ashes",
        "lifebloom": "Lifebloom",
        "lifebloomplus": "Lifebloom",
        "lifedrainmnp": "Life Drain",
        "lifeessence": "Life Essence",
        "lifesurgenp": "Life Surge",
        "lifetap": "Life Tap",
        "lifetotem": "Life Totem",
        "lightbeam": "Light Beam",
        "lightbringer": "Lightbringer",
        "lightfeet": "Light Feet",
        "lightningboltboon": "Lightning Bolt",
        "lightningboltchallen": "Lightning Bolt",
        "lightningboltcorrption": "Lightning Bolt",
        "lightningboltitem": "Lightning Bolt",
        "lightningboltm": "Lightning Bolt",
        "lightningbook": "Lightning Book",
        "lightningbreath": "Lightning Breath",
        "lightningrod": "Lightning Rod",
        "lightningrune": "Lightning Rune",
        "lightningspear": "Lightning Spear",
        "lightweight": "Lightweight",
        "lingeringtoxinsmnp": "Lingering Toxins",
        "livingbomb": "Living Bomb",
        "livingbombplus": "Living Bomb",
        "livingflame": "Living Flame",
        "livingflamemnp": "Living Flame",
        "livingforest": "Living Forest",
        "lobotomymnp": "Lobotomy",
        "lockpicks": "Lockpicks",
        "lonelyblob": "Lonely Blob",
        "longbow": "Long Bow",
        "longevitypotion": "Longevity Potion",
        "lookanddiscard": "Lookanddiscard",
        "loseatoothmnp": "Lose a Tooth",
        "lostmail": "Lost Mail",
        "loveenhancer": "Love Enhancer",
        "lowselfesteem": "Low Self-Esteem",
        "lucidoutburst": "Lucid Outburst",
        "lucidshear": "Lucid Shear",
        "luckypaw": "Lucky Paw",
        "luminescence": "Luminescence",
        "luminescencepet": "Luminescence",
        "luminousbarrier": "Luminous Barrier",
        "luminousbeam": "Luminous Beam",
        "lunargrace": "Lunar Grace",
        "lunaring": "Luna Ring",
        "luringritualmnp": "Luring Ritual",
        "lychee": "Lychee",
        "machineoil": "Machine Oil",
        "maddeninghowlmnp": "Maddeninghowlmnp",
        "maddeningwheezemnp": "Maddeningwheezemnp",
        "madnessring": "Madness Ring",
        "magicdevour": "Magic Devour",
        "magicmushroom": "Magic Mushroom",
        "magicrune": "Magic Rune",
        "magictome": "Magic Tome",
        "magm": "Magma Blob",
        "magmablob": "Magma Blob",
        "magmaprison": "Magma Prison",
        "magmaprisonm": "Magma Prison",
        "magmasplash": "Magma Splash",
        "magmasurge": "Magma Surge",
        "magmasurgeplus": "Magma Surge",
        "magnifyinglens": "Magnifying Lens",
        "magusstaff": "Magus Staff",
        "maim": "Maim",
        "maintenance": "Maintenance",
        "malediction": "Malediction",
        "maledictionstart": "Malediction",
        "maliciouseye": "Malicious Eye",
        "maliciousfarewell": "Malicious Farewell",
        "managem": "Mana Gem",
        "manaloop": "Mana Loop",
        "manapotion": "Mana Potion",
        "manashield": "Mana Shield",
        "manasurge": "Mana Surge",
        "maneuver": "Maneuver",
        "maneuverh": "Maneuver",
        "manipulatemnp": "Manipulate",
        "mark": "Mark",
        "marktarget": "Mark Target",
        "marktheprey": "Mark the Prey",
        "martyrdom": "Martyrdom",
        "maskofanger": "Mask of Anger",
        "maskofjoy": "Mask of Joy",
        "maskofterrormnp": "Maskofterrormnp",
        "maskoftolerance": "Mask of Tolerance",
        "masscounterspell": "Mass Counterspell",
        "massdilute": "Mass Dilute",
        "massdispel": "Mass Dispel",
        "massdispelmnp": "Mass Dispel",
        "masshysteria": "Mass Hysteria",
        "masshysteria 1": "Masshysteria 1",
        "masshysteria1": "Mass Hysteria",
        "massinvisibility": "Mass Invisibility",
        "masterreweaver": "Master Reweaver",
        "masterscommandnp": "Master's Command",
        "matey": "Matey",
        "matriarchsclaw": "Matriarch's Claw",
        "maulingswipemnp": "Mauling Swipe",
        "meat": "Meat",
        "meatbag": "Meat Bag",
        "meatfeast": "Meat Feast",
        "meato": "Meat",
        "meditate": "Meditate",
        "meditativerecoverymnp": "Meditativerecoverymnp",
        "megabonk": "Mega Bonk",
        "megaphone": "Megaphone",
        "megathorns": "Megathorns",
        "melancholy": "Melancholy",
        "melodicrhythm": "Melodic Rhythm",
        "meltarmormnp": "Melt Armor",
        "meltedplating": "Melted Plating",
        "meltingflame": "Melting Flame",
        "meltingflamem": "Melting Flame",
        "memorytheft": "Memory Theft",
        "menacingroar": "Menacing Roar",
        "mentalcollapsemnp": "Mentalcollapsemnp",
        "mentalleash": "Mental Leash",
        "mentalleashmnp": "Mental Leash",
        "mentalrendmnp": "Mentalrendmnp",
        "mentalscavengers": "Mental Scavengers",
        "mentalscavengerspet": "Mental Scavengers",
        "mentalscavengerspetcast": "Mental Scavengers",
        "mentalshake": "Mental Shake",
        "mentalshell": "Mental Shell",
        "merchantbadge": "Merchant Badge",
        "merciful": "Merciful",
        "merciless": "Merciless",
        "mesmericmirage": "Mesmeric Mirage",
        "metalblob": "Metal Blob",
        "metalblobnp": "Metal Blob",
        "metalblobpet": "rptd_c_metalblob_name",
        "metalpuddle": "Metal Puddle",
        "metalsplash": "Metal Splash",
        "metalsplashpet": "rptd_c_metalsplash_name",
        "metalstomp": "Metal Stomp",
        "metamorphosis": "Metamorphosis",
        "metamorphosism": "Metamorphosis",
        "meteorite": "Meteorite",
        "meteoritecorruption": "Meteorite",
        "meteoritem": "Meteorite",
        "meteorshower": "Meteor Shower",
        "meteorshowerm": "Meteor Shower",
        "midnightgloves": "Midnight Gloves",
        "mightystompmnp": "Mighty Stomp",
        "mildbroth": "Mild Broth",
        "mimy": "Mimy",
        "mindblast": "Mind Blast",
        "mindbolt": "Mind Bolt",
        "mindbook": "Mind Book",
        "mindfogmnp": "Mindfogmnp",
        "mindgame": "Mind Game",
        "mindhavoc": "Mind Havoc",
        "mindnumbingmnp": "Mind Numbing",
        "mindpiercermnp": "Mindpiercer",
        "mindpower": "Mind Power",
        "mindpowerresult": "Mind Power Echo",
        "mindpowerresurged": "Mind Power",
        "mindpowerresurgedresult": "Mind Power Echo",
        "mindshard": "Mind Shard",
        "mindshardashy": "Mind Shard",
        "mindshattermnp": "Mind Shatter",
        "mindsilence": "Mind Silence",
        "mindsoul": "Mind & Soul",
        "mindspike": "Mind Spike",
        "mindstorm": "Mind Storm",
        "mindstormresult": "Mind Storm Echo",
        "mindstormresurged": "Mind Storm",
        "mindstormresurgedresult": "Mind Storm Echo",
        "mindtheft": "Mind Theft",
        "mindtrick": "Mind Trick",
        "mindtwist": "Mind Twist",
        "mindvisions": "Mind Visions",
        "mindvisionsm": "Mind Visions",
        "minotaurhorn": "Minotaur Horn",
        "miraclemommymnp": "Miracle Mommy",
        "mirecloak": "Mirecloak",
        "mirrorimages": "Mirror Images",
        "mirrorofkalandra": "Mirror of Kassandra",
        "misery": "Misery",
        "missilebarrage": "Missile Barrage",
        "missilebarragem": "Missile Barrage",
        "mistveilmnp": "Mistveil",
        "mitigate": "Mitigate",
        "mixedsalad": "Mixed Salad",
        "mjolnir": "Mjolnir",
        "mnemrunestone": "Mnem Runestone",
        "molebuster": "Mole Buster",
        "mompowermnp": "Mom Power",
        "monarchshandcard": "Monarchshandcard",
        "monarch’shand": "Monarch’s Hand",
        "monarch’shandmnp": "Monarch’s Hand",
        "moonbeam": "Moon Beam",
        "mooncatalyst": "Moon Catalyst",
        "moonfire": "Moonfire",
        "moonfireitem": "Moonfire",
        "moonfirepet": "rptd_c_moonfire_name",
        "moonfireplus": "Moonfire",
        "moonguard": "Moon Guard",
        "moonguardplus": "Moon Guard",
        "morningstar": "Morning Star",
        "mortalstrike": "Mortal Strike",
        "mortarandpestle": "Mortar and Pestle",
        "motherlyinstinctmnp": "Motherly Instinct",
        "mountainking": "Mountain King",
        "mozzy": "Mozzy",
        "multishot": "Multishot",
        "multishotm": "Multishot",
        "musicsheet": "Music Sheet",
        "mysticalice": "Mystical Ice",
        "mysticnight": "Mystic Night",
        "mysticstaff": "Mystic Staff",
        "naturescall": "Nature's Call",
        "naturescallplus": "Nature's Call",
        "necromancerrobe": "Necromancer Robe",
        "necropotence": "Necropotence",
        "necroticburst": "Necrotic Burst",
        "nephridiumacid": "Nephridium Acid",
        "netherblade": "Netherblade",
        "neurotoxin": "Neurotoxin",
        "neurotoxinm": "Neurotoxin",
        "neverendingstory": "Neverending Story",
        "neverfrost": "Neverfrost",
        "newfoundpowermnp": "Newfound Power",
        "nightmare": "Nightmare",
        "nightmarecoilsmnp": "Nightmare Coils",
        "nightmareecho": "Nightmare Echo",
        "nightmareechotemplatedcard": "Nightmareechotemplatedcard",
        "nightmarehide": "Nightmare Hide",
        "nightmareimage": "Nightmare Image",
        "nightmarerequiemmnp": "Nightmare Requiem",
        "nightmarestorm": "Nightmare Storm",
        "nightmaresweep": "Nightmare Sweep",
        "nightterror": "Night Terror",
        "nightveil": "Nightveil",
        "ninjascroll": "Ninja Scroll",
        "nobleshield": "Noble Shield",
        "nocturnalassaultmnp": "Nocturnal Assault",
        "nomadswrap": "Nomadswrap",
        "noxiouseruption": "Noxious Eruption",
        "noxiousinjection": "Noxious Injection",
        "noxiousinjectionplus": "Noxious Injection",
        "noxiousparasites": "Noxious Parasites",
        "nullifier": "Nullifier",
        "numbingmistmnp": "Numbingmistmnp",
        "numbingstrike": "Numbing Strike",
        "numbingvenommnp": "Numbing Venom",
        "obeliskscroll": "Obelisk Scroll",
        "obfuscate": "Obfuscate",
        "oblivionmnp": "Oblivion",
        "oblivionpulsemnp": "Oblivion Pulse",
        "obscurebarrier": "Obscure Barrier",
        "obscurestrike": "Obscure Strike",
        "obsidiandagger": "Obsidian Dagger",
        "obsidianimprintnp": "Obsidian Imprint",
        "obsidianring": "Obsidian Ring",
        "obsidianrod": "Obsidian Staff",
        "obsidiantower": "Obsidian Tower",
        "oceanicbarrier": "Oceanic Barrier",
        "oceanicbarrierm": "Oceanic Barrier",
        "oculy": "Oculy",
        "odeofwar": "Ode of War",
        "odinswisdom": "Odin's Wisdom",
        "oldhorseshoe": "Old Horseshoe",
        "omenofperil": "Omen of Peril",
        "omnipotence": "Omnipotence",
        "omniscience": "Omniscience",
        "onelionarmymnp": "One Lion Army",
        "onslaught": "Onslaught",
        "onyxamulet": "Onyx Amulet",
        "opalring": "Opal Ring",
        "openingriffmnp": "Openingriffmnp",
        "openwound": "Open Wound",
        "oppression": "Oppression",
        "oppressioneasy": "Oppression",
        "oppressionm": "Oppression",
        "oppressivegrip": "Oppressive Grip",
        "orbofstorms": "Orb of Storms",
        "orby": "Orby",
        "osmiumfeet": "Osmium Feet",
        "overbearingroar": "Overbearing Roar",
        "overcharge": "Overcharge",
        "overcoat": "Overcoat",
        "overflowinglight": "Overflowing Light",
        "overflowinglightmnp": "Overflowing Light",
        "overgrowth": "Overgrowth",
        "overgrowthplus": "Overgrowth",
        "overheat": "Overheat",
        "overheatitem": "Overheat",
        "overpower": "Overpower",
        "overwhelm": "Overwhelm",
        "owlblessing": "Owl Blessing",
        "owlblessingm": "Owl Blessing",
        "owlscreech": "Owl Screech",
        "oxidant": "Oxidant",
        "oxpeckercharm": "Oxpecker Charm",
        "oxy": "Oxy",
        "pacifism": "Pacifism",
        "packbraverymnp": "Pack Bravery",
        "packinstinctnp": "Pack Instinct",
        "packleader": "Pack Leader",
        "packtacticsmnp": "Packtacticsmnp",
        "painfulthornsmnp": "Painful Thorns",
        "painsupresion": "Pain Suppression",
        "paladingauntlets": "Paladin Gauntlets",
        "palisade": "Palisade",
        "palisadeitem": "Palisade",
        "panacea": "Panacea",
        "panaceamnp": "Panacea",
        "pancakes": "Pancakes",
        "pancakescard": "Pancakes",
        "pandemonium": "Pandemonium",
        "pandemoniummnp": "Pandemonium",
        "pandorasbox": "Pandora's Box",
        "panicscream": "Panic Scream",
        "paralizingvenom": "Paralyzing Venom",
        "paralizingvenomeasy": "Paralyzing Venom",
        "paralizingvenomitem": "Paralyzing Venom",
        "paralyze": "Paralyze",
        "paranoia": "Paranoia",
        "parry": "Parry",
        "parrym": "Parry",
        "pastghost": "Past Ghost",
        "patience": "Patience",
        "paybackmnp": "Payback",
        "pearlbelt": "Pearl Belt",
        "pebblethrow": "Pebble Throw",
        "peck": "Peck",
        "peckpet": "Peck",
        "penance": "Penance",
        "pendulumenchant": "Pendulum",
        "penitencering": "Penitence Ring",
        "perceptive": "Perceptive",
        "perceptivemnp": "Perceptive",
        "perfectparry": "Perfect Parry",
        "perniciousclaw": "Pernicious Claw",
        "perseverance": "Perseverance",
        "pestilence": "Pestilence",
        "petalbarragemnp": "Petalbarragemnp",
        "petcall": "Pet Call",
        "petcallplus": "Pet Call",
        "petcallrondo": "Pet Call",
        "petcallrondoplus": "Pet Call",
        "petrify": "Petrify",
        "pettrainernp": "Pet Trainer",
        "phantasmalcharge": "Phantasmal Charge",
        "phantomcannons": "Phantom Cannons",
        "phantomechoes": "Phantom Echoes",
        "phantomechoesm": "Phantom Echoes",
        "phantommnp": "Phantom",
        "phantomslash": "Phantom Slash",
        "phantomswrathmnp": "Phantom's Wrath ",
        "phoenix": "Phoenix",
        "piercinghowl": "Piercing Howl",
        "piercingstrike": "Piercing Strike",
        "piercingstrikeeasy": "Piercing Strike",
        "piercingstrikef": "rptd_c_piercingstrike_name",
        "piercingstrikem": "Piercing Strike",
        "piggybank": "Piggy Bank",
        "pillage": "Pillage",
        "pinningarrowmnp": "Pinning Arrow",
        "piousring": "Pious Ring",
        "pirategrog": "Pirate Grog",
        "piratehat": "Pirate Hat",
        "piratejoke": "Pirate Joke",
        "pirateking": "Pirate King",
        "plaguerat": "Plague Rat",
        "plagueshot": "Plague Shot",
        "plagueshotm": "Plague Shot",
        "plainspride": "Plains Pride",
        "planarguard": "Planar Guard",
        "planarretreat": "Planar Retreat",
        "planarrifts": "Planar Rifts",
        "planarriftsz": "Planar Rifts",
        "plasmacannon": "Plasma Cannon",
        "platemail": "Platemail",
        "platinumring": "Platinum Ring",
        "plumbing": "Plumbing",
        "pointblankblast": "Point Blank Blast",
        "pointyhat": "Pointy Hat",
        "poison": "Poison",
        "poisoncatalyst": "Poison Catalyst",
        "poisondart": "Poison Dart",
        "poisondartm": "Poison Dart",
        "poisoned": "Poisoned",
        "poisoneddagger": "Poisoned Dagger",
        "poisoneddaggers": "Poisoned Daggers",
        "poisonfields": "Poison Fields",
        "poisonflask": "Poison Flask",
        "poisonimmunitymnp": "Poison Immunity",
        "poisonousassault": "Poisonous Assault",
        "poisonousbite": "Poisonous Bite",
        "poisonousbiteitem": "Poisonous Bite",
        "poisonousblood": "Poisonous Blood",
        "poisonousbreath": "Poisonous Breath",
        "poisonousshot": "Poisonous Shot",
        "poisonousshotm": "Poisonous Shot",
        "poisonsplash": "Poison Splash",
        "poisonsplashitem": "Poison Splash",
        "poisonsplashitemb": "Poison Splash",
        "poisonspray": "Poison Spray",
        "poisonspraymnp": "Poison Spray",
        "pommel": "Pommel",
        "pommelm": "Pommel",
        "popcornburst": "Popcorn Burst",
        "popcornburstm": "Popcorn Burst",
        "pouncefromshadowsmnp": "Pounce from Shadows",
        "pound": "Pound",
        "powdercask": "Powder Cask",
        "powercoil": "Power Coil",
        "powerful": "Powerful",
        "powerglove": "Power Glove",
        "powerslave": "Powerslave",
        "powerslavestart": "Powerslave",
        "praisethesun": "Praise the Sun",
        "prayerofhealing": "Prayer of Healing",
        "prayerofprotection": "Prayer of Protection",
        "precautionnp": "Precaution",
        "precisestrike": "Precise Strike",
        "predator": "Predator",
        "predatorschargemnp": "Predatorschargemnp",
        "predatorsclaimmnp": "Predator's Claim",
        "prematurehatching": "Premature Hatching",
        "premiummeat": "Premium Meat",
        "premiummeato": "Premium Meat",
        "prescription": "Prescription",
        "presentghost": "Present Ghost",
        "priest’sresolvemnp": "Priest’s Resolve",
        "primalfurymnp": "Primalfurymnp",
        "primalnecklace": "Primal Necklace",
        "prismaticfield": "Prismatic Field",
        "prismaticfieldm": "Prismatic Field",
        "prismaticfieldmally": "Prismatic Field",
        "prismaticwrathmnp": "Prismaticwrathmnp",
        "profane": "Profane",
        "profanem": "Profane",
        "prophetstaff": "Prophet's Staff",
        "protect": "Protect",
        "protectfromevil": "Protect from Evil",
        "protectivebeatmnp": "Protectivebeatmnp",
        "protectspecial": "Protect",
        "provocativebellowmnp": "Provocative Bellow",
        "provoke": "Provoke",
        "prowlmnp": "Prowl",
        "proximitymines": "Proximity Mines",
        "psychicdrainmnp": "Psychic Drain",
        "psychicdrainnp": "Psychic Drain",
        "psychicscream": "Psychic Scream",
        "psychicscreamm": "Psychic Scream",
        "psychicscreamp": "Psychic Scream",
        "psychicscreams": "Psychic Scream",
        "psychologicalknotmnp": "Psychologicalknotmnp",
        "pufferfish": "Pufferfish",
        "pufferfishm": "Pufferfish",
        "pulsingheal": "Pulsing Heal",
        "pulsingvigor": "Pulsing Vigor",
        "pulsingvigorm": "Pulsing Vigor",
        "pulverize": "Pulverize",
        "pulverizingpeckmnp": "Pulverizing Peck",
        "pummel": "Pummel",
        "pummelmnp": "Pummel",
        "punch": "Punch",
        "puncture": "Puncture",
        "puncturem": "Puncture",
        "puncturemnp": "Puncture",
        "puppeteermnp": "Puppeteer",
        "purgetheweak": "Purge the Weak",
        "purgethewicked": "Purge the Wicked",
        "purgingflame": "Purging Flame",
        "purgingray": "Purging Ray",
        "purgingwinds": "Purging Winds",
        "purify": "Purify",
        "purifyingresonance": "Purifying Resonance",
        "purpletentacle": "Purple Tentacle",
        "purrification": "Purrification",
        "pushforward": "Push Forward",
        "putrefaction": "Putrefaction",
        "pyroblast": "Pyroblast",
        "pyroblastm": "Pyroblast",
        "pyroblastmeasy": "Pyroblast",
        "pyroblastmeasyy": "Pyroblast",
        "pyromancerrobe": "Pyromancer Robe",
        "quenchthirstmnp": "Quench Thirst",
        "quickconcoction": "Quick Concoction",
        "quickconcoctionstart": "Quick Concoction",
        "quickshot": "Quick Shot",
        "quickshotm": "Quick Shot",
        "quill": "Quill",
        "quillrain": "Quill Rain",
        "rabid": "Rabid",
        "rabidbite": "Rabid Bite",
        "rabidplus": "Rabid",
        "radiance": "Radiance",
        "radiantassault": "Radiant Assault",
        "radiantburst": "Radiant Burst",
        "radiantplumagemnp": "Radiant Plumage",
        "radiantsmitemnp": "Radiant Smite",
        "radioactivity": "Radioactivity",
        "raggeddoll": "Ragged Doll",
        "ragingblow": "Raging Blow",
        "raiderslicer": "Raider Slicer",
        "rain": "Rain",
        "raincoat": "Raincoat",
        "rainm": "Rain",
        "rainmnp": "Rain",
        "rainofarrows": "Rain of Arrows",
        "rainofthorns": "Rain of Thorns",
        "raisefighter": "Raise Fighter",
        "raisefighterm": "Raise Fighter",
        "raisefighters": "Raise Fighters",
        "raisefightersm": "Raise Fighters",
        "raisemage": "Raise Mage",
        "raisemages": "Raise Mages",
        "raisepriest": "Raise Priest",
        "raisepriests": "Raise Priests",
        "raisewarlock": "Raise Warlock",
        "raisewarlocks": "Raise Warlocks",
        "rallymnp": "Rally",
        "rampage": "Rampage",
        "rangerarmor": "Ranger Armor",
        "rapidfire": "Rapid Fire",
        "rapidfirem": "Rapid Fire",
        "rapidmultiplication": "Rapid Multiplication",
        "rapidmultiplicationm": "Rapid Multiplication",
        "rapidpunchesmnp": "Rapid Punches",
        "rapidshoots": "Rapidshoots",
        "rapture": "Rapture",
        "rattlingshakemnp": "Rattlingshakemnp",
        "ravenragemnp": "Ravenrage",
        "ravensmercymnp": "Raven's Mercy",
        "ravensoathmnp": "Raven's Oath",
        "ravenspactmnp": "Raven's Pact",
        "ravenstaff": "Raven Staff",
        "rayoffrost": "Ray of Frost",
        "rayoffrostm": "Ray of Frost",
        "rayofhope": "Ray of Hope",
        "razor": "Razor",
        "razorplumagemnp": "Razor Plumage",
        "reactivelaser": "Reactive Laser",
        "reactivelaserdt": "rptd_c_reactivelaser_name",
        "reactivelaserdto": "rptd_c_reactivelaser_name",
        "reactivelaserm": "Reactive Laser",
        "reaping": "Reaping",
        "reassemble": "Reassemble",
        "reassemblem": "Reassemble",
        "recklesscharge": "Reckless Charge",
        "recollection": "Recollection",
        "recollectioneffect": "Recollectioneffect",
        "reconstructmnp": "Reconstruct",
        "recurringnightmare": "Recurring Nightmare",
        "redcape": "Red Cape",
        "redemption": "Redemption",
        "redfeather": "Red Feather",
        "redsteelcloack": "Redsteel Cloak",
        "redstorm": "Red Storm",
        "reducecurses": "Reducecurses",
        "reforgedcore": "Reforged Core",
        "regalcold": "Regal Cold",
        "regeneration": "Regeneration",
        "regrowhead": "Regrow Head",
        "regrowth": "Regrowth",
        "reinforce": "Reinforce",
        "reinforcedarmor": "Reinforced Armor",
        "reinforcedsteel": "Reinforced Steel",
        "rejuvenationpotion": "Rejuvenation Potion",
        "relentlessfury": "Relentless Fury",
        "reloading": "Reloading",
        "removestains": "Remove Stains",
        "rend": "Rend",
        "renew": "Renew",
        "repairarmor": "Repair Armor",
        "repairarmorm": "Repair Armor",
        "repairkit": "Repair Kit",
        "repairkitm": "Repair Kit",
        "repentance": "Repentance",
        "repetitiontraining": "Repetition Training",
        "replenishment": "Replenishment",
        "reprisal": "Reprisal",
        "requiemofsanitymnp": "Requiem of Sanity",
        "resonance": "Resonance",
        "resonantblast": "Resonantblast",
        "resonantblasta": "Resonantblasta",
        "resonantdischargemnp": "Resonantdischargemnp",
        "resonantstrike": "Resonant Strike",
        "resurrection": "Resurrection",
        "retaliator": "Retaliator",
        "revealingflask": "Revealing Flask",
        "revealingstrike": "Revealing Strike",
        "revenge": "Revenge",
        "revengeswingmnp": "Shred",
        "reverberantverse": "Reverberant Verse",
        "reverie": "Reverie",
        "reveriesgift": "Reveries Gift",
        "rhinohide": "Rhino Hide",
        "rhythmdisruptionmnp": "Rhythmdisruptionmnp",
        "rhythmlockmnp": "Rhythmlockmnp",
        "ricochet": "Ricochet",
        "riftaxe": "Rift Axe",
        "riftclaw": "Rift Claw",
        "riftclawitem": "Rift Claw",
        "riftclawz": "Rift Claw",
        "riftforce": "Rift Force",
        "riftshard": "Rift Shards",
        "riftshield": "Rift Shield",
        "rifty": "Rifty",
        "righteousfire": "Righteous Fire",
        "rigidstance": "Rigid Stance",
        "ringoffire": "Ring of Fire",
        "ringofhope": "Ring of Hope",
        "ringofprotection": "Ring of Protection",
        "ringsofpower": "Rings of Power",
        "riposte": "Riposte",
        "riseguardiancard": "Riseguardiancard",
        "ritualdagger": "Ritual Dagger",
        "ritualofdreadmnp": "Ritualofdreadmnp",
        "roarofthewildnp": "Roar of the Wild",
        "rob": "Rob",
        "rocketboots": "Rocket Boots",
        "rocky": "Rocky",
        "rosegarden": "Rose Garden",
        "rotorblades": "Rotor Blades",
        "rottenmeat": "Rotten Meat",
        "roundshield": "Round Shield",
        "royalcoin": "Royal Coin",
        "royalram": "Royal Ram",
        "rubyamulet": "Ruby Amulet",
        "rubycuirass": "Ruby Cuirass",
        "rudder": "Rudder",
        "ruggedwrapping": "Rugged Wrapping",
        "ruinbolt": "Ruin Bolt",
        "ruminantbite": "Ruminant Bite",
        "runecatalystnp": "Rune Catalyst",
        "runecatalystnpthrone": "Rune Catalyst",
        "runicdice": "Runic Dice",
        "runicring": "Runic Ring",
        "rupture": "Rupture",
        "rupturem": "Rupture",
        "rust": "Rust",
        "rustbarrage": "Rust Barrage",
        "rustvolley": "Rust Volley",
        "rustvolleym": "Rust Volley",
        "rustyarmor": "Rusty Armor",
        "rustyboots": "Rusty Boots",
        "rustyguard": "Rusty Guard",
        "rustyhook": "Rusty Hook",
        "rustyjaw": "Rusty Jaw",
        "rustyring": "Rusty Ring",
        "sacredaxe": "Sacred Axe",
        "sacredbeam": "Sacred Beam",
        "sacredblow": "Sacred Blow",
        "sacredbolt": "Sacred Bolt",
        "sacredboltm": "Sacred Bolt",
        "sacredceremony": "Sacred Ceremony",
        "sacredceremonym": "Sacred Ceremony",
        "sacredclaw": "Sacred Claw",
        "sacredearthquake": "Sacred Earthquake",
        "sacredfeathers": "Sacred Feathers",
        "sacredfist": "Sacred Fist",
        "sacredfistpet": "Sacred Fist",
        "sacredground": "Sacred Ground",
        "sacredguard": "Sacred Guard",
        "sacredlightning": "Sacred Lightning",
        "sacredlightningm": "Sacred Lightning",
        "sacredrancor": "Sacred Rancor",
        "sacredrunes": "Sacred Runes",
        "sacredshot": "Sacred Shot",
        "sacredtablet": "Sacred Tablet",
        "sacredweaver": "Sacred Weaver",
        "sad": "Sad",
        "sadtantrum": "Sad Tantrum",
        "safeguard": "Safeguard",
        "sahtipendant": "Sahti Pendant",
        "salt": "Salt",
        "saltwater": "Salt Water",
        "samuraiarmor": "Samurai Armor",
        "sanctification": "Sanctification",
        "sanctificationm": "Sanctification",
        "sanctify": "Sanctify",
        "sanctuary": "Sanctuary",
        "sanctuarym": "Sanctuary",
        "sandstorm": "Sand Storm",
        "sandtornado": "Sand Tornado",
        "sanguinelegionmnp": "Sanguine Legion",
        "sanguinerushmnp": "Sanguine Rush",
        "sanguinerushnp": "Sanguine Rush",
        "sanguinewardmnp": "Sanguine Ward",
        "sapphireamulet": "Sapphire Amulet",
        "sapphirering": "Sapphire Ring",
        "sarcasticsonnet": "Sarcastic Sonnet",
        "sausagefactory": "Sausage Factory",
        "savannahclaw": "Savannah Claw",
        "savannahgracemnp": "Savannah Grace",
        "savantrobe": "Savant Robe",
        "saveitforlater": "Save It For Later",
        "sawblade": "Saw Blade",
        "sawtoothknife": "Sawtooth Knife",
        "sawtoothknifem": "Sawtooth Knife",
        "scarabshield": "Scarab Shield",
        "scaraby": "Scaraby",
        "scattercursemnp": "Scattercursemnp",
        "scattershot": "Scattershot",
        "scattershotm": "Scattershot",
        "scavenge": "Scavenge",
        "scholarrobe": "Scholar Robe",
        "scorchedsigil": "Scorched Sigil",
        "scorchingflame": "Scorching Flame",
        "scorchingflamem": "Scorching Flame",
        "scorchinggustmnp": "Scorching Gust",
        "scorchingheat": "Scorching Heat",
        "scorchingray": "Scorching Ray",
        "scorchingshadowsnp": "Scorching Shadows",
        "scourge": "Scourge",
        "scourgebarrier": "Scourge Barrier",
        "scourgeblast": "Scourge Blast",
        "scrappy1": "Scrappy",
        "scrappy10": "Scrappy",
        "scrappy11": "Scrappy",
        "scrappy12": "Scrappy",
        "scrappy13": "Scrappy",
        "scrappy14": "Scrappy",
        "scrappy15": "Scrappy",
        "scrappy16": "Scrappy",
        "scrappy17": "Scrappy",
        "scrappy18": "Scrappy",
        "scrappy19": "Scrappy",
        "scrappy2": "Scrappy",
        "scrappy20": "Scrappy",
        "scrappy21": "Scrappy",
        "scrappy22": "Scrappy",
        "scrappy23": "Scrappy",
        "scrappy24": "Scrappy",
        "scrappy25": "Scrappy",
        "scrappy3": "Scrappy",
        "scrappy4": "Scrappy",
        "scrappy5": "Scrappy",
        "scrappy6": "Scrappy",
        "scrappy7": "Scrappy",
        "scrappy8": "Scrappy",
        "scrappy9": "Scrappy",
        "scratchnp": "Scratch",
        "screamofresonance": "Scream of Resonance",
        "screwdriver": "Screwdriver",
        "scrollofdefense": "Scroll of Defense",
        "scrollofintellect": "Scroll of Intellect",
        "scrollofresurrection": "Scroll of Resurrection",
        "scrollofspeed": "Scroll of Speed",
        "scrollofspeedmnp": "Scroll of Speed",
        "scry": "Scry",
        "scryerstaff": "Scryer Staff",
        "seacurse": "Sea Curse",
        "searingblast": "Searing Blast",
        "searingbrandmnp": "Searing Brand",
        "searingdagger": "Searing Dagger",
        "searingnova": "Searing Nova",
        "searingshotmnp": "Searing Shot",
        "searingtouch": "Searing Touch",
        "seashanty": "Sea Shanty",
        "seashell": "Sea Shell",
        "seashellamulet": "Seashell Amulet",
        "seashellring": "Seashell Ring",
        "secondwind": "Second Wind",
        "seductivegazemnp": "Seductivegazemnp",
        "seedofmadnessmnp": "Seed of Madness",
        "seethrough": "See Through",
        "seismicslicemnp": "Seismic Slice",
        "selfsacrifice": "Self Sacrifice",
        "selfsuction": "Self Suction",
        "sentryalarm": "Sentry Alarm",
        "serenityring": "Serenity Ring",
        "serratedweapons": "Serrated Weapons",
        "serratedweaponsmnp": "Serrated Weapons",
        "settarget": "Set Target",
        "setup": "Setup",
        "severartery": "Sever Artery",
        "severarterym": "Sever Artery",
        "severeburn": "Severe Burn",
        "sextant": "Sextant",
        "shackle": "Shackle",
        "shacklesofwar": "Shackles Of War",
        "shadowaegismnp": "Shadow Aegis",
        "shadowawakening": "Shadow Awakening",
        "shadowawakeningm": "Shadow Awakening",
        "shadowbarrage": "Shadow Barrage",
        "shadowbinding": "Shadow Binding",
        "shadowbindingm": "Shadow Binding",
        "shadowbladenp": "Shadow Blade",
        "shadowbolt": "Shadow Bolt",
        "shadowboltm": "Shadow Bolt",
        "shadowbook": "Shadow Book",
        "shadowbound": "Shadowbound",
        "shadowboundthrone": "Shadowbound",
        "shadowcleave": "Shadow Cleave",
        "shadowcloack": "Shadow Cloak",
        "shadowflame": "Shadow Flame",
        "shadowimbuement": "Shadow Imbuement",
        "shadowlance": "Shadow Lance",
        "shadowmend": "Shadow Mend",
        "shadowmendm": "Shadow Mend",
        "shadownova": "Shadow Nova",
        "shadownovaally": "Shadow Nova",
        "shadoworb": "Shadow Orb",
        "shadowpouncemnp": "Shadowpouncemnp",
        "shadowrune": "Shadow Rune",
        "shadowshearmnp": "Shadow Shear",
        "shadowslash": "Shadow Slash",
        "shadowslashm": "Shadow Slash",
        "shadowstep": "Shadowstep",
        "shadowstepm": "Shadowstep",
        "shadowtalonsmnp": "Shadow Talons",
        "shadowwolf": "Shadow Wolf",
        "shakeitoff": "Shake it off",
        "shakeitoffm": "Shake it off!",
        "shamanism": "Shamanism",
        "shardcannon": "Shardcannon",
        "shardcicle": "Shardcicle",
        "shardscard": "Shards",
        "sharingiscaring": "Sharing Is Caring",
        "sharp": "Sharp",
        "sharpen": "Sharpen",
        "sharpenedsainp": "Sharpened Sai",
        "sharpeningcuts": "Sharpening Cuts",
        "sharpeningknife": "Sharpening Knife",
        "sharpenm": "Sharpen",
        "sharpenmw": "Sharpen",
        "sharpenspecial": "Sharpen",
        "sharpfin": "Sharp Fin",
        "sharpscimitar": "Sharp Scimitar",
        "sharpy": "Sharpy",
        "shatter": "Shatter",
        "shatteringfists": "Shattering Fists",
        "shatterm": "Shatter",
        "shattershotmnp": "Shattershotmnp",
        "shear": "Shear",
        "shield": "Shield",
        "shieldbash": "Shield Bash",
        "shieldbashm": "Shield Bash",
        "shieldbreaker": "Shield Breaker",
        "shieldbreakerm": "Shield Breaker",
        "shieldcharge": "Shield Charge",
        "shieldchargem": "Shield Charge",
        "shieldgenerator": "Shield Generator",
        "shieldgeneratoritem": "Shield Generator",
        "shieldjammer": "Shield Jammer",
        "shieldmaxingmnp": "Shield Maxing",
        "shieldofthorns": "Shield of Thorns",
        "shieldofwarding": "Shield of Warding",
        "shieldslam": "Shield Slam",
        "shieldslamm": "Shield Slam",
        "shieldslammm": "Shield Slam",
        "shieldsmelter": "Shield Smelter",
        "shieldstance": "Shield Stance",
        "shieldthrow": "Shield Throw",
        "shieldwall": "Shield Wall",
        "shieldwallm": "Shield Wall",
        "shiftingresonancemnp": "Shiftingresonancemnp",
        "shiftingscroll": "Shifting Scroll",
        "shiningforce": "Shining Force",
        "shiv": "Shiv",
        "shocknova": "Shock Nova",
        "shocknovam": "Shock Nova",
        "shortsword": "Short Sword",
        "shoulderplate": "Shoulder Plate",
        "shrapnelshot": "Shrapnel Shot",
        "sickleslash": "Sickle Slash",
        "sidearm": "Sidearm",
        "sidestep": "Sidestep",
        "siegebreaker": "Siege Breaker",
        "siegebreakerm": "Siege Breaker",
        "siegetuskmnp": "Siege Tusk",
        "sight": "Sight",
        "silence": "Silence",
        "silencingaura": "Silencing Aura",
        "silentbacklash": "Silent Backlash",
        "silverchalice": "Silver Chalice",
        "silverliningmnp": "Silver Lining",
        "silverring": "Silver Ring",
        "simplehat": "Simple Hat",
        "singingsword": "Singing Sword",
        "sinisterbeammnp": "Sinister Beam",
        "siphonlife": "Siphon Life",
        "siphonlifemnp": "Siphon Life",
        "siphonmnp": "Siphon",
        "skewering": "Skewering",
        "skewermnp": "Skewer",
        "skillcarddiscover": "Skill Cards",
        "skillful": "Skillful",
        "skullsplitter": "Skullsplitter",
        "slaverats": "Slave Rats",
        "slice": "Slice",
        "sliceanddice": "Slice and Dice!",
        "slicem": "Slice",
        "slicemnp": "Slice",
        "slimy": "Slimy",
        "slingshot": "Slingshot",
        "slippers": "Slippers",
        "slow": "Slow",
        "smackdownmnp": "Smack Down",
        "smallcannon": "Small Cannon",
        "smallchest": "Small Chest",
        "smallpouch": "Small Pouch",
        "smallweapondiscover": "Small Weapons",
        "smellblood": "Smell Blood",
        "smellbloodplus": "Smell Blood",
        "smokebomb": "Smoke Bomb",
        "smokebombm": "Smoke Bomb",
        "smokebombmm": "Smoke Bomb",
        "snatchingclaw": "Snatching Claw",
        "sneakpeek": "Sneak Peek",
        "sneakystrike": "Sneaky Strike",
        "snipe": "Snipe",
        "snipeeasy": "Snipe",
        "snipershot": "Sniper Shot",
        "snowfall": "Snowfall",
        "soap": "Soap",
        "soberup": "Sober Up!",
        "solarbeam": "Sacred Beam",
        "solarflare": "Solar Flare",
        "solarflaremnp": "Solar Flare",
        "solarritual": "Sacred Ritual",
        "solarshield": "Solar Shield",
        "soloperformancemnp": "Soloperformancemnp",
        "solring": "Sol Ring",
        "sonar": "Sonar",
        "sonarh": "Sonar",
        "songofcelerity": "Song of Celerity",
        "songofceleritymnp": "Song of Celerity",
        "songofquickness": "Song of Quickness",
        "songofquicknessm": "Song of Quickness",
        "soothingmistmnp": "Soothing Mist",
        "soothingwaters": "Soothing Waters",
        "soulamulet": "Soul Amulet",
        "soulcreepmnp": "Soul Creep",
        "souldrain": "Soul Drain",
        "soulharvest": "Soul Harvest",
        "soullantern": "Soul Lantern",
        "soulreaver": "Soul Reaver",
        "soulseerscursemnp": "Soulseer's Curse",
        "soulshroudmnp": "Soul Shroud",
        "sour": "Sour",
        "sovereignrebutal": "Sovereign Rebutal",
        "sovereignrebutalmnp": "Sovereign Rebutal",
        "spark": "Spark",
        "sparkoflife": "Spark of Life",
        "spear": "Spear",
        "spectralbarrage": "Spectral Barrage",
        "spectralcold": "Spectral Cold",
        "spectralmissiles": "Spectral Missiles",
        "spectralmissilesmnp": "Spectral Missiles",
        "spectralscales": "Spectral Scales",
        "spectralshieldmnp": "Spectralshieldmnp",
        "spectralswarmmnp": "Spectral Swarm",
        "speedyours": "Speedyours",
        "spelldiscover": "Spells",
        "spellecho": "Spell Echo",
        "spellsword": "Spellsword",
        "spicydish": "Spicy Dish",
        "spicydishcard": "Spicy Dish",
        "spiderhatching": "Spider Hatching",
        "spiderhatchingstart": "Spider Hatching",
        "spiderling": "Spiderling",
        "spiderqueeneye": "Spider Queen Eye",
        "spiked": "Spiked",
        "spikedarmormnp": "Spiked Armor",
        "spikedball": "Spiked Ball",
        "spikedballm": "Spiked Ball",
        "spikedbracers": "Spiked Bracers",
        "spikedshield": "Spiked Shield",
        "spikedshieldm": "Spikedshieldm",
        "spikedshoulderpads": "Spiked Shoulderpads",
        "spikygauntlets": "Spiky Gauntlets",
        "spiritbindmnp": "Spiritbindmnp",
        "spiritdeflectionmnp": "Spiritdeflectionmnp",
        "spiritsurgemnp": "Spiritsurgemnp",
        "spiritualcleansingmnp": "Spiritual Cleansing",
        "spiritualvampirism": "Spiritual Vampirism",
        "spiritworld": "Spirit World",
        "spoiledmeat": "Spoiled Meat",
        "spoiledmeato": "Spoiled Meat",
        "spooky": "Spooky",
        "spookynight": "Spooky Night",
        "spreadcorruption": "Spread Corruption",
        "sprint": "Sprint",
        "sprout": "Sprout",
        "spyglass": "Spyglass",
        "squall": "Squall",
        "squidtoken": "Squid Token",
        "staffsweepmnp": "Staffsweepmnp",
        "stainlesscuirass": "Stainless Cuirass",
        "stalking": "Stalking",
        "stalkinggaitmnp": "Stalking Gait",
        "stampede": "Stampede",
        "stampedering": "Stampede Ring",
        "standardbearer": "Standard Bearer",
        "standardbearerm": "Standard Bearer",
        "standardbearerstart": "Standard Bearer",
        "stanza": "Stanza",
        "starfall": "Starfall",
        "starfallitem": "Starfall",
        "starfallottis": "Starfall",
        "starfallpet": "rptd_c_starfall_name",
        "starfallplus": "Starfall",
        "staringcontest": "Staring Contest",
        "starrynight": "Starry Night",
        "starvinghungermnp": "Starvinghungermnp",
        "staticcharge": "Static Charge",
        "staticfieldmnp": "Staticfieldmnp",
        "statustransfer": "Payback",
        "steadfastboots": "Steadfast Boots",
        "steadfastshield": "Steadfast Shield",
        "steal": "Steal",
        "stealcorruption": "Steal",
        "stealth": "Stealth",
        "steamroller": "Steamroller",
        "steelforge": "Steel Forge",
        "steelrod": "Steel Rod",
        "steelskin": "Steelskin",
        "stiflemnp": "Stifle",
        "stimulantpills": "Stimulant Pills",
        "stimulatingsting": "Stimulating Sting",
        "stimulatingstingm": "Stimulating Sting",
        "stingerlauncher": "Stinger Launcher",
        "stockade": "Stockade",
        "stockadem": "Stockade",
        "stockademeasy": "Stockade",
        "stomp": "Stomp",
        "stoneamulet": "Stone Amulet",
        "stoned": "Stoned",
        "stonefist": "Stone Fist",
        "stonefisteasy": "Stone Fist",
        "stonemaul": "Stone Maul",
        "stoneskin": "Stoneskin",
        "stonewall": "Stone Wall",
        "stonewalleasy": "Stone Wall",
        "storm": "Storm",
        "stormcallerfeather": "Stormcaller Feather",
        "stormchanneler": "Storm Channeler",
        "stormcorruption": "Storm",
        "storminabottle": "Storm In A Bottle",
        "stormitem": "Storm",
        "stormjavelin": "Storm Javelin",
        "stormm": "Storm",
        "stormtiara": "Storm Tiara",
        "stormtrident": "Storm Trident",
        "stormward": "Storm Ward",
        "stormwardspecial": "Storm Ward",
        "stormwardspecialb": "Storm Ward",
        "stormy": "Stormy",
        "stormyfeathers": "Stormy Feathers",
        "strawhat": "Straw Hat",
        "strengthenarmormnp": "Strengthen Armor",
        "stress": "Stress",
        "stressfulfumes": "Stressful Fumes",
        "strikeonstrikemnp": "Strike on Strike",
        "stronghold": "Stronghold",
        "strongmagnet": "Strong Magnet",
        "strongmagnetm": "Strong Magnet",
        "strongmojo": "Strong Mojo",
        "stungrenade": "Stun Grenade",
        "sturdystancemnp": "Sturdy Stance",
        "subjugation": "Subjugation",
        "submerge": "Submerge",
        "submergemnp": "Submerge",
        "subterfuge": "Subterfuge",
        "subzero": "Sub Zero",
        "success": "Success",
        "suction": "Suction",
        "sugarrush": "Sugar Rush",
        "summonimp": "Summon Imp",
        "summonimpeasy": "Summon Imp",
        "summonimpplus": "Summon Imp",
        "summonwick": "Summon Wick",
        "sunbeam": "Sunbeam",
        "sunbeamm": "Sunbeam",
        "sunderarmor": "Sunder Armor",
        "sunderarmorm": "Sunder Armor",
        "sunderwingmnp": "Sunder Wing",
        "sunspear": "Sun Spear",
        "sun’sbenedictionmnp": "Sun’s Benediction",
        "superconductor": "Superconductor",
        "superhumanpunchmnp": "Superhuman Punch",
        "superhumanstrengthmnp": "Superhuman Strength",
        "supernovamnp": "Supernova",
        "supportdrone": "Support Drone",
        "suppressionhelmet": "Suppression Helmet",
        "surprisebox": "Surprise Box",
        "surprisegiftbox": "Surprise Gift Box",
        "surveillance": "Surveillance",
        "swap": "Swap",
        "sweepingstrike": "Sweeping Strike",
        "sweepingstrikem": "Sweeping Strike",
        "sweetmelody": "Sweet Melody",
        "sweetmelodym": "Sweet Melody",
        "swellup": "Swell Up",
        "swing": "Swing",
        "synapsesnapmnp": "Synapsesnapmnp",
        "tabularasa": "Tabula Rasa",
        "tabularasabas": "Tabula Rasa",
        "tabularasacorruption": "Tabula Rasa",
        "tabularasam": "Tabula Rasa",
        "tacticalnuke": "Tactical Nuke",
        "tacticalthinking": "Tactical Thinking",
        "tailwind": "Tailwind",
        "taintedrod": "Tainted Rod",
        "takecover": "Take Cover",
        "takingaim": "Taking Aim",
        "takingaimm": "Taking Aim",
        "tantrum": "Tantrum",
        "tantrumitem": "Tantrum",
        "targetedhungermnp": "Targeted Hunger",
        "targetfocusmnp": "Target Focus",
        "targetshooting": "Target Shooting",
        "targetvitalsmnp": "Target Vitals",
        "tasteofbloodmnp": "Taste of Blood",
        "tasteofbloodnp": "Taste of Blood",
        "taunt": "Taunt",
        "tauntingroar": "Taunting Roar",
        "tediouspoem": "Tedious Poem",
        "tempest": "Tempest",
        "templeamulet": "Temple Amulet",
        "templelurker": "Temple Lurker",
        "templelurkerpet": "Temple Lurker",
        "templelurkerpetcast": "Temple Lurker",
        "temporalchains": "Temporal Chains",
        "temporalchainsmnp": "Temporal Chains",
        "temptationnp": "Temptation",
        "terrifyingroarmnp": "Terrifying Roar",
        "terrorize": "Terrorize",
        "terrorizinghowl": "Terrorizing Howl",
        "terrorizinghowlplus": "Terrorizing Howl",
        "terrorring": "Terror Ring",
        "teslacoil": "Tesla Coil",
        "tesseract": "Tesseract",
        "theanvil": "The Anvil",
        "thechosenone": "The Chosen One",
        "thedarkone": "The Dark One",
        "thedefiler": "The Defiler",
        "theencyclopedia": "The Encyclopedia",
        "thegrinch": "The Yogrinch",
        "thehunt": "The Hunt",
        "thehunteasy": "The Hunt",
        "thejuggernaut": "The Juggernaut",
        "theone": "The One",
        "thepolluter": "The Polluter",
        "theporcupine": "The Porcupine",
        "theproficient": "The Proficient",
        "thermalamulet": "Thermal Amulet",
        "thermalring": "Thermal Ring",
        "thewall": "The Wall",
        "thewolfslayer": "The Wolfslayer",
        "thickhide": "Thick Hide",
        "thickhidemnp": "Thick Hide",
        "thickskullmnp": "Thick Skull",
        "thorimsrod": "Thorim's Rod",
        "thorneater": "Thorneater",
        "thorneaterhydra": "Thorneater",
        "thorneaterwarr": "Thorneater",
        "thornproliferation": "Thorn Proliferation",
        "thorns": "Thorns",
        "thornsxl": "Thornsxl",
        "thornyring": "Thorny Ring",
        "thorsmight": "Thor's Might",
        "thousandneedles": "Thousand Needles",
        "thousandstrikesmnp": "Thousandstrikesmnp",
        "threaten": "Threaten",
        "threedragons": "Three Dragons",
        "threeghost": "Three Ghost",
        "throwbolas": "Throw Bolas",
        "throwknife": "Throw Knife",
        "throwspear": "Throw Spear",
        "throwwrench": "Throw Wrench",
        "thunderbolt": "Thunderbolt ",
        "thunderclap": "Thunderclap",
        "thunderfury": "Thunderfury",
        "thunderfurym": "Thunderfury",
        "thunderfuryspecial": "Thunderfury",
        "thunderousbeatmnp": "Thunderousbeatmnp",
        "thunderousclaw": "Thunderous Claw",
        "thunderrune": "Thunder Rune",
        "thunderrunem": "Thunder Rune",
        "thunderslash": "Thunder Slash",
        "thunderstorm": "Thunderstorm",
        "thunderstormm": "Thunderstorm",
        "tikimask": "Tiki Mask",
        "timeanomaly": "Time Anomaly",
        "timepiece": "Timepiece",
        "timon": "Timon",
        "tinycannon": "Tiny Cannon",
        "titanfall": "Titan Fall",
        "titangauntlets": "Titan Gauntlets",
        "tolerance": "Tolerance",
        "tomahawk": "Tomahawk",
        "tomato": "Tomato",
        "tombstone": "Tombstone",
        "tomeofintellect": "Tome of Intellect",
        "toolbox": "Toolbox",
        "toolboxstart": "Toolbox",
        "topazring": "Topaz Ring",
        "torch": "Torch",
        "torching": "Torching",
        "torment": "Torment",
        "tormentofthorns": "Torment of Thorns",
        "tornado": "Tornado",
        "totaleclipse": "Total Eclipse",
        "totemofflamesmnp": "Totem of Flames",
        "touristmap": "Tourist Map",
        "toxicambushmnp": "Toxic Ambush",
        "toxicblob": "Toxic Blob",
        "toxicblobpet": "rptd_c_toxicblob_name",
        "toxicmaracamnp": "Toxicmaracamnp",
        "toxicpuddle": "Toxic Puddle",
        "toxicrain": "Toxic Rain",
        "toxicrainspecial": "Toxic Rain",
        "toxicretaliation": "Toxic Retaliation",
        "toxicsplash": "Toxic Splash",
        "toxicsplashpet": "rptd_c_toxicsplash_name",
        "toxicstrike": "Toxic Strike",
        "toxicsuffocationmnp": "Toxic Suffocation",
        "toxicvolley": "Toxic Volley",
        "trace": "Trace",
        "trampingmnp": "Tramping",
        "tramplemnp": "Trample",
        "tranquility": "Tranquility",
        "tranquilityplus": "Tranquility",
        "transcendence": "Transcendence",
        "transcendmnp": "Transcend",
        "transcribe": "Transcribe",
        "transferofweakness": "Transfer Of Weakness",
        "transferpain": "Transfer Pain",
        "transfusion": "Transfusion",
        "transmision": "Transmission",
        "traumaticvision": "Traumatic Vision",
        "traumaticvisionresult": "Traumatic Vision Echo",
        "traumaticvisionresurged": "Traumatic Vision",
        "traumaticvisionresurgedresult": "Traumatic Vision Echo",
        "treat": "Treat",
        "trebuchet": "Trebuchet",
        "tremor": "Tremor",
        "tremormnp": "Tremor",
        "tremors": "Tremors",
        "tribaldrum": "Tribal Drum",
        "tribalshield": "Tribal Shield",
        "trick": "Trick",
        "trickortreat": "Trick or Treat",
        "trunkwhipmnp": "Trunk Whip",
        "trustwhorty": "Trustworthy",
        "tuneup": "Tune Up",
        "turban": "Turban",
        "turboboots": "Turbo Boots",
        "tuskbarrage": "Tusk Barrage",
        "tuskbarrageplus": "Tusk Barrage",
        "tuskcharge": "Tusk Charge",
        "tuskchargeplus": "Tusk Charge",
        "twilightmoonstaff": "Twilight Moon Staff",
        "twilightslaughter": "Twilight Slaughter",
        "twilightswamp": "Twilight Swamp",
        "twinblades": "Twin Blades",
        "twinscrolls": "Twin Scrolls",
        "twinscrollsstart": "Twin Scrolls",
        "twistedmindfulness": "Twisted Mindfulness",
        "twitchingfrenzymnp": "Twitchingfrenzymnp",
        "typhoon": "Typhoon",
        "typhoonm": "Typhoon",
        "tyrantnecklace": "Tyrant Necklace",
        "ultimateblockofregret": "Ultimate Block of Regret",
        "ultraregeneration": "Ultra Regeneration",
        "umbraldescentmnp": "Umbral Descent",
        "umbralveilmnp": "Umbral Veil",
        "unbreakableformmnp": "Unbreakableformmnp",
        "undeathichor": "Undeath Ichor",
        "undyingembracemnp": "Undying Embrace",
        "undyingwill": "Undying Will",
        "unforgivingnature": "Unforgiving Nature",
        "unforgivingnaturem": "Unforgiving Nature",
        "ungodlystrength": "Ungodly Strength",
        "unholyhammer": "Unholy Hammer",
        "unholysmiteitem": "Unholy Smite",
        "unholystorm": "Unholy Storm",
        "unholystormm": "Unholy Storm",
        "unleashed": "Unleashed",
        "unleashedm": "Unleashed",
        "unstablecore": "Unstable Core",
        "unstablepower": "Unstable Power",
        "unstoppablechargemnp": "Unstoppable Charge",
        "untrustwhorty": "Untrustworthy",
        "unwavering": "Unwavering",
        "unwaveringfaith": "Unwavering Faith",
        "uproot": "Uproot",
        "upwind": "Upwind",
        "uselessitem": "Useless Item",
        "uselessletter": "Useless Letter",
        "vaccine": "Vaccine",
        "valiantdefender": "Valiant Defender",
        "vampiricfrenzynp": "Vampiric Frenzy",
        "vampiricfrenzynpthrone": "Vampiric Frenzy",
        "vampirictouch": "Vampiric Touch",
        "vampirictutor": "Vampiric Tutor",
        "vanish": "Vanish",
        "vanisheddiscover": "Vanished Cards",
        "vanishinglight": "Vanishing Light",
        "vanishinglightresult": "Vanishing Light Echo",
        "vanishinglightresurged": "Vanishing Light",
        "vanishinglightresurgedresult": "Vanishing Light Echo",
        "vanishmnp": "Vanish",
        "veiledbonds": "Veiled Bonds",
        "veloguardmnp": "Veloguard",
        "vengeance": "Vengeance",
        "vengeancestart": "Vengeance",
        "vengefulscreechmnp": "Vengeful Screech",
        "venomamulet": "Venom Amulet",
        "venomfang": "Venom Fang",
        "venomflask": "Venom Flask",
        "venomousbitemnp": "Venomous Bite",
        "veteranarmor": "Veteran Armor",
        "vexingcrescendo": "Vexing Crescendo",
        "viciousbite": "Vicious Bite",
        "vigilance": "Vigilance",
        "vigormnp": "Vigor",
        "vigorous": "Vigorous",
        "vigorousfury": "Vigorous Fury",
        "vigorousfurym": "Vigorous Fury",
        "vigorousfurystart": "Vigorous Fury",
        "vilegas": "Vile Gas",
        "vilegash": "Vile Gash",
        "vilegashplus": "Vile Gash",
        "vilelance": "Vile Lance",
        "vilering": "Vile Ring",
        "vindictiveprecisionmnp": "Vindictive Precision",
        "violentburst": "Violent Burst",
        "viperring": "Viper Ring",
        "viperstrike": "Viper Strike",
        "virulentreaction": "Virulent Reaction",
        "virulentring": "Virulent Ring",
        "viscousshield": "Viscous Shield",
        "visionring": "Vision Ring",
        "vitality": "Vitality",
        "vitalitydrain": "Vitality Drain",
        "vitalitydraineasy": "Vitality Drain",
        "vitalitytotemmnp": "Vitality Totem",
        "vitalize": "Vitalize",
        "vitalizem": "Vitalize",
        "vitalizingserenade": "Vitalizing Serenade",
        "vitalizingserenadem": "Vitalizing Serenade",
        "voidcrush": "Void Crush",
        "voidgazemnp": "Void Gaze",
        "voidmemory": "Void Memory",
        "voidrepulsemnp": "Voidrepulsemnp",
        "volatilecore": "Volatile Core",
        "volatileinfusionmnp": "Volatile Infusion",
        "volatileunsummoning": "Volatile Unsummoning",
        "volcanicaxe": "Volcanic Axe",
        "volley": "Volley",
        "voodoodoll": "Voodoo Doll",
        "vowofembersmnp": "Vow of Embers",
        "vowofmadnessmnp": "Vow of Madness",
        "vowofruinmnp": "Vow of Ruin",
        "vulnerable": "Vulnerable",
        "warbanner": "War Banner",
        "warcry": "Warcry",
        "warcrycroc": "Warcry",
        "wardrum": "Wardrum",
        "warhammer": "War Hammer",
        "warpaint": "Warpaint",
        "warriorcode": "Warrior Code",
        "warriormemory": "Warrior Memory",
        "warsealnp": "Warseal",
        "waterblob": "Water Blob",
        "waterblobpet": "rptd_c_waterblob_name",
        "watergun": "Water Gun",
        "waterholeflask": "Waterhole Flask",
        "watering": "Watering",
        "waterjet": "Water Jet",
        "waterpuddle": "Water Puddle",
        "waterskin": "Waterskin",
        "watersplash": "Water Splash",
        "watersplashpet": "rptd_c_watersplash_name",
        "watersrpay": "Water Spray",
        "watervase": "Water Vase",
        "wayfarerssack": "Wayfarerssack",
        "weak": "Weak",
        "weakeninggaze": "Weakening Gaze",
        "weakeninggazek": "Weakening Gaze",
        "weaponcache": "Weapon Cache",
        "weaponpouch": "Weapon Pouch",
        "web": "Web",
        "webweaver": "Webweaver",
        "wellfed": "Well Fed",
        "wet": "Wet",
        "whack": "Whack",
        "whirlwind": "Whirlwind",
        "whirlwindm": "Whirlwind",
        "whisperinglies": "Whispering Lies",
        "whisperoflunacymnp": "Whisperoflunacymnp",
        "whiteflame": "White Flame",
        "whiteflames": "White Flames",
        "wickedcraftsman": "Wicked Craftsman",
        "wildbite": "Wild Bite",
        "wildcharge": "Wild Charge",
        "wildclaw": "Wild Claw",
        "wildhunt": "Wild Hunt",
        "wildhuntm": "Wild Hunt",
        "wildhuntmnp": "Wild Hunt",
        "wildroar": "Wild Roar",
        "wildroarm": "Wild Roar",
        "wildroots": "Wild Roots",
        "windblessing": "Wind Blessing",
        "windblessingitem": "Wind Blessing",
        "windblessingitemb": "Wind Blessing",
        "windsofamnesia": "Winds of Amnesia",
        "windsofremovalmnp": "Winds of Removal",
        "winebottle": "Wine Bottle",
        "wingblade": "Wingblade",
        "wingedhelmet": "Winged Helmet",
        "wingedwand": "Winged Wand",
        "wingsofheaven": "Wings Of Heaven",
        "wingsofheavenstart": "Wings Of Heaven",
        "winteriscoming": "Winter Is Coming",
        "winteriscomingm": "Winter Is Coming",
        "winterorb": "Winter Orb",
        "winterorbm": "Winter Orb",
        "wintersnighttale": "Winter's Night Tale",
        "wintersprecisionmnp": "Wintersprecisionmnp",
        "witchscursemnp": "Witch's Curse",
        "wither": "Wither",
        "witheredprotection": "Withered Protection",
        "witheredprotectionresult": "Withered Protection Echo",
        "witheredprotectionresurged": "Withered Protection",
        "witheredprotectionresurgedresult": "Withered Protection Echo",
        "withering": "Withering",
        "witheringmnp": "Withering",
        "wolfguard": "Wolf Guard",
        "wolfguardmnp": "Wolf Guard",
        "wolfskincloack": "Wolfskin Cloak",
        "wolfy": "Wolfy",
        "woodencrosier": "Wooden Crosier",
        "woollyhat": "Woolly Hat",
        "woollyshell": "Woolly Shell",
        "woollyshellplus": "Woolly Shell",
        "worldinflames": "World in Flames",
        "wraithconversion": "Wraith Conversion",
        "wraithcopy": "Wraith Copy",
        "wraithencourage": "Wraith Encourage",
        "wraithshield": "Wraith Shield",
        "wraithsteal": "Wraith Steal",
        "wraithtransfer": "Wraith Transfer",
        "wraithvampirism": "Wraith Vampirism",
        "wreckingball": "Wrecking Ball",
        "wrench": "Wrench",
        "wristcutter": "Wristcutter",
        "xulrunestone": "Xul Runestone",
        "yangmantra": "Yang Mantra",
        "yangritual": "Yang Ritual",
        "yellowdragon": "Yellow Dragon",
        "yellowfeather": "Yellow Feather",
        "yggdrasilroot": "Yggdrasil Root",
        "yinmantra": "Yin Mantra",
        "yinritual": "Yin Ritual",
        "yinyangbadge": "Yin Yang Badge",
        "yinyangbolt": "Yin Yang Bolt",
        "ylmerbranch": "Ylmer's Branch",
        "yoggercleaver": "Yogger's Cleaver",
        "zap": "Zap",
        "zapm": "Zap",
        "zeal": "Zeal",
        "zealbarrier": "Zeal Barrier",
        "zealousprayer": "Zealous Prayer",
    },
    "A": {
        "absorptiona": "Absorption",
        "abstractiona": "Abstraction",
        "abyssaldivemnpa": "Abyssal Dive",
        "abyssalrevengea": "Abyssal Revenge",
        "abyssalsonataa": "Abyssal Sonata",
        "abyssalwratha": "Abyssal Wrath",
        "acceleratea": "Accelerate",
        "acidbreatha": "Acid Breath",
        "acidraina": "Acid Rain",
        "acidspita": "Acid Spit",
        "acrobaticstrikea": "Acrobatic Strike",
        "acrobaticstrikema": "Acrobatic Strike",
        "activecleansingmnpa": "Active Cleansing",
        "adrenalinea": "Adrenaline",
        "aftershocka": "Aftershock",
        "aggravatemnpa": "Aggravate",
        "aimedshota": "Aimed Shot",
        "aimedshotma": "Aimed Shot",
        "allina": "All In",
        "ambidextrousa": "Ambidextrous",
        "ambusha": "Ambush",
        "ambushmnpa": "Ambush",
        "ammunitionsa": "Ammunition",
        "amnesiaa": "Amnesia",
        "amplifya": "Amplify",
        "amplifyingfielda": "Amplifying Field",
        "amplifymnpa": "Amplify",
        "amplifyv2mnpa": "Amplifyv2mnpa",
        "anathemaa": "Anathema",
        "ancientorba": "Ancient Orb",
        "ancientshella": "Ancient Shell",
        "anemicchillnpa": "Anemic Chill",
        "angera": "Anger",
        "anklebitea": "Ankle Bite",
        "annoyingwhistlea": "Annoying Whistle",
        "annoyingwhistlema": "Annoying Whistle",
        "annoyingwhistlepa": "Annoying Whistle",
        "anthemofhopea": "Anthem of Hope",
        "antimagicfielda": "Antimagic Field",
        "antiscorbutica": "Antiscorbutic",
        "apotheosisa": "Apotheosis",
        "arcaneconduita": "Arcane Conduit",
        "arcaneconduitmnpa": "Arcane Conduit",
        "arcanedrainnpa": "Arcane Drain",
        "arcanerefluxa": "Arcane Reflux",
        "architectssoula": "Architect's Soul",
        "ardentchampiona": "Ardent Champion",
        "ardentguarda": "Ardent Guard",
        "arenachampiona": "Arena Champion",
        "armageddona": "Armageddon",
        "armoredsteela": "Armored Steel",
        "arsenala": "Arsenal",
        "asha": "Ash",
        "ashenmadnessmnpa": "Ashen Madness",
        "ashestoembersmnpa": "Ashes to Embers",
        "ashstorma": "Ash Storm",
        "ashstormcorruptiona": "Ash Storm",
        "ashstormplusa": "Ash Storm",
        "ashyskya": "Ashy Sky",
        "astralhowloa": "Astral Howl",
        "astralwolfa": "Astral Wolf",
        "astralwolfoa": "Astral Wolf",
        "atonementstarta": "Atonement",
        "awfultantruma": "Awful Tantrum",
        "awfultantrumplusa": "Awful Tantrum",
        "axesweepa": "Axe Sweep",
        "backbonea": "Backbone",
        "backbonema": "Backbone",
        "backlasha": "Backlash",
        "backstaba": "Backstab",
        "backstabma": "Backstab",
        "badaugurya": "Bad Augury",
        "bakea": "Bake",
        "balladofconquesta": "Ballad of Conquest",
        "balladofevasiona": "Ballad of Evasion",
        "balllightninga": "Ball Lightning",
        "bandaida": "Band-Aid",
        "bandaidma": "Band-Aid",
        "banea": "Bane",
        "banishstarta": "Banish",
        "baptisma": "Baptism",
        "baptismma": "Baptism",
        "barbedfeathersmnpa": "Barbed Feathers",
        "barbedwirea": "Barbed Wire",
        "barbercutsa": "Barber Cuts",
        "barkskina": "Barkskin",
        "barkskinplusa": "Barkskin",
        "barragea": "Barrage",
        "barricadea": "Barricade",
        "barricadema": "Barricade",
        "barriera": "Barrier",
        "barrierma": "Barrier",
        "basthetsgracea": "Basthet's Grace",
        "bastionflownpa": "Bastion Flow",
        "batbitemnpa": "Bat Bite",
        "batblightmnpa": "Bat Blight",
        "batburnmnpa": "Bat Burn",
        "battleplana": "Battle Plan",
        "battleshouta": "Battle Shout",
        "beartrapa": "Bear Trap",
        "beasttamernpa": "Beast Tamer",
        "belphyorsbranda": "Belphyor's Brand",
        "benedictiona": "Benediction",
        "benedictionmnpa": "Benediction",
        "berserkerarmora": "Berserker Armor",
        "bewildera": "Bewilder",
        "bigblasta": "Big Blast",
        "bigsnowballa": "Big Snowball",
        "bindingheala": "Binding Heal",
        "birddivemnpa": "Bird Dive",
        "birdofpreya": "Bird of Prey",
        "bitea": "Bite",
        "blackdeathstarta": "Black Death",
        "blackholea": "Black Hole",
        "blackkarmaa": "Black Karma",
        "blackpyrea": "Black Pyre",
        "blackseaa": "Black Sea",
        "blacktalonsa": "Black Talons",
        "bladedancea": "Blade Dance",
        "bladedancemnpa": "Blade Dance",
        "bladeflurrya": "Blade Flurry",
        "bladeflurrymnpa": "Blade Flurry",
        "bladeflurryv2mnpa": "Bladeflurryv2mnpa",
        "bladerusha": "Blade Rush",
        "bladestorma": "Blade Storm",
        "blasphemya": "Blasphemy",
        "blasphemyeasya": "Blasphemy",
        "blazingnovaa": "Blazing Nova",
        "blazingshriekmnpa": "Blazing Shriek",
        "blazingslasha": "Blazing Slash",
        "blazingstrikea": "Blazing Strike",
        "bleedingblightnpa": "Bleeding Blight",
        "bleedouta": "Bleed Out",
        "blessedsteela": "Blessed Steel",
        "blessedsteelb": "Blessed Steel",
        "blizzarda": "Blizzard",
        "blizzardma": "Blizzard",
        "blizzardmma": "Blizzard",
        "bloodalchemynpa": "Blood Alchemy",
        "bloodamuleta": "Blood Amulet",
        "bloodbargainnpa": "Blood Bargain",
        "bloodbatha": "Bloodbath",
        "bloodfeastmnpa": "Blood Feast",
        "bloodfeedinga": "Blood Feeding",
        "bloodforblooda": "Blood For Blood",
        "bloodforbloodma": "Blood For Blood",
        "bloodforbloodta": "Blood for Blood",
        "bloodinfectiona": "Blood Infection",
        "bloodlustunleashedmnpa": "Bloodlust Unleashed",
        "bloodpuddlea": "Blood Puddle",
        "bloodragea": "Bloodrage",
        "bloodraina": "Blood Rain",
        "bloodrainma": "Blood Rain",
        "bloodsausagea": "Blood Sausage",
        "bloodsuckera": "Bloodsucker",
        "bloodthirstymnpa": "Bloodthirsty",
        "bloodthirstynpa": "Bloodthirsty",
        "bloodtornadomnpa": "Blood Tornado",
        "bloodycleavea": "Bloody Cleave",
        "bloodyfeathersa": "Blood Feathers",
        "bloodyretaliationa": "Bloody Retaliation",
        "blossoma": "Blossom",
        "blowupa": "Blow Up!",
        "bludgeona": "Bludgeon",
        "bludgeonma": "Bludgeon",
        "blueflamea": "Blue Flame",
        "bluffa": "Bluff",
        "blura": "Blur",
        "blurma": "Blur",
        "boarchargemnpa": "Boar Charge",
        "bomba": "Bomb",
        "bombarda": "Bombard",
        "bomblotterya": "Bomb Lottery",
        "bombma": "Bomb",
        "boneclawsa": "Bone Claws",
        "boneguarda": "Bone Guard",
        "bookofnightmaresa": "Book of Nightmares",
        "bookworma": "Bookworm",
        "boulderthrowa": "Boulder Throw",
        "bouncingshielda": "Bouncing Shield",
        "bouncyembersa": "Bouncy Embers",
        "bouncyembersplusa": "Bouncy Embers",
        "bowlinga": "Bowling",
        "brainfreezea": "Brain Freeze",
        "branda": "Brand",
        "brandplusa": "Brand",
        "bristlyfura": "Bristly Fur",
        "brokenbonea": "Broken Bone",
        "broodmothera": "Broodmother",
        "broodmotherplusa": "Broodmother",
        "broodymoodymnpa": "Broody Moody",
        "bulkheala": "Bulk Heal",
        "bulletshota": "Bullet Shot",
        "bulwarka": "Bulwark",
        "bunnyhoppinga": "Bunny Hopping",
        "bunnyhoppingma": "Bunny Hopping",
        "burningblooda": "Burning Blood",
        "burningcorea": "Burning Core",
        "burningcorema": "Burning Core",
        "burningjavelina": "Burning Javelin",
        "burningjavelinea": "Burning Javelin",
        "burningshota": "Burning Shot",
        "burningweaponsa": "Burning Weapons",
        "burrowa": "Burrow",
        "butcheringa": "Butchering",
        "calldronea": "Call Drone",
        "callmechanica": "Call Mechanic",
        "callofthewildnpa": "Call of the Wild",
        "caltropsa": "Caltrops",
        "camouflagea": "Camouflage",
        "camouflagema": "Camouflage",
        "cannonshota": "Cannon Shot",
        "cannonshotma": "Cannon Shot",
        "cannonshotta": "Cannon Shot",
        "captainshowlmnpa": "Captain's Howl",
        "captainshowlstarta": "Captain's Howl",
        "captainspeta": "Captain's pet",
        "captainspresencea": "Captain's Presence",
        "captainspresenceblacka": "Captain's Presence",
        "captainspresencereda": "Captain's Presence",
        "captainspresencewhitea": "Captain's Presence",
        "captivatingvoicea": "Captivating Voice",
        "carnagea": "Carnage",
        "carnagemnpa": "Carnage",
        "carrioneatera": "Carrioneater",
        "castlinga": "Castling",
        "cataclysmnpa": "Cataclysm",
        "catapulta": "Catapult",
        "catharsisa": "Catharsis",
        "causticbeama": "Caustic Beam",
        "cauterizea": "Cauterize",
        "celestialbrillancea": "Celestial Brilliance",
        "celestialbrillancema": "Celestial Brilliance",
        "celestialclawsmnpa": "Celestial Claws",
        "celestialtolla": "Celestial Toll",
        "celestialwratha": "Celestial Wrath",
        "chainheala": "Chain Heal",
        "chainhealma": "Chain Heal",
        "chainlightninga": "Chain Lightning",
        "chainlightningma": "Chain Lightning",
        "challengingshouta": "Challenging Shout",
        "challengingshoutmnpa": "Challenging Shout",
        "changecoursea": "Change Course",
        "changeweapona": "Change Weapon",
        "chantofaccuracya": "Chant of Accuracy",
        "chantofinitiativea": "Chant of Initiative",
        "chantofrenewalmnpa": "Chant of Renewal",
        "chaosmnpa": "Chaos",
        "chaospuddlea": "Chaos Puddle",
        "chaoticwinda": "Chaotic Wind",
        "chargea": "Charge",
        "chargebatterya": "Charge Battery",
        "chargedclawsa": "Charged Claws",
        "chargedelixirmnpa": "Charged Elixir",
        "chargedlungea": "Charged Lunge",
        "charmattackmnpa": "Charm Attack",
        "charmedmnpa": "Charmed",
        "chemicalxmnpa": "Chemical X",
        "childofthestorma": "Child of the Storm",
        "chillinggazea": "Chilling Gaze",
        "chompchompmnpa": "Chomp Chomp",
        "christmastreea": "Christmas Tree",
        "circleofhealinga": "Circle of Healing",
        "circuitoverloada": "Circuit Overload",
        "citadela": "Citadel",
        "clairvoyancea": "Clairvoyance",
        "claritya": "Clarity",
        "classicaimedshota": "Aimed Shot",
        "classiccaptainshowlstarta": "Captain's Howl",
        "classicdefenda": "Defend",
        "classicexperttrackerstarta": "Expert Tracker",
        "classicfollowupa": "Follow-up",
        "classicintercepta": "Intercept",
        "classicmaneuvera": "Maneuver",
        "classicprecisestrikea": "Precise Strike",
        "classicrangerarmora": "Ranger Armor",
        "classicrenda": "Rend",
        "classicripostea": "Riposte",
        "classicrupturea": "Rupture",
        "classicserratedweaponsa": "Serrated Weapons",
        "classicthunderclapa": "Thunderclap",
        "classicvaliantdefendera": "Valiant Defender",
        "classicwildhunta": "Wild Hunt",
        "classicwolfguarda": "Wolf Guard",
        "cleansingprayera": "Cleansing Prayer",
        "clearinstructionsa": "Clear Instructions",
        "cleavea": "Cleave",
        "clevera": "Clever",
        "cloakoffeathersmnpa": "Cloak of Feathers",
        "clobbera": "Clobber",
        "clonea": "Healthy Clone",
        "coatofarmsa": "Coat of Arms",
        "cocoona": "Cocoon",
        "cocoonpeta": "Cocoon",
        "coldbreatha": "Cold Breath",
        "coldbursta": "Cold Burst",
        "coldfeeta": "Cold Feet",
        "coldfronta": "Cold Front",
        "coldhandsa": "Cold Hands",
        "coldlasera": "Cold Laser",
        "coldnovaa": "Cold Nova",
        "coldsnapa": "Cold Snap",
        "coldsparkstarta": "Cold Spark",
        "coldweaponsa": "Cold Weapons",
        "collectwastea": "Collect Waste",
        "colorfulpuddlea": "Colorful Puddle",
        "colossalblowa": "Colossal Blow",
        "combatbandagesa": "Combat Bandages",
        "combustiona": "Combustion",
        "combustionmnpa": "Combustion",
        "commandandconquera": "Command and Conquer",
        "compassiona": "Compassion",
        "compromisemnpa": "Compromise",
        "concussiveshota": "Concussive Shot",
        "condemnationa": "Condemnation",
        "condemnationma": "Condemnation",
        "consecrateda": "Consecrated",
        "consecrationa": "Consecration",
        "consecrationespa": "Consecration",
        "consumea": "Consume",
        "contaminatea": "Contaminate",
        "convictionnpa": "Conviction",
        "coralsmasha": "Coral Smash",
        "cornstormbursta": "Cornstorm Burst",
        "corrosivetoucha": "Corrosive Touch",
        "corruptedbladea": "Corrupted Blade",
        "corruptedknifea": "Corrupted Knife",
        "corruptedplatea": "Corrupted Plate",
        "corruptharpoona": "Corrupt Harpoons",
        "corruptharpoonma": "Corrupt Harpoons",
        "corruptingparasitemnpa": "Corrupting Parasite",
        "corruptiona": "Corruption",
        "counterspella": "Counterspell",
        "crabbaita": "Crab Bait",
        "cracklingcallnpa": "Crackling Call",
        "crashlightninga": "Crash Lightning",
        "crashlightningma": "Crash Lightning",
        "crazylooka": "Crazy Look",
        "creepynoisea": "Creepy Noise",
        "crescentlighta": "Crescent Light",
        "crosshaira": "Crosshair",
        "crosshairma": "Crosshair",
        "crucifixiona": "Crucifixion",
        "crushingdarknessa": "Crushing Darkness",
        "crystallizationa": "Crystallization",
        "culltheweaka": "Cull the Weak",
        "culltheweakb": "Cull the Weak",
        "curativetherapya": "Curative Therapy",
        "cursedbandagesa": "Cursed Bandages",
        "cursedlicka": "Cursed Lick",
        "cursedmirrora": "Cursed Mirror",
        "cursedwatera": "Cursed Water",
        "cursemancya": "Cursemancy",
        "cursenomicona": "Cursenomicon",
        "curseofagonya": "Curse of Agony",
        "curseofbloodnpa": "Curse of Blood",
        "curseofdecaya": "Curse of Decay",
        "curseofelementsa": "Curse of Elements",
        "curseofelementsma": "Curse of Elements",
        "curseofexhaustiona": "Curse of Exhaustion",
        "curseoffragilitya": "Curse of Fragility",
        "curseoffragilityma": "Curse of Fragility",
        "curseofmadnessa": "Curse of Madness",
        "curseofshadowsa": "Curse of Shadows",
        "curseofshadowsma": "Curse of Shadows",
        "curseoftormenta": "Curse of Torment",
        "curseofvulnerabilitya": "Curse of Vulnerability",
        "curseofweaknessa": "Curse of Weakness",
        "custodiana": "Custodian",
        "cycloneslasha": "Cyclone Slash",
        "dampenmagica": "Dampen Magic",
        "dampingfielda": "Damping Field",
        "dangerousleapmnpa": "Dangerous Leap",
        "darkblighta": "Dark Blight",
        "darkblowa": "Dark Blow",
        "darkconcoctiona": "Dark Concoction",
        "darkconstrainta": "Dark Constraint",
        "darkcremationa": "Dark Cremation",
        "darkembracea": "Dark Embrace",
        "darkfuturea": "Dark Future",
        "darkgaga": "Dark Gag",
        "darkguarda": "Dark Guard",
        "darklightninga": "Dark Lightning",
        "darklightningeasya": "Dark Lightning",
        "darkmiasmaa": "Dark Miasma",
        "darknessfallsa": "Darkness Falls",
        "darknessfallsma": "Darkness Falls",
        "darkomena": "Dark Omen",
        "darkoutbreaka": "Dark Outbreak",
        "darkoutbreakma": "Dark Outbreak",
        "darkoutbursta": "Dark Outburst",
        "darkpacta": "Dark Pact",
        "darkpuddlea": "Dark Puddle",
        "darkrancora": "Dark Rancor",
        "darkrituala": "Dark Ritual",
        "darkshota": "Dark Shot",
        "darksplasha": "Dark Splash",
        "darksuccornpa": "Dark Succor",
        "darktidea": "Dark Tide",
        "darktorturemnpa": "Dark Torture",
        "dartbarragea": "Dart Barrage",
        "dasha": "Dash",
        "dashmnpa": "Dash",
        "dauntlessa": "Dauntless",
        "dawnlighta": "Dawnlight",
        "dawnlightma": "Dawnlight",
        "dawnpunishmenta": "Dawn Punishment",
        "deadlychimea": "Deadly Chime",
        "deadlystrikesa": "Deadly Strikes",
        "deathcoila": "Death Coil",
        "deathduela": "Death Duel",
        "deathgripa": "Death Grip",
        "deathscaressnpa": "Death's Caress",
        "deathsdoora": "Death's Door",
        "deathsembracea": "Death's Embrace",
        "deathsreacha": "Death's Reach",
        "deathstolla": "Death's Toll",
        "deathstolleasya": "Death's Toll",
        "deathstollma": "Death's Toll",
        "debilitatea": "Debilitate",
        "deepcuta": "Deep Cut",
        "deepdarknessa": "Deep Darkness",
        "deepdarknessma": "Deep Darkness",
        "deeppuffa": "Deep Puff",
        "defenceresonancea": "Defense Resonance",
        "defenda": "Defend",
        "defensiveauranpa": "Defensive Aura",
        "defensivestrategya": "Defensive Strategy",
        "defiledlegacya": "Defiled Legacy",
        "defilementmnpa": "Defilement",
        "deflecta": "Deflect",
        "defrostarchera": "Defrost Archer",
        "defrostswordmana": "Defrost Swordman",
        "dejavua": "Deja Vu",
        "delayresponsea": "Delay Response",
        "deliciousscenta": "Delicious Scent",
        "demandingcautionmnpa": "Demanding Caution",
        "demandobediencea": "Demand Obedience",
        "dementiaa": "Dementia",
        "dementiama": "Dementia",
        "demolishingblowa": "Demolishing Blow",
        "demonicflamea": "Demonic Flame",
        "demonictutora": "Demonic Tutor",
        "demoralizingshouta": "Demoralizing Shout",
        "desecrationa": "Desecration",
        "desertwhirlwinda": "Desert Whirlwind",
        "despaira": "Despair",
        "desperateplayera": "Desperate Prayer",
        "desperateprayermnpa": "Desperate Prayer",
        "detectiona": "Detection",
        "deterrentshota": "Deterrent Shot",
        "detoxifya": "Detoxify",
        "devastatea": "Devastate",
        "devastatema": "Devastate",
        "devastatemma": "Devastate",
        "deviantzealotrya": "Deviant Zealotry",
        "dilutea": "Dilute",
        "dimensionalcleavea": "Dimensional Cleave",
        "dimensionalshifta": "Dimensional Shift",
        "dinnerisreadya": "Dinner is Ready!",
        "dinnerisreadyplusa": "Dinner is Ready!",
        "dischargea": "Discharge",
        "disengagea": "Disengage",
        "disintegratea": "Disintegrate",
        "disintegratema": "Disintegrate",
        "dislocatedjawa": "Dislocated Jaw",
        "dispelmagica": "Dispel Magic",
        "disruptiveraya": "Disruptive Ray",
        "divinechimea": "Divine Chime",
        "divineexecutionmnpa": "Divine Execution",
        "divinegracestarta": "Divine Grace",
        "divineguidancea": "Divine Guidance",
        "divineinsighta": "Divine Insight",
        "divineinterventiona": "Divine Intervention",
        "divineirea": "Divine Ire",
        "divinejusticea": "Divine Justice",
        "divineordeala": "Divine Ordeal",
        "divinepowera": "Divine Power",
        "divinepowermnpa": "Divine Power",
        "divineprotectiona": "Divine Protection",
        "divinepunishmenta": "Divine Punishment",
        "divineretributiona": "Divine Retribution",
        "divineretributionma": "Divine Retribution",
        "divineshielda": "Divine Shield",
        "divinesmitea": "Divine Smite",
        "divinestrikea": "Divine Strike",
        "doityourselfa": "Do it yourself!",
        "doomsdaya": "Doomsday",
        "doublebubblea": "Double Bubble",
        "doublechopa": "Double Chop",
        "doubleshota": "Double Shot",
        "doubleslasha": "Double Slash",
        "doubleslashma": "Double Slash",
        "doublestrikea": "Double Strike",
        "doubletroublea": "Double Trouble",
        "doubletroubleplusa": "Double Trouble",
        "downpoura": "Downpour",
        "dragonbitea": "Dragon Bite",
        "dragonroara": "Dragon Roar",
        "dragonscalesa": "Dragon Scales",
        "drainingdespaira": "Draining Despair",
        "drainlifea": "Drain Life",
        "drainlifemnpa": "Drain Life",
        "dreadfulwavea": "Dreadful Wave",
        "dreadslasha": "Dread Slash",
        "dreambitea": "Dream Bite",
        "dreamclawa": "Dream Claw",
        "dreamcuta": "Dreamcut",
        "dreamharmonya": "Dream Harmony",
        "dreamtuskbarragea": "Dream-Tusk Barrage",
        "drilla": "Drill",
        "drinkupa": "Drink Up!",
        "drowneda": "Drowned",
        "drunka": "Drunk",
        "dualstrikea": "Dual Strike",
        "dualstrikema": "Dual Strike",
        "dualwielda": "Dual Wield",
        "ducttapea": "Duct Tape",
        "dungtossa": "Dung Toss",
        "duskforgedarmora": "Duskforged Armor",
        "duskpunishmenta": "Dusk Punishment",
        "dustdevila": "Dust Devil",
        "dustdevilb": "Dust Devil",
        "dwarffortressa": "Dwarf Fortress",
        "dwarvenwarcrya": "Dwarven Warcry",
        "dwarvenwarcrybossa": "Dwarven Warcry",
        "eardestroyera": "Ear Destroyer",
        "earshreddera": "Ear Shredder",
        "earthguarda": "Earth Guard",
        "earthquakea": "Earthquake",
        "earthwavea": "Earthwave",
        "echoedguarda": "Echoed Guard",
        "echoedhuntstarta": "Echoed Hunt",
        "echoesofmadnessmnpa": "Echoes of Madness",
        "echoesofpowera": "Echoes of Power",
        "echoingtantruma": "Echoing Tantrum",
        "eclipseritualmnpa": "Eclipse Ritual",
        "eclipsingwingsmnpa": "Eclipsing Wings",
        "eggshella": "Eggshell",
        "eldritchdischargestarta": "Eldritch Discharge",
        "eldritchrestarta": "Eldritch Restart",
        "electricdischargea": "Electric Discharge",
        "electricdischargemnpa": "Electric Discharge",
        "electricitymanuala": "Electricity Manual",
        "electricnovaa": "Electric Nova",
        "electricpuddlea": "Electric Puddle",
        "electricpulsea": "Electric Pulse",
        "electricweaponsa": "Electric Weapons",
        "electrifieda": "Electrified",
        "electrocutea": "Electrocute",
        "electrocutiona": "Electrocution",
        "electroshocka": "Electroshock",
        "elementalbolta": "Elemental Bolt",
        "elementalboltmnpa": "Elemental Bolt",
        "elementalnovaa": "Elemental Wave",
        "elementalproliferationa": "Elemental Proliferation",
        "elementalwarda": "Elemental Ward",
        "elementalwardmnpa": "Elemental Ward",
        "elvenagilitya": "Elven Agility",
        "embersofdefensea": "Embers of Defense",
        "embersofpowera": "Embers of Power",
        "embersofspeeda": "Embers of Speed",
        "emberstorma": "Emberstorm",
        "emberstormspeciala": "Emberstorm",
        "empowera": "Empower",
        "enchantweaponsa": "Enchant Weapons",
        "encorea": "Encore",
        "endlessabyssa": "Endless Abyss",
        "endlessstorma": "Endless Storm",
        "endurepaina": "Endure Pain",
        "energizingserenadea": "Energizing Serenade",
        "energylasera": "Energy Laser",
        "enervatea": "Enervate",
        "enervatemnpa": "Enervate",
        "enfeeblea": "Enfeeble",
        "enhancementinjectionmnpa": "Enhancement Injection",
        "enlighteneda": "Enlightened",
        "enragea": "Enrage",
        "entanglingrootsa": "Entangling Roots",
        "entanglingrootseasya": "Entangling Roots",
        "entomba": "Entomb",
        "entrencha": "Entrench",
        "entrenchma": "Entrench",
        "equivalentexchangea": "Equivalent Exchange",
        "essencedraina": "Essence Drain",
        "eternallullabya": "Eternal Lullaby",
        "eternalrecalla": "Eternal Recall",
        "eternalvigormnpa": "Eternal Vigor",
        "ethereala": "Ethereal",
        "etherealcloakmnpa": "Ethereal Cloak",
        "etherealknivesa": "Ethereal Knives",
        "etherealweaponsa": "Ethereal Weapons",
        "evanescencea": "Evanescence",
        "evaporatea": "Evaporate",
        "evasivemaneuvera": "Evasive Maneuver",
        "evisceratea": "Eviscerate",
        "evisceratemnpa": "Eviscerate",
        "evocationa": "Evocation",
        "excaliburna": "Excaliburn",
        "expectedprophecya": "Expected Prophecy",
        "experimentationmnpa": "Experimentation",
        "experttrackerstarta": "Expert Tracker",
        "exploitopeningsa": "Exploit Openings",
        "explosivegifta": "Explosive Gift",
        "explosiveshota": "Explosive Shot",
        "exposearmora": "Expose Armor",
        "exsanguinatenpa": "Exsanguinate",
        "extragunpowdera": "Extra Gunpowder",
        "fadea": "Fade",
        "falconshotstarta": "Falcon Shot",
        "fallenpromisea": "Fallen Promise",
        "familyjewelsa": "Family Jewels",
        "fanaticisma": "Fanaticism",
        "fanoficiclesa": "Fan of Icicles",
        "fanofknivesa": "Fan of Knives",
        "fanofknivesmnpa": "Fan of knives",
        "fantheflamesa": "Fan the Flames",
        "farshota": "Far Shot",
        "fastandfuriousa": "Fast and Furious",
        "faststrikea": "Fast Strike",
        "fatedfuturea": "Fated Future",
        "fearlessnessa": "Fearlessness",
        "featherbarragea": "Feather Barrage",
        "featheredarmora": "Feathered Armor",
        "featheredbastionmnpa": "Feathered Bastion",
        "feedthericha": "Feed The Rich",
        "feinta": "Feint",
        "feralsuppressionmnpa": "Feral Suppression",
        "fervencya": "Fervency",
        "ferventprotectiona": "Fervent Protection",
        "fieryblowa": "Fiery Blow",
        "fierycoata": "Fiery Coat",
        "fieryfista": "Fiery Fist",
        "fieryjabsa": "Fiery Jabs",
        "fieryjabsplusa": "Fiery Jabs",
        "fierynovaa": "Fiery Nova",
        "fierynovama": "Fiery Nova",
        "fieryshieldma": "Fiery Shield",
        "fieryshieldstarta": "Fiery Shield",
        "fieryweaponsa": "Fiery Weapons",
        "findweaknessa": "Find Weakness",
        "fireballa": "Fireball",
        "fireballma": "Fireball",
        "fireblasta": "Fire Blast",
        "firebolta": "Fire Bolt",
        "firebranda": "Fire Brand",
        "fireclawa": "Fire Claw",
        "firecrackersa": "Firecrackers",
        "fireembera": "Fire Ember",
        "fireintheholea": "Fire in the Hole!",
        "firelasera": "Fire Laser",
        "fireproofa": "Fireproof",
        "fireslasha": "Fire Slash",
        "firestorma": "Firestorm",
        "firestormma": "Firestorm",
        "firstaida": "First Aid",
        "fishbonea": "Fishbone",
        "fishingneta": "Fishing Net",
        "fishingnetma": "Fishing Net",
        "fishplosiona": "Fishplosion",
        "fishplosionb": "Fishplosion",
        "flameballa": "Fireball",
        "flamedancera": "Flame Dancer",
        "flamestorma": "Flame Storm",
        "flamestrikea": "Flamestrike",
        "flamingauraa": "Flaming Aura",
        "flankingstrikea": "Flanking Strike",
        "flankingstrikema": "Flanking Strike",
        "flarea": "Flare",
        "flasha": "Flash",
        "flashfreezea": "Flash Freeze",
        "flashfreezema": "Flash Freeze",
        "flashfreezemma": "Flash Freeze",
        "flashheala": "Flash Heal",
        "flaya": "Flay",
        "flowershurikena": "Flower Shuriken",
        "flowerstreama": "Flower Stream",
        "fluffya": "Fluffy",
        "flyhigha": "Fly High",
        "flynesta": "Fly Nest",
        "focusheala": "Focus Heal",
        "focushealmnpa": "Focus Heal",
        "followupa": "Follow-up",
        "forbiddenfeastnpa": "Forbidden Feast",
        "forbiddenpowera": "Forbidden Power",
        "foresighta": "Foresight",
        "forestalliesa": "Forest Allies",
        "forestbannera": "Forest Banner",
        "fortunetellinga": "Fortune Telling",
        "fouleruptiona": "Foul Eruption",
        "foulremedya": "Foul Remedy",
        "fractalgazemnpa": "Fractal Gaze",
        "freezecorruptiona": "Freeze",
        "freezingslasha": "Freezing Slash",
        "frenziedcarnagea": "Frenzied Carnage",
        "frenziedtermitesa": "Frenzied Termites",
        "freshmeata": "Fresh Meat!",
        "freshmeatstarta": "Fresh Meat!",
        "frighteneda": "Frightened",
        "frighteningroarmnpa": "Frightening Roar",
        "frontlineascensionmnpa": "Frontline Ascension",
        "frostaxesa": "Frost Axes",
        "frostbolta": "Frostbolt",
        "frostboltma": "Frostbolt",
        "frostbreatha": "Frost Breath",
        "frostbreathma": "Frost Breath",
        "frostharpoona": "Frost Harpoon",
        "frostnovaa": "Frost Nova",
        "frostnovama": "Frost Nova",
        "frostrunea": "Frost Rune",
        "frostvolleya": "Frost Volley",
        "frostweaponsa": "Frost Weapons",
        "frozenbasha": "Frozen Bash",
        "frozenpufferfisha": "Frozen Pufferfish",
        "frozentomahawka": "Frozen Tomahawk",
        "fungaloutbreaka": "Fungal Outbreak",
        "fungusroota": "Fungus Root",
        "fungussurgea": "Fungus Surge",
        "furiousscreechmnpa": "Furious Screech",
        "furiousslasha": "Furious Slash",
        "furiousslashma": "Furious Slash",
        "furiousylmera": "Furious Ylmer",
        "fusionlasera": "Fusion Laser",
        "gardenofthornsa": "Garden of Thorns",
        "gatlingguna": "Gatling Gun",
        "getouta": "Get Out!",
        "geysera": "Geyser",
        "geyserma": "Geyser",
        "ghostcaptaina": "Ghost Captain",
        "gildedplatea": "Gilded Plate",
        "givefisha": "Give Fish",
        "givetothepoora": "Give To The Poor",
        "glooma": "Gloom",
        "gloomybursta": "Gloomy Burst",
        "godlystrengtha": "Godly Strength",
        "gorgea": "Gorge",
        "grandcrossa": "Grand Cross",
        "grandcrossma": "Grand Cross",
        "grasphearta": "Grasp Heart",
        "graspheartb": "Grasp Heart",
        "gravitywella": "Gravity Well",
        "greaterheala": "Greater Heal",
        "grimoireofflamesa": "Grimoire of Flames",
        "grindingwheela": "Grinding Wheel",
        "grindingwheelmnpa": "Grinding Wheel",
        "groundslama": "Ground Slam",
        "groundslamma": "Ground Slam",
        "grouptherapya": "Group Therapy",
        "grudgea": "Grudge",
        "grudgema": "Grudge",
        "guarda": "Guard",
        "guardianangela": "Guardian Angel",
        "guardmnpa": "Guard",
        "gunshota": "Gunshot",
        "gunshotb": "Gunshot",
        "gunshotscouta": "Gunshot",
        "gutrippera": "Gut Ripper",
        "hailstorma": "Hailstorm",
        "hallucinationa": "Hallucination",
        "hammerofjusticea": "Hammer of Justice",
        "hamstringa": "Hamstring",
        "hardeninga": "Hardening",
        "hardshella": "Hard Shell",
        "harleya": "Harley",
        "harshcauterizationa": "Harsh Cauterization",
        "harvesta": "Harvest",
        "hatcha": "Hatch",
        "hatchcorrupta": "Hatch",
        "hatchplusa": "Hatch",
        "hauntingcursemnpa": "Haunting Curse",
        "hauntingsonga": "Haunting Song",
        "hawkeyea": "Hawkeye",
        "headbutta": "Headbutt",
        "headbuttma": "Headbutt",
        "headbuttmma": "Headbutt",
        "heala": "Heal",
        "healingflasksa": "Healing Flasks",
        "healingpotionmnpa": "Healing Potion",
        "healingraina": "Healing Rain",
        "healingrainma": "Healing Rain",
        "healingrainmqa": "Healing Rain",
        "healingserenadea": "Healing Serenade",
        "healingserenadema": "Healing Serenade",
        "healingtonicmnpa": "Healing Tonic",
        "healingtotema": "Healing Totem",
        "healingtotemma": "Healing Totem",
        "healmnpa": "Heal",
        "heatassimilationa": "Heat Assimilation",
        "heatlaserma": "Heat Laser",
        "heatlaserstarta": "Heat Laser",
        "heatretentionmnpa": "Heat Retention",
        "heatshielda": "Heater Shield",
        "heatsurgea": "Heat Surge",
        "heattransfera": "Heat Transfer",
        "heattransferma": "Heat Transfer",
        "heatwavea": "Heat Wave",
        "heatwavema": "Heat Wave",
        "heavenlyarmamentsa": "Heavenly Armaments",
        "heavenlyblessinga": "Heavenly Blessing",
        "heavenlyblessingma": "Heavenly Blessing",
        "heavenlyjusticea": "Heavenly Justice",
        "heavenlyprotectiona": "Heavenly Protection",
        "heavyartillerya": "Heavy Artillery",
        "heavymetala": "Heavy Metal",
        "heavystrikea": "Heavy Strike",
        "heavyweaponrya": "Heavy Weaponry",
        "hellfirea": "Hellfire",
        "hellflamea": "Hellflame",
        "hellmarka": "Hell Mark",
        "hellmarkitema": "Hell Mark",
        "helpinghanda": "Helping Hand",
        "helpmea": "Help Me!",
        "heraldofdawna": "Herald of Dawn",
        "heraldofduska": "Herald of Dusk",
        "herdinga": "Herding",
        "heresya": "Heresy",
        "heronscouragea": "Herons's Courage",
        "hexproofa": "Hexproof",
        "hexstormmnpa": "Hexstorm",
        "hiddenhanda": "Hidden Hand",
        "hiddenweapona": "Hidden Weapon",
        "hideandseeka": "Hide and Seek",
        "hightchancellorstaffa": "High Chancellor Staff",
        "hightidea": "High Tide",
        "hitandruna": "Hit and Run",
        "hitandrunma": "Hit and Run",
        "holyaegisa": "Holy Aegis",
        "holybarragea": "Holy Barrage",
        "holyblasta": "Holy Blast",
        "holycleavea": "Holy Cleave",
        "holycrusadera": "Holy Crusader",
        "holyfirea": "Holy Fire",
        "holyhatcherya": "Holy Hatchery",
        "holylancea": "Holy Lance",
        "holylanceeasya": "Holy Lance",
        "holynighta": "Holy Night",
        "holynovaa": "Holy Nova",
        "holynovama": "Holy Nova",
        "holypuddlea": "Holy Puddle",
        "holyripplea": "Holy Ripple",
        "holyrusha": "Holy Rush",
        "holyslasha": "Holy Slash",
        "holyslashma": "Holy Slash",
        "holyslashwa": "Holy Slash",
        "holysmitea": "Holy Smite",
        "holysmitema": "Holy Smite",
        "holysmitemca": "Holy Smite",
        "holysplasha": "Holy Splash",
        "holystorma": "Holy Storm",
        "holystormma": "Holy Storm",
        "holysymbola": "Holy Symbol",
        "holywatera": "Holy Water",
        "honedinstinctmnpa": "Honed Instinct",
        "honorablea": "Honorable",
        "hounda": "Hound",
        "howlhounda": "Howl",
        "howlwolfa": "Howl",
        "huntersmarka": "Hunter's Mark",
        "huntingglintmnpa": "Hunting Glint",
        "hurryupa": "Hurry Up",
        "hurryupma": "Hurry Up",
        "hydrabitea": "Hydra Bite",
        "hydrablooda": "Hydra Blood",
        "hypnotisma": "Hypnotism",
        "hypnotismenchanta": "Hypnotism",
        "hypotermiaa": "Hypothermia",
        "icebarriera": "Ice Barrier",
        "icebarrierma": "Ice Barrier",
        "iceclawsa": "Ice Claws",
        "icecometa": "Ice Comet",
        "icecometma": "Ice Comet",
        "icefalla": "Ice Fall",
        "icefallha": "Ice Fall",
        "icelancea": "Ice Lance",
        "icelancema": "Ice Lance",
        "icepalacea": "Ice Palace",
        "iceprisona": "Ice Prison",
        "iceshota": "Ice Shot",
        "iceshotma": "Ice Shot",
        "iciclea": "Icicle",
        "iciclebarragea": "Icicle Barrage",
        "iciclelaunchera": "Icicle Launcher",
        "iciclelaunchereasya": "Icicle Launcher",
        "icyblowa": "Icy Blow",
        "icyheadbutta": "Icy Headbutt",
        "icypuddlea": "Icy Puddle",
        "icytornadoa": "Icy Tornado",
        "icyveinsa": "Icy Veins",
        "ignitea": "Ignite",
        "imbuedshieldnpa": "Imbued Shield",
        "immolatea": "Immolate",
        "immunityspellmnpa": "Immunity Spell",
        "impalea": "Impale",
        "impalema": "Impale",
        "impalingroota": "Impaling Root",
        "impalingrootma": "Impaling Root",
        "impiousbursta": "Impious Burst",
        "indomitablea": "Indomitable",
        "inevitabledoommnpa": "Inevitable Doom",
        "infernoa": "Inferno",
        "infestationa": "Infestation",
        "infuriatea": "Infuriate",
        "infuriatema": "Infuriate",
        "infusecouragea": "Infuse Courage",
        "inkraina": "Ink Rain",
        "inkshota": "Ink Shot",
        "inkshotka": "Ink Shot",
        "innercombustiona": "Inner Combustion",
        "innerfirea": "Inner Fire",
        "innervatea": "Innervate",
        "insanityresonancea": "Insanity Resonance",
        "insanitysonataa": "Insanity Sonata",
        "instabilitya": "Instability",
        "insulatearmormnpa": "Insulate Armor",
        "intercepta": "Intercept",
        "intimidatea": "Intimidate",
        "intimidatema": "Intimidate",
        "intothevoida": "Into the Void",
        "invigoratingblowa": "Invigorating Blow",
        "invisibilitya": "Invisibility",
        "invisibilityma": "Perfect Invisibility",
        "ironclada": "Ironclad",
        "irritatingbarka": "Irritating Bark",
        "itchyburna": "Itchy Burn",
        "ivorytowera": "Ivory Tower",
        "jinglebella": "Jingle Bell",
        "joya": "Joy",
        "judicationnpa": "Judication",
        "kickdustmnpa": "Kick Dust",
        "killerbitea": "Killer Bite",
        "killerinstincstarta": "Killer Instinct",
        "kindlea": "Kindle",
        "kindlema": "Kindle",
        "kingspresencea": "King's Presence",
        "knifebarragea": "Knife Barrage",
        "knightspridea": "Knight's Pride",
        "landslidea": "Landslide",
        "lanternfestivala": "Lantern Festival",
        "lasha": "Lash",
        "lastdawna": "Last Dawn",
        "lastguardiana": "Last Guardian",
        "lastrequiema": "Last Requiem",
        "lastrewarda": "Last Reward",
        "laststanda": "Last Stand",
        "laststrawmnpa": "Last Straw",
        "lavaburstsa": "Lava Bursts",
        "lavaeruptiona": "Lava Eruption",
        "lavapuddlea": "Lava Puddle",
        "lavaspraya": "Lava Spray",
        "lawofdarknessa": "Law of Darkness",
        "lawoflighta": "Law of Light",
        "layonhandsa": "Lay on Hands",
        "layonpawsstarta": "Lay on Paws",
        "leafclawa": "Leaf Claw",
        "leafclawplusa": "Leaf Claw",
        "leapslama": "Leap Slam",
        "lethalshota": "Lethal Shot",
        "lethargya": "Lethargy",
        "librariana": "Librarian",
        "lichstoucha": "Lich's Touch",
        "lifeblooma": "Lifebloom",
        "lifebloomplusa": "Lifebloom",
        "lifedrainmnpa": "Life Drain",
        "lifesurgenpa": "Life Surge",
        "lifetapa": "Life Tap",
        "lifetotema": "Life Totem",
        "lightbeama": "Light Beam",
        "lightningboltma": "Lightning Bolt",
        "lightningbreatha": "Lightning Breath",
        "lightningroda": "Lightning Rod",
        "livingbomba": "Living Bomb",
        "livingbombplusa": "Living Bomb",
        "livingflamea": "Living Flame",
        "livingflamemnpa": "Living Flame",
        "livingforesta": "Living Forest",
        "lobotomymnpa": "Lobotomy",
        "lonelybloba": "Lonely Blob",
        "longevitypotiona": "Longevity Potion",
        "loseatoothmnpa": "Lose a Tooth",
        "loveenhancera": "Love Enhancer",
        "lowselfesteema": "Low Self-Esteem",
        "lucidoutbursta": "Lucid Outburst",
        "lucidsheara": "Lucid Shear",
        "luminescencea": "Luminescence",
        "luminousbarriera": "Luminous Barrier",
        "luminousbeama": "Luminous Beam",
        "lunargracea": "Lunar Grace",
        "luringritualmnpa": "Luring Ritual",
        "magicdevoura": "Magic Devour",
        "magicmushrooma": "Magic Mushroom",
        "magicrunea": "Magic Rune",
        "magma": "Magma Blob",
        "magmabloba": "Magma Blob",
        "magmaprisona": "Magma Prison",
        "magmaprisonma": "Magma Prison",
        "magmasplasha": "Magma Splash",
        "magmasurgea": "Magma Surge",
        "magnifyinglensa": "Magnifying Lens",
        "maima": "Maim",
        "maintenancea": "Maintenance",
        "maintenanceb": "Maintenance",
        "maledictionstarta": "Malediction",
        "maliciouseyea": "Malicious Eye",
        "maliciousfarewella": "Malicious Farewell",
        "managema": "Mana Gem",
        "manashielda": "Mana Shield",
        "manasurgea": "Mana Surge",
        "maneuvera": "Maneuver",
        "manipulatemnpa": "Manipulate",
        "marktargeta": "Mark Target",
        "markthepreya": "Mark the Prey",
        "martyrdoma": "Martyrdom",
        "masscounterspella": "Mass Counterspell",
        "massdilutea": "Mass Dilute",
        "massdispela": "Mass Dispel",
        "massdispelmnpa": "Mass Dispel",
        "masshysteriaa": "Mass Hysteria",
        "massinvisibilitya": "Mass Invisibility",
        "masterreweavera": "Master Reweaver",
        "masterscommandnpa": "Master's Command",
        "meatbaga": "Meat Bag",
        "meatfeasta": "Meat Feast",
        "meditatea": "Meditate",
        "melancholya": "Melancholy",
        "melodicrhythma": "Melodic Rhythm",
        "meltedplatinga": "Melted Plating",
        "meltingflamea": "Melting Flame",
        "meltingflamema": "Melting Flame",
        "memorythefta": "Memory Theft",
        "menacingroara": "Menacing Roar",
        "mentalshakea": "Mental Shake",
        "mentalshella": "Mental Shell",
        "mercifula": "Merciful",
        "mercilessa": "Merciless",
        "mesmericmiragea": "Mesmeric Mirage",
        "metalpuddlea": "Metal Puddle",
        "metalstompa": "Metal Stomp",
        "metamorphosisa": "Metamorphosis",
        "metamorphosisma": "Metamorphosis",
        "meteoritea": "Meteorite",
        "meteoritecorruptiona": "Meteorite",
        "meteoritema": "Meteorite",
        "meteorshowera": "Meteor Shower",
        "meteorshowerma": "Meteor Shower",
        "mightystompmnpa": "Mighty Stomp",
        "mindblasta": "Mind Blast",
        "mindbolta": "Mind Bolt",
        "mindgamea": "Mind Game",
        "mindhavoca": "Mind Havoc",
        "mindnumbingmnpa": "Mind Numbing",
        "mindpiercermnpa": "Mindpiercer",
        "mindpowera": "Mind Power",
        "mindpoweraresult": "Mind Power Echo",
        "mindpoweraresurged": "Mind Power",
        "mindpoweraresurgedresult": "Mind Power Echo",
        "mindsharda": "Mind Shard",
        "mindshattermnpa": "Mind Shatter",
        "mindsilencea": "Mind Silence",
        "mindsoula": "Mind & Soul",
        "mindspikea": "Mind Spike",
        "mindstorma": "Mind Storm",
        "mindstormaresult": "Mind Storm Echo",
        "mindstormaresurged": "Mind Storm",
        "mindstormaresurgedresult": "Mind Storm Echo",
        "mindtricka": "Mind Trick",
        "mindtwista": "Mind Twist",
        "mindvisionsa": "Mind Visions",
        "mindvisionsma": "Mind Visions",
        "mirrorimagesa": "Mirror Images",
        "miserya": "Misery",
        "missilebarragea": "Missile Barrage",
        "missilebarragema": "Missile Barrage",
        "mistveilmnpa": "Mistveil",
        "mnpa": "Mnpa",
        "molebustera": "Mole Buster",
        "moonbeama": "Moon Beam",
        "mooncatalysta": "Moon Catalyst",
        "moonfirea": "Moonfire",
        "moonfireplusa": "Moonfire",
        "moonguarda": "Moon Guard",
        "moonguardplusa": "Moon Guard",
        "mortalstrikea": "Mortal Strike",
        "multishota": "Multishot",
        "musicsheeta": "Music Sheet",
        "mysticalicea": "Mystical Ice",
        "mysticnighta": "Mystic Night",
        "naturescalla": "Nature's Call",
        "naturescallplusa": "Nature's Call",
        "necropotencea": "Necropotence",
        "necroticbursta": "Necrotic Burst",
        "nephridiumacida": "Nephridium Acid",
        "neurotoxina": "Neurotoxin",
        "neurotoxinma": "Neurotoxin",
        "neverendingstorya": "Neverending Story",
        "newfoundpowermnpa": "Newfound Power",
        "nightmarea": "Nightmare",
        "nightmarecoilsmnpa": "Nightmare Coils",
        "nightmareechoa": "Nightmare Echo",
        "nightmareechotemplatedcarda": "Nightmareechotemplatedcarda",
        "nightmarehidea": "Nightmare Hide",
        "nightmarerequiemmnpa": "Nightmare Requiem",
        "nightmarestorma": "Nightmare Storm",
        "nightmaresweepa": "Nightmare Sweep",
        "nightterrora": "Night Terror",
        "nocturnalassaultmnpa": "Nocturnal Assault",
        "noxiouseruptiona": "Noxious Eruption",
        "noxiousinjectiona": "Noxious Injection",
        "noxiousinjectionplusa": "Noxious Injection",
        "noxiousparasitesa": "Noxious Parasites",
        "numbingstrikea": "Numbing Strike",
        "numbingstrikeb": "Numbing Strike",
        "obfuscatea": "Obfuscate",
        "oblivionpulsemnpa": "Oblivion Pulse",
        "obscurebarriera": "Obscure Barrier",
        "obscurestrikea": "Obscure Strike",
        "obsidianimprintnpa": "Obsidian Imprint",
        "obsidiantowera": "Obsidian Tower",
        "oceanicbarriera": "Oceanic Barrier",
        "oceanicbarrierma": "Oceanic Barrier",
        "odeofwara": "Ode of War",
        "odinswisdoma": "Odin's Wisdom",
        "omenofperila": "Omen of Peril",
        "omnipotencea": "Omnipotence",
        "omnisciencea": "Omniscience",
        "onslaughta": "Onslaught",
        "openwounda": "Open Wound",
        "oppressiona": "Oppression",
        "oppressioneasya": "Oppression",
        "oppressionma": "Oppression",
        "oppressivegripa": "Oppressive Grip",
        "overbearingroara": "Overbearing Roar",
        "overchargea": "Overcharge",
        "overcoata": "Overcoat",
        "overgrowtha": "Overgrowth",
        "overgrowthplusa": "Overgrowth",
        "overheata": "Overheat",
        "overpowera": "Overpower",
        "overwhelma": "Overwhelm",
        "owlblessinga": "Owl Blessing",
        "owlblessingma": "Owl Blessing",
        "owlscreecha": "Owl Screech",
        "oxidanta": "Oxidant",
        "oxya": "Oxy",
        "pacifisma": "Pacifism",
        "packinstinctnpa": "Pack Instinct",
        "packleadera": "Pack Leader",
        "painfulthornsmnpa": "Painful Thorns",
        "painsupresiona": "Pain Suppression",
        "palisadea": "Palisade",
        "panaceaa": "Panacea",
        "panaceamnpa": "Panacea",
        "pandemoniuma": "Pandemonium",
        "pandemoniummnpa": "Pandemonium",
        "panicscreama": "Panic Scream",
        "paralizingvenoma": "Paralyzing Venom",
        "paranoiaa": "Paranoia",
        "parrya": "Parry",
        "parryma": "Parry",
        "patiencea": "Patience",
        "pecka": "Peck",
        "penancea": "Penance",
        "pendulumenchanta": "Pendulum",
        "perfectparrya": "Perfect Parry",
        "perniciousclawa": "Pernicious Claw",
        "perseverancea": "Perseverance",
        "pestilencea": "Pestilence",
        "petcalla": "Pet Call",
        "petcallplusa": "Pet Call",
        "petrifya": "Petrify",
        "phantasmalchargea": "Phantasmal Charge",
        "phantomcannonsa": "Phantom Cannons",
        "phantomechoesa": "Phantom Echoes",
        "phantomechoesma": "Phantom Echoes",
        "phantomslasha": "Phantom Slash",
        "phantomswrathmnpa": "Phantom's Wrath ",
        "phoenixa": "Phoenix",
        "piercinghowla": "Piercing Howl",
        "piercingstrikea": "Piercing Strike",
        "piercingstrikeeasya": "Piercing Strike",
        "piercingstrikefa": "rptd_c_piercingstrike_name",
        "piercingstrikema": "Piercing Strike",
        "pillagea": "Pillage",
        "piratejokea": "Pirate Joke",
        "piratekinga": "Pirate King",
        "plaguerata": "Plague Rat",
        "plagueshota": "Plague Shot",
        "plagueshotma": "Plague Shot",
        "planarguarda": "Planar Guard",
        "planarretreata": "Planar Retreat",
        "planarriftsa": "Planar Rifts",
        "planarriftsza": "Planar Rifts",
        "plasmacannona": "Plasma Cannon",
        "plumbinga": "Plumbing",
        "pointblankblasta": "Point Blank Blast",
        "poisoncatalysta": "Poison Catalyst",
        "poisondarta": "Poison Dart",
        "poisondartma": "Poison Dart",
        "poisoneda": "Poisoned",
        "poisoneddaggersa": "Poisoned Daggers",
        "poisonfieldsa": "Poison Fields",
        "poisonflaska": "Poison Flask",
        "poisonousassaulta": "Poisonous Assault",
        "poisonousbitea": "Poisonous Bite",
        "poisonousblooda": "Poisonous Blood",
        "poisonousbreatha": "Poisonous Breath",
        "poisonousshota": "Poisonous Shot",
        "poisonousshotma": "Poisonous Shot",
        "poisonsplasha": "Poison Splash",
        "poisonspraya": "Poison Spray",
        "pommela": "Pommel",
        "popcornbursta": "Popcorn Burst",
        "pounda": "Pound",
        "powerglovea": "Power Glove",
        "powerslavestarta": "Powerslave",
        "praisethesuna": "Praise the Sun",
        "prayerofhealinga": "Prayer of Healing",
        "prayerofprotectiona": "Prayer of Protection",
        "precautionnpa": "Precaution",
        "precisestrikea": "Precise Strike",
        "predatora": "Predator",
        "predatorsclaimmnpa": "Predator's Claim",
        "prematurehatchinga": "Premature Hatching",
        "prescriptiona": "Prescription",
        "prismaticfielda": "Prismatic Field",
        "prismaticfieldma": "Prismatic Field",
        "profanea": "Profane",
        "profanema": "Profane",
        "prophetstaffa": "Prophet's Staff",
        "protecta": "Protect",
        "protectfromevila": "Protect from Evil",
        "provokea": "Provoke",
        "proximityminesa": "Proximity Mines",
        "psychicdrainmnpa": "Psychic Drain",
        "psychicdrainnpa": "Psychic Drain",
        "psychicscreama": "Psychic Scream",
        "psychicscreampa": "Psychic Scream",
        "psychicscreamsa": "Psychic Scream",
        "pufferfishma": "Pufferfish",
        "pulsingheala": "Pulsing Heal",
        "pulsingvigora": "Pulsing Vigor",
        "pulverizea": "Pulverize",
        "pulverizingpeckmnpa": "Pulverizing Peck",
        "pummela": "Pummel",
        "pummelmnpa": "Pummel",
        "puncha": "Punch",
        "puncturea": "Puncture",
        "puncturema": "Puncture",
        "puncturemnpa": "Puncture",
        "purgetheweaka": "Purge the Weak",
        "purgethewickeda": "Purge the Wicked",
        "purgingflamea": "Purging Flame",
        "purgingraya": "Purging Ray",
        "purgingwindsa": "Purging Winds",
        "purifya": "Purify",
        "purifyingresonancea": "Purifying Resonance",
        "purrificationa": "Purrification",
        "pushforwarda": "Push Forward",
        "putrefactiona": "Putrefaction",
        "pyroblasta": "Pyroblast",
        "pyroblastma": "Pyroblast",
        "quenchthirstmnpa": "Quench Thirst",
        "quickconcoctionstarta": "Quick Concoction",
        "quickshota": "Quick Shot",
        "rabida": "Rabid",
        "rabidbitea": "Rabid Bite",
        "rabidplusa": "Rabid",
        "radiancea": "Radiance",
        "radiantassaulta": "Radiant Assault",
        "radiantbursta": "Radiant Burst",
        "radiantplumagemnpa": "Radiant Plumage",
        "radioactivitya": "Radioactivity",
        "raggeddolla": "Ragged Doll",
        "ragingblowa": "Raging Blow",
        "raina": "Rain",
        "rainma": "Rain",
        "rainofarrowsa": "Rain of Arrows",
        "rainofthornsa": "Rain of Thorns",
        "raisefightera": "Raise Fighter",
        "raisefightersa": "Raise Fighters",
        "raisemagesa": "Raise Mages",
        "raisepriestsa": "Raise Priests",
        "raisewarlocksa": "Raise Warlocks",
        "rampagea": "Rampage",
        "rangerarmora": "Ranger Armor",
        "rapidfirea": "Rapid Fire",
        "rapidfirema": "Rapid Fire",
        "rapidmultiplicationa": "Rapid Multiplication",
        "rapidpunchesmnpa": "Rapid Punches",
        "rapturea": "Rapture",
        "ravenragemnpa": "Ravenrage",
        "ravensmercymnpa": "Raven's Mercy",
        "ravensoathmnpa": "Raven's Oath",
        "ravenspactmnpa": "Raven's Pact",
        "rayoffrosta": "Ray of Frost",
        "rayoffrostma": "Ray of Frost",
        "rayofhopea": "Ray of Hope",
        "razorplumagemnpa": "Razor Plumage",
        "reactivelasera": "Reactive Laser",
        "reactivelaserdta": "rptd_c_reactivelaser_name",
        "reactivelaserdtoa": "rptd_c_reactivelaser_name",
        "reactivelaserma": "Reactive Laser",
        "reapinga": "Reaping",
        "reassemblea": "Reassemble",
        "reassemblema": "Reassemble",
        "recklesschargea": "Reckless Charge",
        "recollectiona": "Recollectiona",
        "reconstructmnpa": "Reconstruct",
        "recurringnightmarea": "Recurring Nightmare",
        "redemptiona": "Redemption",
        "redstorma": "Red Storm",
        "reforgedcorea": "Reforged Core",
        "regalcolda": "Regal Cold",
        "regrowheada": "Regrow Head",
        "regrowtha": "Regrowth",
        "reinforcedsteela": "Reinforced Steel",
        "renda": "Rend",
        "renewa": "Renew",
        "repairarmora": "Repair Armor",
        "repairarmorma": "Repair Armor",
        "repairkita": "Repair Kit",
        "repairkitma": "Repair Kit",
        "repentancea": "Repentance",
        "repetitiontraininga": "Repetition Training",
        "replenishmenta": "Replenishment",
        "requiemofsanitymnpa": "Requiem of Sanity",
        "resonantstrikea": "Resonant Strike",
        "resurrectiona": "Resurrection",
        "revealingflaska": "Revealing Flask",
        "revealingstrikea": "Revealing Strike",
        "revengea": "Revenge",
        "reverberantversea": "Reverberant Verse",
        "ricocheta": "Ricochet",
        "riftaxea": "Rift Axe",
        "riftclawa": "Rift Claw",
        "riftclawza": "Rift Claw",
        "riftforcea": "Rift Force",
        "righteousfirea": "Righteous Fire",
        "rigidstancea": "Rigid Stance",
        "ringsofpowera": "Rings of Power",
        "ripostea": "Riposte",
        "roarofthewildnpa": "Roar of the Wild",
        "rocketbootsa": "Rocket Boots",
        "rosegardena": "Rose Garden",
        "rotorbladesa": "Rotor Blades",
        "royalrama": "Royal Ram",
        "ruggedwrappinga": "Rugged Wrapping",
        "ruinbolta": "Ruin Bolt",
        "ruminantbitea": "Ruminant Bite",
        "runecatalystnpa": "Rune Catalyst",
        "rupturea": "Rupture",
        "rustbarragea": "Rust Barrage",
        "rustvolleya": "Rust Volley",
        "rustvolleyma": "Rust Volley",
        "rustyguarda": "Rusty Guard",
        "rustyjawa": "Rusty Jaw",
        "sacredbeama": "Sacred Beam",
        "sacredblowa": "Sacred Blow",
        "sacredbolta": "Sacred Bolt",
        "sacredboltma": "Sacred Bolt",
        "sacredceremonya": "Sacred Ceremony",
        "sacredceremonyma": "Sacred Ceremony",
        "sacredclawa": "Sacred Claw",
        "sacredearthquakea": "Sacred Earthquake",
        "sacredfeathersa": "Sacred Feathers",
        "sacredfista": "Sacred Fist",
        "sacredgrounda": "Sacred Ground",
        "sacredguarda": "Sacred Guard",
        "sacredlightninga": "Sacred Lightning",
        "sacredlightningma": "Sacred Lightning",
        "sacredrancora": "Sacred Rancor",
        "sacredrunesa": "Sacred Runes",
        "sacredshota": "Sacred Shot",
        "sadtantruma": "Sad Tantrum",
        "safeguarda": "Safeguard",
        "saltwatera": "Salt Water",
        "sanctificationa": "Sanctification",
        "sanctificationma": "Sanctification",
        "sanctuarya": "Sanctuary",
        "sanctuaryma": "Sanctuary",
        "sandstorma": "Sand Storm",
        "sandtornadoa": "Sand Tornado",
        "sanguinelegionmnpa": "Sanguine Legion",
        "sanguinerushmnpa": "Sanguine Rush",
        "sanguinerushnpa": "Sanguine Rush",
        "sanguinewardmnpa": "Sanguine Ward",
        "sarcasticsonneta": "Sarcastic Sonnet",
        "sausagefactorya": "Sausage Factory",
        "saveitforlatera": "Save It For Later",
        "sawbladea": "Saw Blade",
        "sawtoothknifea": "Sawtooth Knife",
        "sawtoothknifema": "Sawtooth Knife",
        "scattershota": "Scattershot",
        "scavengea": "Scavenge",
        "scorchingflamea": "Scorching Flame",
        "scorchingflamema": "Scorching Flame",
        "scorchingraya": "Scorching Ray",
        "scorchingshadowsnpa": "Scorching Shadows",
        "scourgebarriera": "Scourge Barrier",
        "scourgeblasta": "Scourge Blast",
        "screamofresonancea": "Scream of Resonance",
        "scrollofdefensea": "Scroll of Defense",
        "scrollofintellecta": "Scroll of Intellect",
        "scrollofspeeda": "Scroll of Speed",
        "scrollofspeedmnpa": "Scroll of Speed",
        "scrya": "Scry",
        "seacursea": "Sea Curse",
        "searingnovaa": "Searing Nova",
        "searingtoucha": "Searing Touch",
        "seashantya": "Sea Shanty",
        "secondwinda": "Second Wind",
        "seedofmadnessmnpa": "Seed of Madness",
        "selfsuctiona": "Self Suction",
        "sentryalarma": "Sentry Alarm",
        "serratedweaponsa": "Serrated Weapons",
        "serratedweaponsmnpa": "Serrated Weapons",
        "settargeta": "Set Target",
        "setupa": "Setup",
        "severarterya": "Sever Artery",
        "severarteryma": "Sever Artery",
        "severeburna": "Severe Burn",
        "shadowaegismnpa": "Shadow Aegis",
        "shadowawakeninga": "Shadow Awakening",
        "shadowawakeningma": "Shadow Awakening",
        "shadowbarragea": "Shadow Barrage",
        "shadowbindinga": "Shadow Binding",
        "shadowbindingma": "Shadow Binding",
        "shadowbladenpa": "Shadow Blade",
        "shadowbolta": "Shadow Bolt",
        "shadowboltma": "Shadow Bolt",
        "shadowbounda": "Shadowbound",
        "shadowcleavea": "Shadow Cleave",
        "shadowflamea": "Shadow Flame",
        "shadowimbuementa": "Shadow Imbuement",
        "shadowlancea": "Shadow Lance",
        "shadowmenda": "Shadow Mend",
        "shadowmendma": "Shadow Mend",
        "shadownovaa": "Shadow Nova",
        "shadowshearmnpa": "Shadow Shear",
        "shadowslasha": "Shadow Slash",
        "shadowslashma": "Shadow Slash",
        "shadowstepa": "Shadowstep",
        "shadowstepma": "Shadowstep",
        "shadowtalonsmnpa": "Shadow Talons",
        "shadowwolfa": "Shadow Wolf",
        "shakeitoffa": "Shake it off",
        "shakeitoffma": "Shake it off",
        "shamanisma": "Shamanism",
        "shardcannona": "Shardcannona",
        "shardciclea": "Shardcicle",
        "sharingiscaringa": "Sharing Is Caring",
        "sharpena": "Sharpen",
        "sharpenedsainpa": "Sharpened Sai",
        "sharpeningcutsa": "Sharpening Cuts",
        "sharpeningknifea": "Sharpening Knife",
        "sharpenma": "Sharpen",
        "sharpenmwa": "Sharpen",
        "sharpfina": "Sharp Fin",
        "sharpfinb": "Sharp Fin",
        "shattera": "Shatter",
        "shatteringfistsa": "Shattering Fists",
        "shatterma": "Shatter",
        "sheara": "Shear",
        "shieldbasha": "Shield Bash",
        "shieldbashma": "Shield Bash",
        "shieldbreakera": "Shield Breaker",
        "shieldbreakerma": "Shield Breaker",
        "shieldchargea": "Shield Charge",
        "shieldchargema": "Shield Charge",
        "shieldgeneratora": "Shield Generator",
        "shieldjammera": "Shield Jammer",
        "shieldmaxingmnpa": "Shield Maxing",
        "shieldofwardinga": "Shield of Warding",
        "shieldslama": "Shield Slam",
        "shieldslamma": "Shield Slam",
        "shieldslammma": "Shield Slam",
        "shieldsmeltera": "Shield Smelter",
        "shieldstancea": "Shield Stance",
        "shieldthrowa": "Shield Throw",
        "shieldwalla": "Shield Wall",
        "shieldwallma": "Shield Wall",
        "shiftingscrolla": "Shifting Scroll",
        "shiningforcea": "Shining Force",
        "shiva": "Shiv",
        "shocknovaa": "Shock Nova",
        "shocknovama": "Shock Nova",
        "shrapnelshota": "Shrapnel Shot",
        "sickleslasha": "Sickle Slash",
        "sidestepa": "Sidestep",
        "siegebreakera": "Siege Breaker",
        "siegebreakerma": "Siege Breaker",
        "silencingauraa": "Silencing Aura",
        "silentbacklasha": "Silent Backlash",
        "sinisterbeammnpa": "Sinister Beam",
        "siphonlifea": "Siphon Life",
        "siphonlifemnpa": "Siphon Life",
        "skeweringa": "Skewering",
        "skillfula": "Skillful",
        "skullsplittera": "Skullsplitter",
        "slaveratsa": "Slave Rats",
        "slicea": "Slice",
        "sliceanddicea": "Slice and Dice!",
        "slicema": "Slice",
        "slicemb": "Slice",
        "slicemnpa": "Slice",
        "smackdownmnpa": "Smack Down",
        "smellblooda": "Smell Blood",
        "smokebomba": "Smoke Bomb",
        "smokebombma": "Smoke Bomb",
        "snatchingclawa": "Snatching Claw",
        "sneakpeeka": "Sneak Peek",
        "sneakystrikea": "Sneaky Strike",
        "snipea": "Snipe",
        "snipeb": "Snipe",
        "snipershota": "Sniper Shot",
        "snowfalla": "Snowfall",
        "soberupa": "Sober Up!",
        "solarbeama": "Sacred Beam",
        "solarflarea": "Solar Flare",
        "solarrituala": "Sacred Ritual",
        "solarshielda": "Solar Shield",
        "sonara": "Sonar",
        "sonarha": "Sonar",
        "songofceleritya": "Song of Celerity",
        "songofceleritymnpa": "Song of Celerity",
        "songofquicknessa": "Song of Quickness",
        "songofquicknessma": "Song of Quickness",
        "soothingwatersa": "Soothing Waters",
        "soulcreepmnpa": "Soul Creep",
        "souldraina": "Soul Drain",
        "soulharvesta": "Soul Harvest",
        "soullanterna": "Soul Lantern",
        "soulseerscursemnpa": "Soulseer's Curse",
        "soulshroudmnpa": "Soul Shroud",
        "sparkoflifea": "Spark of Life",
        "spectralbarragea": "Spectral Barrage",
        "spectralcolda": "Spectral Cold",
        "spectralmissilesa": "Spectral Missiles",
        "spectralmissilesmnpa": "Spectral Missiles",
        "spectralscalesa": "Spectral Scales",
        "spectralswarmmnpa": "Spectral Swarm",
        "spellechoa": "Spell Echo",
        "spiderhatchingstarta": "Spider Hatching",
        "spikedballa": "Spiked Ball",
        "spikedshielda": "Spiked Shield",
        "spookynighta": "Spooky Night",
        "spreadcorruptiona": "Spread Corruption",
        "sprinta": "Sprint",
        "sprouta": "Sprout",
        "squalla": "Squall",
        "stalkinga": "Stalking",
        "stampedea": "Stampede",
        "standardbearerstarta": "Standard Bearer",
        "starfalla": "Starfall",
        "starfallplusa": "Starfall",
        "staringcontesta": "Staring Contest",
        "starrynighta": "Starry Night",
        "staticchargea": "Static Charge",
        "statustransfera": "Payback",
        "steala": "Steal",
        "steamrollera": "Steamroller",
        "steelforgea": "Steel Forge",
        "steelskina": "Steelskin",
        "stimulatingstinga": "Stimulating Sting",
        "stimulatingstingma": "Stimulating Sting",
        "stingerlaunchera": "Stinger Launcher",
        "stockadea": "Stockade",
        "stockadema": "Stockade",
        "stockademeasya": "Stockade",
        "stompa": "Stomp",
        "stonefista": "Stone Fist",
        "stoneskina": "Stoneskin",
        "stonewalla": "Stone Wall",
        "stonewalleasya": "Stone Wall",
        "storma": "Storm",
        "stormchannelera": "Storm Channeler",
        "stormcorruptiona": "Storm",
        "stormjavelina": "Storm Javelin",
        "stormma": "Storm",
        "stormtridenta": "Storm Trident",
        "stormtridentb": "Storm Trident",
        "stormwarda": "Storm Ward",
        "stormyfeathersa": "Stormy Feathers",
        "strengthenarmormnpa": "Strengthen Armor",
        "stressfulfumesa": "Stressful Fumes",
        "strongholda": "Stronghold",
        "strongmagneta": "Strong Magnet",
        "strongmagnetma": "Strong Magnet",
        "stungrenadea": "Stun Grenade",
        "subjugationa": "Subjugation",
        "submergea": "Submerge",
        "subterfugea": "Subterfuge",
        "subzeroa": "Sub Zero",
        "suctiona": "Suction",
        "sugarrusha": "Sugar Rush",
        "summonimpa": "Summon Imp",
        "summonimpeasya": "Summon Imp",
        "summonimpplusa": "Summon Imp",
        "summonwicka": "Summon Wick",
        "sunbeama": "Sunbeam",
        "sunbeamma": "Sunbeam",
        "sunderarmora": "Sunder Armor",
        "sunderarmorma": "Sunder Armor",
        "sunderwingmnpa": "Sunder Wing",
        "superconductora": "Superconductor",
        "superhumanpunchmnpa": "Superhuman Punch",
        "supportdronea": "Support Drone",
        "surveillancea": "Surveillance",
        "sweepingstrikea": "Sweeping Strike",
        "sweepingstrikema": "Sweeping Strike",
        "sweetmelodya": "Sweet Melody",
        "sweetmelodyma": "Sweet Melody",
        "swellupa": "Swell Up",
        "swinga": "Swing",
        "tabularasaa": "Tabula Rasa",
        "tabularasabasa": "Tabula Rasa",
        "tabularasabasb": "Tabula Rasa",
        "tacticalnukea": "Tactical Nuke",
        "tacticalthinkinga": "Tactical Thinking",
        "tailwinda": "Tailwind",
        "takecovera": "Take Cover",
        "takingaima": "Taking Aim",
        "tantruma": "Tantrum",
        "targetedhungermnpa": "Targeted Hunger",
        "targetfocusmnpa": "Target Focus",
        "targetshootinga": "Target Shooting",
        "targetvitalsmnpa": "Target Vitals",
        "tasteofbloodmnpa": "Taste of Blood",
        "tasteofbloodnpa": "Taste of Blood",
        "tauntingroara": "Taunting Roar",
        "tediouspoema": "Tedious Poem",
        "temporalchainsa": "Temporal Chains",
        "temporalchainsmnpa": "Temporal Chains",
        "terrorizea": "Terrorize",
        "terrorizinghowla": "Terrorizing Howl",
        "teslacoila": "Tesla Coil",
        "thechosenonea": "The Chosen One",
        "theencyclopediaa": "The Encyclopedia",
        "thegrincha": "The Yogrinch",
        "thehunta": "The Hunt",
        "thewolfslayera": "The Wolfslayer",
        "thorneatera": "Thorneater",
        "thorneaterhydraa": "Thorneater",
        "thorneaterwarra": "Thorneater",
        "thornproliferationa": "Thorn Proliferation",
        "thorsmighta": "Thor's Might",
        "thousandneedlesa": "Thousand Needles",
        "threatena": "Threaten",
        "threatenb": "Threaten",
        "threedragonsa": "Three Dragons",
        "threeghosta": "Three Ghost",
        "throwbolasa": "Throw Bolas",
        "throwknifea": "Throw Knife",
        "throwspeara": "Throw Spear",
        "throwwrencha": "Throw Wrench",
        "thunderbolta": "Thunderbolt ",
        "thunderclapa": "Thunderclap",
        "thunderfurya": "Thunderfury",
        "thunderfuryma": "Thunderfury",
        "thunderousclawa": "Thunderous Claw",
        "thunderrunea": "Thunder Rune",
        "thunderslasha": "Thunder Slash",
        "thunderstorma": "Thunderstorm",
        "thunderstormma": "Thunderstorm",
        "timeanomalya": "Time Anomaly",
        "timepiecea": "Timepiece",
        "timona": "Timon",
        "titanfalla": "Titan Fall",
        "tolerancea": "Tolerance",
        "tomahawka": "Tomahawk",
        "tomeofintellecta": "Tome of Intellect",
        "toolboxstarta": "Toolbox",
        "torchinga": "Torching",
        "tormenta": "Torment",
        "tormentofthornsa": "Torment of Thorns",
        "tornadoa": "Tornado",
        "totaleclipsea": "Total Eclipse",
        "toxicpuddlea": "Toxic Puddle",
        "toxicraina": "Toxic Rain",
        "toxicretaliationa": "Toxic Retaliation",
        "toxicstrikea": "Toxic Strike",
        "toxicvolleya": "Toxic Volley",
        "tracea": "Trace",
        "tranquilitya": "Tranquility",
        "tranquilityplusa": "Tranquility",
        "transcendencea": "Transcendence",
        "transcendmnpa": "Transcend",
        "transcribea": "Transcribe",
        "transferpaina": "Transfer Pain",
        "transfusiona": "Transfusion",
        "transmisiona": "Transmission",
        "traumaticvisiona": "Traumatic Vision",
        "traumaticvisionaresult": "Traumatic Vision Echo",
        "traumaticvisionaresurged": "Traumatic Vision",
        "traumaticvisionaresurgedresult": "Traumatic Vision Echo",
        "trebucheta": "Trebuchet",
        "tremora": "Tremor",
        "tremorsa": "Tremors",
        "trickortreata": "Trick or Treat",
        "trustwhortya": "Trustworthy",
        "tuneupa": "Tune Up",
        "tuskbarragea": "Tusk Barrage",
        "tuskbarrageplusa": "Tusk Barrage",
        "tuskchargea": "Tusk Charge",
        "tuskchargeplusa": "Tusk Charge",
        "twilightmoonstaffa": "Twilight Moon Staff",
        "twilightslaughtera": "Twilight Slaughter",
        "twilightswampa": "Twilight Swamp",
        "twinscrollsstarta": "Twin Scrolls",
        "twistedmindfulnessa": "Twisted Mindfulness",
        "typhoona": "Typhoon",
        "typhoonma": "Typhoon",
        "ultraregenerationa": "Ultra Regeneration",
        "umbraldescentmnpa": "Umbral Descent",
        "undyingembracemnpa": "Undying Embrace",
        "undyingwilla": "Undying Will",
        "unforgivingnaturea": "Unforgiving Nature",
        "ungodlystrengtha": "Ungodly Strength",
        "unholystorma": "Unholy Storm",
        "unholystormma": "Unholy Storm",
        "unleasheda": "Unleashed",
        "unleashedma": "Unleashed",
        "unstablecorea": "Unstable Core",
        "unstablepowera": "Unstable Power",
        "untrustwhortya": "Untrustworthy",
        "unwaveringa": "Unwavering",
        "unwaveringfaitha": "Unwavering Faith",
        "uproota": "Uproot",
        "upwinda": "Upwind",
        "vaccinea": "Vaccine",
        "valiantdefendera": "Valiant Defender",
        "vampiricfrenzynpa": "Vampiric Frenzy",
        "vampirictoucha": "Vampiric Touch",
        "vampirictutora": "Vampiric Tutor",
        "vanisha": "Vanish",
        "vanishinglighta": "Vanishing Light",
        "vanishinglightaresult": "Vanishing Light Echo",
        "vanishinglightaresurged": "Vanishing Light",
        "vanishinglightaresurgedresult": "Vanishing Light Echo",
        "vanishmnpa": "Vanish",
        "veloguardmnpa": "Veloguard",
        "vengeancestarta": "Vengeance",
        "vengefulscreechmnpa": "Vengeful Screech",
        "venomflaska": "Venom Flask",
        "vexingcrescendoa": "Vexing Crescendo",
        "viciousbitea": "Vicious Bite",
        "vigilancea": "Vigilance",
        "vigorousa": "Vigorous",
        "vigorousfuryma": "Vigorous Fury",
        "vigorousfurystarta": "Vigorous Fury",
        "vilegasa": "Vile Gas",
        "vilegasha": "Vile Gash",
        "vilegashplusa": "Vile Gash",
        "vilelancea": "Vile Lance",
        "violentbursta": "Violent Burst",
        "viperstrikea": "Viper Strike",
        "virulentreactiona": "Virulent Reaction",
        "viscousshielda": "Viscous Shield",
        "vitalitydraina": "Vitality Drain",
        "vitalizea": "Vitalize",
        "vitalizema": "Vitalize",
        "vitalizingserenadea": "Vitalizing Serenade",
        "vitalizingserenadema": "Vitalizing Serenade",
        "voidcrusha": "Void Crush",
        "voidgazemnpa": "Void Gaze",
        "voidmemorya": "Void Memory",
        "volatilecorea": "Volatile Core",
        "volleya": "Volley",
        "warcrya": "Warcry",
        "warcrycroca": "Warcry",
        "warpainta": "Warpaint",
        "warriormemorya": "Warrior Memory",
        "warsealnpa": "Warseal",
        "waterguna": "Water Gun",
        "wateringa": "Watering",
        "waterjeta": "Water Jet",
        "waterpuddlea": "Water Puddle",
        "watersrpaya": "Water Spray",
        "watersrpayb": "Water Spray",
        "weakeninggazea": "Weakening Gaze",
        "weakeninggazeka": "Weakening Gaze",
        "weaponcachea": "Weapon Cache",
        "weba": "Web",
        "webweavera": "Webweaver",
        "wellfeda": "Well Fed",
        "whacka": "Whack",
        "whirlwinda": "Whirlwind",
        "whirlwindma": "Whirlwind",
        "whisperingliesa": "Whispering Lies",
        "whiteflamea": "White Flame",
        "whiteflamesa": "White Flames",
        "wickedcraftsmana": "Wicked Craftsman",
        "wildbitea": "Wild Bite",
        "wildchargea": "Wild Charge",
        "wildclawa": "Wild Claw",
        "wildhunta": "Wild Hunt",
        "wildhuntmnpa": "Wild Hunt",
        "wildroara": "Wild Roar",
        "wildrootsa": "Wild Roots",
        "windblessinga": "Wind Blessing",
        "windsofamnesiaa": "Winds of Amnesia",
        "windsofremovalmnpa": "Winds of Removal",
        "wingedhelmeta": "Winged Helmet",
        "wingsofheavenstarta": "Wings Of Heaven",
        "winteriscominga": "Winter Is Coming",
        "winteriscomingma": "Winter Is Coming",
        "winterorba": "Winter Orb",
        "winterorbma": "Winter Orb",
        "wintersnighttalea": "Winter's Night Tale",
        "witchscursemnpa": "Witch's Curse",
        "withera": "Wither",
        "witheredprotectiona": "Withered Protection",
        "witheredprotectionaresult": "Withered Protection Echo",
        "witheredprotectionaresurged": "Withered Protection",
        "witheredprotectionaresurgedresult": "Withered Protection Echo",
        "wolfguarda": "Wolf Guard",
        "wolfguardmnpa": "Wolf Guard",
        "woodencrosiera": "Wooden Crosier",
        "woollyshella": "Woolly Shell",
        "woollyshellplusa": "Woolly Shell",
        "worldinflamesa": "World in Flames",
        "wraithcopya": "Wraith Copy",
        "wraithcopyplus": "Wraithcopyplus",
        "wraithsteala": "Wraith Steal",
        "wreckingballa": "Wrecking Ball",
        "wrencha": "Wrench",
        "wristcuttera": "Wristcutter",
        "yangmantraa": "Yang Mantra",
        "yangrituala": "Yang Ritual",
        "yinmantraa": "Yin Mantra",
        "yinrituala": "Yin Ritual",
        "yinyangbolta": "Yin Yang Bolt",
        "zapa": "Zap",
        "zealbarriera": "Zeal Barrier",
        "zealousprayera": "Zealous Prayer",
    },
    "B": {
        "absorptionb": "Absorption",
        "abstractionb": "Abstraction",
        "abyssaldivemnpb": "Abyssaldivemnpb",
        "abyssalrevengeb": "Abyssal Revenge",
        "abyssalsonatab": "Abyssal Sonata",
        "abyssalwrathb": "Abyssal Wrath",
        "accelerateb": "Accelerate",
        "acidbreathb": "Acid Breath",
        "acidspitb": "Acid Spit",
        "acrobaticstrikeb": "Acrobatic Strike",
        "acrobaticstrikemb": "Acrobatic Strike",
        "activecleansingmnpb": "Activecleansingmnpb",
        "adrenalineb": "Adrenaline",
        "aftershockb": "Aftershock",
        "aggravatemnpb": "Aggravatemnpb",
        "aimedshotb": "Aimed Shot",
        "aimedshotmb": "Aimed Shot",
        "allinb": "All In",
        "ambidextrousb": "Ambidextrous",
        "ambushb": "Ambush",
        "ambushmnpb": "Ambushmnpb",
        "ammunitionsb": "Ammunition",
        "amnesiab": "Amnesia",
        "amplifyb": "Amplify",
        "amplifyingfieldb": "Amplifying Field",
        "amplifymnpb": "Amplifymnpb",
        "amplifyv2mnpb": "Amplifyv2mnpb",
        "anathemab": "Anathema",
        "ancientshellb": "Ancient Shell",
        "anemicchillnpb": "Anemic Chill",
        "angerb": "Anger",
        "anklebiteb": "Ankle Bite",
        "annoyingwhistleb": "Annoying Whistle",
        "annoyingwhistlemb": "Annoying Whistle",
        "annoyingwhistlepb": "Annoying Whistle",
        "anthemofhopeb": "Anthem of Hope",
        "antimagicfieldb": "Antimagic Field",
        "antiscorbuticb": "Antiscorbutic",
        "apotheosisb": "Apotheosis",
        "arcaneconduitb": "Arcane Conduit",
        "arcaneconduitmnpb": "Arcaneconduitmnpb",
        "arcanedrainnpb": "Arcane Drain",
        "arcanerefluxb": "Arcane Reflux",
        "architectssoulb": "Architect's Soul",
        "ardentchampionb": "Ardent Champion",
        "ardentguardb": "Ardent Guard",
        "arenachampionb": "Arena Champion",
        "armageddonb": "Armageddon",
        "armoredsteelb": "Armored Steel",
        "arsenalb": "Arsenal",
        "ashb": "Ash",
        "ashenmadnessmnpb": "Ashenmadnessmnpb",
        "ashestoembersmnpb": "Ashestoembersmnpb",
        "ashstormb": "Ash Storm",
        "ashstormcorruptionb": "Ash Storm",
        "ashstormplusb": "Ash Storm",
        "ashyskyb": "Ashy Sky",
        "astralhowlob": "Astral Howl",
        "astralwolfob": "Astral Wolf",
        "atonementstartb": "Atonement",
        "awfultantrumb": "Awful Tantrum",
        "awfultantrumplusb": "Awful Tantrum",
        "backboneb": "Backbone",
        "backlashb": "Backlash",
        "backstabb": "Backstab",
        "backstabmb": "Backstab",
        "badauguryb": "Bad Augury",
        "bakeb": "Bake",
        "balladofconquestb": "Ballad of Conquest",
        "balladofevasionb": "Ballad of Evasion",
        "balllightningb": "Ball Lightning",
        "bandaidb": "Band-Aid",
        "bandaidmb": "Band-Aid",
        "baneb": "Bane",
        "banishstartb": "Banish",
        "baptismb": "Baptism",
        "baptismmb": "Baptism",
        "barbedfeathersmnpb": "Barbedfeathersmnpb",
        "barbedwireb": "Barbed Wire",
        "barkskinb": "Barkskin",
        "barkskinplusb": "Barkskin",
        "barrageb": "Barrage",
        "barricadeb": "Barricade",
        "barricademb": "Barricade",
        "barrierb": "Barrier",
        "barriermb": "Barrier",
        "basthetsgraceb": "Basthet's Grace",
        "bastionflownpb": "Bastion Flow",
        "batbitemnpb": "Batbitemnpb",
        "batblightmnpb": "Batblightmnpb",
        "batburnmnpb": "Batburnmnpb",
        "battle-scarredhide": "Battle-Scarred Hide",
        "battlehymn": "Battle Hymn",
        "battleplanb": "Battle Plan",
        "battleshoutb": "Battle Shout",
        "beasttamernpb": "Beast Tamer",
        "benedictionb": "Benediction",
        "benedictionmnpb": "Benedictionmnpb",
        "bewilderb": "Bewilder",
        "bigblastb": "Big Blast",
        "bigsnowballb": "Big Snowball",
        "bindinghealb": "Binding Heal",
        "birdofpreyb": "Bird of Prey",
        "biteb": "Bite",
        "blackdeathstartb": "Black Death",
        "blackholeb": "Black Hole",
        "blackkarmab": "Black Karma",
        "blackseab": "Black Sea",
        "blacktalonsb": "Black Talons",
        "bladedanceb": "Blade Dance",
        "bladedancemnpb": "Bladedancemnpb",
        "bladeflurryb": "Blade Flurry",
        "bladeflurrymnpb": "Bladeflurrymnpb",
        "bladeflurryv2mnpb": "Bladeflurryv2mnpb",
        "bladerushb": "Blade Rush",
        "bladestormb": "Blade Storm",
        "blasphemyb": "Blasphemy",
        "blazingnovab": "Blazing Nova",
        "blazingshriekmnpb": "Blazingshriekmnpb",
        "blazingslashb": "Blazing Slash",
        "blazingstrikeb": "Blazing Strike",
        "bleedingblightnpb": "Bleeding Blight",
        "bleedoutb": "Bleed Out",
        "blizzardb": "Blizzard",
        "blizzardmb": "Blizzard",
        "blizzardmmb": "Blizzard",
        "bloodalchemynpb": "Blood Alchemy",
        "bloodamuletb": "Blood Amulet",
        "bloodbargainnpb": "Blood Bargain",
        "bloodbathb": "Bloodbath",
        "bloodfeastmnpb": "Bloodfeastmnpb",
        "bloodfeedingb": "Blood Feeding",
        "bloodforbloodb": "Blood For Blood",
        "bloodforbloodmb": "Blood For Blood",
        "bloodforbloodtb": "Blood for Blood",
        "bloodinfectionb": "Blood Infection",
        "bloodlustunleashedmnpb": "Bloodlustunleashedmnpb",
        "bloodpuddleb": "Blood Puddle",
        "bloodrageb": "Bloodrage",
        "bloodrainb": "Blood Rain",
        "bloodrainmb": "Blood Rain",
        "bloodsausageb": "Blood Sausage",
        "bloodsuckerb": "Bloodsucker",
        "bloodthirstymnpb": "Bloodthirstymnpb",
        "bloodthirstynpb": "Bloodthirsty",
        "bloodtornadomnpb": "Bloodtornadomnpb",
        "bloodycleaveb": "Bloody Cleave",
        "bloodyfeathersb": "Blood Feathers",
        "bloodyretaliationb": "Bloody Retaliation",
        "blossomb": "Blossom",
        "blowupb": "Blow Up!",
        "bludgeonb": "Bludgeon",
        "bludgeonmb": "Bludgeon",
        "blueflameb": "Blue Flame",
        "bluffb": "Bluff",
        "blurb": "Blur",
        "blurmb": "Blur",
        "bombardb": "Bombard",
        "bombb": "Bomb",
        "bomblotteryb": "Bomb Lottery",
        "bombmb": "Bomb",
        "boneclawsb": "Bone Claws",
        "boneguardb": "Bone Guard",
        "bookofnightmaresb": "Book of Nightmares",
        "bookwormb": "Bookworm",
        "boulderthrowb": "Boulder Throw",
        "bouncingshieldb": "Bouncing Shield",
        "bouncyembersb": "Bouncy Embers",
        "bowlingb": "Bowling",
        "brainfreezeb": "Brain Freeze",
        "brandb": "Brand",
        "brandplusb": "Brand",
        "bristlyfurb": "Bristly Fur",
        "brokenboneb": "Broken Bone",
        "broodmotherb": "Broodmother",
        "broodmotherplusb": "Broodmother",
        "broodymoodymnpb": "Broodymoodymnpb",
        "bulkhealb": "Bulk Heal",
        "bulwarkb": "Bulwark",
        "bunnyhoppingb": "Bunny Hopping",
        "bunnyhoppingmb": "Bunny Hopping",
        "burningbloodb": "Burning Blood",
        "burningcoreb": "Burning Core",
        "burningcoremb": "Burning Core",
        "burningjavelinb": "Burning Javelin",
        "burningjavelineb": "Burning Javelin",
        "burningshotb": "Burning Shot",
        "burningweaponsb": "Burning Weapons",
        "burrowb": "Burrow",
        "butcheringb": "Butchering",
        "calldroneb": "Call Drone",
        "callmechanicb": "Call Mechanic",
        "callofthewildnpb": "Call of the Wild",
        "caltropsb": "Caltrops",
        "camouflageb": "Camouflage",
        "camouflagemb": "Camouflage",
        "cannonshotb": "Cannon Shot",
        "cannonshotmb": "Cannon Shot",
        "cannonshottb": "Cannon Shot",
        "captainshowlmnpb": "Captainshowlmnpb",
        "captainshowlstartb": "Captain's Howl",
        "captainspetb": "Captain's pet",
        "captainspresenceb": "Captain's Presence",
        "captainspresenceblackb": "Captain's Presence",
        "captainspresenceredb": "Captain's Presence",
        "captainspresencewhiteb": "Captain's Presence",
        "captivatingvoiceb": "Captivating Voice",
        "carnageb": "Carnage",
        "carnagemnpb": "Carnagemnpb",
        "carrioneaterb": "Carrioneater",
        "castlingb": "Castling",
        "cataclysmnpb": "Cataclysm",
        "catapultb": "Catapult",
        "catharsisb": "Catharsis",
        "causticbeamb": "Caustic Beam",
        "cauterizeb": "Cauterize",
        "celestialbrillanceb": "Celestial Brilliance",
        "celestialbrillancemb": "Celestial Brilliance",
        "celestialclawsmnpb": "Celestialclawsmnpb",
        "celestialtollb": "Celestial Toll",
        "celestialwrathb": "Celestial Wrath",
        "chainhealb": "Chain Heal",
        "chainhealmb": "Chain Heal",
        "chainlightningb": "Chain Lightning",
        "chainlightningmb": "Chain Lightning",
        "challengingshoutb": "Challenging Shout",
        "challengingshoutmnpb": "Challengingshoutmnpb",
        "changecourseb": "Change Course",
        "changeweaponb": "Change Weapon",
        "chantofaccuracyb": "Chant of Accuracy",
        "chantofinitiativeb": "Chant of Initiative",
        "chantofrenewalmnpb": "Chantofrenewalmnpb",
        "chaosmnpb": "Chaosmnpb",
        "chaospuddleb": "Chaos Puddle",
        "chaoticwindb": "Chaotic Wind",
        "chargeb": "Charge",
        "chargebatteryb": "Charge Battery",
        "chargedclawsb": "Charged Claws",
        "chargedelixirmnpb": "Chargedelixirmnpb",
        "chargedlungeb": "Charged Lunge",
        "charmattackmnpb": "Charmattackmnpb",
        "charmedmnpb": "Charmedmnpb",
        "chemicalxmnpb": "Chemicalxmnpb",
        "cherryblossomstorm": "Cherry Blossom Storm",
        "childofthestormb": "Child of the Storm",
        "chillinggazeb": "Chilling Gaze",
        "chompchompmnpb": "Chompchompmnpb",
        "christmastreeb": "Christmas Tree",
        "circleofhealingb": "Circle of Healing",
        "circuitoverloadb": "Circuit Overload",
        "citadelb": "Citadel",
        "clairvoyanceb": "Clairvoyance",
        "clarityb": "Clarity",
        "classicaimedshotb": "Aimed Shot",
        "classiccaptainshowlstartb": "Captain's Howl",
        "classicdefendb": "Defend",
        "classicexperttrackerstartb": "Expert Tracker",
        "classicfollowupb": "Follow-up",
        "classicinterceptb": "Intercept",
        "classicmaneuverb": "Maneuver",
        "classicprecisestrikeb": "Precise Strike",
        "classicrangerarmorb": "Ranger Armor",
        "classicrendb": "Rend",
        "classicriposteb": "Riposte",
        "classicruptureb": "Rupture",
        "classicserratedweaponsb": "Serrated Weapons",
        "classicthunderclapb": "Thunderclap",
        "classicvaliantdefenderb": "Valiant Defender",
        "classicwildhuntb": "Wild Hunt",
        "classicwolfguardb": "Wolf Guard",
        "cleansingprayerb": "Cleansing Prayer",
        "clearinstructionsb": "Clear Instructions",
        "cleaveb": "Cleave",
        "cleverb": "Clever",
        "cloakoffeathersmnpb": "Cloakoffeathersmnpb",
        "clobberb": "Clobber",
        "coatofarmsb": "Coat of Arms",
        "cocoonb": "Cocoon",
        "cocoonpetb": "Cocoon",
        "coldbreathb": "Cold Breath",
        "coldburstb": "Cold Burst",
        "coldfeetb": "Cold Feet",
        "coldfrontb": "Cold Front",
        "coldhandsb": "Cold Hands",
        "coldlaserb": "Cold Laser",
        "coldnovab": "Cold Nova",
        "coldsnapb": "Cold Snap",
        "coldsparkstartb": "Cold Spark",
        "coldweaponsb": "Cold Weapons",
        "collectwasteb": "Collect Waste",
        "colorfulpuddleb": "Colorful Puddle",
        "colossalblowb": "Colossal Blow",
        "combatbandagesb": "Combat Bandages",
        "combustionb": "Combustion",
        "combustionmnpb": "Combustionmnpb",
        "commandandconquerb": "Command and Conquer",
        "compassionb": "Compassion",
        "compromisemnpb": "Compromisemnpb",
        "condemnationb": "Condemnation",
        "condemnationmb": "Condemnation",
        "consecratedb": "Consecrated",
        "consecrationb": "Consecration",
        "consecrationespb": "Consecration",
        "consumeb": "Consume",
        "contaminateb": "Contaminate",
        "convictionnpb": "Conviction",
        "coralsmashb": "Coral Smash",
        "cornstormburstb": "Cornstorm Burst",
        "corrosivetouchb": "Corrosive Touch",
        "corruptedbladeb": "Corrupted Blade",
        "corruptedknifeb": "Corrupted Knife",
        "corruptedplateb": "Corrupted Plate",
        "corruptharpoonb": "Corrupt Harpoons",
        "corruptharpoonmb": "Corrupt Harpoons",
        "corruptingparasitemnpb": "Corruptingparasitemnpb",
        "corruptionb": "Corruption",
        "counterspellb": "Counterspell",
        "crabbaitb": "Crab Bait",
        "cracklingcallnpb": "Crackling Call",
        "crashlightningb": "Crash Lightning",
        "crashlightningmb": "Crash Lightning",
        "crazylookb": "Crazy Look",
        "creepynoiseb": "Creepy Noise",
        "crescentlightb": "Crescent Light",
        "crosshairb": "Crosshair",
        "crosshairmb": "Crosshair",
        "crucifixionb": "Crucifixion",
        "crushingdarknessb": "Crushing Darkness",
        "crystallizationb": "Crystallization",
        "curativetherapyb": "Curative Therapy",
        "cursedbandagesb": "Cursed Bandages",
        "cursedlickb": "Cursed Lick",
        "cursedmirrorb": "Cursed Mirror",
        "cursedwaterb": "Cursed Water",
        "cursemancyb": "Cursemancy",
        "cursenomiconb": "Cursenomicon",
        "curseofagonyb": "Curse of Agony",
        "curseofbloodnpb": "Curse of Blood",
        "curseofdecayb": "Curse of Decay",
        "curseofelementsb": "Curse of Elements",
        "curseofelementsmb": "Curse of Elements",
        "curseofexhaustionb": "Curse of Exhaustion",
        "curseoffragilityb": "Curse of Fragility",
        "curseoffragilitymb": "Curse of Fragility",
        "curseofmadnessb": "Curse of Madness",
        "curseofshadowsb": "Curse of Shadows",
        "curseofshadowsmb": "Curse of Shadows",
        "curseoftormentb": "Curse of Torment",
        "curseofvulnerabilityb": "Curse of Vulnerability",
        "curseofweaknessb": "Curse of Weakness",
        "custodianb": "Custodian",
        "cycloneslashb": "Cyclone Slash",
        "dampenmagicb": "Dampen Magic",
        "dampingfieldb": "Damping Field",
        "dangerousleapmnpb": "Dangerousleapmnpb",
        "darkblightb": "Dark Blight",
        "darkblowb": "Dark Blow",
        "darkconcoctionb": "Dark Concoction",
        "darkconstraintb": "Dark Constraint",
        "darkcremationb": "Dark Cremation",
        "darkfutureb": "Dark Future",
        "darkgagb": "Dark Gag",
        "darkguardb": "Dark Guard",
        "darklightningb": "Dark Lightning",
        "darkmiasmab": "Dark Miasma",
        "darknessfallsb": "Darkness Falls",
        "darknessfallsmb": "Darkness Falls",
        "darkomenb": "Dark Omen",
        "darkoutbreakb": "Dark Outbreak",
        "darkoutbreakmb": "Dark Outbreak",
        "darkoutburstb": "Dark Outburst",
        "darkpactb": "Dark Pact",
        "darkpuddleb": "Dark Puddle",
        "darkrancorb": "Dark Rancor",
        "darkritualb": "Dark Ritual",
        "darkshotb": "Dark Shot",
        "darksplashb": "Dark Splash",
        "darksuccornpb": "Dark Succor",
        "darktideb": "Dark Tide",
        "darktorturemnpb": "Darktorturemnpb",
        "dartbarrageb": "Dart Barrage",
        "dashb": "Dash",
        "dashmnpb": "Dashmnpb",
        "dauntlessb": "Dauntless",
        "dawnlightb": "Dawnlight",
        "dawnlightmb": "Dawnlight",
        "dawnpunishmentb": "Dawn Punishment",
        "deadlychimeb": "Deadly Chime",
        "deadlystrikesb": "Deadly Strikes",
        "deathcoilb": "Death Coil",
        "deathduelb": "Death Duel",
        "deathgripb": "Death Grip",
        "deathscaressnpb": "Death's Caress",
        "deathsdoorb": "Death's Door",
        "deathsembraceb": "Death's Embrace",
        "deathsreachb": "Death's Reach",
        "deathstollb": "Death's Toll",
        "deathstolleasyb": "Death's Toll",
        "deathstollmb": "Death's Toll",
        "debilitateb": "Debilitate",
        "deepcutb": "Deep Cut",
        "deepdarknessb": "Deep Darkness",
        "deepdarknessmb": "Deep Darkness",
        "deeppuffb": "Deep Puff",
        "defenceresonanceb": "Defense Resonance",
        "defendb": "Defend",
        "defensiveauranpb": "Defensive Aura",
        "defensivestrategyb": "Defensive Strategy",
        "defiledlegacyb": "Defiled Legacy",
        "defilementmnpb": "Defilementmnpb",
        "deflectb": "Deflect",
        "defrostarcherb": "Defrost Archer",
        "defrostswordmanb": "Defrost Swordman",
        "dejavub": "Deja Vu",
        "delayresponseb": "Delay Response",
        "demandingcautionmnpb": "Demandingcautionmnpb",
        "demandobedienceb": "Demand Obedience",
        "dementiab": "Dementia",
        "dementiamb": "Dementia",
        "demolishingblowb": "Demolishing Blow",
        "demonicflameb": "Demonic Flame",
        "demonictutorb": "Demonic Tutor",
        "demoralizingshoutb": "Demoralizing Shout",
        "desecrationb": "Desecration",
        "desertwhirlwindb": "Desert Whirlwind",
        "despairb": "Despair",
        "desperateplayerb": "Desperate Prayer",
        "desperateprayermnpb": "Desperateprayermnpb",
        "detectionb": "Detection",
        "deterrentshotb": "Deterrent Shot",
        "detoxifyb": "Detoxify",
        "devastateb": "Devastate",
        "devastatemb": "Devastate",
        "devastatemmb": "Devastate",
        "deviantzealotryb": "Deviant Zealotry",
        "diluteb": "Dilute",
        "dimensionalcleaveb": "Dimensional Cleave",
        "dimensionalshiftb": "Dimensional Shift",
        "dinnerisreadyb": "Dinner is Ready!",
        "dinnerisreadyplusb": "Dinner is Ready!",
        "dischargeb": "Discharge",
        "disengageb": "Disengage",
        "disintegrateb": "Disintegrate",
        "disintegratemb": "Disintegrate",
        "dislocatedjawb": "Dislocated Jaw",
        "dispelmagicb": "Dispel Magic",
        "disruptiverayb": "Disruptive Ray",
        "divinechimeb": "Divine Chime",
        "divineexecutionmnpb": "Divineexecutionmnpb",
        "divinegracestartb": "Divine Grace",
        "divineguidanceb": "Divine Guidance",
        "divineinsightb": "Divine Insight",
        "divineireb": "Divine Ire",
        "divinejusticeb": "Divine Justice",
        "divineordealb": "Divine Ordeal",
        "divinepowerb": "Divine Power",
        "divinepowermnpb": "Divinepowermnpb",
        "divineprotectionb": "Divine Protection",
        "divinepunishmentb": "Divine Punishment",
        "divineretributionb": "Divine Retribution",
        "divineretributionmb": "Divine Retribution",
        "divineshieldb": "Divine Shield",
        "divinesmiteb": "Divine Smite",
        "divinestrikeb": "Divine Strike",
        "doityourselfb": "Do it yourself!",
        "doomsdayb": "Doomsday",
        "doublebubbleb": "Double Bubble",
        "doublechopb": "Double Chop",
        "doubleshotb": "Double Shot",
        "doubleslashb": "Double Slash",
        "doubleslashmb": "Double Slash",
        "doublestrikeb": "Double Strike",
        "doubletroubleb": "Double Trouble",
        "downpourb": "Downpour",
        "dragonbiteb": "Dragon Bite",
        "dragonroarb": "Dragon Roar",
        "dragonscalesb": "Dragon Scales",
        "drainingdespairb": "Draining Despair",
        "drainlifeb": "Drain Life",
        "drainlifemnpb": "Drainlifemnpb",
        "dreadfulwaveb": "Dreadful Wave",
        "dreadslashb": "Dread Slash",
        "dreambiteb": "Dream Bite",
        "dreamcutb": "Dreamcut",
        "dreamharmonyb": "Dream Harmony",
        "dreamtuskbarrageb": "Dream-Tusk Barrage",
        "drillb": "Drill",
        "drinkupb": "Drink Up!",
        "drownedb": "Drowned",
        "drunkb": "Drunk",
        "dualstrikeb": "Dual Strike",
        "dualstrikemb": "Dual Strike",
        "dualwieldb": "Dual Wield",
        "ducttapeb": "Duct Tape",
        "dungtossb": "Dung Toss",
        "duskforgedarmorb": "Duskforged Armor",
        "duskpunishmentb": "Dusk Punishment",
        "dwarffortressb": "Dwarf Fortress",
        "dwarvenwarcryb": "Dwarven Warcry",
        "dwarvenwarcrybossb": "Dwarven Warcry",
        "earshredderb": "Ear Shredder",
        "earthguardb": "Earth Guard",
        "earthquakeb": "Earthquake",
        "earthwaveb": "Earthwave",
        "echoedhuntstartb": "Echoed Hunt",
        "echoesofmadnessmnpb": "Echoesofmadnessmnpb",
        "echoesofpowerb": "Echoes of Power",
        "echoingtantrumb": "Echoing Tantrum",
        "eclipseritualmnpb": "Eclipseritualmnpb",
        "eclipsingwingsmnpb": "Eclipsingwingsmnpb",
        "eggshellb": "Eggshell",
        "eldritchdischargestartb": "Eldritch Discharge",
        "eldritchrestartb": "Eldritch Restart",
        "electricdischargeb": "Electric Discharge",
        "electricdischargemnpb": "Electricdischargemnpb",
        "electricitymanualb": "Electricity Manual",
        "electricnovab": "Electric Nova",
        "electricpuddleb": "Electric Puddle",
        "electricpulseb": "Electric Pulse",
        "electricweaponsb": "Electric Weapons",
        "electrifiedb": "Electrified",
        "electrocuteb": "Electrocute",
        "electrocutionb": "Electrocution",
        "electroshockb": "Electroshock",
        "elementalboltb": "Elemental Bolt",
        "elementalboltmnpb": "Elementalboltmnpb",
        "elementalnovab": "Elemental Wave",
        "elementalproliferationb": "Elemental Proliferation",
        "elementalwardb": "Elemental Ward",
        "elementalwardmnpb": "Elementalwardmnpb",
        "elvenagilityb": "Elven Agility",
        "emberstormb": "Emberstorm",
        "emberstormspecialb": "Emberstorm",
        "empowerb": "Empower",
        "enchantweaponsb": "Enchant Weapons",
        "encoreb": "Encore",
        "endlessabyssb": "Endless Abyss",
        "endurepainb": "Endure Pain",
        "energizingserenadeb": "Energizing Serenade",
        "energylaserb": "Energy Laser",
        "enervateb": "Enervate",
        "enervatemnpb": "Enervatemnpb",
        "enfeebleb": "Enfeeble",
        "enhancementinjectionmnpb": "Enhancementinjectionmnpb",
        "enlightenedb": "Enlightened",
        "enrageb": "Enrage",
        "entanglingrootsb": "Entangling Roots",
        "entombb": "Entomb",
        "entrenchb": "Entrench",
        "entrenchmb": "Entrench",
        "equivalentexchangeb": "Equivalent Exchange",
        "essencedrainb": "Essence Drain",
        "eternallullabyb": "Eternal Lullaby",
        "eternalrecallb": "Eternal Recall",
        "eternalvigormnpb": "Eternalvigormnpb",
        "etherealb": "Ethereal",
        "etherealcloakmnpb": "Etherealcloakmnpb",
        "etherealknivesb": "Ethereal Knives",
        "etherealweaponsb": "Ethereal Weapons",
        "evanescenceb": "Evanescence",
        "evaporateb": "Evaporate",
        "evasivemaneuverb": "Evasive Maneuver",
        "eviscerateb": "Eviscerate",
        "evisceratemnpb": "Evisceratemnpb",
        "evocationb": "Evocation",
        "excaliburnb": "Excaliburn",
        "expectedprophecyb": "Expected Prophecy",
        "experimentationmnpb": "Experimentationmnpb",
        "experttrackerstartb": "Expert Tracker",
        "exploitopeningsb": "Exploit Openings",
        "explosivegiftb": "Explosive Gift",
        "explosiveshotb": "Explosive Shot",
        "exposearmorb": "Expose Armor",
        "exsanguinatenpb": "Exsanguinate",
        "extragunpowderb": "Extra Gunpowder",
        "fadeb": "Fade",
        "falconshotstartb": "Falcon Shot",
        "fallenpromiseb": "Fallen Promise",
        "familyjewelsb": "Family Jewels",
        "fanaticismb": "Fanaticism",
        "fanoficiclesb": "Fan of Icicles",
        "fanofknivesb": "Fan of Knives",
        "fanofknivesmnpb": "Fanofknivesmnpb",
        "fantheflamesb": "Fan the Flames",
        "farshotb": "Far Shot",
        "fastandfuriousb": "Fast and Furious",
        "faststrikeb": "Fast Strike",
        "fatedfutureb": "Fated Future",
        "fearlessnessb": "Fearlessness",
        "featherbarrageb": "Feather Barrage",
        "featheredarmorb": "Feathered Armor",
        "featheredbastionmnpb": "Featheredbastionmnpb",
        "feedtherichb": "Feed The Rich",
        "feintb": "Feint",
        "feralsuppressionmnpb": "Feralsuppressionmnpb",
        "fervencyb": "Fervency",
        "ferventprotectionb": "Fervent Protection",
        "fieryblowb": "Fiery Blow",
        "fierycoatb": "Fiery Coat",
        "fieryfistb": "Fiery Fist",
        "fieryjabsb": "Fiery Jabs",
        "fieryjabsplusb": "Fiery Jabs",
        "fierynovab": "Fiery Nova",
        "fieryshieldmb": "Fiery Shield",
        "fieryshieldstartb": "Fiery Shield",
        "fieryweaponsb": "Fiery Weapons",
        "findweaknessb": "Find Weakness",
        "fireballb": "Fireball",
        "fireballmb": "Fireball",
        "fireblastb": "Fire Blast",
        "fireboltb": "Fire Bolt",
        "firebrandb": "Fire Brand",
        "fireclawb": "Fire Claw",
        "firecrackersb": "Firecrackers",
        "fireemberb": "Fire Ember",
        "fireintheholeb": "Fire in the Hole!",
        "firelaserb": "Fire Laser",
        "fireproofb": "Fireproof",
        "fireslashb": "Fire Slash",
        "firestormb": "Firestorm",
        "firestormmb": "Firestorm",
        "firstaidb": "First Aid",
        "fishboneb": "Fishbone",
        "fishingnetb": "Fishing Net",
        "fishingnetmb": "Fishing Net",
        "flameballb": "Fireball",
        "flamedancerb": "Flame Dancer",
        "flamestormb": "Flame Storm",
        "flamestrikeb": "Flamestrike",
        "flamingaurab": "Flaming Aura",
        "flankingstrikeb": "Flanking Strike",
        "flankingstrikemb": "Flanking Strike",
        "flareb": "Flare",
        "flashb": "Flash",
        "flashfreezeb": "Flash Freeze",
        "flashfreezemb": "Flash Freeze",
        "flashfreezemmb": "Flash Freeze",
        "flashhealb": "Flash Heal",
        "flayb": "Flay",
        "flowershurikenb": "Flower Shuriken",
        "fluffyb": "Fluffy",
        "flyhighb": "Fly High",
        "flynestb": "Fly Nest",
        "focushealb": "Focus Heal",
        "focushealmnpb": "Focushealmnpb",
        "followupb": "Follow-up",
        "forbiddenfeastnpb": "Forbidden Feast",
        "forbiddenpowerb": "Forbidden Power",
        "foresightb": "Foresight",
        "forestalliesb": "Forest Allies",
        "forestbannerb": "Forest Banner",
        "fortunetellingb": "Fortune Telling",
        "fouleruptionb": "Foul Eruption",
        "foulremedyb": "Foul Remedy",
        "fractalgazemnpb": "Fractalgazemnpb",
        "freezecorruptionb": "Freeze",
        "freezingslashb": "Freezing Slash",
        "frenziedcarnageb": "Frenzied Carnage",
        "frenziedtermitesb": "Frenzied Termites",
        "freshmeatb": "Fresh Meat!",
        "freshmeatstartb": "Fresh Meat!",
        "frightenedb": "Frightened",
        "frighteningroarmnpb": "Frighteningroarmnpb",
        "frontlineascensionmnpb": "Frontlineascensionmnpb",
        "frostaxesb": "Frost Axes",
        "frostboltb": "Frostbolt",
        "frostboltmb": "Frostbolt",
        "frostbreathb": "Frost Breath",
        "frostbreathmb": "Frost Breath",
        "frostharpoonb": "Frost Harpoon",
        "frostnovab": "Frost Nova",
        "frostnovamb": "Frost Nova",
        "frostruneb": "Frost Rune",
        "frostvolleyb": "Frost Volley",
        "frostweaponsb": "Frost Weapons",
        "frozenbashb": "Frozen Bash",
        "frozenpufferfishb": "Frozen Pufferfish",
        "frozentomahawkb": "Frozen Tomahawk",
        "fungaloutbreakb": "Fungal Outbreak",
        "fungusrootb": "Fungus Root",
        "fungussurgeb": "Fungus Surge",
        "furiousscreechmnpb": "Furiousscreechmnpb",
        "furiousslashb": "Furious Slash",
        "furiousslashmb": "Furious Slash",
        "fusionlaserb": "Fusion Laser",
        "gardenofthornsb": "Garden of Thorns",
        "gatlinggunb": "Gatling Gun",
        "getoutb": "Get Out!",
        "geyserb": "Geyser",
        "geysermb": "Geyser",
        "ghostcaptainb": "Ghost Captain",
        "gildedplateb": "Gilded Plate",
        "givefishb": "Give Fish",
        "givetothepoorb": "Give To The Poor",
        "gloomb": "Gloom",
        "gloomyburstb": "Gloomy Burst",
        "godlystrengthb": "Godly Strength",
        "gorgeb": "Gorge",
        "grandcrossb": "Grand Cross",
        "grandcrossmb": "Grand Cross",
        "gravitywellb": "Gravity Well",
        "greaterhealb": "Greater Heal",
        "grimoireofflamesb": "Grimoire of Flames",
        "grindingwheelb": "Grinding Wheel",
        "grindingwheelmnpb": "Grindingwheelmnpb",
        "groundslamb": "Ground Slam",
        "groundslammb": "Ground Slam",
        "grouptherapyb": "Group Therapy",
        "grudgeb": "Grudge",
        "grudgemb": "Grudge",
        "guardb": "Guard",
        "guardianangelb": "Guardian Angel",
        "guardmnpb": "Guardmnpb",
        "gunshotscoutb": "Gunshot",
        "gutripperb": "Gut Ripper",
        "hailstormb": "Hailstorm",
        "hallucinationb": "Hallucination",
        "hammerofjusticeb": "Hammer of Justice",
        "hamstringb": "Hamstring",
        "hardeningb": "Hardening",
        "hardshellb": "Hard Shell",
        "harleyb": "Harley",
        "harshcauterizationb": "Harsh Cauterization",
        "harvestb": "Harvest",
        "hatchb": "Hatch",
        "hatchcorruptb": "Hatch",
        "hatchplusb": "Hatch",
        "hauntingcursemnpb": "Hauntingcursemnpb",
        "hauntingsongb": "Haunting Song",
        "hawkeyeb": "Hawkeye",
        "headbuttb": "Headbutt",
        "headbuttmb": "Headbutt",
        "headbuttmmb": "Headbutt",
        "healb": "Heal",
        "healingflasksb": "Healing Flasks",
        "healingpotionmnpb": "Healingpotionmnpb",
        "healingrainb": "Healing Rain",
        "healingrainmb": "Healing Rain",
        "healingrainmqb": "Healing Rain",
        "healingserenadeb": "Healing Serenade",
        "healingserenademb": "Healing Serenade",
        "healingtonicmnpb": "Healingtonicmnpb",
        "healingtotemb": "Healing Totem",
        "healmnpb": "Healmnpb",
        "heatassimilationb": "Heat Assimilation",
        "heatlasermb": "Heat Laser",
        "heatlaserstartb": "Heat Laser",
        "heatretentionmnpb": "Heatretentionmnpb",
        "heatshieldb": "Heater Shield",
        "heatsurgeb": "Heat Surge",
        "heattransferb": "Heat Transfer",
        "heattransfermb": "Heat Transfer",
        "heatwaveb": "Heat Wave",
        "heatwavemb": "Heat Wave",
        "heavenlyarmamentsb": "Heavenly Armaments",
        "heavenlyblessingb": "Heavenly Blessing",
        "heavenlyblessingmb": "Heavenly Blessing",
        "heavenlyjusticeb": "Heavenly Justice",
        "heavenlyprotectionb": "Heavenly Protection",
        "heavyartilleryb": "Heavy Artillery",
        "heavymetalb": "Heavy Metal",
        "heavystrikeb": "Heavy Strike",
        "heavyweaponryb": "Heavy Weaponry",
        "hellfireb": "Hellfire",
        "hellflameb": "Hellflame",
        "hellmarkb": "Hell Mark",
        "helpinghandb": "Helping Hand",
        "helpmeb": "Help Me!",
        "heraldofdawnb": "Herald of Dawn",
        "heraldofduskb": "Herald of Dusk",
        "herdingb": "Herding",
        "heresyb": "Heresy",
        "heronscourageb": "Herons's Courage",
        "hexproofb": "Hexproof",
        "hexstormmnpb": "Hexstormmnpb",
        "hiddenhandb": "Hidden Hand",
        "hiddenweaponb": "Hidden Weapon",
        "hideandseekb": "Hide and Seek",
        "hightchancellorstaffb": "High Chancellor Staff",
        "hightideb": "High Tide",
        "hitandrunb": "Hit and Run",
        "hitandrunmb": "Hit and Run",
        "holyaegisb": "Holy Aegis",
        "holybarrageb": "Holy Barrage",
        "holyblastb": "Holy Blast",
        "holycleaveb": "Holy Cleave",
        "holycrusaderb": "Holy Crusader",
        "holyfireb": "Holy Fire",
        "holyhatcheryb": "Holy Hatchery",
        "holylanceb": "Holy Lance",
        "holynightb": "Holy Night",
        "holynovab": "Holy Nova",
        "holynovamb": "Holy Nova",
        "holypuddleb": "Holy Puddle",
        "holyrippleb": "Holy Ripple",
        "holyrushb": "Holy Rush",
        "holyslashb": "Holy Slash",
        "holyslashmb": "Holy Slash",
        "holyslashwb": "Holy Slash",
        "holysmiteb": "Holy Smite",
        "holysmitemb": "Holy Smite",
        "holysmitemcb": "Holy Smite",
        "holysplashb": "Holy Splash",
        "holystormb": "Holy Storm",
        "holystormmb": "Holy Storm",
        "holysymbolb": "Holy Symbol",
        "holywaterb": "Holy Water",
        "honedinstinctmnpb": "Honedinstinctmnpb",
        "honorableb": "Honorable",
        "howlwolfb": "Howl",
        "huntersmarkb": "Hunter's Mark",
        "huntingglintmnpb": "Huntingglintmnpb",
        "hurryupb": "Hurry Up",
        "hurryupmb": "Hurry Up",
        "hydrabiteb": "Hydra Bite",
        "hydrabloodb": "Hydra Blood",
        "hypnotismb": "Hypnotism",
        "hypnotismenchantb": "Hypnotism",
        "hypotermiab": "Hypothermia",
        "icebarrierb": "Ice Barrier",
        "icebarriermb": "Ice Barrier",
        "iceclawsb": "Ice Claws",
        "icecometb": "Ice Comet",
        "icecometmb": "Ice Comet",
        "icefallb": "Ice Fall",
        "icefallhb": "Ice Fall",
        "icelanceb": "Ice Lance",
        "icelancemb": "Ice Lance",
        "icepalaceb": "Ice Palace",
        "iceprisonb": "Ice Prison",
        "iceshotb": "Ice Shot",
        "iceshotmb": "Ice Shot",
        "icicleb": "Icicle",
        "iciclebarrageb": "Icicle Barrage",
        "iciclelauncherb": "Icicle Launcher",
        "iciclelaunchereasyb": "Icicle Launcher",
        "icyblowb": "Icy Blow",
        "icyheadbuttb": "Icy Headbutt",
        "icypuddleb": "Icy Puddle",
        "icytornadob": "Icy Tornado",
        "icyveinsb": "Icy Veins",
        "igniteb": "Ignite",
        "imbuedshieldnpb": "Imbued Shield",
        "immolateb": "Immolate",
        "immunityspellmnpb": "Immunityspellmnpb",
        "impaleb": "Impale",
        "impalemb": "Impale",
        "impalingrootb": "Impaling Root",
        "impalingrootmb": "Impaling Root",
        "impiousburstb": "Impious Burst",
        "indomitableb": "Indomitable",
        "inevitabledoommnpb": "Inevitabledoommnpb",
        "infernob": "Inferno",
        "infestationb": "Infestation",
        "infuriateb": "Infuriate",
        "infuriatemb": "Infuriate",
        "infusecourageb": "Infuse Courage",
        "inkrainb": "Ink Rain",
        "inkshotb": "Ink Shot",
        "inkshotkb": "Ink Shot",
        "innercombustionb": "Inner Combustion",
        "innerfireb": "Inner Fire",
        "innervateb": "Innervate",
        "insanityresonanceb": "Insanity Resonance",
        "insanitysonatab": "Insanity Sonata",
        "instabilityb": "Instability",
        "insulatearmormnpb": "Insulatearmormnpb",
        "interceptb": "Intercept",
        "intimidateb": "Intimidate",
        "intimidatemb": "Intimidate",
        "intothevoidb": "Into the Void",
        "invigoratingblowb": "Invigorating Blow",
        "invisibilityb": "Invisibility",
        "invisibilitymb": "Perfect Invisibility",
        "ironcladb": "Ironclad",
        "ironstance": "Iron Stance",
        "irritatingbarkb": "Irritating Bark",
        "itchyburnb": "Itchy Burn",
        "ivorytowerb": "Ivory Tower",
        "jinglebellb": "Jingle Bell",
        "joyb": "Joy",
        "judicationnpb": "Judication",
        "kickdustmnpb": "Kickdustmnpb",
        "killerbiteb": "Killer Bite",
        "killerinstincstartb": "Killer Instinct",
        "kindleb": "Kindle",
        "kindlemb": "Kindle",
        "kingspresenceb": "King's Presence",
        "knifebarrageb": "Knife Barrage",
        "knightsprideb": "Knight's Pride",
        "landslideb": "Landslide",
        "lanternfestivalb": "Lantern Festival",
        "lashb": "Lash",
        "lastdawnb": "Last Dawn",
        "lastguardianb": "Last Guardian",
        "lastrequiemb": "Last Requiem",
        "lastrewardb": "Last Reward",
        "laststandb": "Last Stand",
        "laststrawmnpb": "Laststrawmnpb",
        "lavaburstsb": "Lava Bursts",
        "lavaeruptionb": "Lava Eruption",
        "lavapuddleb": "Lava Puddle",
        "lavasprayb": "Lava Spray",
        "lawofdarknessb": "Law of Darkness",
        "lawoflightb": "Law of Light",
        "layonhandsb": "Lay on Hands",
        "layonpawsstartb": "Lay on Paws",
        "leapslamb": "Leap Slam",
        "lethalshotb": "Lethal Shot",
        "lethargyb": "Lethargy",
        "librarianb": "Librarian",
        "lichstouchb": "Lich's Touch",
        "lifebloomb": "Lifebloom",
        "lifebloomplusb": "Lifebloom",
        "lifedrainmnpb": "Lifedrainmnpb",
        "lifesurgenpb": "Life Surge",
        "lifetapb": "Life Tap",
        "lifetotemb": "Life Totem",
        "lightbeamb": "Light Beam",
        "lightningboltmb": "Lightning Bolt",
        "lightningbreathb": "Lightning Breath",
        "lightningrodb": "Lightning Rod",
        "livingbombb": "Living Bomb",
        "livingflameb": "Living Flame",
        "livingflamemnpb": "Livingflamemnpb",
        "livingforestb": "Living Forest",
        "lobotomymnpb": "Lobotomymnpb",
        "lonelyblobb": "Lonely Blob",
        "longevitypotionb": "Longevity Potion",
        "loseatoothmnpb": "Loseatoothmnpb",
        "loveenhancerb": "Love Enhancer",
        "lowselfesteemb": "Low Self-Esteem",
        "lucidoutburstb": "Lucid Outburst",
        "lucidshearb": "Lucid Shear",
        "luminescenceb": "Luminescence",
        "luminousbarrierb": "Luminous Barrier",
        "luminousbeamb": "Luminous Beam",
        "lunargraceb": "Lunar Grace",
        "luringritualmnpb": "Luringritualmnpb",
        "magicdevourb": "Magic Devour",
        "magicmushroomb": "Magic Mushroom",
        "magicruneb": "Magic Rune",
        "magmablobb": "Magma Blob",
        "magmaprisonb": "Magma Prison",
        "magmaprisonmb": "Magma Prison",
        "magmasplashb": "Magma Splash",
        "magmasurgeb": "Magma Surge",
        "magmb": "Magma Blob",
        "magnifyinglensb": "Magnifying Lens",
        "maimb": "Maim",
        "maledictionstartb": "Malediction",
        "maliciouseyeb": "Malicious Eye",
        "managemb": "Mana Gem",
        "manashieldb": "Mana Shield",
        "manasurgeb": "Mana Surge",
        "maneuverb": "Maneuver",
        "manipulatemnpb": "Manipulatemnpb",
        "marktargetb": "Mark Target",
        "markthepreyb": "Mark the Prey",
        "martyrdomb": "Martyrdom",
        "masscounterspellb": "Mass Counterspell",
        "massdiluteb": "Mass Dilute",
        "massdispelb": "Mass Dispel",
        "massdispelmnpb": "Massdispelmnpb",
        "masshysteriab": "Mass Hysteria",
        "massinvisibilityb": "Mass Invisibility",
        "masterreweaverb": "Master Reweaver",
        "masterscommandnpb": "Master's Command",
        "meatbagb": "Meat Bag",
        "meatfeastb": "Meat Feast",
        "meditateb": "Meditate",
        "melancholyb": "Melancholy",
        "melodicrhythmb": "Melodic Rhythm",
        "meltedplatingb": "Melted Plating",
        "meltingflameb": "Melting Flame",
        "meltingflamemb": "Melting Flame",
        "memorytheftb": "Memory Theft",
        "menacingroarb": "Menacing Roar",
        "mentalshakeb": "Mental Shake",
        "mentalshellb": "Mental Shell",
        "mercifulb": "Merciful",
        "mercilessb": "Merciless",
        "mesmericmirageb": "Mesmeric Mirage",
        "metalpuddleb": "Metal Puddle",
        "metalstompb": "Metal Stomp",
        "metamorphosisb": "Metamorphosis",
        "metamorphosismb": "Metamorphosis",
        "meteoriteb": "Meteorite",
        "meteoritecorruptionb": "Meteorite",
        "meteoritemb": "Meteorite",
        "meteorshowerb": "Meteor Shower",
        "meteorshowermb": "Meteor Shower",
        "mightystompmnpb": "Mightystompmnpb",
        "mindblastb": "Mind Blast",
        "mindboltb": "Mind Bolt",
        "mindgameb": "Mind Game",
        "mindnumbingmnpb": "Mindnumbingmnpb",
        "mindpiercermnpb": "Mindpiercermnpb",
        "mindpowerb": "Mind Power",
        "mindpowerbresult": "Mind Power Echo",
        "mindpowerbresurged": "Mind Power",
        "mindpowerbresurgedresult": "Mind Power Echo",
        "mindshardb": "Mind Shard",
        "mindshattermnpb": "Mindshattermnpb",
        "mindsilenceb": "Mind Silence",
        "mindsoulb": "Mind & Soul",
        "mindspikeb": "Mind Spike",
        "mindstormb": "Mind Storm",
        "mindstormbresult": "Mind Storm Echo",
        "mindstormbresurged": "Mind Storm",
        "mindstormbresurgedresult": "Mind Storm Echo",
        "mindtrickb": "Mind Trick",
        "mindtwistb": "Mind Twist",
        "mindvisionsb": "Mind Visions",
        "mindvisionsmb": "Mind Visions",
        "mirrorimagesb": "Mirror Images",
        "miseryb": "Misery",
        "missilebarrageb": "Missile Barrage",
        "missilebarragemb": "Missile Barrage",
        "mistveilmnpb": "Mistveilmnpb",
        "mnpb": "Mnpb",
        "molebusterb": "Mole Buster",
        "moonbeamb": "Moon Beam",
        "mooncatalystb": "Moon Catalyst",
        "moonfireb": "Moonfire",
        "moonfireplusb": "Moonfire",
        "moonguardb": "Moon Guard",
        "mortalstrikeb": "Mortal Strike",
        "multishotb": "Multishot",
        "musicsheetb": "Music Sheet",
        "mysticaliceb": "Mystical Ice",
        "mysticnightb": "Mystic Night",
        "naturescallb": "Nature's Call",
        "naturescallplusb": "Nature's Call",
        "necropotenceb": "Necropotence",
        "necroticburstb": "Necrotic Burst",
        "nephridiumacidb": "Nephridium Acid",
        "neurotoxinb": "Neurotoxin",
        "neurotoxinmb": "Neurotoxin",
        "neverendingstoryb": "Neverending Story",
        "newfoundpowermnpb": "Newfoundpowermnpb",
        "nightmareb": "Nightmare",
        "nightmarecoilsmnpb": "Nightmarecoilsmnpb",
        "nightmareechob": "Nightmare Echo",
        "nightmareechotemplatedcardb": "Nightmareechotemplatedcardb",
        "nightmarehideb": "Nightmare Hide",
        "nightmarerequiemmnpb": "Nightmarerequiemmnpb",
        "nightmarestormb": "Nightmare Storm",
        "nightmaresweepb": "Nightmare Sweep",
        "nightterrorb": "Night Terror",
        "nocturnalassaultmnpb": "Nocturnalassaultmnpb",
        "noxiouseruptionb": "Noxious Eruption",
        "noxiousinjectionb": "Noxious Injection",
        "noxiousinjectionplusb": "Noxious Injection",
        "noxiousparasitesb": "Noxious Parasites",
        "obfuscateb": "Obfuscate",
        "oblivionpulsemnpb": "Oblivionpulsemnpb",
        "obscurebarrierb": "Obscure Barrier",
        "obscurestrikeb": "Obscure Strike",
        "obsidianimprintnpb": "Obsidian Imprint",
        "obsidiantowerb": "Obsidian Tower",
        "oceanicbarrierb": "Oceanic Barrier",
        "oceanicbarriermb": "Oceanic Barrier",
        "odeofwarb": "Ode of War",
        "odinswisdomb": "Odin's Wisdom",
        "omenofperilb": "Omen of Peril",
        "omnipotenceb": "Omnipotence",
        "omniscienceb": "Omniscience",
        "onslaughtb": "Onslaught",
        "openwoundb": "Open Wound",
        "oppressionb": "Oppression",
        "oppressionmb": "Oppression",
        "oppressivegripb": "Oppressive Grip",
        "overbearingroarb": "Overbearing Roar",
        "overchargeb": "Overcharge",
        "overcoatb": "Overcoat",
        "overgrowthb": "Overgrowth",
        "overgrowthplusb": "Overgrowth",
        "overheatb": "Overheat",
        "overpowerb": "Overpower",
        "overwhelmb": "Overwhelm",
        "owlblessingb": "Owl Blessing",
        "owlblessingmb": "Owl Blessing",
        "owlscreechb": "Owl Screech",
        "oxidantb": "Oxidant",
        "oxyb": "Oxy",
        "pacifismb": "Pacifism",
        "packinstinctnpb": "Pack Instinct",
        "packleaderb": "Pack Leader",
        "painfulthornsmnpb": "Painfulthornsmnpb",
        "painsupresionb": "Pain Suppression",
        "palisadeb": "Palisade",
        "panaceab": "Panacea",
        "panaceamnpb": "Panaceamnpb",
        "pandemoniumb": "Pandemonium",
        "pandemoniummnpb": "Pandemoniummnpb",
        "panicscreamb": "Panic Scream",
        "paralizingvenomb": "Paralyzing Venom",
        "paranoiab": "Paranoia",
        "parryb": "Parry",
        "parrymb": "Parry",
        "patienceb": "Patience",
        "peckb": "Peck",
        "penanceb": "Penance",
        "pendulumenchantb": "Pendulum",
        "perfectparryb": "Perfect Parry",
        "perniciousclawb": "Pernicious Claw",
        "perseveranceb": "Perseverance",
        "pestilenceb": "Pestilence",
        "petcallb": "Pet Call",
        "petcallplusb": "Pet Call",
        "petrifyb": "Petrify",
        "phantasmalchargeb": "Phantasmal Charge",
        "phantomcannonsb": "Phantom Cannons",
        "phantomechoesb": "Phantom Echoes",
        "phantomechoesmb": "Phantom Echoes",
        "phantomslashb": "Phantom Slash",
        "phantomswrathmnpb": "Phantomswrathmnpb",
        "phoenixb": "Phoenix",
        "piercinghowlb": "Piercing Howl",
        "piercingstrikeb": "Piercing Strike",
        "piercingstrikefb": "rptd_c_piercingstrike_name",
        "piercingstrikemb": "Piercing Strike",
        "pillageb": "Pillage",
        "piratejokeb": "Pirate Joke",
        "piratekingb": "Pirate King",
        "plagueratb": "Plague Rat",
        "plagueshotb": "Plague Shot",
        "plagueshotmb": "Plague Shot",
        "planarguardb": "Planar Guard",
        "planarretreatb": "Planar Retreat",
        "planarriftsb": "Planar Rifts",
        "planarriftszb": "Planar Rifts",
        "plasmacannonb": "Plasma Cannon",
        "plumbingb": "Plumbing",
        "pointblankblastb": "Point Blank Blast",
        "poisoncatalystb": "Poison Catalyst",
        "poisondartb": "Poison Dart",
        "poisondartmb": "Poison Dart",
        "poisonedb": "Poisoned",
        "poisoneddaggersb": "Poisoned Daggers",
        "poisonfieldsb": "Poison Fields",
        "poisonflaskb": "Poison Flask",
        "poisonousassaultb": "Poisonous Assault",
        "poisonousbiteb": "Poisonous Bite",
        "poisonousbloodb": "Poisonous Blood",
        "poisonousbreathb": "Poisonous Breath",
        "poisonousshotb": "Poisonous Shot",
        "poisonousshotmb": "Poisonous Shot",
        "poisonsplashb": "Poison Splash",
        "poisonsprayb": "Poison Spray",
        "pommelb": "Pommel",
        "popcornburstb": "Popcorn Burst",
        "poundb": "Pound",
        "powergloveb": "Power Glove",
        "powerslavestartb": "Powerslave",
        "praisethesunb": "Praise the Sun",
        "prayerofhealingb": "Prayer of Healing",
        "prayerofprotectionb": "Prayer of Protection",
        "precautionnpb": "Precaution",
        "precisestrikeb": "Precise Strike",
        "predatorb": "Predator",
        "predatorsclaimmnpb": "Predatorsclaimmnpb",
        "prematurehatchingb": "Premature Hatching",
        "prescriptionb": "Prescription",
        "prismaticfieldb": "Prismatic Field",
        "prismaticfieldmb": "Prismatic Field",
        "profaneb": "Profane",
        "profanemb": "Profane",
        "prophetstaffb": "Prophet's Staff",
        "protectb": "Protect",
        "protectfromevilb": "Protect from Evil",
        "protectivebeat": "Protectivebeat",
        "provokeb": "Provoke",
        "proximityminesb": "Proximity Mines",
        "psychicdrainmnpb": "Psychicdrainmnpb",
        "psychicdrainnpb": "Psychic Drain",
        "psychicscreamb": "Psychic Scream",
        "psychicscreampb": "Psychic Scream",
        "pufferfishmb": "Pufferfish",
        "pulsinghealb": "Pulsing Heal",
        "pulsingvigorb": "Pulsing Vigor",
        "pulverizeb": "Pulverize",
        "pulverizingpeckmnpb": "Pulverizingpeckmnpb",
        "pummelb": "Pummel",
        "pummelmnpb": "Pummelmnpb",
        "punchb": "Punch",
        "punctureb": "Puncture",
        "puncturemb": "Puncture",
        "puncturemnpb": "Puncture",
        "purgetheweakb": "Purge the Weak",
        "purgethewickedb": "Purge the Wicked",
        "purgingflameb": "Purging Flame",
        "purgingrayb": "Purging Ray",
        "purgingwindsb": "Purging Winds",
        "purifyb": "Purify",
        "purifyingresonanceb": "Purifying Resonance",
        "purrificationb": "Purrification",
        "pushforwardb": "Push Forward",
        "putrefactionb": "Putrefaction",
        "pyroblastb": "Pyroblast",
        "pyroblastmb": "Pyroblast",
        "quenchthirstmnpb": "Quenchthirstmnpb",
        "quickconcoctionstartb": "Quick Concoction",
        "quickshotb": "Quick Shot",
        "rabidb": "Rabid",
        "rabidbiteb": "Rabid Bite",
        "rabidplusb": "Rabid",
        "radianceb": "Radiance",
        "radiantassaultb": "Radiant Assault",
        "radiantburstb": "Radiant Burst",
        "radiantplumagemnpb": "Radiantplumagemnpb",
        "radioactivityb": "Radioactivity",
        "raggeddollb": "Ragged Doll",
        "ragingblowb": "Raging Blow",
        "rainb": "Rain",
        "rainmb": "Rain",
        "rainofarrowsb": "Rain of Arrows",
        "rainofthornsb": "Rain of Thorns",
        "raisefighterb": "Raise Fighter",
        "raisefightersb": "Raise Fighters",
        "raisemagesb": "Raise Mages",
        "raisepriestsb": "Raise Priests",
        "raisewarlocksb": "Raise Warlocks",
        "rampageb": "Rampage",
        "rangerarmorb": "Ranger Armor",
        "rapidfireb": "Rapid Fire",
        "rapidfiremb": "Rapid Fire",
        "rapidmultiplicationb": "Rapid Multiplication",
        "rapidpunchesmnpb": "Rapidpunchesmnpb",
        "raptureb": "Rapture",
        "ravenragemnpb": "Ravenragemnpb",
        "ravensmercymnpb": "Ravensmercymnpb",
        "ravensoathmnpb": "Ravensoathmnpb",
        "ravenspactmnpb": "Ravenspactmnpb",
        "rayoffrostb": "Ray of Frost",
        "rayoffrostmb": "Ray of Frost",
        "rayofhopeb": "Ray of Hope",
        "razorplumagemnpb": "Razorplumagemnpb",
        "reactivelaserb": "Reactive Laser",
        "reactivelaserdtb": "rptd_c_reactivelaser_name",
        "reactivelaserdtob": "rptd_c_reactivelaser_name",
        "reactivelasermb": "Reactive Laser",
        "reapingb": "Reaping",
        "reassembleb": "Reassemble",
        "reassemblemb": "Reassemble",
        "recklesschargeb": "Reckless Charge",
        "recollectionb": "Recollectionb",
        "reconstructmnpb": "Reconstructmnpb",
        "recurringnightmareb": "Recurring Nightmare",
        "redemptionb": "Redemption",
        "redstormb": "Red Storm",
        "reforgedcoreb": "Reforged Core",
        "regalcoldb": "Regal Cold",
        "reinforcedsteelb": "Reinforced Steel",
        "rendb": "Rend",
        "renewb": "Renew",
        "repairarmorb": "Repair Armor",
        "repairarmormb": "Repair Armor",
        "repairkitb": "Repair Kit",
        "repairkitmb": "Repair Kit",
        "repentanceb": "Repentance",
        "repetitiontrainingb": "Repetition Training",
        "replenishmentb": "Replenishment",
        "requiemofsanitymnpb": "Requiemofsanitymnpb",
        "resonantstrikeb": "Resonant Strike",
        "resurrectionb": "Resurrection",
        "revealingflaskb": "Revealing Flask",
        "revealingstrikeb": "Revealing Strike",
        "revengeb": "Revenge",
        "reverberantverseb": "Reverberant Verse",
        "ricochetb": "Ricochet",
        "riftaxeb": "Rift Axe",
        "riftclawb": "Rift Claw",
        "riftclawzb": "Rift Claw",
        "riftforceb": "Rift Force",
        "righteousfireb": "Righteous Fire",
        "rigidstanceb": "Rigid Stance",
        "riposteb": "Riposte",
        "roarofthewildnpb": "Roar of the Wild",
        "rocketbootsb": "Rocket Boots",
        "rosegardenb": "Rose Garden",
        "rotorbladesb": "Rotor Blades",
        "royalramb": "Royal Ram",
        "ruggedwrappingb": "Rugged Wrapping",
        "ruinboltb": "Ruin Bolt",
        "ruminantbiteb": "Ruminant Bite",
        "runecatalystnpb": "Rune Catalyst",
        "ruptureb": "Rupture",
        "rustbarrageb": "Rust Barrage",
        "rustvolleyb": "Rust Volley",
        "rustvolleymb": "Rust Volley",
        "rustyguardb": "Rusty Guard",
        "rustyjawb": "Rusty Jaw",
        "sacredbeamb": "Sacred Beam",
        "sacredblowb": "Sacred Blow",
        "sacredboltb": "Sacred Bolt",
        "sacredboltmb": "Sacred Bolt",
        "sacredceremonyb": "Sacred Ceremony",
        "sacredceremonymb": "Sacred Ceremony",
        "sacredclawb": "Sacred Claw",
        "sacredearthquakeb": "Sacred Earthquake",
        "sacredfeathersb": "Sacred Feathers",
        "sacredfistb": "Sacred Fist",
        "sacredgroundb": "Sacred Ground",
        "sacredguardb": "Sacred Guard",
        "sacredlightningb": "Sacred Lightning",
        "sacredlightningmb": "Sacred Lightning",
        "sacredrancorb": "Sacred Rancor",
        "sacredrunesb": "Sacred Runes",
        "sacredshotb": "Sacred Shot",
        "safeguardb": "Safeguard",
        "saltwaterb": "Salt Water",
        "sanctificationb": "Sanctification",
        "sanctificationmb": "Sanctification",
        "sanctuaryb": "Sanctuary",
        "sanctuarymb": "Sanctuary",
        "sandstormb": "Sand Storm",
        "sandtornadob": "Sand Tornado",
        "sanguinerushmnpb": "Sanguinerushmnpb",
        "sanguinerushnpb": "Sanguine Rush",
        "sanguinewardmnpb": "Sanguinewardmnpb",
        "sarcasticsonnetb": "Sarcastic Sonnet",
        "sausagefactoryb": "Sausage Factory",
        "saveitforlaterb": "Save It For Later",
        "sawbladeb": "Saw Blade",
        "sawtoothknifeb": "Sawtooth Knife",
        "sawtoothknifemb": "Sawtooth Knife",
        "scavengeb": "Scavenge",
        "scorchingflameb": "Scorching Flame",
        "scorchingflamemb": "Scorching Flame",
        "scorchingrayb": "Scorching Ray",
        "scorchingshadowsnpb": "Scorching Shadows",
        "scourgebarrierb": "Scourge Barrier",
        "scourgeblastb": "Scourge Blast",
        "screamofresonanceb": "Scream of Resonance",
        "scrollofdefenseb": "Scroll of Defense",
        "scrollofintellectb": "Scroll of Intellect",
        "scrollofspeedb": "Scroll of Speed",
        "scrollofspeedmnpb": "Scrollofspeedmnpb",
        "scryb": "Scry",
        "seacurseb": "Sea Curse",
        "searingnovab": "Searing Nova",
        "searingtouchb": "Searing Touch",
        "seashantyb": "Sea Shanty",
        "secondwindb": "Second Wind",
        "seductivegaze": "Seductivegaze",
        "seedofmadnessmnpb": "Seedofmadnessmnpb",
        "selfsuctionb": "Self Suction",
        "sentryalarmb": "Sentry Alarm",
        "serratedweaponsb": "Serrated Weapons",
        "serratedweaponsmnpb": "Serratedweaponsmnpb",
        "settargetb": "Set Target",
        "setupb": "Setup",
        "severarteryb": "Sever Artery",
        "severarterymb": "Sever Artery",
        "severeburnb": "Severe Burn",
        "shadowaegismnpb": "Shadowaegismnpb",
        "shadowawakeningb": "Shadow Awakening",
        "shadowawakeningmb": "Shadow Awakening",
        "shadowbarrageb": "Shadow Barrage",
        "shadowbindingb": "Shadow Binding",
        "shadowbindingmb": "Shadow Binding",
        "shadowbladenpb": "Shadow Blade",
        "shadowboltb": "Shadow Bolt",
        "shadowboltmb": "Shadow Bolt",
        "shadowboundb": "Shadowbound",
        "shadowcleaveb": "Shadow Cleave",
        "shadowflameb": "Shadow Flame",
        "shadowimbuementb": "Shadow Imbuement",
        "shadowlanceb": "Shadow Lance",
        "shadowmendb": "Shadow Mend",
        "shadowmendmb": "Shadow Mend",
        "shadownovab": "Shadow Nova",
        "shadowshearmnpb": "Shadowshearmnpb",
        "shadowslashb": "Shadow Slash",
        "shadowslashmb": "Shadow Slash",
        "shadowstepb": "Shadowstep",
        "shadowstepmb": "Shadowstep",
        "shadowtalonsmnpb": "Shadowtalonsmnpb",
        "shakeitoffb": "Shake it off",
        "shakeitoffmb": "Shake it off",
        "shamanismb": "Shamanism",
        "shardcannonb": "Shardcannonb",
        "shardcicleb": "Shardcicle",
        "sharingiscaringb": "Sharing Is Caring",
        "sharpenb": "Sharpen",
        "sharpenedsainpb": "Sharpened Sai",
        "sharpeningcutsb": "Sharpening Cuts",
        "sharpeningknifeb": "Sharpening Knife",
        "sharpenmb": "Sharpen",
        "sharpenmwb": "Sharpen",
        "shatterb": "Shatter",
        "shatteringfistsb": "Shattering Fists",
        "shattermb": "Shatter",
        "shieldbashb": "Shield Bash",
        "shieldbashmb": "Shield Bash",
        "shieldbreakerb": "Shield Breaker",
        "shieldbreakermb": "Shield Breaker",
        "shieldchargeb": "Shield Charge",
        "shieldchargemb": "Shield Charge",
        "shieldgeneratorb": "Shield Generator",
        "shieldjammerb": "Shield Jammer",
        "shieldmaxingmnpb": "Shieldmaxingmnpb",
        "shieldofwardingb": "Shield of Warding",
        "shieldslamb": "Shield Slam",
        "shieldslammb": "Shield Slam",
        "shieldslammmb": "Shield Slam",
        "shieldsmelterb": "Shield Smelter",
        "shieldstanceb": "Shield Stance",
        "shieldthrowb": "Shield Throw",
        "shieldwallb": "Shield Wall",
        "shieldwallmb": "Shield Wall",
        "shiftingresonance": "Shiftingresonance",
        "shiftingscrollb": "Shifting Scroll",
        "shiningforceb": "Shining Force",
        "shivb": "Shiv",
        "shocknovab": "Shock Nova",
        "shocknovamb": "Shock Nova",
        "shrapnelshotb": "Shrapnel Shot",
        "sickleslashb": "Sickle Slash",
        "sidestepb": "Sidestep",
        "siegebreakerb": "Siege Breaker",
        "siegebreakermb": "Siege Breaker",
        "silencingaurab": "Silencing Aura",
        "silentbacklashb": "Silent Backlash",
        "sinisterbeammnpb": "Sinisterbeammnpb",
        "siphonlifeb": "Siphon Life",
        "siphonlifemnpb": "Siphonlifemnpb",
        "skeweringb": "Skewering",
        "skillfulb": "Skillful",
        "skullsplitterb": "Skullsplitter",
        "slaveratsb": "Slave Rats",
        "sliceanddiceb": "Slice and Dice!",
        "sliceb": "Slice",
        "slicemnpb": "Slice",
        "smackdownmnpb": "Smackdownmnpb",
        "smellbloodb": "Smell Blood",
        "smokebombb": "Smoke Bomb",
        "smokebombmb": "Smoke Bomb",
        "snatchingclawb": "Snatching Claw",
        "sneakpeekb": "Sneak Peek",
        "sneakystrikeb": "Sneaky Strike",
        "snipershotb": "Sniper Shot",
        "snowfallb": "Snowfall",
        "soberupb": "Sober Up!",
        "solarbeamb": "Sacred Beam",
        "solarflareb": "Solar Flare",
        "solarritualb": "Sacred Ritual",
        "solarshieldb": "Solar Shield",
        "soloperformance": "Soloperformance",
        "sonarb": "Sonar",
        "sonarhb": "Sonar",
        "songofcelerityb": "Song of Celerity",
        "songofceleritymnpb": "Songofceleritymnpb",
        "songofquicknessb": "Song of Quickness",
        "songofquicknessmb": "Song of Quickness",
        "soothingwatersb": "Soothing Waters",
        "soulcreepmnpb": "Soulcreepmnpb",
        "souldrainb": "Soul Drain",
        "soulharvestb": "Soul Harvest",
        "soullanternb": "Soul Lantern",
        "soulseerscursemnpb": "Soulseerscursemnpb",
        "soulshroudmnpb": "Soulshroudmnpb",
        "sparkoflifeb": "Spark of Life",
        "spectralbarrageb": "Spectral Barrage",
        "spectralcoldb": "Spectral Cold",
        "spectralmissilesb": "Spectral Missiles",
        "spectralmissilesmnpb": "Spectralmissilesmnpb",
        "spectralscalesb": "Spectral Scales",
        "spectralswarmmnpb": "Spectralswarmmnpb",
        "spellechob": "Spell Echo",
        "spiderhatchingstartb": "Spider Hatching",
        "spikedballb": "Spiked Ball",
        "spikedshieldb": "Spiked Shield",
        "spiritdeflection": "Spiritdeflection",
        "spookynightb": "Spooky Night",
        "spreadcorruptionb": "Spread Corruption",
        "sprintb": "Sprint",
        "sproutb": "Sprout",
        "squallb": "Squall",
        "stalkingb": "Stalking",
        "stampedeb": "Stampede",
        "standardbearerstartb": "Standard Bearer",
        "starfallb": "Starfall",
        "starfallplusb": "Starfall",
        "staringcontestb": "Staring Contest",
        "starrynightb": "Starry Night",
        "staticchargeb": "Static Charge",
        "staticfield": "Staticfield",
        "statustransferb": "Payback",
        "stealb": "Steal",
        "steamrollerb": "Steamroller",
        "steelforgeb": "Steel Forge",
        "steelskinb": "Steelskin",
        "stimulatingstingb": "Stimulating Sting",
        "stimulatingstingmb": "Stimulating Sting",
        "stingerlauncherb": "Stinger Launcher",
        "stockadeb": "Stockade",
        "stockademb": "Stockade",
        "stompb": "Stomp",
        "stonefistb": "Stone Fist",
        "stoneskinb": "Stoneskin",
        "stonewallb": "Stone Wall",
        "stormb": "Storm",
        "stormchannelerb": "Storm Channeler",
        "stormcorruptionb": "Storm",
        "stormjavelinb": "Storm Javelin",
        "stormmb": "Storm",
        "stormwardb": "Storm Ward",
        "stormyfeathersb": "Stormy Feathers",
        "strengthenarmormnpb": "Strengthenarmormnpb",
        "stressfulfumesb": "Stressful Fumes",
        "strongholdb": "Stronghold",
        "strongmagnetb": "Strong Magnet",
        "stungrenadeb": "Stun Grenade",
        "subjugationb": "Subjugation",
        "submergeb": "Submerge",
        "subterfugeb": "Subterfuge",
        "subzerob": "Sub Zero",
        "suctionb": "Suction",
        "sugarrushb": "Sugar Rush",
        "summonimpb": "Summon Imp",
        "summonimpplusb": "Summon Imp",
        "sunbeamb": "Sunbeam",
        "sunbeammb": "Sunbeam",
        "sunderarmorb": "Sunder Armor",
        "sunderarmormb": "Sunder Armor",
        "sunderwingmnpb": "Sunderwingmnpb",
        "superconductorb": "Superconductor",
        "superhumanpunchmnpb": "Superhumanpunchmnpb",
        "supportdroneb": "Support Drone",
        "surveillanceb": "Surveillance",
        "sweepingstrikeb": "Sweeping Strike",
        "sweepingstrikemb": "Sweeping Strike",
        "sweetmelodyb": "Sweet Melody",
        "sweetmelodymb": "Sweet Melody",
        "swellupb": "Swell Up",
        "swingb": "Swing",
        "tabularasab": "Tabula Rasa",
        "tacticalnukeb": "Tactical Nuke",
        "tacticalthinkingb": "Tactical Thinking",
        "tailwindb": "Tailwind",
        "takecoverb": "Take Cover",
        "tantrumb": "Tantrum",
        "targetedhungermnpb": "Targetedhungermnpb",
        "targetfocusmnpb": "Targetfocusmnpb",
        "targetshootingb": "Target Shooting",
        "targetvitalsmnpb": "Targetvitalsmnpb",
        "tasteofbloodmnpb": "Tasteofbloodmnpb",
        "tasteofbloodnpb": "Taste of Blood",
        "tauntingroarb": "Taunting Roar",
        "tediouspoemb": "Tedious Poem",
        "temporalchainsb": "Temporal Chains",
        "temporalchainsmnpb": "Temporalchainsmnpb",
        "terrorizeb": "Terrorize",
        "terrorizinghowlb": "Terrorizing Howl",
        "teslacoilb": "Tesla Coil",
        "thechosenoneb": "The Chosen One",
        "theencyclopediab": "The Encyclopedia",
        "thegrinchb": "The Yogrinch",
        "thehuntb": "The Hunt",
        "thewolfslayerb": "The Wolfslayer",
        "thorneaterb": "Thorneater",
        "thorneaterhydrab": "Thorneater",
        "thorneaterwarrb": "Thorneater",
        "thornproliferationb": "Thorn Proliferation",
        "thorsmightb": "Thor's Might",
        "thousandneedlesb": "Thousand Needles",
        "threedragonsb": "Three Dragons",
        "threeghostb": "Three Ghost",
        "throwbolasb": "Throw Bolas",
        "throwknifeb": "Throw Knife",
        "throwwrenchb": "Throw Wrench",
        "thunderboltb": "Thunderbolt ",
        "thunderclapb": "Thunderclap",
        "thunderfuryb": "Thunderfury",
        "thunderfurymb": "Thunderfury",
        "thunderousclawb": "Thunderous Claw",
        "thunderslashb": "Thunder Slash",
        "thunderstormb": "Thunderstorm",
        "thunderstormmb": "Thunderstorm",
        "timeanomalyb": "Time Anomaly",
        "timepieceb": "Timepiece",
        "titanfallb": "Titan Fall",
        "toleranceb": "Tolerance",
        "tomahawkb": "Tomahawk",
        "tomeofintellectb": "Tome of Intellect",
        "toolboxstartb": "Toolbox",
        "torchingb": "Torching",
        "tormentofthornsb": "Torment of Thorns",
        "tornadob": "Tornado",
        "totaleclipseb": "Total Eclipse",
        "toxicmaraca": "Toxicmaraca",
        "toxicpuddleb": "Toxic Puddle",
        "toxicrainb": "Toxic Rain",
        "toxicretaliationb": "Toxic Retaliation",
        "toxicstrikeb": "Toxic Strike",
        "toxicvolleyb": "Toxic Volley",
        "traceb": "Trace",
        "tranquilityb": "Tranquility",
        "tranquilityplusb": "Tranquility",
        "transcendenceb": "Transcendence",
        "transcendmnpb": "Transcendmnpb",
        "transcribeb": "Transcribe",
        "transferpainb": "Transfer Pain",
        "transfusionb": "Transfusion",
        "transmisionb": "Transmission",
        "traumaticvisionb": "Traumatic Vision",
        "traumaticvisionbresult": "Traumatic Vision Echo",
        "traumaticvisionbresurged": "Traumatic Vision",
        "traumaticvisionbresurgedresult": "Traumatic Vision Echo",
        "trebuchetb": "Trebuchet",
        "tremorb": "Tremor",
        "tremorsb": "Tremors",
        "trickortreatb": "Trick or Treat",
        "trustwhortyb": "Trustworthy",
        "tuneupb": "Tune Up",
        "tuskbarrageb": "Tusk Barrage",
        "tuskchargeb": "Tusk Charge",
        "twilightmoonstaffb": "Twilight Moon Staff",
        "twilightswampb": "Twilight Swamp",
        "twinscrollsstartb": "Twin Scrolls",
        "typhoonb": "Typhoon",
        "typhoonmb": "Typhoon",
        "ultraregenerationb": "Ultra Regeneration",
        "umbraldescentmnpb": "Umbraldescentmnpb",
        "undyingembracemnpb": "Undyingembracemnpb",
        "undyingwillb": "Undying Will",
        "unforgivingnatureb": "Unforgiving Nature",
        "ungodlystrengthb": "Ungodly Strength",
        "unholystormb": "Unholy Storm",
        "unholystormmb": "Unholy Storm",
        "unleashedb": "Unleashed",
        "unstablecoreb": "Unstable Core",
        "unstablepowerb": "Unstable Power",
        "untrustwhortyb": "Untrustworthy",
        "unwaveringb": "Unwavering",
        "unwaveringfaithb": "Unwavering Faith",
        "uprootb": "Uproot",
        "upwindb": "Upwind",
        "vaccineb": "Vaccine",
        "valiantdefenderb": "Valiant Defender",
        "vampiricfrenzynpb": "Vampiric Frenzy",
        "vampirictouchb": "Vampiric Touch",
        "vampirictutorb": "Vampiric Tutor",
        "vanishb": "Vanish",
        "vanishinglightb": "Vanishing Light",
        "vanishinglightbresult": "Vanishing Light Echo",
        "vanishinglightbresurged": "Vanishing Light",
        "vanishinglightbresurgedresult": "Vanishing Light Echo",
        "vanishmnpb": "Vanishmnpb",
        "veloguardmnpb": "Veloguardmnpb",
        "vengeancestartb": "Vengeance",
        "vengefulscreechmnpb": "Vengefulscreechmnpb",
        "venomflaskb": "Venom Flask",
        "vexingcrescendob": "Vexing Crescendo",
        "viciousbiteb": "Vicious Bite",
        "vigilanceb": "Vigilance",
        "vigorousb": "Vigorous",
        "vigorousfurymb": "Vigorous Fury",
        "vigorousfurystartb": "Vigorous Fury",
        "vilegasb": "Vile Gas",
        "vilegashb": "Vile Gash",
        "vilegashplusb": "Vile Gash",
        "vilelanceb": "Vile Lance",
        "violentburstb": "Violent Burst",
        "viperstrikeb": "Viper Strike",
        "virulentreactionb": "Virulent Reaction",
        "viscousshieldb": "Viscous Shield",
        "vitalitydrainb": "Vitality Drain",
        "vitalizeb": "Vitalize",
        "vitalizemb": "Vitalize",
        "vitalizingserenadeb": "Vitalizing Serenade",
        "vitalizingserenademb": "Vitalizing Serenade",
        "voidcrushb": "Void Crush",
        "voidgazemnpb": "Voidgazemnpb",
        "voidmemoryb": "Void Memory",
        "voidrepulse": "Voidrepulse",
        "volatilecoreb": "Volatile Core",
        "volleyb": "Volley",
        "warcryb": "Warcry",
        "warcrycrocb": "Warcry",
        "warpaintb": "Warpaint",
        "warriormemoryb": "Warrior Memory",
        "warsealnpb": "Warseal",
        "watergunb": "Water Gun",
        "wateringb": "Watering",
        "waterjetb": "Water Jet",
        "waterpuddleb": "Water Puddle",
        "weakeninggazeb": "Weakening Gaze",
        "weakeninggazekb": "Weakening Gaze",
        "weaponcacheb": "Weapon Cache",
        "webb": "Web",
        "webweaverb": "Webweaver",
        "wellfedb": "Well Fed",
        "whackb": "Whack",
        "whirlwindb": "Whirlwind",
        "whirlwindmb": "Whirlwind",
        "whisperingliesb": "Whispering Lies",
        "whiteflameb": "White Flame",
        "whiteflamesb": "White Flames",
        "wickedcraftsmanb": "Wicked Craftsman",
        "wildbiteb": "Wild Bite",
        "wildchargeb": "Wild Charge",
        "wildclawb": "Wild Claw",
        "wildhuntb": "Wild Hunt",
        "wildhuntmnpb": "Wild Hunt",
        "wildroarb": "Wild Roar",
        "windblessingb": "Wind Blessing",
        "windsofamnesiab": "Winds of Amnesia",
        "windsofremovalmnpb": "Windsofremovalmnpb",
        "wingedhelmetb": "Winged Helmet",
        "wingsofheavenstartb": "Wings Of Heaven",
        "winteriscomingb": "Winter Is Coming",
        "winteriscomingmb": "Winter Is Coming",
        "winterorbb": "Winter Orb",
        "winterorbmb": "Winter Orb",
        "wintersnighttaleb": "Winter's Night Tale",
        "witchscursemnpb": "Witchscursemnpb",
        "witherb": "Wither",
        "witheredprotectionb": "Withered Protection",
        "witheredprotectionbresult": "Withered Protection Echo",
        "witheredprotectionbresurged": "Withered Protection",
        "witheredprotectionbresurgedresult": "Withered Protection Echo",
        "wolfguardb": "Wolf Guard",
        "wolfguardmnpb": "Wolfguardmnpb",
        "woodencrosierb": "Wooden Crosier",
        "woollyshellb": "Woolly Shell",
        "worldinflamesb": "World in Flames",
        "wraithcopyb": "Wraith Copy",
        "wraithcopyplush": "Wraithcopyplush",
        "wraithstealb": "Wraith Steal",
        "wreckingballb": "Wrecking Ball",
        "wrenchb": "Wrench",
        "wristcutterb": "Wristcutter",
        "yangmantrab": "Yang Mantra",
        "yangritualb": "Yang Ritual",
        "yinmantrab": "Yin Mantra",
        "yinritualb": "Yin Ritual",
        "yinyangboltb": "Yin Yang Bolt",
        "zapb": "Zap",
        "zealbarrierb": "Zeal Barrier",
        "zealousprayerb": "Zealous Prayer",
    },
    "Rare": {
        "absorptionrare": "Absorption",
        "acolytetunicrare": "Acolyte Tunic",
        "acrobaticstrikerare": "Acrobatic Strike",
        "adrenalinerare": "Adrenaline",
        "advancedhandbookrare": "Advanced Handbook",
        "aegisrare": "Aegis",
        "agateamuletrare": "Agate Amulet",
        "aimedshotrare": "Aimed Shot",
        "alarmbellrare": "Alarm Bell",
        "albatrosspendantrare": "Albatross Pendant",
        "alchemypotrare": "Alchemy Pot",
        "allinrare": "All In",
        "allseeingamuletrare": "All-seeing Amulet",
        "amberamuletrare": "Amber Amulet",
        "ambidextrousrare": "Ambidextrous",
        "ambushrare": "Ambush",
        "amethystringrare": "Amethyst Ring",
        "ammunitionsrare": "Ammunition",
        "amplifyrare": "Amplify",
        "amuletofprotectionrare": "Amulet of Protection",
        "amuletofspeedrare": "Amulet of Speed",
        "amuletofthornsrare": "Amulet of Thorns",
        "anemicchillnprare": "Anemic Chill",
        "ankhofliferare": "Ankh of Life",
        "anklebiteitemrare": "Ankle Bite",
        "annihilationnprare": "Annihilation",
        "annoyingwhistlerare": "Annoying Whistle",
        "anthemofhoperare": "Anthem of Hope",
        "antiquefigurinerare": "Antique Figurine",
        "apextoothrare": "Apex Tooth",
        "aquamarinebraceletrare": "Aquamarine Bracelet",
        "arcanedrainnprare": "Arcane Drain",
        "architectsringrare": "Architect's Ring",
        "archmagebookrare": "Archmage Book",
        "armageddonrare": "Armageddon",
        "arsenalrare": "Arsenal",
        "ashrare": "Ash",
        "ashstormcorruptionrare": "Ash Storm",
        "ashyrare": "Ashy",
        "ashyskyrare": "Ashy Sky",
        "asmodyrare": "Asmody",
        "assassintoolsrare": "Assassin Tools",
        "avoidancecollarrare": "Avoidance Collar",
        "backlashrare": "Backlash",
        "backstabrare": "Backstab",
        "badauguryrare": "Bad Augury",
        "balladofconquestrare": "Ballad of Conquest",
        "balladofevasionrare": "Ballad of Evasion",
        "balllightningrare": "Ball Lightning",
        "ballofwoolrare": "Ball of Wool",
        "bandagesrare": "Bandages",
        "banerare": "Bane",
        "baptismrare": "Baptism",
        "barbedwirerare": "Barbed Wire",
        "barragerare": "Barrage",
        "barricaderare": "Barricade",
        "barrierrare": "Barrier",
        "bassrare": "Bass",
        "bastionflownprare": "Bastion Flow",
        "bastionrare": "Bastion",
        "batsyrare": "Batsy",
        "battleaxerare": "Battle Axe",
        "battleplanrare": "Battle Plan",
        "battleshoutrare": "Battle Shout",
        "beermugrare": "Beer Mug",
        "bellrare": "Bell",
        "belphyorpiperare": "Belphyor's Pipe",
        "benedictionrare": "Benediction",
        "berserkerclawrare": "Berserker Claw",
        "berserkpotionrare": "Berserk Potion",
        "bettyrare": "Betty",
        "bindinghealrare": "Binding Heal",
        "birdofpreyrare": "Bird of Prey",
        "birdrare": "Bird",
        "blackdeckrare": "Black Deck",
        "blackguardrare": "Blackguard",
        "blackholerare": "Black Hole",
        "blackkarmarare": "Black Karma",
        "blackpyramidrare": "Black Pyramid",
        "bladedancerare": "Blade Dance",
        "bladeflurryrare": "Blade Flurry",
        "bladestormrare": "Blade Storm",
        "bleedoutrare": "Bleed Out",
        "blizzardrare": "Blizzard",
        "bloodalchemynprare": "Blood Alchemy",
        "bloodamuletrare": "Blood Amulet",
        "bloodbathrare": "Bloodbath",
        "bloodblobpetrare": "Blood Blob",
        "blooddguardrare": "Bloodguard",
        "bloodfeedingrare": "Blood Feeding",
        "bloodforbloodrare": "Blood For Blood",
        "bloodgobletrare": "Blood Goblet",
        "bloodlettersfangrare": "Bloodletter's Fang",
        "bloodragerare": "Bloodrage",
        "bloodrainrare": "Blood Rain",
        "bloodseekerrare": "Bloodseeker",
        "bloodsplashpetrare": "Blood Splash",
        "bloodstonerare": "Bloodstone",
        "bloodthirstynprare": "Bloodthirsty",
        "blowgunrare": "Blowgun",
        "bludgeonrare": "Bludgeon",
        "bluefeatherrare": "Blue Feather",
        "blueprintsrare": "Blueprints",
        "bluffrare": "Bluff",
        "blunderblussrare": "Blunderbuss",
        "blurrare": "Blur",
        "boarrare": "Boar",
        "bomblotteryrare": "Bomb Lottery",
        "bombmrare": "Bomb",
        "boneclawsrare": "Bone Claws",
        "boneringrare": "Bone Ring",
        "bonestaffrare": "Bone Staff",
        "bonkhammerrare": "Bonk Hammer",
        "bookofnightmaresrare": "Book of Nightmares",
        "bookofthedeadrare": "Book of the Dead",
        "bookwormrare": "Bookworm",
        "bootsofswiftnessrare": "Boots of Swiftness",
        "bouncingshieldrare": "Bouncing Shield",
        "brassamuletrare": "Brass Amulet",
        "brasslanternrare": "Brass Lantern",
        "breastplaterare": "Breastplate",
        "brigandarmorrare": "Brigand Armor",
        "bronzegearrare": "Bronze Gear",
        "bucketrare": "Bucket",
        "bulkhealrare": "Bulk Heal",
        "bunnyrare": "Bunny",
        "burialmaskrare": "Burial Mask",
        "burningbloodrare": "Burning Blood",
        "burningorbrare": "Burning Orb",
        "burningshotrare": "Burning Shot",
        "burningweaponsrare": "Burning Weapons",
        "butcherblockrare": "Butcher Block",
        "butcheringrare": "Butchering",
        "butcherskniferare": "Butcher's Knife",
        "callofthewildnprare": "Call of the Wild",
        "caltropsrare": "Caltrops",
        "camouflagerare": "Camouflage",
        "capeofsanityrare": "Cape of Sanity",
        "captivatingvoicerare": "Captivating Voice",
        "carnagerare": "Carnage",
        "carprare": "Carp",
        "castlingpetrare": "Castling",
        "cauldronrare": "Cauldron",
        "cauterizerare": "Cauterize",
        "celestialbrillancerare": "Celestial Brilliance",
        "chainhealrare": "Chain Heal",
        "chainlightningrare": "Chain Lightning",
        "chaliceofkingsrare": "Chalice of Kings",
        "chaliceofqueensrare": "Chalice of Queens",
        "challengingshoutrare": "Challenging Shout",
        "champyrare": "Champy",
        "changeweaponrare": "Change Weapon",
        "chantofaccuracyrare": "Chant of Accuracy",
        "chantofinitiativerare": "Chant of Initiative",
        "chaosblobpetrare": "Chaos Blob",
        "chaossplashpetrare": "Chaos Splash",
        "chaoticspearrare": "Chaotic Spear",
        "chaoticwindrare": "Chaotic Wind",
        "chargebatteryrare": "Charge Battery",
        "chargedlungerare": "Charged Lunge",
        "chargedtridentrare": "Charged Trident",
        "chargerare": "Charge",
        "cheeserare": "Cheese",
        "chompyrare": "Chompy",
        "chumpyrare": "Chumpy",
        "circleofhealingrare": "Circle of Healing",
        "citadelrare": "Citadel",
        "clairvoyancerare": "Clairvoyance",
        "clairvoyantscrollrare": "Clairvoyant Scroll",
        "clarityrare": "Clarity",
        "classicaimedshotrare": "Aimed Shot",
        "classicdefendrare": "Defend",
        "classicinterceptrare": "Intercept",
        "classicprecisestrikerare": "Precise Strike",
        "classicrangerarmorrare": "Ranger Armor",
        "classicrendrare": "Rend",
        "classicrupturerare": "Rupture",
        "clearinstructionsrare": "Clear Instructions",
        "cleaverare": "Cleave",
        "clergyamuletrare": "Clergy Amulet",
        "cloackofevasionrare": "Cloak of Evasion",
        "cloackofspeedrare": "Cloak of Speed",
        "cloudsongrare": "Cloudsong",
        "clubrare": "Club",
        "coatofarmsrare": "Coat of Arms",
        "coldbonegobletrare": "Cold Bone Goblet",
        "coldbookrare": "Cold Book",
        "coldburstrare": "Cold Burst",
        "coldhandsrare": "Cold Hands",
        "coldrunerare": "Cold Rune",
        "coldsnaprare": "Cold Snap",
        "colorfulpuddlerare": "Colorful Puddle",
        "colossalblowrare": "Colossal Blow",
        "combatbandagesrare": "Combat Bandages",
        "combustionrare": "Combustion",
        "compassionrare": "Compassion",
        "compassrare": "Compass",
        "condemnationrare": "Condemnation",
        "continuumbladerare": "Continuum Blade",
        "convictionnprare": "Conviction",
        "coolingservosrare": "Cooling Servos",
        "corruptedbladerare": "Corrupted Blade",
        "corruptedplaterare": "Corrupted Plate",
        "corsairhatrare": "Corsair Hat",
        "countsamuletrare": "Count's Amulet",
        "countscloakrare": "Count's Cloak",
        "cracklingcallnprare": "Crackling Call",
        "crankcrossbowrare": "Crank Crossbow",
        "crescentlightrare": "Crescent Light",
        "crescentmoonrare": "Crescent Moon",
        "crimsonraimentrare": "Crimson Raiment",
        "crossbowrare": "Crossbow",
        "crusaderhelmetrare": "Crusader Helmet",
        "crystalballrare": "Crystal Ball",
        "cubydrare": "Cuby",
        "cubyrare": "Cuby",
        "cupcakecardrare": "Cupcake",
        "cupcakerare": "Cupcake",
        "cupofdeathrare": "Cup of Death",
        "curativetherapyrare": "Curative Therapy",
        "cursedcardrare": "Cursed Card",
        "curseddaggerrare": "Cursed Dagger",
        "cursenomiconrare": "Cursenomicon",
        "curseofagonyrare": "Curse of Agony",
        "curseofbloodnprare": "Curse of Blood",
        "curseofdecayrare": "Curse of Decay",
        "curseofelementsrare": "Curse of Elements",
        "curseofexhaustionrare": "Curse of Exhaustion",
        "curseoffragilityrare": "Curse of Fragility",
        "curseofmadnessrare": "Curse of Madness",
        "curseofshadowsrare": "Curse of Shadows",
        "curseoftormentrare": "Curse of Torment",
        "curseofvulnerabilityrare": "Curse of Vulnerability",
        "curseofweaknessrare": "Curse of Weakness",
        "daggerrare": "Dagger",
        "daleyrare": "Daley",
        "darkblobpetrare": "Dark Blob",
        "darkblowrare": "Dark Blow",
        "darkconcoctionrare": "Dark Concoction",
        "darkflameringrare": "Darkflame Ring",
        "darkfuturerare": "Dark Future",
        "darkhoodrare": "Dark Hood",
        "darknessfallsrare": "Darkness Falls",
        "darkoutbreakrare": "Dark Outbreak",
        "darkpactrare": "Dark Pact",
        "darkritualrare": "Dark Ritual",
        "darkspikerare": "Dark Spike",
        "darksplashpetrare": "Dark Splash",
        "dartpouchrare": "Dart Pouch",
        "dawnlightrare": "Dawnlight",
        "deathcoilrare": "Death Coil",
        "deathduelrare": "Death Duel",
        "deathsreachrare": "Death's Reach",
        "debilitaterare": "Debilitate",
        "deepdarknessrare": "Deep Darkness",
        "defendrare": "Defend",
        "defensiveauranprare": "Defensive Aura",
        "deflectrare": "Deflect",
        "dejavurare": "Deja Vu",
        "delayresponserare": "Delay Response",
        "demolishingblowrare": "Demolishing Blow",
        "demonictutorrare": "Demonic Tutor",
        "demoralizingshoutrare": "Demoralizing Shout",
        "desertjamrare": "Desert Jam",
        "desperateplayerrare": "Desperate Prayer",
        "dessertcardrare": "Dessert",
        "dessertrare": "Dessert",
        "destinyrare": "Destiny",
        "destroyergauntletsrare": "Destroyer Gauntlets",
        "detectionrare": "Detection",
        "deterrentshotfloatyrare": "Deterrent Shot",
        "detoxifyrare": "Detoxify",
        "detoxpotionrare": "Detox Potion",
        "devastaterare": "Devastate",
        "diamondringrare": "Diamond Ring",
        "diluterare": "Dilute",
        "dimensionalcrystalrare": "Dimensional Crystal",
        "dirtybandagesrare": "Dirty Bandages",
        "disengagerare": "Disengage",
        "disintegraterare": "Disintegrate",
        "dispelmagicrare": "Dispel Magic",
        "divinationorbrare": "Divination Orb",
        "divineguidancerare": "Divine Guidance",
        "divineinsightrare": "Divine Insight",
        "divineirerare": "Divine Ire",
        "divinepowerrare": "Divine Power",
        "divinestrikerare": "Divine Strike",
        "divinghelmetrare": "Diving Helmet",
        "doityourselfrare": "Do it yourself!",
        "doublestrikerare": "Double Strike",
        "downpouritemrare": "Downpour",
        "dracomancerstaffrare": "Dracomancer Staff",
        "drainliferare": "Drain Life",
        "dreamcatcherrare": "Dreamcatcher",
        "dreamcocoonrare": "Dream Cocoon",
        "dreamsphererare": "Dream Sphere",
        "druidicamuletrare": "Druidic Amulet",
        "dryadmaskrare": "Dryad Mask",
        "dualstrikerare": "Dual Strike",
        "durandalrare": "Durandal",
        "duskforgedarmorrare": "Duskforged Armor",
        "dustbootsrare": "Dustboots",
        "dustdevilringrare": "Dustdevil Ring",
        "dwarvenhelmetrare": "Dwarven Helmet",
        "dynamiterare": "Dynamite",
        "echolocationnprare": "Echolocation",
        "edgeoffuryrare": "Edge of Fury",
        "eerieringrare": "Eerie Ring",
        "eldritchcloakrare": "Eldritch Cloak",
        "eldritchringrare": "Eldritch Ring",
        "eldritchswordrare": "Eldritch Sword",
        "eldritchwandrare": "Eldritch Wand",
        "electricblobpetrare": "Electric Blob",
        "electricdischargerare": "Electric Discharge",
        "electricitymanualrare": "Electricity Manual",
        "electricsplashpetrare": "Electric Splash",
        "electrocuterare": "Electrocute",
        "elementalboltrare": "Elemental Bolt",
        "elementalwardrare": "Elemental Ward",
        "elvencuirassrare": "Elven Cuirass",
        "elvenquiverrare": "Elven Quiver",
        "emberstormrare": "Emberstorm",
        "emeraldnecklacerare": "Emerald Necklace",
        "emeraldstaffrare": "Emerald Staff",
        "empowerrare": "Empower",
        "endlessabyssrare": "Endless Abyss",
        "endlessbagrare": "Endless Bag",
        "energizingserenaderare": "Energizing Serenade",
        "energyshieldrare": "Energy Shield",
        "enervaterare": "Enervate",
        "enragerare": "Enrage",
        "entombrare": "Entomb",
        "entrenchrare": "Entrench",
        "equivalentexchangerare": "Equivalent Exchange",
        "eternalcandlerare": "Eternal Candle",
        "eternallullabyrare": "Eternal Lullaby",
        "evanescencerare": "Evanescence",
        "evaporaterare": "Evaporate",
        "evisceraterare": "Eviscerate",
        "evocationrare": "Evocation",
        "exoticspicesrare": "Exotic Spices",
        "expectedprophecyrare": "Expected Prophecy",
        "exploitopeningsrare": "Exploit Openings",
        "explosiveshotrare": "Explosive Shot",
        "exposearmorrare": "Expose Armor",
        "exsanguinatenprare": "Exsanguinate",
        "faderare": "Fade",
        "faeborgscalerare": "Faeborg Scale",
        "faithringrare": "Faith Ring",
        "familyjewelsrare": "Family Jewels",
        "fanaticismrare": "Fanaticism",
        "fanofknivesrare": "Fan of Knives",
        "farshotrare": "Far Shot",
        "faststrikerare": "Fast Strike",
        "featherearringrare": "Feather Earrings",
        "feintrare": "Feint",
        "fennyrare": "Fenny",
        "ferventringrare": "Fervent Ring",
        "fierywandrare": "Fiery Wand",
        "findweaknessrare": "Find Weakness",
        "fireballrare": "Fireball",
        "fireblastrare": "Fire Blast",
        "firebookrare": "Fire Book",
        "firerunerare": "Fire Rune",
        "firestormrare": "Firestorm",
        "firstaidrare": "First Aid",
        "fishbonecardrare": "Fishbone",
        "fishbonesouprare": "Fishbone Soup",
        "fishcagerare": "Fish Cage",
        "fishingrodrare": "Fishing Rod",
        "fistofthedamnedrare": "Fists of the Damned",
        "flailrare": "Flail",
        "flamestrikerare": "Flamestrike",
        "flamingswordrare": "Flaming Sword",
        "flamyrare": "Flamy",
        "flankingstrikerare": "Flanking Strike",
        "flarerare": "Flare",
        "flashfreezerare": "Flash Freeze",
        "flashhealrare": "Flash Heal",
        "flashrare": "Flash",
        "floatyrare": "Floaty",
        "fluterare": "Flute",
        "foresightrare": "Foresight",
        "forestbannerrare": "Forest Banner",
        "forestcrownrare": "Forest Crown",
        "forkrare": "Fork",
        "fortunetellingrare": "Fortune Telling",
        "fountainpenrare": "Fountain Pen",
        "fourleafcloverrare": "Four Leaf Clover",
        "freeloverrare": "Free Lover",
        "freezecorruptionrare": "Freeze",
        "freezinginkrare": "Freezing Ink",
        "frostaxerare": "Frost Axe",
        "frostboltrare": "Frostbolt",
        "frostfireringrare": "Frostfire Ring",
        "frostguardrare": "Frostguard",
        "frostnovarare": "Frost Nova",
        "frozenarrowsrare": "Frozen Arrows",
        "frozenheirloomrare": "Frozen Heirloom",
        "frozenorbrare": "Frozen Orb",
        "frozentearrare": "Frozen Tear",
        "fsrecho": "FSR echo",
        "fsrechoresult": "FSR Echo Result",
        "fungaloutbreakrare": "Fungal Outbreak",
        "furiousslashrare": "Furious Slash",
        "gardenofthornsrare": "Garden of Thorns",
        "garnetearringsrare": "Garnet Earrings",
        "gauntletsrare": "Gauntlets",
        "geyserrare": "Geyser",
        "gihlrunestonerare": "Gihl Runestone",
        "gildedplaterare": "Gilded Plate",
        "glacialhammerrare": "Glacial Hammer",
        "gladiatorhelmetrare": "Gladiator Helmet",
        "glovesofagilityrare": "Gloves of Agility",
        "glovesrare": "Gloves",
        "goblinamuletrare": "Goblin Amulet",
        "gogglesrare": "Goggles",
        "goldchainrare": "Gold Chain",
        "goldenbellrare": "Golden Bell",
        "goldenchalicerare": "Golden Chalice",
        "goldencloakrare": "Golden Cloak",
        "goldencrossrare": "Golden Cross",
        "goldenharprare": "Golden Harp",
        "goldenlaurelrare": "Golden Laurel",
        "goldringrare": "Gold Ring",
        "greaterhealrare": "Greater Heal",
        "greaterhealthpotionrare": "Greater Health Potion",
        "greatermanapotionrare": "Greater Mana Potion",
        "grimoireofflamesrare": "Grimoire of Flames",
        "grindingwheelrare": "Grinding Wheel",
        "groundslamrare": "Ground Slam",
        "guardianangelrare": "Guardian Angel",
        "guardrare": "Guard",
        "gunshotitemrare": "Gunshot",
        "gunshotscoutrare": "Gunshot",
        "hallucinationrare": "Hallucination",
        "hamstringrare": "Hamstring",
        "handbookrare": "Handbook",
        "harbingerofdeathrare": "Harbinger of Death",
        "harleyrare": "Harley",
        "hatchcorruptrare": "Hatch",
        "hauntnprare": "Haunt",
        "headbuttrare": "Headbutt",
        "healingbookrare": "Healing Book",
        "healingrainrare": "Healing Rain",
        "healingserenaderare": "Healing Serenade",
        "healrare": "Heal",
        "healthpotionrare": "Health Potion",
        "heartamuletrare": "Heart Amulet",
        "heartofthornsrare": "Heart of Thorns",
        "heatwaverare": "Heat Wave",
        "heavenlyarmamentsrare": "Heavenly Armaments",
        "heavenlyblessingrare": "Heavenly Blessing",
        "heavybeltrare": "Heavy Belt",
        "heavystrikerare": "Heavy Strike",
        "heavyweaponryrare": "Heavy Weaponry",
        "hellbladerare": "Hellblade",
        "hellmarkitemrare": "Hell Mark",
        "helmetrare": "Helmet",
        "helpinghandrare": "Helping Hand",
        "hexproofrare": "Hexproof",
        "hiddenweaponrare": "Hidden Weapon",
        "hightchancellorstaffrare": "High Chancellor Staff",
        "hitandrunrare": "Hit and Run",
        "holyaegisrare": "Holy Aegis",
        "holyblastrare": "Holy Blast",
        "holyblobpetrare": "Holy Blob",
        "holybookrare": "Holy Book",
        "holyfirerare": "Holy Fire",
        "holygrailrare": "Holy Grail",
        "holyhammerrare": "Holy Hammer",
        "holynovarare": "Holy Nova",
        "holyripplerare": "Holy Ripple",
        "holyrunerare": "Holy Rune",
        "holyslashwrare": "Holy Slash",
        "holysmiterare": "Holy Smite",
        "holysplashpetrare": "Holy Splash",
        "holystormrare": "Holy Storm",
        "holywaterrare": "Holy Water",
        "hornethelmetrare": "Horned Helmet",
        "hourglassofdeathrare": "Hourglass of Death",
        "howlrare": "Howl",
        "hunterscharmrare": "Hunter's Charm",
        "huntersfangrare": "Hunter's Fang",
        "huntersmarkrare": "Hunter's Mark",
        "hunterswhiprare": "Hunter's Whip",
        "huntingringrare": "Hunting Ring",
        "hurryupitemrare": "Hurry Up",
        "hydraeggrare": "Hydra Egg",
        "hypnoshellrare": "Hypno Shell",
        "hypotermiarare": "Hypothermia",
        "icebarrierrare": "Ice Barrier",
        "icebreakerrare": "Icebreaker",
        "icecometrare": "Ice Comet",
        "icelancerare": "Ice Lance",
        "iceorbrare": "Ice Orb",
        "iceshotrare": "Ice Shot",
        "iciclebarragerare": "Icicle Barrage",
        "iciclelauncheritemrare": "Icicle Launcher",
        "iciclerare": "Icicle",
        "icyblobpetrare": "Icy Blob",
        "icysplashpetrare": "Icy Splash",
        "icyveinsrare": "Icy Veins",
        "icywandrare": "Icy Wand",
        "ignidohscorerare": "Ignidoh's Core",
        "igniscloackrare": "Ignis Cloak",
        "igniterare": "Ignite",
        "imbuedshieldnprare": "Imbued Shield",
        "immolaterare": "Immolate",
        "impalerare": "Impale",
        "impstatuetterare": "Imp Statuette",
        "infuriaterare": "Infuriate",
        "infusecouragerare": "Infuse Courage",
        "infusedgemrare": "Infused Gem",
        "inkshotitemrare": "Ink Shot",
        "inkshotpetrare": "Ink Shot",
        "inkyrare": "Inky",
        "innercombustionrare": "Inner Combustion",
        "innerfirerare": "Inner Fire",
        "innervaterare": "Innervate",
        "interceptrare": "Intercept",
        "intimidaterare": "Intimidate",
        "invigoratingblowrare": "Invigorating Blow",
        "invisibilityrare": "Invisibility",
        "ironcladrare": "Ironclad",
        "ironfortressrare": "Iron Fortress",
        "ironkanaborare": "Iron Kanabo",
        "ironwandrare": "Iron Wand",
        "jaderingrare": "Jade Ring",
        "jellyrare": "Jelly",
        "jewelersringrare": "Jeweler's Ring",
        "jinglebellrare": "Jingle Bell",
        "jollyrogerrare": "Jolly Roger",
        "judicationnprare": "Judication",
        "justicarringrare": "Justicar Ring",
        "kingmakerrare": "Kingmaker",
        "kingscrownrare": "Kingscrownrare",
        "kiteshieldrare": "Heater Shield",
        "krakensushicardrare": "Kraken Sushi",
        "krakensushirare": "Kraken Sushi",
        "lapisnecklacerare": "Lapis Necklace",
        "largepouchrare": "Large Pouch",
        "largeshieldrare": "Kite Shield",
        "lasthoperare": "Last Hope",
        "lastrequiemrare": "Last Requiem",
        "lastrewardrare": "Last Reward",
        "laststandrare": "Last Stand",
        "latchonnprare": "Latch on",
        "lavablobpetrare": "rptd_c_lavablob_name",
        "lavacrystalrare": "Lava Crystal",
        "lavaorbrare": "Lava Orb",
        "lavapotionrare": "Lava Potion",
        "lavasplashpetrare": "rptd_c_lavasplash_name",
        "leapslamrare": "Leap Slam",
        "leatherarmorrare": "Leather Armor",
        "leatherbootsrare": "Leather Boots",
        "leatherglovesrare": "Leather Gloves",
        "lethalshotrare": "Lethal Shot",
        "lianterare": "Lianty",
        "librarianrare": "Librarian",
        "lifebindersashesrare": "Lifebinder's Ashes",
        "lifeessencerare": "Life Essence",
        "lifetaprare": "Life Tap",
        "lightbringerrare": "Lightbringer",
        "lightningbookrare": "Lightning Book",
        "lightningrunerare": "Lightning Rune",
        "lightningspearrare": "Lightning Spear",
        "livingflamerare": "Living Flame",
        "livingforestrare": "Living Forest",
        "lockpicksrare": "Lockpicks",
        "lonelyblobrare": "Lonely Blob",
        "longbowrare": "Long Bow",
        "longevitypotionrare": "Longevity Potion",
        "lostmailrare": "Lost Mail",
        "luckypawrare": "Lucky Paw",
        "luminescencepetrare": "Luminescence",
        "lunaringrare": "Luna Ring",
        "lycheerare": "Lychee",
        "machineoilrare": "Machine Oil",
        "madnessringrare": "Madness Ring",
        "magicmushroomrare": "Magic Mushroom",
        "magictomerare": "Magic Tome",
        "magusstaffrare": "Magus Staff",
        "maimrare": "Maim",
        "maliciouseyerare": "Malicious Eye",
        "managemrare": "Mana Gem",
        "manalooprare": "Mana Loop",
        "manapotionrare": "Mana Potion",
        "manashieldrare": "Mana Shield",
        "manasurgerare": "Mana Surge",
        "maskofangerrare": "Mask of Anger",
        "maskofjoyrare": "Mask of Joy",
        "maskoftolerancerare": "Mask of Tolerance",
        "massdispelrare": "Mass Dispel",
        "massinvisibilityrare": "Mass Invisibility",
        "mateyrare": "Matey",
        "matriarchsclawrare": "Matriarch's Claw",
        "meditaterare": "Meditate",
        "megaphonerare": "Megaphone",
        "melancholyrare": "Melancholy",
        "mentalscavengerspetcastrare": "Mental Scavengers",
        "mentalscavengerspetrare": "Mental Scavengers",
        "mentalscavengersrare": "Mental Scavengers",
        "mentalshakerare": "Mental Shake",
        "merchantbadgerare": "Merchant Badge",
        "mesmericmiragerare": "Mesmeric Mirage",
        "metalblobpetrare": "rptd_c_metalblob_name",
        "metalsplashpetrare": "rptd_c_metalsplash_name",
        "meteoritecorruptionrare": "Meteorite",
        "meteoriterare": "Meteorite",
        "meteorshowerrare": "Meteor Shower",
        "midnightglovesrare": "Midnight Gloves",
        "mildbrothrare": "Mild Broth",
        "mimyrare": "Mimy",
        "mindblastrare": "Mind Blast",
        "mindbookrare": "Mind Book",
        "mindgamerare": "Mind Game",
        "mindpowerrare": "Mind Power",
        "mindpowerrareresult": "Mind Power Echo",
        "mindpowerrareresurged": "Mind Power",
        "mindpowerrareresurgedresult": "Mind Power Echo",
        "mindshardashyrare": "Mind Shard",
        "mindshardrare": "Mind Shard",
        "mindsoulrare": "Mind & Soul",
        "mindstormrare": "Mind Storm",
        "mindstormrareresult": "Mind Storm Echo",
        "mindstormrareresurged": "Mind Storm",
        "mindstormrareresurgedresult": "Mind Storm Echo",
        "mindtwistrare": "Mind Twist",
        "mindvisionsrare": "Mind Visions",
        "minotaurhornrare": "Minotaur Horn",
        "mirecloakrare": "Mirecloak",
        "mirrorimagesrare": "Mirror Images",
        "mirrorofkalandrarare": "Mirror of Kassandra",
        "mixedsaladrare": "Mixed Salad",
        "mjolnirrare": "Mjolnir",
        "mnemrunestonerare": "Mnem Runestone",
        "morningstarrare": "Morning Star",
        "mortalstrikerare": "Mortal Strike",
        "mortarandpestlerare": "Mortar and Pestle",
        "mountainkingrare": "Mountain King",
        "mozzyrare": "Mozzy",
        "multishotrare": "Multishot",
        "musicsheetrare": "Music Sheet",
        "mysticstaffrare": "Mystic Staff",
        "necromancerroberare": "Necromancer Robe",
        "necropotencerare": "Necropotence",
        "necroticburstrare": "Necrotic Burst",
        "netherbladerare": "Netherblade",
        "neurotoxinrare": "Neurotoxin",
        "neverendingstoryrare": "Neverending Story",
        "neverfrostrare": "Neverfrost",
        "nightmarerare": "Nightmare",
        "nightveilrare": "Nightveil",
        "ninjascrollrare": "Ninja Scroll",
        "nobleshieldrare": "Noble Shield",
        "nomadswraprare": "Nomadswraprare",
        "noxiouseruptionrare": "Noxious Eruption",
        "noxiousparasitesrare": "Noxious Parasites",
        "nullifierrare": "Nullifier",
        "obeliskscrollrare": "Obelisk Scroll",
        "obsidiandaggerrare": "Obsidian Dagger",
        "obsidianringrare": "Obsidian Ring",
        "obsidianrodrare": "Obsidian Staff",
        "oculyrare": "Oculy",
        "odeofwarrare": "Ode of War",
        "oldhorseshoerare": "Old Horseshoe",
        "omenofperilrare": "Omen of Peril",
        "omnipotencerare": "Omnipotence",
        "omnisciencerare": "Omniscience",
        "onyxamuletrare": "Onyx Amulet",
        "opalringrare": "Opal Ring",
        "orbofstormsrare": "Orb of Storms",
        "orbyrare": "Orby",
        "osmiumfeetrare": "Osmium Feet",
        "overheatitemrare": "Overheat",
        "overpowerrare": "Overpower",
        "oxidantrare": "Oxidant",
        "oxpeckercharmrare": "Oxpecker Charm",
        "oxyrare": "Oxy",
        "pacifismrare": "Pacifism",
        "painfulthornsmnprare": "Painfulthornsmnprare",
        "painsupresionrare": "Pain Suppression",
        "paladingauntletsrare": "Paladin Gauntlets",
        "palisadeitemrare": "Palisade",
        "panacearare": "Panacea",
        "pancakescardrare": "Pancakes",
        "pancakesrare": "Pancakes",
        "pandemoniumrare": "Pandemonium",
        "pandorasboxrare": "Pandora's Box",
        "parryrare": "Parry",
        "pearlbeltrare": "Pearl Belt",
        "pebblethrowrare": "Pebble Throw",
        "peckpetrare": "Peck",
        "penancerare": "Penance",
        "penitenceringrare": "Penitence Ring",
        "perseverancerare": "Perseverance",
        "pestilencerare": "Pestilence",
        "piercinghowlrare": "Piercing Howl",
        "piousringrare": "Pious Ring",
        "pirategrograre": "Pirate Grog",
        "piratehatrare": "Pirate Hat",
        "plagueshotrare": "Plague Shot",
        "plainspriderare": "Plains Pride",
        "platemailrare": "Platemail",
        "platinumringrare": "Platinum Ring",
        "pointyhatrare": "Pointy Hat",
        "poisoncatalystrare": "Poison Catalyst",
        "poisondartrare": "Poison Dart",
        "poisoneddaggerrare": "Poisoned Dagger",
        "poisoneddaggersrare": "Poisoned Daggers",
        "poisonfieldsrare": "Poison Fields",
        "poisonflaskrare": "Poison Flask",
        "poisonousbloodrare": "Poisonous Blood",
        "poisonousshotrare": "Poisonous Shot",
        "poisonsprayrare": "Poison Spray",
        "pommelrare": "Pommel",
        "powdercaskrare": "Powder Cask",
        "powercoilrare": "Power Coil",
        "powergloverare": "Power Glove",
        "prayerofhealingrare": "Prayer of Healing",
        "prayerofprotectionrare": "Prayer of Protection",
        "precautionnprare": "Precaution",
        "precisestrikerare": "Precise Strike",
        "prescriptionrare": "Prescription",
        "primalnecklacerare": "Primal Necklace",
        "prismaticfieldrare": "Prismatic Field",
        "profanerare": "Profane",
        "prophetstaffrare": "Prophet's Staff",
        "protectfromevilrare": "Protect from Evil",
        "provokerare": "Provoke",
        "psychicdrainnprare": "Psychic Drain",
        "pufferfishrare": "Pufferfish",
        "pulsinghealrare": "Pulsing Heal",
        "pulverizerare": "Pulverize",
        "pummelrare": "Pummel",
        "punchrare": "Punch",
        "puncturerare": "Puncture",
        "purgingrayrare": "Purging Ray",
        "purpletentaclerare": "Purple Tentacle",
        "pushforwardrare": "Push Forward",
        "putrefactionrare": "Putrefaction",
        "pyroblastrare": "Pyroblast",
        "pyromancerroberare": "Pyromancer Robe",
        "quickshotrare": "Quick Shot",
        "quillrainrare": "Quill Rain",
        "quillrare": "Quill",
        "radiantassaultrare": "Radiant Assault",
        "raggeddollrare": "Ragged Doll",
        "raiderslicerrare": "Raider Slicer",
        "raincoatrare": "Raincoat",
        "rainofarrowsrare": "Rain of Arrows",
        "rainrare": "Rain",
        "raisemagerare": "Raise Mage",
        "raisepriestrare": "Raise Priest",
        "raisewarlockrare": "Raise Warlock",
        "rampagerare": "Rampage",
        "rangerarmorrare": "Ranger Armor",
        "rapidfirerare": "Rapid Fire",
        "ravenstaffrare": "Raven Staff",
        "rayoffrostrare": "Ray of Frost",
        "rayofhoperare": "Ray of Hope",
        "razorrare": "Razor",
        "recklesschargerare": "Reckless Charge",
        "recurringnightmarerare": "Recurring Nightmare",
        "redcaperare": "Red Cape",
        "redemptionrare": "Redemption",
        "redfeatherrare": "Red Feather",
        "redsteelcloackrare": "Redsteel Cloak",
        "reforgedcorerare": "Reforged Core",
        "reinforcedarmorrare": "Reinforced Armor",
        "reinforcedsteelrare": "Reinforced Steel",
        "rejuvenationpotionrare": "Rejuvenation Potion",
        "rendrare": "Rend",
        "renewrare": "Renew",
        "repairarmorrare": "Repair Armor",
        "repetitiontrainingrare": "Repetition Training",
        "replenishmentrare": "Replenishment",
        "reprisalrare": "Reprisal",
        "resurrectionrare": "Resurrection",
        "retaliatorrare": "Retaliator",
        "revealingflaskrare": "Revealing Flask",
        "revengerare": "Revenge",
        "reverberantverserare": "Reverberant Verse",
        "reverierare": "Reverie",
        "reveriesgiftrare": "Reveries Gift",
        "rhinohiderare": "Rhino Hide",
        "ricochetrare": "Ricochet",
        "riftclawitemrare": "Rift Claw",
        "riftshardrare": "Rift Shards",
        "riftshieldrare": "Rift Shield",
        "riftyrare": "Rifty",
        "ringoffirerare": "Ring of Fire",
        "ringofhoperare": "Ring of Hope",
        "ringofprotectionrare": "Ring of Protection",
        "ritualdaggerrare": "Ritual Dagger",
        "rocketbootsrare": "Rocket Boots",
        "rockyrare": "Rocky",
        "rosegardenrare": "Rose Garden",
        "roundshieldrare": "Round Shield",
        "royalcoinrare": "Royal Coin",
        "rubyamuletrare": "Ruby Amulet",
        "rubycuirassrare": "Ruby Cuirass",
        "rudderrare": "Rudder",
        "ruinboltrare": "Ruin Bolt",
        "runicdicerare": "Runic Dice",
        "runicringrare": "Runic Ring",
        "rupturerare": "Rupture",
        "rustyarmorrare": "Rusty Armor",
        "rustybootsrare": "Rusty Boots",
        "rustyhookrare": "Rusty Hook",
        "rustyringrare": "Rusty Ring",
        "sacredaxerare": "Sacred Axe",
        "sacredboltrare": "Sacred Bolt",
        "sacredceremonyrare": "Sacred Ceremony",
        "sacredfistpetrare": "Sacred Fist",
        "sacredgroundrare": "Sacred Ground",
        "sacredtabletrare": "Sacred Tablet",
        "safeguardrare": "Safeguard",
        "sahtipendantrare": "Sahti Pendant",
        "saltrare": "Salt",
        "samuraiarmorrare": "Samurai Armor",
        "sanctificationrare": "Sanctification",
        "sanctuaryrare": "Sanctuary",
        "sanguinerushnprare": "Sanguine Rush",
        "sapphireamuletrare": "Sapphire Amulet",
        "sapphireringrare": "Sapphire Ring",
        "sarcasticsonnetrare": "Sarcastic Sonnet",
        "savannahclawrare": "Savannah Claw",
        "savantroberare": "Savant Robe",
        "saveitforlaterrare": "Save It For Later",
        "sawbladerare": "Saw Blade",
        "sawtoothkniferare": "Sawtooth Knife",
        "scarabshieldrare": "Scarab Shield",
        "scarabyrare": "Scaraby",
        "scavengerare": "Scavenge",
        "scholarroberare": "Scholar Robe",
        "scorchedsigilrare": "Scorched Sigil",
        "scorchingrayrare": "Scorching Ray",
        "scorchingshadowsnprare": "Scorching Shadows",
        "screamofresonancerare": "Scream of Resonance",
        "screwdriverrare": "Screwdriver",
        "scrollofdefenserare": "Scroll of Defense",
        "scrollofintellectrare": "Scroll of Intellect",
        "scrollofresurrectionrare": "Scroll of Resurrection",
        "scrollofspeedrare": "Scroll of Speed",
        "scryerstaffrare": "Scryer Staff",
        "scryrare": "Scry",
        "searingblastrare": "Searing Blast",
        "searingdaggerrare": "Searing Dagger",
        "searingnovarare": "Searing Nova",
        "searingtouchrare": "Searing Touch",
        "seashellamuletrare": "Seashell Amulet",
        "seashellrare": "Sea Shell",
        "seashellringrare": "Seashell Ring",
        "secondwindrare": "Second Wind",
        "serenityringrare": "Serenity Ring",
        "setuprare": "Setup",
        "severarteryrare": "Sever Artery",
        "sextantrare": "Sextant",
        "shacklesofwarrare": "Shackles Of War",
        "shadowbindingrare": "Shadow Binding",
        "shadowbladenprare": "Shadow Blade",
        "shadowboltrare": "Shadow Bolt",
        "shadowbookrare": "Shadow Book",
        "shadowcloackrare": "Shadow Cloak",
        "shadowflamerare": "Shadow Flame",
        "shadowmendrare": "Shadow Mend",
        "shadoworbrare": "Shadow Orb",
        "shadowrunerare": "Shadow Rune",
        "shadowsteprare": "Shadowstep",
        "shakeitoffrare": "Shake it off",
        "shardciclerare": "Shardcicle",
        "sharingiscaringrare": "Sharing Is Caring",
        "sharpenedsainprare": "Sharpened Sai",
        "sharpeningkniferare": "Sharpening Knife",
        "sharpenrare": "Sharpen",
        "sharpscimitarrare": "Sharp Scimitar",
        "sharpyrare": "Sharpy",
        "shatterrare": "Shatter",
        "shieldbashrare": "Shield Bash",
        "shieldbreakerrare": "Shield Breaker",
        "shieldchargerare": "Shield Charge",
        "shieldgeneratoritemb": "Shield Generator",
        "shieldofthornsrare": "Shield of Thorns",
        "shieldofwardingrare": "Shield of Warding",
        "shieldslamrare": "Shield Slam",
        "shieldstancerare": "Shield Stance",
        "shieldthrowrare": "Shield Throw",
        "shieldwallrare": "Shield Wall",
        "shiftingscrollrare": "Shifting Scroll",
        "shiningforcerare": "Shining Force",
        "shivrare": "Shiv",
        "shocknovarare": "Shock Nova",
        "shortswordrare": "Short Sword",
        "shoulderplaterare": "Shoulder Plate",
        "shrapnelshotrare": "Shrapnel Shot",
        "sidearmrare": "Sidearm",
        "siegebreakerrare": "Siege Breaker",
        "silverchalicerare": "Silver Chalice",
        "silverringrare": "Silver Ring",
        "simplehatrare": "Simple Hat",
        "singingswordrare": "Singing Sword",
        "siphonliferare": "Siphon Life",
        "skullsplitterrare": "Skullsplitter",
        "slicerare": "Slice",
        "slimyrare": "Slimy",
        "slingshotrare": "Slingshot",
        "slippersrare": "Slippers",
        "smallchestrare": "Small Chest",
        "smallpouchrare": "Small Pouch",
        "smokebombrare": "Smoke Bomb",
        "sneakpeekrare": "Sneak Peek",
        "sneakystrikerare": "Sneaky Strike",
        "snipershotrare": "Sniper Shot",
        "snowfallrare": "Snowfall",
        "soaprare": "Soap",
        "solringrare": "Sol Ring",
        "songofcelerityrare": "Song of Celerity",
        "songofquicknessrare": "Song of Quickness",
        "soulamuletrare": "Soul Amulet",
        "souldrainrare": "Soul Drain",
        "soullanternrare": "Soul Lantern",
        "soulreaverrare": "Soul Reaver",
        "sparkofliferare": "Spark of Life",
        "spearrare": "Spear",
        "spectralcoldrare": "Spectral Cold",
        "spectralmissilesrare": "Spectral Missiles",
        "spicydishcardrare": "Spicy Dish",
        "spicydishrare": "Spicy Dish",
        "spiderqueeneyerare": "Spider Queen Eye",
        "spikedballrare": "Spiked Ball",
        "spikedbracersrare": "Spiked Bracers",
        "spikedshieldrare": "Spiked Shield",
        "spikedshoulderpadsrare": "Spiked Shoulderpads",
        "spikygauntletsrare": "Spiky Gauntlets",
        "spookyrare": "Spooky",
        "sprintrare": "Sprint",
        "spyglassrare": "Spyglass",
        "squallrare": "Squall",
        "stainlesscuirassrare": "Stainless Cuirass",
        "stampederingrare": "Stampede Ring",
        "starrynightrare": "Starry Night",
        "steadfastbootsrare": "Steadfast Boots",
        "steadfastshieldrare": "Steadfast Shield",
        "steelrodrare": "Steel Rod",
        "steelskinrare": "Steelskin",
        "stimulantpillsrare": "Stimulant Pills",
        "stockaderare": "Stockade",
        "stoneamuletrare": "Stone Amulet",
        "stonemaulrare": "Stone Maul",
        "stoneskinrare": "Stoneskin",
        "stormcallerfeatherrare": "Stormcaller Feather",
        "stormcorruptionrare": "Storm",
        "storminabottlerare": "Storm In A Bottle",
        "stormjavelinrare": "Storm Javelin",
        "stormtiararare": "Storm Tiara",
        "stormyrare": "Stormy",
        "strawhatrare": "Straw Hat",
        "strongmojorare": "Strong Mojo",
        "subzerorare": "Sub Zero",
        "sunbeamrare": "Sunbeam",
        "sunderarmorrare": "Sunder Armor",
        "sunspearrare": "Sun Spear",
        "superconductorrare": "Superconductor",
        "suppressionhelmetrare": "Suppression Helmet",
        "surpriseboxrare": "Surprise Box",
        "surprisegiftboxrare": "Surprise Gift Box",
        "sweepingstrikerare": "Sweeping Strike",
        "sweetmelodyrare": "Sweet Melody",
        "tabularasarare": "Tabula Rasa",
        "tacticalthinkingrare": "Tactical Thinking",
        "taintedrodrare": "Tainted Rod",
        "tasteofbloodnprare": "Taste of Blood",
        "tediouspoemrare": "Tedious Poem",
        "tempestrare": "Tempest",
        "templeamuletrare": "Temple Amulet",
        "templelurkerpetcastrare": "Temple Lurker",
        "templelurkerpetrare": "Temple Lurker",
        "templelurkerrare": "Temple Lurker",
        "temporalchainsrare": "Temporal Chains",
        "terrorizerare": "Terrorize",
        "terrorringrare": "Terror Ring",
        "tesseractrare": "Tesseract",
        "theanvilrare": "The Anvil",
        "thedarkonerare": "The Dark One",
        "thedefilerrare": "The Defiler",
        "theencyclopediarare": "The Encyclopedia",
        "thejuggernautrare": "The Juggernaut",
        "theonerare": "The One",
        "thepolluterrare": "The Polluter",
        "theporcupinerare": "The Porcupine",
        "theproficientrare": "The Proficient",
        "thermalamuletrare": "Thermal Amulet",
        "thermalringrare": "Thermal Ring",
        "thewallrare": "The Wall",
        "thewolfslayerrare": "The Wolfslayer",
        "thorneaterwarrrare": "Thorneater",
        "thornproliferationrare": "Thorn Proliferation",
        "thornyringrare": "Thorny Ring",
        "thousandneedlesrare": "Thousand Needles",
        "throwbolasrare": "Throw Bolas",
        "thunderboltrare": "Thunderbolt ",
        "thunderstormrare": "Thunderstorm",
        "tikimaskrare": "Tiki Mask",
        "timepiecerare": "Timepiece",
        "tinycannonrare": "Tiny Cannon",
        "titanfallrare": "Titan Fall",
        "titangauntletsrare": "Titan Gauntlets",
        "tomeofintellectrare": "Tome of Intellect",
        "topazringrare": "Topaz Ring",
        "torchrare": "Torch",
        "tormentofthornsrare": "Torment of Thorns",
        "touristmaprare": "Tourist Map",
        "toxicblobpetrare": "rptd_c_toxicblob_name",
        "toxicrainrare": "Toxic Rain",
        "toxicsplashpetrare": "rptd_c_toxicsplash_name",
        "toxicstrikerare": "Toxic Strike",
        "tracerare": "Trace",
        "transfusionrare": "Transfusion",
        "transmisionrare": "Transmission",
        "traumaticvisionrare": "Traumatic Vision",
        "traumaticvisionrareresult": "Traumatic Vision Echo",
        "traumaticvisionrareresurged": "Traumatic Vision",
        "traumaticvisionrareresurgedresult": "Traumatic Vision Echo",
        "tremorsrare": "Tremors",
        "tribaldrumrare": "Tribal Drum",
        "tribalshieldrare": "Tribal Shield",
        "tuneuprare": "Tune Up",
        "turbanrare": "Turban",
        "turbobootsrare": "Turbo Boots",
        "twilightmoonstaffrare": "Twilight Moon Staff",
        "twilightswamprare": "Twilight Swamp",
        "twinbladesrare": "Twin Blades",
        "tyrantnecklacerare": "Tyrant Necklace",
        "undeathichorrare": "Undeath Ichor",
        "unholyhammerrare": "Unholy Hammer",
        "unholystormrare": "Unholy Storm",
        "unstablepowerrare": "Unstable Power",
        "uprootrare": "Uproot",
        "upwindrare": "Upwind",
        "vampirictouchrare": "Vampiric Touch",
        "vampirictutorrare": "Vampiric Tutor",
        "vanishinglightrare": "Vanishing Light",
        "vanishinglightrareresult": "Vanishing Light Echo",
        "vanishinglightrareresurged": "Vanishing Light",
        "vanishinglightrareresurgedresult": "Vanishing Light Echo",
        "vanishrare": "Vanish",
        "veiledbondsrare": "Veiled Bonds",
        "venomamuletrare": "Venom Amulet",
        "venomfangrare": "Venom Fang",
        "venomflaskrare": "Venom Flask",
        "veteranarmorrare": "Veteran Armor",
        "vexingcrescendorare": "Vexing Crescendo",
        "vigilancerare": "Vigilance",
        "vigorousrare": "Vigorous",
        "vilegasrare": "Vile Gas",
        "vilelancerare": "Vile Lance",
        "vileringrare": "Vile Ring",
        "viperringrare": "Viper Ring",
        "viperstrikerare": "Viper Strike",
        "virulentringrare": "Virulent Ring",
        "visionringrare": "Vision Ring",
        "vitalizerare": "Vitalize",
        "vitalizingserenaderare": "Vitalizing Serenade",
        "voidcrushrare": "Void Crush",
        "volcanicaxerare": "Volcanic Axe",
        "volleyrare": "Volley",
        "voodoodollrare": "Voodoo Doll",
        "warbannerrare": "War Banner",
        "wardrumrare": "Wardrumrare",
        "warhammerrare": "War Hammer",
        "warpaintrare": "Warpaint",
        "warriorcoderare": "Warrior Code",
        "warsealnprare": "Warseal",
        "waterblobpetrare": "rptd_c_waterblob_name",
        "waterholeflaskrare": "Waterhole Flask",
        "waterjetrare": "Water Jet",
        "waterskinrare": "Waterskin",
        "watersplashpetrare": "rptd_c_watersplash_name",
        "watervaserare": "Water Vase",
        "wayfarerssackrare": "Wayfarerssackrare",
        "weaponcacherare": "Weapon Cache",
        "weaponpouchrare": "Weapon Pouch",
        "whirlwindrare": "Whirlwind",
        "whisperingliesrare": "Whispering Lies",
        "wickedcraftsmanrare": "Wicked Craftsman",
        "windsofamnesiarare": "Winds of Amnesia",
        "winebottlerare": "Wine Bottle",
        "wingbladerare": "Wingblade",
        "wingedhelmetrare": "Winged Helmet",
        "wingedwandrare": "Winged Wand",
        "winteriscomingrare": "Winter Is Coming",
        "winterorbrare": "Winter Orb",
        "wintersnighttalerare": "Winter's Night Tale",
        "witheredprotectionrare": "Withered Protection",
        "witheredprotectionrareresult": "Withered Protection Echo",
        "witheredprotectionrareresurged": "Withered Protection",
        "witheredprotectionrareresurgedresult": "Withered Protection Echo",
        "wolfskincloackrare": "Wolfskin Cloak",
        "wolfyrare": "Wolfy",
        "woodencrosierrare": "Wooden Crosier",
        "woollyhatrare": "Woolly Hat",
        "wreckingballrare": "Wrecking Ball",
        "xulrunestonerare": "Xul Runestone",
        "yellowfeatherrare": "Yellow Feather",
        "yggdrasilrootrare": "Yggdrasil Root",
        "yinyangbadgerare": "Yin Yang Badge",
        "yinyangboltrare": "Yin Yang Bolt",
        "ylmerbranchrare": "Ylmer's Branch",
        "yoggercleaverrare": "Yogger's Cleaver",
        "zaprare": "Zap",
    }
};

// 当前阶段以纯英文卡名为准：vanillaCardList 的 value 已是官方英文卡名。
// 中文译名适配留到最后统一处理，届时再按需在此按语言覆盖显示文本。

for (const [id, [tier, name]] of Object.entries(window.ATO_GAME_DATA.catalog)) {
    for (const group of Object.values(vanillaCardList)) delete group[id];
    vanillaCardList[tier][id] = name;
}
var vanillaCards = {};

var cardTypes = [];
var discardCardTypes = [];
var addCardTypes = [];
var addCardList = [];
var cardObj = defaultCard;
var itemObj = defaultItem;
var cardToGainList = [];
var customCards = {};
var cardsAdded = [];
var uploadingCards = {};
var uploadingSprites = {};
var customSprites = {}; // { spriteName: blob object }
var customSpriteObjURLs = {}; // { spriteName: blob url } used because we don't want duplicates (I have no idea how much of an impact it has on users :))
// var customSpriteJSON = {}; // { spriteName: blob as string } used to save to localStorage (though I should be using indexedDB, and will shift there post-June)
var vanillaSprites = {}; // { spriteName: blob object } used because we don't want to save these to localStorage (only limited space!)
var medsLocks = {};
// Card fields that are always identical across the base card and its A/B/rare upgrades.
// Card art already behaves this way; sound and combat VFX belong to the same family, see
// updateDisplay() where a change to any of them is written through to every version.
var sharedAVFields = [
    "Sound", "SoundPreAction", "SoundPreActionFemale",
    "EffectCastCenter", "EffectCaster", "EffectCasterRepeat", "EffectPreAction",
    "EffectTarget", "EffectTrail", "EffectTrailAngle", "EffectTrailRepeat",
    "EffectTrailSpeed", "MoveToCenter", "FlipSprite"
];
var duplicateCard = {};
var hoverCardSVGs = {}; // surely there's a way around this

var db = new Dexie("customContent");

db.version(1).stores({
    sprites: `
        name,
        type,
        blob`,
});

$(window).on("resize", function () {
    resizeWindow();
});

$(document).ready(function () {
    document.title = "AtO Custom Content";
    advancedEffects.init();
    $("select[meds-select-enums]").each(function () {
        var select = $(this);
        $(this).attr("meds-select-enums").split(", ").forEach(function (en) {
            $.each(Enums[en], function (key, value) {
                $('<option/>', { value: key, text: value }).appendTo(select);
            });
        });
    });
    // 卡图选择：原版卡图上千个，原生 <select> 没法搜索，改成「输入框 + 弹层」的可搜索
    // 下拉。隐藏的 #select_sprite_picker 只做值容器（其他代码仍在用它取/写当前卡图）。
    // option 的 value 始终是数据里的 sprite key，显示文本才是中文名。
    var spritePicker = $("#select_sprite_picker");
    var spriteSearch = $("#search_sprite_picker");
    var spriteList = $("#list_sprite_picker");
    var uiLang = (typeof window.atoLang === "function") ? window.atoLang() : "en";
    // 这个 select 带 data-ato-skip（option 文本已是「本地名 (key)」形式，不需要再走
    // 通用词表），所以占位项要手动按语言设置。
    if (uiLang === "zh") {
        spritePicker.find('option[value=""]').text("选择卡图……");
        spriteSearch.attr("placeholder", "搜索卡图…").attr("aria-label", "选择卡图");
    } else if (uiLang === "de") {
        spritePicker.find('option[value=""]').text("Kartenbild wählen…");
        spriteSearch.attr("placeholder", "Kartenbild suchen…").attr("aria-label", "Kartenbild wählen");
    };
    vanillaSpriteList.forEach(function (spriteName) {
        $('<option/>', { value: spriteName, text: spriteDisplayName(spriteName) }).appendTo(spritePicker);
    });
    // 自定义/Secret Sisters 卡图也加入下拉，避免界面里选不到已存在的卡图。
    var extraSprites = (typeof defaultCustomSprites !== "undefined") ? defaultCustomSprites : [];
    extraSprites.forEach(function (spriteName) {
        if (spritePicker.find('option[value="' + spriteName + '"]').length === 0) {
            $('<option/>', { value: spriteName, text: spriteDisplayName(spriteName) }).appendTo(spritePicker);
        }
    });
    // 弹层挂到 body 并改成 position:fixed：编辑面板自己会滚动，留在原地会被裁掉。
    spriteList.addClass("ato-popup").appendTo(document.body);
    var spriteItems = [], spriteMatches = [], spriteActive = -1, spriteTyping = false;
    function spriteCollect() {
        spriteItems = [];
        spritePicker.find("option").each(function () {
            var key = String($(this).val() || "");
            if (!key) return;
            spriteItems.push({ key: key, label: String($(this).text() || key) });
        });
    };
    function spriteLabelOf(key) {
        var k = String(key || "").toLowerCase(), label = "";
        spritePicker.find("option").each(function () {
            if (String($(this).val() || "").toLowerCase() === k) label = String($(this).text() || k);
        });
        return label || k;
    };
    // 输入框窄（卡图所在列只有几厘米），显示时去掉尾巴上的「(key)」，
    // 完整 key 在上面的 #text_sprite 输入框里一直都看得到。
    function spriteShortLabel(key) {
        return spriteLabelOf(key).replace(/\s*[（(][^（）()]*[)）]\s*$/, "");
    };
    function spriteHide() {
        spriteList.addClass("d-none").empty();
        spriteActive = -1;
        spriteMatches = [];
        spriteSearch.attr("aria-expanded", "false");
    };
    function spritePosition() {
        var input = spriteSearch[0];
        if (!input) return;
        var r = input.getBoundingClientRect();
        var gap = 4, pad = 8;
        var below = window.innerHeight - r.bottom - gap - pad;
        var above = r.top - gap - pad;
        var openDown = (below >= 200) || (below >= above);
        var maxH = Math.floor(Math.max(100, Math.min(320, openDown ? below : above)));
        var width = Math.round(Math.max(r.width, 240));
        // 窄屏时输入框可能很靠右，弹层别顶出屏幕
        var left = Math.max(4, Math.min(Math.round(r.left), window.innerWidth - width - 8));
        var css = {
            position: "fixed",
            left: left + "px",
            width: width + "px",
            maxHeight: maxH + "px"
        };
        if (openDown) {
            css.top = Math.round(r.bottom + gap) + "px";
            css.bottom = "auto";
        } else {
            css.top = "auto";
            css.bottom = Math.round(window.innerHeight - r.top + gap) + "px";
        };
        spriteList.css(css);
    };
    function spriteRender(query) {
        var raw = String(query == null ? "" : query);
        var q = raw.trim().toLowerCase();
        spriteMatches = [];
        // 空查询列全部（上千条也只是一次 DOM 拼接，比原生 select 更轻）；
        // 有输入时最多 200 条，避免每次按键都铺满 DOM。
        var limit = q ? 200 : spriteItems.length;
        for (var i = 0; i < spriteItems.length && spriteMatches.length < limit; i++) {
            var it = spriteItems[i];
            if (!q || it.key.indexOf(q) >= 0 || it.label.toLowerCase().indexOf(q) >= 0
                || (spriteZh && it.label.indexOf(raw.trim()) >= 0)) {
                spriteMatches.push(it);
            };
        };
        spriteList.empty();
        if (!spriteMatches.length) {
            spriteList.append($('<div class="ato-combobox-empty"/>').text(spriteZh ? "没有匹配的卡图（回车可直接用输入的名字）" : "No sprite found (press Enter to use the typed name)"));
            spriteActive = -1;
        } else {
            var frag = document.createDocumentFragment();
            spriteMatches.forEach(function (it, idx) {
                var item = document.createElement("div");
                item.className = "ato-combobox-item" + (idx === 0 ? " active" : "");
                item.setAttribute("role", "option");
                item.setAttribute("data-sprite-key", it.key);
                item.title = it.key;
                var nameEl = document.createElement("span");
                nameEl.className = "ato-combobox-name";
                nameEl.textContent = it.label;
                item.appendChild(nameEl);
                frag.appendChild(item);
            });
            spriteList[0].appendChild(frag);
            spriteActive = 0;
        };
        spritePosition();
        spriteList.removeClass("d-none").scrollTop(0);
        spriteSearch.attr("aria-expanded", "true");
    };
    function spriteSync() {
        var key = String($("#text_sprite").val() || "").toLowerCase();
        spriteTyping = false;
        spriteSearch.val(key ? spriteShortLabel(key) : "");
    };
    function spriteSelectKey(key) {
        key = String(key || "").trim().toLowerCase();
        if (!key) { spriteHide(); return; };
        if (spritePicker.find('option[value="' + key.replace(/"/g, '\\"') + '"]').length === 0) {
            $('<option/>', { value: key, text: spriteDisplayName(key) }).appendTo(spritePicker);
        };
        spritePicker.val(key);
        spriteSearch.val(spriteShortLabel(key));
        spriteHide();
        $("#text_sprite").val(key).trigger('input');
    };
    window.atoSpritePickerSync = spriteSync;
    spriteCollect();
    spriteSync();
    spriteSearch.on("focus", function () {
        spriteCollect();
        spriteRender(spriteTyping ? this.value : "");
        if (this.select) this.select();
        if (!spriteTyping) {
            // 把当前卡图滚进可视区
            var cur = String($("#text_sprite").val() || "").toLowerCase();
            for (var i = 0; i < spriteMatches.length; i++) {
                if (spriteMatches[i].key === cur) {
                    spriteActive = i;
                    var items = spriteList.children(".ato-combobox-item").removeClass("active");
                    var el = items.eq(i).addClass("active")[0];
                    if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest" });
                    break;
                };
            };
        };
    });
    spriteSearch.on("input", function () {
        spriteTyping = true;
        spriteCollect();
        spriteRender(this.value);
    });
    spriteSearch.on("keydown", function (ev) {
        if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
            if (spriteList.hasClass("d-none")) spriteRender(this.value);
            if (!spriteMatches.length) return;
            ev.preventDefault();
            var next = spriteActive + (ev.key === "ArrowDown" ? 1 : -1);
            if (next < 0) next = spriteMatches.length - 1;
            if (next >= spriteMatches.length) next = 0;
            spriteActive = next;
            spriteList.children(".ato-combobox-item").removeClass("active").each(function (i) {
                if (i === next) {
                    $(this).addClass("active");
                    if (this.scrollIntoView) this.scrollIntoView({ block: "nearest" });
                };
            });
        } else if (ev.key === "Enter") {
            ev.preventDefault();
            if (!spriteList.hasClass("d-none") && spriteActive >= 0 && spriteMatches[spriteActive]) {
                spriteSelectKey(spriteMatches[spriteActive].key);
            } else if (String(this.value || "").trim()) {
                // 没有匹配项：允许直接使用输入的卡图名（上传的自定义卡图）
                spriteSelectKey(this.value);
            };
        } else if (ev.key === "Escape") {
            spriteHide();
            spriteSync();
        };
    });
    spriteSearch.on("focusout", function (ev) {
        var rt = ev.relatedTarget;
        if (!rt) return;
        if ($(rt).closest("#search_sprite_picker, #list_sprite_picker").length) return;
        spriteHide();
        spriteSync();
    });
    $(document).on("mousedown.atoSpritePicker", function (ev) {
        if (spriteList.hasClass("d-none")) return;
        if ($(ev.target).closest("#search_sprite_picker, #list_sprite_picker").length) return;
        spriteHide();
        spriteSync();
    });
    function spriteFollow() { if (!spriteList.hasClass("d-none")) spritePosition(); };
    window.addEventListener("scroll", spriteFollow, true);
    window.addEventListener("resize", spriteFollow);
    spriteList.on("mousedown", ".ato-combobox-item", function (ev) {
        ev.preventDefault();
        var key = $(this).attr("data-sprite-key");
        if (key) spriteSelectKey(key);
    });
    // #text_sprite 被别处改写（载入卡牌、图库选择）时，输入框跟着刷新
    $("#text_sprite").on("input change", function () {
        if (document.activeElement === spriteSearch[0] && spriteTyping) return;
        spriteSync();
    });
    spritePicker.on('change', function () {
        var key = $(this).val();
        if (!key) { spriteSync(); return; };
        $("#text_sprite").val(key).trigger('input');
        spriteSync();
    });
    var myDefaultAllowList = bootstrap.Tooltip.Default.allowList;
    myDefaultAllowList.table = [];
    myDefaultAllowList.tr = ['style'];
    myDefaultAllowList.td = ['colspan', 'style', 'id', 'class'];
    myDefaultAllowList.th = [];
    myDefaultAllowList.tbody = [];
    myDefaultAllowList.thead = [];
    myDefaultAllowList.div = ['class', 'id', 'style'];
    myDefaultAllowList.svg = ["viewBox", "style", "width", "height"];
    myDefaultAllowList.g = [];
    myDefaultAllowList.foreignObject = ["width", "height", "x", "y"];
    myDefaultAllowList.image = ["width", "height", "x", "y", "xlink:href"];
    myDefaultAllowList.text = ["x", "y", "class", "text-anchor", "dominant-baseline"];

    // 原版卡牌模板有 7700+ 个 ID，但 A/B/Rare 只是同一张卡的升级变体，单独列
    // 出来既冗余又容易让人以为要分开创建。这里按「基础 ID」归组：列表只出现
    // 基础卡，选中后由 UpgradesTo1/2/Rare 自动带上全部升级版本。
    // 隐藏的 #select_new_card_vanilla 仍是真实值容器（其余代码只读它的值）。
    var vanillaPicker = [];
    var vanillaGroups = {};
    var vanillaGroupOrder = [];
    var vanillaNoSet = vanillaCardList.No || {};
    var vanillaSelectEl = $("#select_new_card_vanilla");

    // 变体 ID → 基础 ID。优先按自身卡级剥后缀；再试其它后缀（个别卡的等级标错，
    // 例如 blessedsteelb 被标成 A 升级）；都不成立就自成一档（只有变体、没有本体）。
    function vanillaGroupKey(id, tier) {
        if (tier === "No") return id;
        var cands = [];
        if (tier === "Rare") cands.push(id.replace(/rare$/, ""));
        else if (tier === "B") cands.push(id.replace(/b$/, ""));
        else if (tier === "A") cands.push(id.replace(/a$/, ""));
        cands.push(id.replace(/rare$/, ""), id.replace(/b$/, ""), id.replace(/a$/, ""));
        for (var i = 0; i < cands.length; i++) {
            if (cands[i] !== id && vanillaNoSet.hasOwnProperty(cands[i])) return cands[i];
        };
        return id;
    };
    ["No", "A", "B", "Rare"].forEach(function (tier) {
        Object.keys(vanillaCardList[tier] || {}).forEach(function (cardID) {
            var key = vanillaGroupKey(cardID, tier);
            var cardName = String(vanillaCardList[tier][cardID] || cardID);
            var g = vanillaGroups[key];
            if (!g) {
                g = vanillaGroups[key] = { id: key, name: cardName, tiers: {}, ids: [] };
                vanillaGroupOrder.push(key);
            };
            g.tiers[tier] = true;
            g.ids.push(cardID);
            if (tier === "No" || !g.name) g.name = cardName;
        });
    });
    vanillaPicker = vanillaGroupOrder.map(function (key) {
        var g = vanillaGroups[key];
        // 徽标只提示「还会一起创建哪些升级」，例如 ABC；不参与搜索匹配。
        var extra = "";
        ["A", "B", "Rare"].forEach(function (t) {
            if (g.tiers[t]) extra += (t === "Rare" ? "C" : t);
        });
        // 搜索键包含全部成员 ID，输入变体 ID（如 barragea）也能命中基础卡。
        // zh 只是显示用；name / id 仍是英文，创建出来的卡依旧是英文 key。
        var zh = (typeof window.atoCardName === "function") ? window.atoCardName(g.name, g.id) : g.name;
        return { id: g.id, name: g.name, zh: zh, extra: extra, keys: g.ids.join(" ").toLowerCase() };
    });
    vanillaPicker.sort(function (a, b) {
        return a.name.localeCompare(b.name, undefined, { sensitivity: "base" }) || a.id.localeCompare(b.id);
    });
    vanillaPicker.forEach(function (c) {
        // option 的 text 用中文名（value 仍是英文 ID）；隐藏 select 只是值容器，
        // 但保持文字一致，万一有原生回退也不会露出英文。
        vanillaSelectEl.append($("<option/>").attr("value", c.id).text(c.zh || c.name));
    });
    var vanillaSearch = $("#search_new_card_vanilla");
    var vanillaList = $("#list_new_card_vanilla");
    var vanillaActive = -1;
    var vanillaMatches = [];
    var vanillaTyping = false;
    vanillaSearch.attr("placeholder", (uiLang === "zh")
        ? ("搜索 " + vanillaPicker.length + " 张卡牌…")
        : (uiLang === "de")
            ? (vanillaPicker.length + " Karten durchsuchen…")
            : ("Search " + vanillaPicker.length + " cards..."));
    // 弹层挪到 body 并改成 position:fixed：模态框、#meds-scrollbox 都有 overflow，
    // 留在原地会被裁掉下半截，滚不到底。
    vanillaList.addClass("ato-popup").appendTo(document.body);
    function vanillaLabel(c) {
        return c.zh || c.name;
    };
    function vanillaHide() {
        vanillaList.addClass("d-none").empty();
        vanillaActive = -1;
        vanillaMatches = [];
        vanillaSearch.attr("aria-expanded", "false");
    };
    // 按输入框位置摆放弹层：下方空间够就往下开，否则翻到上方；max-height 跟随
    // 可用空间收缩，保证整块都能看到、滚动条始终可点。
    function vanillaPosition() {
        var input = vanillaSearch[0];
        if (!input) return;
        var r = input.getBoundingClientRect();
        var gap = 4, pad = 8;
        var below = window.innerHeight - r.bottom - gap - pad;
        var above = r.top - gap - pad;
        var openDown = (below >= 200) || (below >= above);
        var maxH = Math.floor(Math.max(100, Math.min(320, openDown ? below : above)));
        var width = Math.max(r.width, 260);
        var css = {
            position: "fixed",
            left: Math.round(r.left) + "px",
            width: Math.round(width) + "px",
            maxHeight: maxH + "px"
        };
        if (openDown) {
            css.top = Math.round(r.bottom + gap) + "px";
            css.bottom = "auto";
        } else {
            css.top = "auto";
            css.bottom = Math.round(window.innerHeight - r.top + gap) + "px";
        };
        vanillaList.css(css);
    };
    function vanillaRender(query) {
        var q = String(query || "").trim().toLowerCase();
        vanillaMatches = [];
        // 空查询要列全部：否则当前选中的卡（比如 Defend）可能排在 200 名之后，
        // 聚焦时无法滚到它。有输入时仍限制 200 条，避免每次按键都铺满 DOM。
        var limit = q ? 200 : vanillaPicker.length;
        // 中文/德语界面下本地化卡名也参与匹配；英文界面只有英文可命中。
        var zhOn = (typeof window.atoIsLocalized === "function") && window.atoIsLocalized();
        for (var i = 0; i < vanillaPicker.length && vanillaMatches.length < limit; i++) {
            var c = vanillaPicker[i];
            if (!q
                || c.name.toLowerCase().indexOf(q) >= 0
                || c.keys.indexOf(q) >= 0
                || (zhOn && c.zh && c.zh.indexOf(query.trim()) >= 0)) {
                vanillaMatches.push(c);
            };
        };
        vanillaList.empty();
        if (!vanillaMatches.length) {
            vanillaList.append($('<div class="ato-combobox-empty"/>').text("No card found"));
            vanillaActive = -1;
        } else {
            var frag = document.createDocumentFragment();
            vanillaMatches.forEach(function (c, idx) {
                var item = document.createElement("div");
                item.className = "ato-combobox-item" + (idx === 0 ? " active" : "");
                item.setAttribute("role", "option");
                item.setAttribute("data-card-id", c.id);
                // 有 400+ 组基础卡重名（如 Aimed Shot 有 4 个 ID），悬停给 ID 便于区分。
                // 这里给的是英文 key 原文（ID 不翻译），说明文字按界面语言走。
                var tiers = c.extra ? c.extra.split("").join("/") : "";
                item.title = zhOn
                    ? ("基础 ID：" + c.id + (tiers ? "　·　同时创建 " + tiers + " 升级版" : ""))
                    : ("Base ID: " + c.id + (tiers ? "  ·  also creates " + tiers + " upgrade(s)" : ""));
                var nameEl = document.createElement("span");
                nameEl.className = "ato-combobox-name";
                nameEl.textContent = c.zh || c.name;
                item.appendChild(nameEl);
                if (c.extra) {
                    // 只做提示：这张基础卡还会一起带上哪些升级版本（A/B/C）
                    var tierEl = document.createElement("span");
                    tierEl.className = "ato-combobox-tier";
                    tierEl.textContent = c.extra;
                    tierEl.title = zhOn
                        ? ("同时创建 " + tiers + " 升级版")
                        : ("Also creates the " + tiers + " upgrade version(s)");
                    item.appendChild(tierEl);
                };
                frag.appendChild(item);
            });
            vanillaList[0].appendChild(frag);
            vanillaActive = 0;
        };
        vanillaPosition();
        vanillaList.removeClass("d-none").scrollTop(0);
        vanillaSearch.attr("aria-expanded", "true");
    };
    function vanillaSyncFromSelect() {
        var id = vanillaSelectEl.val();
        var found = null;
        for (var i = 0; i < vanillaPicker.length; i++) {
            if (vanillaPicker[i].id === id) { found = vanillaPicker[i]; break; }
        };
        vanillaSearch.val(found ? vanillaLabel(found) : (id || ""));
        vanillaTyping = false;
    };
    function vanillaSelectCard(id) {
        if (!vanillaSelectEl.find('option[value="' + id + '"]').length) return;
        vanillaSelectEl.val(id);
        vanillaSyncFromSelect();
        vanillaHide();
        // 交给已有的 change 处理器：勾选 Vanilla 单选并刷新预览
        vanillaSelectEl.trigger("change");
    };
    vanillaSearch.on("focus", function () {
        vanillaRender(vanillaTyping ? this.value : "");
        if (this.select) this.select();
        // 没在输入时，把当前选中的卡滚进可视区：否则输入框写着 Defend，
        // 列表却停在最前面的 a / aa / aaa。
        if (!vanillaTyping) {
            var cur = String(vanillaSelectEl.val() || "");
            var idx = -1;
            for (var i = 0; i < vanillaMatches.length; i++) {
                if (vanillaMatches[i].id === cur) { idx = i; break; };
            };
            if (idx > 0) {
                vanillaActive = idx;
                var items = vanillaList.children(".ato-combobox-item").removeClass("active");
                var el = items.eq(idx).addClass("active")[0];
                if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest" });
            };
        };
    });
    vanillaSearch.on("input", function () {
        vanillaTyping = true;
        vanillaRender(this.value);
    });
    vanillaSearch.on("keydown", function (ev) {
        if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
            if (vanillaList.hasClass("d-none")) vanillaRender(this.value);
            if (!vanillaMatches.length) return;
            ev.preventDefault();
            var next = vanillaActive + (ev.key === "ArrowDown" ? 1 : -1);
            if (next < 0) next = vanillaMatches.length - 1;
            if (next >= vanillaMatches.length) next = 0;
            vanillaActive = next;
            vanillaList.children(".ato-combobox-item").removeClass("active").each(function (i) {
                if (i === next) {
                    $(this).addClass("active");
                    if (this.scrollIntoView) this.scrollIntoView({ block: "nearest" });
                };
            });
        } else if (ev.key === "Enter") {
            if (!vanillaList.hasClass("d-none") && vanillaActive >= 0 && vanillaMatches[vanillaActive]) {
                ev.preventDefault();
                vanillaSelectCard(vanillaMatches[vanillaActive].id);
            };
        } else if (ev.key === "Escape") {
            vanillaHide();
            vanillaSyncFromSelect();
        };
    });
    // 不再用 blur 关列表：点滚动条会让输入框失焦，列表“闪一下就消失”。
    // 改成「点击落在输入框/弹层之外才关」；relatedTarget 为空说明点在滚动条或
    // 不可聚焦的地方，此时不关，交给 document 上的 mousedown 判断。
    vanillaSearch.on("focusout", function (ev) {
        var rt = ev.relatedTarget;
        if (!rt) return;
        if ($(rt).closest("#search_new_card_vanilla, #list_new_card_vanilla").length) return;
        vanillaHide();
        vanillaSyncFromSelect();
    });
    $(document).on("mousedown.atoVanillaPicker", function (ev) {
        if (vanillaList.hasClass("d-none")) return;
        if ($(ev.target).closest("#search_new_card_vanilla, #list_new_card_vanilla").length) return;
        vanillaHide();
        vanillaSyncFromSelect();
    });
    // 弹层是 fixed 定位，容器滚动 / 窗口尺寸变化时要跟着输入框走。
    function vanillaFollow() {
        if (!vanillaList.hasClass("d-none")) vanillaPosition();
    };
    window.addEventListener("scroll", vanillaFollow, true);
    window.addEventListener("resize", vanillaFollow);
    $("#modal_new_card").on("shown.bs.modal", vanillaFollow);
    // 弹层挂在 body 上，弹窗关掉时必须一起收走，否则会浮在页面中间。
    $("#modal_new_card").on("hidden.bs.modal", function () { vanillaHide(); });
    vanillaList.on("mousedown", ".ato-combobox-item", function (ev) {
        ev.preventDefault();
        var id = $(this).attr("data-card-id");
        if (id) vanillaSelectCard(id);
    });
    vanillaSelectEl.on("change", function () { vanillaSyncFromSelect(); });
    vanillaSelectEl.val("defend");
    vanillaSyncFromSelect();

    // #TODO (but after customCards has loaded): add a datalist for discover card IDs
    // for (var a = 0; )
    //$("#text_card_id_add_datalist").append();

    // card type
    $("#btn_card_type_add").on('click', function () {
        var newType = $.trim($("#select_card_type option:selected").val());
        var i = cardTypes.indexOf(newType);
        i === -1 ? cardTypes.push(newType) : cardTypes.splice(i, 1);
        if (cardTypes.length > 1 && cardTypes[0] === "None") { cardTypes.splice(0, 1); };
        updateDisplay();
    });
    $("#btn_card_type_clear").on('click', function () {
        cardTypes = [];
        updateDisplay();
    });

    // discard card type
    $("#btn_discard_card_type_add").on('click', function () {
        var newType = $.trim($("#select_discard_card_type option:selected").val());
        var i = discardCardTypes.indexOf(newType);
        i === -1 ? discardCardTypes.push(newType) : discardCardTypes.splice(i, 1);
        if (discardCardTypes.length > 1 && discardCardTypes[0] === "None") { discardCardTypes.splice(0, 1); };
        updateDisplay();
    });
    $("#btn_discard_card_type_clear").on('click', function () {
        discardCardTypes = [];
        updateDisplay();
    });

    // add card type
    $("#btn_add_card_type_add").on('click', function () {
        var newType = $.trim($("#select_add_card_type option:selected").val());
        var i = addCardTypes.indexOf(newType);
        i === -1 ? addCardTypes.push(newType) : addCardTypes.splice(i, 1);
        if (addCardTypes.length > 1 && addCardTypes[0] === "None") { addCardTypes.splice(0, 1); };
        updateDisplay();
    });
    $("#btn_add_card_type_clear").on('click', function () {
        addCardTypes = [];
        updateDisplay();
    });

    // add card id
    $("#btn_add_card_list_add").on('click', function () {
        var newType = $.trim($("#select_add_card_list_add").val());
        var i = addCardList.indexOf(newType);
        i === -1 ? addCardList.push(newType) : addCardList.splice(i, 1);
        if (addCardList.length > 1 && addCardList[0] === "None") { addCardList.splice(0, 1); };
        updateDisplay();
    });
    $("#btn_add_card_list_clear").on('click', function () {
        addCardList = [];
        updateDisplay();
    });

    // add card id to item
    $("#btn_cardtogainlist_add").on('click', function () {
        var newID = $.trim($("#text_cardtogainlist_add").val());
        var i = cardToGainList.indexOf(newID);
        i === -1 ? cardToGainList.push(newID) : cardToGainList.splice(i, 1);
        updateDisplay();
    });
    $("#btn_cardtogainlist_clear").on('click', function () {
        cardToGainList = [];
        updateDisplay();
    });

    $("#btn_menu_show").on('click', function () {
        if (localStorage.getItem("cardview_open") === "false") {
            localStorage.setItem("cardview_open", true);
        } else {
            localStorage.setItem("cardview_open", false);
        };
        updateCardListDisplay();
    });
    $("#svg_card_side").on('shown.bs.collapse', function () {
        boxfitCard("#svg_card_side");
    });
    $("#btn_menu_list").on('click', function () {
        if (localStorage.getItem("cardlist_open") === "false") {
            localStorage.setItem("cardlist_open", true);
        } else {
            localStorage.setItem("cardlist_open", false);
        };
        updateCardListDisplay();
    });
    $("#btn_menu_download").on('click', function () {
    });

    $("#btn_menu_download").popover({
        html: true,
        content: `<div class="d-flex flex-column w-100">
                        <button id="btn_download_this" class="btn btn-success mb-1" type="button">Card</button>
                        <button id="btn_download_upgrades" class="btn btn-success mb-1" type="button">Card + Upgrades</button>
                        <button id="btn_download_all" class="btn btn-success" type="button">All Cards</button>
                </div>`,
        title: ``,
        sanitize: false,
        trigger: 'click',
        placement: 'bottom'
    });
    $("#btn_menu_download").on('inserted.bs.popover', function () {
        $("#btn_download_this").on('click', async function () {
            atoExportLog.reset();
            var exportName = $("#text_id").val() || "(no id)";
            atoExportLog.info("开始导出当前卡牌：" + exportName);
            var zip = new JSZip();
            zip.folder("Obeliskial_importing").folder("TESTING").folder("card").file($("#text_id").val() + ".json", JSON.stringify(cardExportSnapshot(cardObj), null, 4));
            await addSpriteToZip(zip, cardObj.Sprite);
            zip.generateAsync({ type: "blob", onUpdate: function (meta) { atoExportLog.progress("当前卡牌 ZIP 生成", meta.percent); } }).then(function (content) {
                saveAs(content, exportName + ".zip");
                atoExportLog.info("导出完成：" + exportName + ".zip（" + content.size + " 字节）");
            }).catch(function (err) {
                atoExportLog.error("导出失败：" + err);
            });
            $("#btn_menu_download").popover("hide");
        });
        $("#btn_download_upgrades").on('click', async function () {
            atoExportLog.reset();
            var zip = new JSZip();
            // zip.folder("Obeliskial_importing").folder("TESTING").folder("card").file($("#text_id").val() + ".json", JSON.stringify(cardObj, null, 4));
            var baseCard = customCards.hasOwnProperty(cardObj.BaseCard) ? customCards[cardObj.BaseCard] : cardObj;
            atoExportLog.info("开始导出卡牌及升级版：" + baseCard.ID);
            zip.folder("Obeliskial_importing").folder("TESTING").folder("card").file(baseCard.ID + ".json", JSON.stringify(cardExportSnapshot(baseCard), null, 4));
            const sprites = new Set([baseCard.Sprite]);
            var addedUpgrades = 0;
            if (baseCard.UpgradesTo1.length > 0 && customCards.hasOwnProperty(baseCard.UpgradesTo1)) {
                zip.folder("Obeliskial_importing").folder("TESTING").folder("card").file(baseCard.UpgradesTo1 + ".json", JSON.stringify(cardExportSnapshot(customCards[baseCard.UpgradesTo1]), null, 4));
                atoExportLog.info("已加入升级 A：" + baseCard.UpgradesTo1);
                sprites.add(customCards[baseCard.UpgradesTo1].Sprite);
                addedUpgrades++;
            };
            if (baseCard.UpgradesTo2.length > 0 && customCards.hasOwnProperty(baseCard.UpgradesTo2)) {
                zip.folder("Obeliskial_importing").folder("TESTING").folder("card").file(baseCard.UpgradesTo2 + ".json", JSON.stringify(cardExportSnapshot(customCards[baseCard.UpgradesTo2]), null, 4));
                atoExportLog.info("已加入升级 B：" + baseCard.UpgradesTo2);
                sprites.add(customCards[baseCard.UpgradesTo2].Sprite);
                addedUpgrades++;
            };
            if (baseCard.UpgradesToRare.length > 0 && customCards.hasOwnProperty(baseCard.UpgradesToRare)) {
                zip.folder("Obeliskial_importing").folder("TESTING").folder("card").file(baseCard.UpgradesToRare + ".json", JSON.stringify(cardExportSnapshot(customCards[baseCard.UpgradesToRare]), null, 4));
                atoExportLog.info("已加入腐化升级：" + baseCard.UpgradesToRare);
                sprites.add(customCards[baseCard.UpgradesToRare].Sprite);
                addedUpgrades++;
            };
            await Promise.all(Array.from(sprites, name => addSpriteToZip(zip, name)));
            atoExportLog.info("共 " + (addedUpgrades + 1) + " 张卡牌打包完成，开始生成 ZIP");
            zip.generateAsync({ type: "blob", onUpdate: function (meta) { atoExportLog.progress("卡牌及升级版 ZIP 生成", meta.percent); } }).then(function (content) {
                saveAs(content, baseCard.ID + "_all.zip");
                atoExportLog.info("导出完成：" + baseCard.ID + "_all.zip（" + content.size + " 字节）");
            }).catch(function (err) {
                atoExportLog.error("导出失败：" + err);
            });
            $("#btn_menu_download").popover("hide");
        });
        $("#btn_download_all").on('click', async function () {
            atoExportLog.reset();
            var zip = new JSZip();
            var allIDs = Object.keys(customCards).filter(id => id.trim());
            const spriteNames = new Set();
            atoExportLog.info("开始导出全部卡牌，共 " + allIDs.length + " 张");
            allIDs.forEach(function (cardID) {
                zip.folder("Obeliskial_importing").folder("TESTING").folder("card").file(cardID + ".json", JSON.stringify(cardExportSnapshot(customCards[cardID]), null, 4));
                if (customCards[cardID].Sprite) spriteNames.add(customCards[cardID].Sprite);
            });
            const names = Array.from(spriteNames);
            let sprites = 0;
            for (let start = 0; start < names.length; start += 8) {
                const added = await Promise.all(names.slice(start, start + 8).map(name => addSpriteToZip(zip, name)));
                sprites += added.filter(Boolean).length;
            }
            atoExportLog.info("全部卡牌已加入 ZIP，开始生成文件");
            zip.generateAsync({ type: "blob", onUpdate: function (meta) { atoExportLog.progress("全部卡牌 ZIP 生成", meta.percent); } }).then(function (content) {
                saveAs(content, "customCards.zip");
                atoExportLog.info("导出完成：customCards.zip（" + content.size + " 字节，卡牌 " + allIDs.length + " 张，卡图 " + sprites + " 张）");
            }).catch(function (err) {
                atoExportLog.error("导出失败：" + err);
            });
            $("#btn_menu_download").popover("hide");
        });
    });

    $("#modal_new_card").on('shown.bs.modal', function () {
        var newHTML = "";
        var doneIDs = [];
        Object.keys(customCards).sort().forEach(function (cardID) {
            var card = customCards[cardID];
            if (!(doneIDs.includes(card.ID)) && card.CardUpgraded === "No") {
                newHTML += `<option value="` + card.ID + `">` + cardDisplayName(card) + `</option>`;
                doneIDs.push(card.ID);
            } else if (customCards.hasOwnProperty(card.UpgradedFrom) && !(doneIDs.includes(card.UpgradedFrom))) {
                newHTML += `<option value="` + card.UpgradedFrom + `">` + cardDisplayName(card) + `</option>`;
                doneIDs.push(card.UpgradedFrom);
            } else if (!(doneIDs.includes(card.UpgradedFrom))) {
                newHTML += `<option value="` + card.ID + `">` + cardDisplayName(card) + `</option>`;
                doneIDs.push(card.ID);
            };
        });
        $("#select_new_card_custom").html(newHTML);
        getNewCardObjects();
    });
    $("#modal_sprite_library").on('hidden.bs.modal', function () {
        $("#btn_upload_sprite").prop("disabled", true);
        $("#file_upload_sprite").val("");
    });
    $("#file_upload_sprite").on('input', function () {
        if ($("#file_upload_sprite")[0].files.length > 0) {
            $("#btn_upload_sprite").prop("disabled", false);
        } else {
            $("#btn_upload_sprite").prop("disabled", true);
        };
    });
    $("#btn_upload_sprite").on('click', async function () {
        for (var a = 0; a < $("#file_upload_sprite")[0].files.length; a++) {
            if (!$("#file_upload_sprite")[0].files[a].type === "image/png") {
                continue;
            };
            var spriteName = $("#file_upload_sprite")[0].files[a].name.toLowerCase().replace(".png", "");
            const imgDataURI = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onloadend = async () => {
                    resolve(reader.result);
                };
                reader.onerror = async (err) => {
                    console.log("Error reading file: " + file.name);
                    reject(err);
                };
                reader.readAsDataURL($("#file_upload_sprite")[0].files[a]);
            });
            if (customSprites.hasOwnProperty(spriteName)) {
                // #TODO: "sprite with this name already exists. do you want to overwrite?"
                if ($('[custom-sprite-id="' + spriteName + '"]').length > 0) {
                    $('[custom-sprite-id="' + spriteName + '"]').parent("div.col").remove();
                };
            };
            var res = await resizeAndBlob(imgDataURI, 256, 256);
            await addCustomSprite(spriteName, res);
        };
        $("#file_upload_sprite").val("");
    });
    $("#text_id").on('input', function () {
        $(this).val($(this).val().toLowerCase().replaceAll(" ", ""));
    });
    $("#text_id").on('change', function () {
        $(this).val($(this).val().toLowerCase().replaceAll(" ", ""));
        updateDisplay();
    });
    $('[meds-on-input="lc-update-display"]').on('input', function () {
        $(this).val($(this).val().toLowerCase().replaceAll(" ", ""));
        updateDisplay();
    });
    $('input[id^="check_sv"]').on('input', function () {
        if (!this.checked) return;
        for (const index of [1, 2, 3]) {
            const other = document.getElementById(this.id.replace(/^check_sv\d/, 'check_sv' + index));
            if (other && other !== this) other.checked = false;
        }
    });
    $('#select_dispel_self').on('input', function () {
        if (!this.value || this.value === 'spellsword') $('#amount_dispel_self_percent').val(0);
    });
    $('#amount_dispel_self_percent').on('change', function () {
        this.value = reductionPercent(this.value);
    });
    $('#btn_add_status_change').on('click', () => addStatusChange());
    $('#status_changes').on('input', 'input, select', () => updateDisplay()).on('click', '.status-remove', function () {
        $(this).closest('.status-change').remove();
        updateDisplay();
    });
    $('#btn_status_increase').on('click', setStatusIncrease);
    $('#select_status_increase, #select_status_recipient').on('input', function () {
        const match = selectedStatusIncrease();
        if (match) $('#amount_status_increase').val(match.percent);
    });
    $('#select_auracursesetted, #select_dttx_auracurse').on('input', function () {
        $('#select_auracursesetted, #select_dttx_auracurse').val(this.value);
    });
    $('[meds-on-input="update-display"]').on('input', function () { updateDisplay() });
    $('[meds-on-input="update-new-card"]').on('input', function () { getNewCardObjects(); });
    $('#check_reducehighestcost').on('change', function () {
        if (this.checked) $('#check_reducelowestcost').prop('checked', false);
        updateDisplay();
    });
    $('#check_reducelowestcost').on('change', function () {
        if (this.checked) $('#check_reducehighestcost').prop('checked', false);
        updateDisplay();
    });
    $("#file_new_card_upload").on('input', function () {
        $("#radio_new_card_upload").prop("checked", true);
        getNewCardObjects();
    });
    $("#select_new_card_vanilla").on('change', function () {
        $("#radio_new_card_vanilla").prop("checked", true);
        getNewCardObjects();
    });
    $("#select_new_card_custom").on('change', function () {
        $("#radio_new_card_custom").prop("checked", true);
        getNewCardObjects();
    });
    $("#text_new_card_json").on('keyup', function () {
        $("#radio_new_card_json").prop("checked", true);
        getNewCardObjects();
    });
    $("#text_new_card_json").on('change', function () {
        $("#radio_new_card_json").prop("checked", true);
        getNewCardObjects();
    });
    $("#btn_show_help").on('click', function () {
        bootstrap.Modal.getOrCreateInstance("#modal_help").show();
    });
    $("#btn_show_settings").on('click', function () {
        bootstrap.Modal.getOrCreateInstance("#modal_settings").show();
    });
    $("#btn_menu_new").on('click', function () {
        bootstrap.Modal.getOrCreateInstance("#modal_new_card").show();
        // 初始化预览/隐藏 “Already exists!”：否则打开弹窗时右侧还是上一张卡，
        // 标题栏也会一直显示默认可见的 “Already exists!”。
        getNewCardObjects();
    });
    $("#btn_sprite_library").on('click', function () {
        bootstrap.Modal.getOrCreateInstance("#modal_sprite_library").show();
    });
    $("#btn_menu_delete").popover({
        html: true,
        content: `<div class="btn-group w-100" role="group" aria-label="Delete: yes or no?">
                        <button id="btn_delete_yes" class="btn btn-danger w-50" type="button">Yes</button>
                        <button id="btn_delete_no" class="btn btn-primary w-50" type="button">No</button>
                </div>`,
        title: `Are you sure?`,
        sanitize: false,
        trigger: 'click',
        placement: 'bottom'
    });
    $("#btn_menu_delete").on('inserted.bs.popover', function () {
        $("#btn_delete_yes").on('click', function () {
            if (customCards.hasOwnProperty($("#text_id").val())) {
                delete customCards[$("#text_id").val()]
            };

            cardObj = Object.keys(customCards).length > 0 ? Object.values(customCards)[0] : defaultCard; // don't care if return order not guaranteed
            cardObject2Fields(cardObj);
            updateDisplay();
            $("#btn_menu_delete").popover("hide");
        });
        $("#btn_delete_no").on('click', function () {
            $("#btn_menu_delete").popover("hide");
        });
    });

    $("#btn_delete_all").popover({
        html: true,
        content: `<div class="btn-group w-100" role="group" aria-label="Delete all: yes or no?">
                        <button id="btn_delete_all_yes" class="btn btn-danger w-50" type="button">Yes</button>
                        <button id="btn_delete_all_no" class="btn btn-primary w-50" type="button">No</button>
                </div>`,
        title: `Are you sure?`,
        sanitize: false,
        trigger: 'click',
        placement: 'bottom'
    });
    $("#btn_delete_all").on('inserted.bs.popover', function () {
        $("#btn_delete_all_yes").on('click', function () {
            localStorage.clear();
            db.open().then(() => {
                return db.delete();
            })
            location.reload();
        });
        $("#btn_delete_all_no").on('click', function () {
            $("#btn_delete_all").popover("hide");
        });
    });
    $("#btn_new_card_create").on('click', function () {
        // 不要用按钮文字判断模式：中文界面下 i18n 会把 "Create" 译为"创建"，
        // 旧代码 html() == "Create" 永远为假，导致原版模板一直走 "show" 分支而无法创建。
        var mode = $(this).attr("data-create-mode") || "create";
        newCardCreate(mode);
    });
    $("#btn_new_card_overwrite").on('click', function () {
        newCardCreate("overwrite");
    });
    $("#btn_new_card_copy").on('click', function () {
        newCardCreate("copy");
    });

    $("#btn_create_upgrades").popover({
        html: true,
        content: `<div class="mb-1 text-center">
                        Automatically creates upgrades based&nbsp;on&nbsp;current&nbsp;card.&nbsp;Very&nbsp;basic.
                    </div>
                    <div class="btn-group w-100" role="group" aria-label="Create Upgrades: are you sure?">
                        <button id="btn_create_upgrades_yes" class="btn btn-danger w-50" type="button">Yes</button>
                        <button id="btn_create_upgrades_no" class="btn btn-primary w-50" type="button">No</button>
                    </div>`,
        title: `Are you sure?`,
        sanitize: false,
        trigger: 'click',
        placement: 'bottom'
    });
    $("#btn_create_upgrades").on('inserted.bs.popover', function () {
        $("#btn_create_upgrades_yes").on('click', function () {
            if (["Weapon", "Armor", "Jewelry", "Accesory", "Pet"].includes($("#select_card_class").val())) {
                // console.log("ITEM");
                var newC = Object.assign({}, cardObj);
                newC.ID = newC.ID + "rare";
                newC.UpgradedFrom = cardObj.ID;
                $("#text_upgrades_to_rare").val(newC.ID);
                cardObj.UpgradesToRare = newC.ID;
                newC.CardUpgraded = "Rare";
                newC.UpgradesTo1 = "";
                newC.UpgradesTo2 = "";
                newC.UpgradesToRare = "";
                var itemC = JSON.parse(newC.Item);
                if (itemC.DamageFlatBonusValue > 0) {
                    itemC.DamageFlatBonusValue += 1;
                };
                if (itemC.AuraCurseBonusValue1 > 0) {
                    itemC.AuraCurseBonusValue1 += 1;
                };
                if (itemC.CharacterStatModifiedValue > 0) {
                    itemC.CharacterStatModifiedValue += 1;
                };
                if (itemC.AuraCurseGainValue1 > 0) {
                    itemC.AuraCurseGainValue1 += 1;
                };
                if (itemC.AuraCurseGainSelfValue1 > 0) {
                    itemC.AuraCurseGainSelfValue1 += 1;
                };
                if (itemC.DamageToTarget > 0) {
                    itemC.DamageToTarget += 1;
                };
                bumpItemSpecialValueMultiplier(itemC.DttSpecialValues1, 0.05);
                bumpItemSpecialValueMultiplier(itemC.DttSpecialValues2, 0.05);
                if (itemC.HealQuantity > 0) {
                    itemC.HealQuantity += 1;
                };
                if (itemC.TimesPerCombat > 0) {
                    itemC.TimesPerCombat += 1;
                } else if (itemC.TimesPerTurn > 0) {
                    itemC.TimesPerTurn += 1;
                } else if (itemC.DestroyAfterUses > 0) {
                    itemC.DestroyAfterUses += 1;
                };
                if (itemC.HealFlatBonus > 0) {
                    itemC.HealFlatBonus += 1;
                };
                if (itemC.HealReceivedFlatBonus > 0) {
                    itemC.HealReceivedFlatBonus += 1;
                };
                if (itemC.PercentDiscountShop > 0) {
                    itemC.PercentDiscountShop += 10;
                };
                newC.Item = JSON.stringify(itemC);
                customCards[newC.ID] = newC;
            } else if (hasEnchantmentFields() && cardObj.ItemEnchantment) {
                // console.log("ENCH");
                var newB = Object.assign({}, cardObj);
                newB.ID = newB.ID + "b";
                newB.UpgradedFrom = cardObj.ID;
                $("#text_upgrades_to_b").val(newB.ID);
                cardObj.UpgradesTo2 = newB.ID;
                newB.CardUpgraded = "B";
                newB.UpgradesTo1 = "";
                newB.UpgradesTo2 = "";
                newB.UpgradesToRare = "";
                var itemB = JSON.parse(newB.ItemEnchantment);
                var newA = Object.assign({}, cardObj);
                newA.ID = newA.ID + "a";
                newA.UpgradedFrom = cardObj.ID;
                $("#text_upgrades_to_a").val(newA.ID);
                cardObj.UpgradesTo1 = newA.ID;
                newA.CardUpgraded = "A";
                newA.UpgradesTo1 = "";
                newA.UpgradesTo2 = "";
                newA.UpgradesToRare = "";
                var itemA = JSON.parse(newA.ItemEnchantment);

                if (itemA.DamageFlatBonusValue > 0) {
                    itemA.DamageFlatBonusValue += 1;
                    itemB.DamageFlatBonusValue += 2;
                };
                if (itemA.AuraCurseBonusValue1 > 0) {
                    itemA.AuraCurseBonusValue1 += 1;
                    itemB.AuraCurseBonusValue1 += 2;
                };
                if (itemA.CharacterStatModifiedValue > 0) {
                    itemA.CharacterStatModifiedValue += 1;
                    itemB.CharacterStatModifiedValue += 2;
                };
                if (itemA.AuraCurseGainValue1 > 0) {
                    itemA.AuraCurseGainValue1 += 1;
                    itemB.AuraCurseGainValue1 += 2;
                };
                if (itemA.AuraCurseGainSelfValue1 > 0) {
                    itemA.AuraCurseGainSelfValue1 += 1;
                    itemB.AuraCurseGainSelfValue1 += 2;
                };
                if (itemA.DamageToTarget > 0) {
                    itemA.DamageToTarget += 1;
                    itemB.DamageToTarget += 2;
                };
                bumpItemSpecialValueMultiplier(itemA.DttSpecialValues1, 0.05);
                bumpItemSpecialValueMultiplier(itemB.DttSpecialValues1, 0.10);
                bumpItemSpecialValueMultiplier(itemA.DttSpecialValues2, 0.05);
                bumpItemSpecialValueMultiplier(itemB.DttSpecialValues2, 0.10);
                if (itemA.HealQuantity > 0) {
                    itemA.HealQuantity += 1;
                    itemB.HealQuantity += 2;
                };
                if (itemA.TimesPerCombat > 0) {
                    itemA.TimesPerCombat += 1;
                    itemB.TimesPerCombat += 2;
                } else if (itemA.TimesPerTurn > 0) {
                    itemA.TimesPerTurn += 1;
                    itemB.TimesPerTurn += 2;
                } else if (itemA.DestroyAfterUses > 0) {
                    var base = itemA.DestroyAfterUses;
                    itemA.DestroyAfterUses = Math.trunc(itemA.DestroyAfterUses * 1.2);
                    itemB.DestroyAfterUses = Math.trunc(itemB.DestroyAfterUses * 1.5);
                    if (itemA.DestroyAfterUses == base) {
                        itemA.DestroyAfterUses = base + 1;
                        itemB.DestroyAfterUses = base + 2;
                    };
                };
                if (itemA.HealFlatBonus > 0) {
                    itemA.HealFlatBonus += 1;
                    itemB.HealFlatBonus += 2;
                };
                if (itemA.HealReceivedFlatBonus > 0) {
                    itemA.HealReceivedFlatBonus += 1;
                    itemB.HealReceivedFlatBonus += 2;
                };
                newA.Item = JSON.stringify(itemA);
                newB.Item = JSON.stringify(itemB);
                customCards[newA.ID] = newA;
                customCards[newB.ID] = newB;
            } else {
                // console.log("CARDUPGRADE");
                var newA = Object.assign({}, cardObj);
                var newB = Object.assign({}, cardObj);
                var newC = Object.assign({}, cardObj);
                newA.ID = newA.ID + "a";
                newB.ID = newB.ID + "b";
                newC.ID = newC.ID + "rare";
                newA.UpgradedFrom = cardObj.ID;
                newB.UpgradedFrom = cardObj.ID;
                newC.UpgradedFrom = cardObj.ID;
                $("#text_upgrades_to_a").val(newA.ID);
                $("#text_upgrades_to_b").val(newB.ID);
                $("#text_upgrades_to_rare").val(newC.ID);
                cardObj.UpgradesTo1 = newA.ID;
                cardObj.UpgradesTo2 = newB.ID;
                cardObj.UpgradesToRare = newC.ID;
                newA.CardUpgraded = "A";
                newB.CardUpgraded = "B";
                newC.CardUpgraded = "Rare";
                newA.UpgradesTo1 = "";
                newA.UpgradesTo2 = "";
                newA.UpgradesToRare = "";
                newB.UpgradesTo1 = "";
                newB.UpgradesTo2 = "";
                newB.UpgradesToRare = "";
                newC.UpgradesTo1 = "";
                newC.UpgradesTo2 = "";
                newC.UpgradesToRare = "";
                newC.Vanish = true;
                if (newA.EnergyCost > 0) {
                    newA.EnergyCost = newA.EnergyCost - 1;
                    newC.EnergyCost = newC.EnergyCost - 1;
                } else if (newA.Damage > 0) {
                    newA.Damage = newA.Damage + 2;
                    newC.Damage = newC.Damage + 2;
                    if (newA.Damage2 > 0) {
                        newA.Damage2 = newA.Damage2 + 2;
                        newC.Damage2 = newC.Damage2 + 2;
                    };
                } else if (newA.Heal > 0) {
                    newA.Heal = newA.Heal + 2;
                    newC.Heal = newC.Heal + 2;
                } else if (!newA.Innate) {
                    newA.Innate = true;
                    newC.Innate = true;
                };
                if (newB.Aura !== "" || newB.AuraSelf !== "" || newB.Curse !== "" || newB.CurseSelf !== "") {
                    if (newB.Aura !== "" || newB.AuraSelf !== "") {
                        newB.AuraCharges = newB.AuraCharges + 2;
                        newC.AuraCharges = newC.AuraCharges + 2;
                    };
                    if (newB.Aura2 !== "" || newB.AuraSelf2 !== "") {
                        newB.AuraCharges2 = newB.AuraCharges2 + 2;
                        newC.AuraCharges2 = newC.AuraCharges2 + 2;
                    };
                    if (newB.Aura3 !== "" || newB.AuraSelf3 !== "") {
                        newB.AuraCharges3 = newB.AuraCharges3 + 2;
                        newC.AuraCharges3 = newC.AuraCharges3 + 2;
                    };
                    if (newB.Curse !== "" || newB.CurseSelf !== "") {
                        newB.CurseCharges = newB.CurseCharges + 2;
                        newC.CurseCharges = newC.CurseCharges + 2;
                    };
                    if (newB.Curse2 !== "" || newB.CurseSelf2 !== "") {
                        newB.CurseCharges2 = newB.CurseCharges2 + 2;
                        newC.CurseCharges2 = newC.CurseCharges2 + 2;
                    };
                    if (newB.Curse3 !== "" || newB.CurseSelf3 !== "") {
                        newB.CurseCharges3 = newB.CurseCharges3 + 2;
                        newC.CurseCharges3 = newC.CurseCharges3 + 2;
                    };
                } else if (newB.Vanish) {
                    newB.Vanish = false;
                } else if (newB.TargetType === "Single" && newB.TargetSide !== "Self") {
                    newB.TargetType = "Global";
                    newC.TargetType = "Global";
                };
                customCards[newA.ID] = newA;
                customCards[newB.ID] = newB;
                customCards[newC.ID] = newC;
            };
            $("#btn_create_upgrades").popover("hide");
            updateDisplay();
        });
        $("#btn_create_upgrades_no").on('click', function () {
            $("#btn_create_upgrades").popover("hide");
        });
    });

    $("#btn_new_card_json_clear").on('click', function () {
        $("#text_new_card_json").val("");
        getNewCardObjects();
    });

    $("button[meds-lock]").on('click', function () {
        var locking = false;
        if (!medsLocks.hasOwnProperty(cardObj.BaseCard)) {
            medsLocks[cardObj.BaseCard] = [];
        };
        if (medsLocks[cardObj.BaseCard].includes($(this).attr("meds-lock"))) {
            locking = true;
        };
        if (locking) {
            $(this).removeClass("btn-danger");
            $(this).addClass("btn-success");
            $(this).children("i").removeClass("bi-unlock-fill");
            $(this).children("i").addClass("bi-lock-fill");
            medsLocks[cardObj.BaseCard].splice(medsLocks[cardObj.BaseCard].indexOf($(this).attr("meds-lock")), 1);
        } else {
            $(this).removeClass("btn-success");
            $(this).addClass("btn-danger");
            $(this).children("i").removeClass("bi-lock-fill");
            $(this).children("i").addClass("bi-unlock-fill");
            medsLocks[cardObj.BaseCard].push($(this).attr("meds-lock"));
        };
        localStorage.setItem("medsLocks", JSON.stringify(medsLocks));
    });
    
    $("#check_show_advanced").on('change', function () {
        if ($("#check_show_advanced").is(':checked')) {
            localStorage.setItem("settings_advanced", "true");
        } else {
            localStorage.setItem("settings_advanced", "false");
        };
        updateDisplay();
    });

    $("#check_side_menu_absolute").on('change', function () {
        if ($("#check_side_menu_absolute").is(':checked')) {
            localStorage.setItem("settings_side_menu_absolute", "true");
        } else {
            localStorage.setItem("settings_side_menu_absolute", "false");
        };
        resizeWindow();
    });

    $(window).on("resize", function () {
        updateCardListDisplay();
    });

    startUp();
});

// 卡图显示名：中文界面用官方译名（后附 key 便于识别），英文界面直接用 key。
// value 始终是数据里的 sprite key，不受显示语言影响。
function spriteDisplayName(key) {
    try {
        if (window.__atoI18N && window.__atoI18N.isEnabled && window.__atoI18N.isEnabled()) {
            var uiLang = (typeof window.atoLang === "function") ? window.atoLang() : "zh";
            var name = "";
            if (uiLang === "de") {
                // 德语卡图名取自官方 de_cards（键就是 sprite key）。
                name = (typeof window.atoSpriteName === "function") ? window.atoSpriteName(key, key) : "";
            } else if (window.atoSpriteName) {
                name = window.atoSpriteName(key, key);
            };
            if (name && name !== key) return name + ' (' + key + ')';
        }
    } catch (e) { }
    return key;
}

function reductionPercent(value) {
    return Math.min(100, Math.max(0, Math.trunc(Number(value) || 0)));
}

function statusChanges(entries) {
    if (!Array.isArray(entries)) return [];
    const result = [];
    for (const entry of entries) {
        const name = String(entry?.AuraCurse ?? entry?.auraCurse ?? '').trim().toLowerCase();
        const amount = Number(entry?.ChargesAmount ?? entry?.chargesAmount);
        const target = String(entry?.TargetType ?? entry?.targetType ?? 'Self').toLowerCase();
        if (target !== 'self' && target !== '0') continue;
        if (!name || name === 'none' || !Number.isInteger(amount) || !amount || Math.abs(amount) > 2147483647) continue;
        result.push({ AuraCurse: name, ChargesAmount: amount, TargetType: 'Self' });
    }
    return result;
}

function addStatusChange(entry) {
    const row = document.getElementById('status_change_template').content.firstElementChild.cloneNode(true);
    const choice = row.querySelector('.status-name');
    choice.append(...document.getElementById('select_status_increase').cloneNode(true).children);
    if (entry) {
        choice.value = entry.AuraCurse;
        if (!choice.value) choice.add(new Option(entry.AuraCurse, entry.AuraCurse, false, true));
        row.querySelector('.status-direction').value = Math.sign(entry.ChargesAmount);
        row.querySelector('.status-amount').value = Math.abs(entry.ChargesAmount);
    }
    document.getElementById('status_changes').append(row);
    if (!entry) choice.focus();
}

function statusFormulaSlots() {
    return [1, 2, 3].map(index => ({
        index,
        type: $('#select_sv' + index).val() || 'None',
        name: $('#select_sv' + index + '_aura').val(),
        percent: Number($('#amount_sv' + index + '_modifier').val()),
        bindings: [...document.querySelectorAll(`input[id^="check_sv${index}_"]:checked`)]
    }));
}

function statusEffectSlots() {
    const slots = [];
    for (const kind of ['aura', 'curse']) {
        for (const index of [1, 2, 3]) {
            const key = kind + index;
            slots.push({
                key, kind, effect: kind + (index === 1 ? '' : index),
                self: $('#select_' + key + '_self').val(), target: $('#select_' + key + '_target').val(),
                amount: Number($('#amount_' + key + '_target').val())
            });
        }
    }
    return slots;
}

function statusIncreases(effects, formulas) {
    const result = [];
    const selfCard = $('#select_target_type').val() === 'Self';
    for (const slot of effects) {
        if ((!slot.target && !slot.self) || (slot.target && slot.self)) continue;
        const name = slot.target || slot.self;
        const recipient = selfCard || slot.self ? 'self' : 'target';
        const bindings = formulas.filter(formula => formula.bindings.some(box => box.id === `check_sv${formula.index}_${slot.effect}`));
        if (bindings.length !== 1) continue;
        const [formula] = bindings;
        if (formula.name !== name || !(formula.percent > 0)) continue;
        const own = formula.type === 'AuraCurseYours' && recipient === 'self';
        const target = formula.type === 'AuraCurseTarget' && slot.target;
        if (!own && !target) continue;
        result.push({ name, recipient, slot, formula, percent: formula.percent });
    }
    return result;
}

function selectedStatusIncrease(effects = statusEffectSlots(), formulas = statusFormulaSlots()) {
    const name = $('#select_status_increase').val();
    const recipient = $('#select_status_recipient').val();
    return statusIncreases(effects, formulas).find(entry => entry.name === name && entry.recipient === recipient);
}

function writeStatusFormula(index, type, name, percent) {
    $('#select_sv' + index).val(type);
    $('#select_sv' + index + '_aura').val(name);
    $('#amount_sv' + index + '_modifier').val(percent);
}

function setStatusIncrease() {
    const name = $('#select_status_increase').val();
    if (!name) return alert('Select an aura or curse.');
    const input = document.getElementById('amount_status_increase');
    if (!input.reportValidity()) return;
    const percent = input.valueAsNumber;
    const recipient = $('#select_status_recipient').val();
    const kind = Object.hasOwn(Enums.Aura, name) ? 'aura' : 'curse';
    const effects = statusEffectSlots();
    const formulas = statusFormulaSlots();
    const existing = selectedStatusIncrease(effects, formulas);
    const slot = existing?.slot || effects.find(entry => entry.kind === kind && !entry.target && !entry.self && !entry.amount &&
        !formulas.some(formula => formula.bindings.some(box => box.id === `check_sv${formula.index}_${entry.effect}`)));
    if (!slot) return alert('No free status slot. Existing effects were kept.');
    const type = existing?.formula.type || (recipient === 'self' ? 'AuraCurseYours' : 'AuraCurseTarget');
    const formula = existing && (existing.percent === percent || existing.formula.bindings.length === 1) ? existing.formula :
        formulas.find(entry => entry.type === type && entry.name === name && entry.percent === percent) ||
        formulas.find(entry => entry.type === 'None' && !entry.name && !entry.percent && !entry.bindings.length);
    if (!formula) return alert('No free X formula. Existing effects were kept.');
    if (existing) $('#check_sv' + existing.formula.index + '_' + slot.effect).prop('checked', false);
    const destination = existing ? (slot.self ? 'self' : 'target') : ($('#select_target_type').val() === 'Self' ? 'target' : recipient);
    $('#select_' + slot.key + '_' + destination).val(name);
    writeStatusFormula(formula.index, type, name, percent);
    $('#check_sv' + formula.index + '_' + slot.effect).prop('checked', true);
    updateDisplay();
}

function showStatusIncreases() {
    const selfCard = $('#select_target_type').val() === 'Self';
    const recipient = $('#select_status_recipient');
    if (selfCard || recipient.prop('disabled')) recipient.val(selfCard ? 'self' : 'target');
    recipient.prop('disabled', selfCard);
    const list = $('#status_increases').empty();
    for (const entry of statusIncreases(statusEffectSlots(), statusFormulaSlots())) {
        const group = $('<div class="btn-group btn-group-sm">').appendTo(list);
        const label = $('#select_status_increase option').filter(function () { return this.value === entry.name; }).text();
        const target = $('#select_status_recipient option[value="' + entry.recipient + '"]').text();
        $('<button type="button" class="btn btn-outline-primary">').text(`${target} · ${label} +${entry.percent}%`).on('click', () => {
            $('#select_status_increase').val(entry.name);
            $('#select_status_recipient').val(entry.recipient);
            $('#amount_status_increase').val(entry.percent).trigger('focus');
        }).appendTo(group);
        $('<button type="button" class="btn btn-outline-danger" aria-label="Remove adjustment">×</button>').on('click', () => {
            $('#select_' + entry.slot.key + (entry.slot.self ? '_self' : '_target')).val('');
            $('#amount_' + entry.slot.key + '_target').val(0);
            $('#check_sv' + entry.formula.index + '_' + entry.slot.effect).prop('checked', false);
            if (entry.formula.bindings.length === 1) writeStatusFormula(entry.formula.index, 'None', '', 0);
            updateDisplay();
        }).appendTo(group);
    }
}

function hasNativePetImmortality(id) {
    return ["harleyrare", "templelurkerpetrare", "mentalscavengerspetrare"].includes(String(id).trim().toLowerCase());
}

function syncPetImmortality() {
    const isPet = $("#select_card_class").val() === "Pet";
    const native = isPet && hasNativePetImmortality($("#text_id").val());
    const control = $("#check_pet_immortal");
    if (native || !isPet) control.prop("checked", native);
    control.prop("disabled", native);
    $("#col_pet_immortal").prop("hidden", !isPet);
    $("#pet_immortal_native").prop("hidden", !native);
    $("#pet_immortal_mod").prop("hidden", native || !control.is(":checked"));
}

function cardObject2Fields(card) {
    var t = "";
    // empty fields
    if (Object.entries(card).sort().toString() !== Object.entries(defaultCard).sort().toString()) { cardObject2Fields(defaultCard); };
    itemObj = defaultItem;
    if (card.Item.length > 0) {
        // item/enchantment；1.7.6 导出的 JSON 可能缺字段，用 defaultItem 补齐避免 .length 报错
        itemObj = normalizeItemObj(JSON.parse(card.Item));
    } else if (card.ItemEnchantment.length > 0) {
        itemObj = normalizeItemObj(JSON.parse(card.ItemEnchantment));
    };
    // Enchant Weapons style cards have no ItemEnchantment and discover cards instead.
    $("#check_discovery_enchantment").prop('checked',
        !card.ItemEnchantment && !card.Item && card.AddCard > 0 &&
        (card.CardType === "Enchantment" || (card.CardTypeAux || []).includes("Enchantment")));
    cardTypes = [];
    if (card.CardClass === "Item") {
        $("#select_card_class").val(card.CardType);
    /*} else if (card.CardClass === "Special" && card.CardType === "Enchantment") {
        $("#select_card_class").val("Enchantment");*/
    } else {
        $("#select_card_class").val(card.CardClass);
    };
    $("#select_card_upgraded").val(card.CardUpgraded);
    $("#text_base_card").val(card.BaseCard.toLowerCase());
    $("#text_upgrades_to_a").val(card.UpgradesTo1.toLowerCase());
    $("#text_upgrades_to_b").val(card.UpgradesTo2.toLowerCase());
    $("#text_upgrades_to_rare").val(card.UpgradesToRare.toLowerCase());
    $("#text_name").val(card.CardName);
    // 本地化界面：名称输入框里必须保持英文 key（游戏识别用），悬停给出本地名对照。
    if (typeof window.atoCardName === "function" && typeof window.atoIsLocalized === "function" && window.atoIsLocalized()) {
        var nameHint = window.atoCardName(card.CardName, card.ID);
        var isDeUi = (typeof window.atoLang === "function") && window.atoLang() === "de";
        $("#text_name").attr("title", (nameHint && nameHint !== card.CardName)
            ? ((isDeUi ? "Deutsch: " : "中文名：") + nameHint + (isDeUi ? " (im Spiel bleibt der englische Name)" : "（写入游戏仍为英文 ID / Name）"))
            : (isDeUi ? "Das Spiel erkennt englische IDs – bitte Englisch beibehalten" : "游戏用英文标识，此处请保持英文"));
    } else {
        $("#text_name").removeAttr("title");
    }
    $("#select_card_rarity").val(card.CardRarity);
    $("#text_id").val(card.ID);
    $("#check_pet_immortal").prop("checked", card.PetImmortal === true);
    syncPetImmortality();
    // item
    $("#check_curseditem").prop("checked", itemObj.CursedItem);
    $("#check_passsingleandcharacterrolls").prop("checked", itemObj.PassSingleAndCharacterRolls);
    $("#amount_percentdiscountshop").val(itemObj.PercentDiscountShop);
    $("#amount_percentretentionendgame").val(itemObj.PercentRetentionEndGame);
    if (itemObj.CharacterStatModified === "Speed" && itemObj.CharacterStatModifiedValue != 0) {
        $("#amount_characterstatspeed").val(itemObj.CharacterStatModifiedValue);
    } else if (itemObj.CharacterStatModified2 === "Speed" && itemObj.CharacterStatModifiedValue2 != 0) {
        $("#amount_characterstatspeed").val(itemObj.CharacterStatModifiedValue2);
    } else if (itemObj.CharacterStatModified3 === "Speed" && itemObj.CharacterStatModifiedValue3 != 0) {
        $("#amount_characterstatspeed").val(itemObj.CharacterStatModifiedValue3);
    } else {
        $("#amount_characterstatspeed").val(0);
    };
    if (itemObj.CharacterStatModified === "EnergyTurn" && itemObj.CharacterStatModifiedValue != 0) {
        $("#amount_characterstatenergyperturn").val(itemObj.CharacterStatModifiedValue);
    } else if (itemObj.CharacterStatModified2 === "EnergyTurn" && itemObj.CharacterStatModifiedValue2 != 0) {
        $("#amount_characterstatenergyperturn").val(itemObj.CharacterStatModifiedValue2);
    } else if (itemObj.CharacterStatModified3 === "EnergyTurn" && itemObj.CharacterStatModifiedValue3 != 0) {
        $("#amount_characterstatenergyperturn").val(itemObj.CharacterStatModifiedValue3);
    } else {
        $("#amount_characterstatenergyperturn").val(0);
    };
    $("#amount_maxhealth").val(itemObj.MaxHealth);
    $("#select_resistmodified1").val(itemObj.ResistModified1);
    $("#select_resistmodified2").val(itemObj.ResistModified2);
    $("#select_resistmodified3").val(itemObj.ResistModified3);
    $("#amount_resistmodifiedvalue1").val(itemObj.ResistModifiedValue1);
    $("#amount_resistmodifiedvalue2").val(itemObj.ResistModifiedValue2);
    $("#amount_resistmodifiedvalue3").val(itemObj.ResistModifiedValue3);
    $("#amount_cardsreduced").val(itemObj.CardsReduced);
    $("#select_cardtoreducetype").val(itemObj.CardToReduceType);
    $("#amount_costreducereduction").val(itemObj.CostReduceReduction);
    $("#amount_costreduceenergyrequirement").val(itemObj.CostReduceEnergyRequirement);
    $("#check_reducehighestcost").prop("checked", itemObj.ReduceHighestCost);
    $("#check_reducelowestcost").prop("checked", itemObj.ReduceLowestCost === true);
    $("#check_costreducepermanent").prop("checked", itemObj.CostReducePermanent);
    $("#amount_energyquantity").val(itemObj.EnergyQuantity);
    $("#select_activation").val(itemObj.EmptyHand ? "medsEmptyHand" : itemObj.Activation);
    $("#select_auracursesetted").val(itemObj.AuraCurseSetted === "None" ? "" : itemObj.AuraCurseSetted);
    $("#select_auracursesetted2").val(itemObj.AuraCurseSetted2);
    $("#select_auracursesetted3").val(itemObj.AuraCurseSetted3);
    $("#amount_auracursenumforoneevent").val(itemObj.AuraCurseNumForOneEvent);
    $("#select_castedcardtype").val(itemObj.CastedCardType);
    $("#amount_lowerorequalpercenthp").val(itemObj.LowerOrEqualPercentHP);
    if (itemObj.ExactRound > 0) {
        $("#amount_roundcycle").val(itemObj.ExactRound);
        $("#select_activation_roundcycle").val("onx");
    } else if (itemObj.RoundCycle > 1) {
        $("#amount_roundcycle").val(itemObj.RoundCycle);
        $("#select_activation_roundcycle").val("everyx");
    } else {
        $("#amount_roundcycle").val(0);
        $("#select_activation_roundcycle").val("every");
    };
    $("#amount_timespercombat").val(itemObj.TimesPerCombat);
    $("#amount_timesperturn").val(itemObj.TimesPerTurn);
    $("#amount_destroyafteruses").val(itemObj.DestroyAfterUses);
    $("#amount_destroyturns").val(Number(itemObj.DestroyEndOfTurn || itemObj.DestroyStartOfTurn || 1));
    if (itemObj.DestroyEndOfTurn) {
        $("#select_activation_destroy").val("end");
    } else if (itemObj.DestroyStartOfTurn) {
        $("#select_activation_destroy").val("start");
    } else if (itemObj.DestroyAfterUses > 0) {
        $("#select_activation_destroy").val("afterx");
    } else {
        $("#select_activation_destroy").val("never");
    };
    $("#select_itemtarget").val(itemObj.ItemTarget);

    $("#amount_drawcards").val(itemObj.DrawCards);
    $("#check_drawmultiplybyenergyused").prop("checked", itemObj.DrawMultiplyByEnergyUsed);
    $("#amount_cardnum").val(itemObj.CardNum);
    $("#text_cardtogainlist_add").val("");

    $("#select_cardtogaintype").val(itemObj.CardToGainType);
    cardToGainList = [];
    if (itemObj.CardToGainList.length > 0) {
        cardToGainList = itemObj.CardToGainList;
        $("#select_cardtogainwhat").val("list");
    } else if (itemObj.CardToGain.length > 0) {
        cardToGainList[0] = itemObj.CardToGain;
        $("#select_cardtogainwhat").val("list");
    } else if (itemObj.DuplicateActive) {
        $("#select_cardtogainwhat").val("duplicate");
    } else {
        $("#select_cardtogainwhat").val("type");
    };
    $("#select_carditem_cardplace").val(itemObj.CardPlace);
    $("#check_cardtogain_vanish").prop("checked", itemObj.Vanish);
    t = (itemObj.Permanent ? "" : "T")
    if (itemObj.CostZero) {
        $("#select_cardtogain_costreduction").val("Free" + t);
    } else if (itemObj.CostReduction > 0) {
        $("#select_cardtogain_costreduction").val(itemObj.CostReduction + t);
    } else {
        $("#select_cardtogain_costreduction").val("nochange");
    };
    $("#check_droponly").prop("checked", itemObj.DropOnly);
    $("#check_questitem").prop("checked", itemObj.QuestItem);
    $("#check_onlyadditemtonpcs").prop("checked", itemObj.OnlyAddItemToNPCs);
    $("#amount_effect_caster_delay").val(itemObj.EffectCasterDelay);
    $("#amount_effect_target_delay").val(itemObj.EffectTargetDelay);
    $("#select_modifieddamagetype").val(itemObj.ModifiedDamageType);
    $("#select_damagetotargettype").val(itemObj.DamageToTargetType);
    $("#amount_damagetotarget").val(itemObj.DamageToTarget);
    $("#select_damagetotargettype2").val(itemObj.DamageToTargetType2 || "None");
    $("#amount_damagetotarget2").val(itemObj.DamageToTarget2 || 0);
    $("#check_dttsv1_use").prop("checked", itemObj.DttSpecialValues1.Use);
    $("#select_dttsv1_name").val(itemObj.DttSpecialValues1.Name);
    $("#amount_dttsv1_multiplier").val(itemObj.DttSpecialValues1.Multiplier);
    $("#check_dttsv2_use").prop("checked", itemObj.DttSpecialValues2.Use);
    $("#select_dttsv2_name").val(itemObj.DttSpecialValues2.Name);
    $("#amount_dttsv2_multiplier").val(itemObj.DttSpecialValues2.Multiplier);
    $("#select_dttx_auracurse").val(itemObj.AuraCurseSetted || "");
    $("#check_dttmultiplybyenergyused").prop("checked", itemObj.DTTMultiplyByEnergyUsed);
    $("#select_damageflatbonus").val(itemObj.DamageFlatBonus);
    $("#amount_damageflatbonusvalue").val(itemObj.DamageFlatBonusValue);
    $("#select_damageflatbonus2").val(itemObj.DamageFlatBonus2);
    $("#amount_damageflatbonusvalue2").val(itemObj.DamageFlatBonusValue2);
    $("#select_damageflatbonus3").val(itemObj.DamageFlatBonus3);
    $("#amount_damageflatbonusvalue3").val(itemObj.DamageFlatBonusValue3);
    $("#select_damagepercentbonus").val(itemObj.DamagePercentBonus);
    $("#amount_damagepercentbonusvalue").val(itemObj.DamagePercentBonusValue);
    $("#select_damagepercentbonus2").val(itemObj.DamagePercentBonus2);
    $("#amount_damagepercentbonusvalue2").val(itemObj.DamagePercentBonusValue2);
    $("#select_damagepercentbonus3").val(itemObj.DamagePercentBonus3);
    $("#amount_damagepercentbonusvalue3").val(itemObj.DamagePercentBonusValue3);
    $("#amount_healquantity").val(itemObj.HealQuantity);
    $("#amount_healpercentquantity").val(itemObj.HealPercentQuantity);
    $("#amount_healpercentquantityself").val(itemObj.HealPercentQuantitySelf);
    $("#amount_healflatbonus").val(itemObj.HealFlatBonus);
    $("#amount_healpercentbonus").val(itemObj.HealPercentBonus);
    $("#amount_healreceivedflatbonus").val(itemObj.HealReceivedFlatBonus);
    $("#amount_healreceivedpercentbonus").val(itemObj.HealReceivedPercentBonus);
    $("#select_auracursebonus1").val(itemObj.AuraCurseBonus1);
    $("#amount_auracursebonusvalue1").val(itemObj.AuraCurseBonusValue1);
    $("#select_auracursebonus2").val(itemObj.AuraCurseBonus2);
    $("#amount_auracursebonusvalue2").val(itemObj.AuraCurseBonusValue2);
    $("#select_auracurseimmune1").val(itemObj.AuraCurseImmune1);
    $("#select_auracurseimmune2").val(itemObj.AuraCurseImmune2);
    $("#select_auracursecustom").val("");
    $("#select_auracursecustomac").val("");
    $("#amount_auracursecustommaxcharges").val(0);
    $("#amount_auracursecustomresistances").val(0);
    $("#amount_auracursecustomhealing").val(0);
    if (itemObj.AuraCurseCustomString === "itemCustomTextMaxChargesIncrasedOnEnemies") {
        $("#select_auracursecustom").val("maxcharges");
        $("#select_auracursecustomac").val(itemObj.AuraCurseCustomAC);
        $("#amount_auracursecustommaxcharges").val(itemObj.AuraCurseCustomModValue1);
    } else if (itemObj.AuraCurseCustomString === "itemCustomTextMaxChargesIncrasedOnHeroes") {
        $("#select_auracursecustom").val("maxcharges");
        $("#select_auracursecustomac").val(itemObj.AuraCurseCustomAC);
        $("#amount_auracursecustommaxcharges").val(itemObj.AuraCurseCustomModValue1);
    } else if (itemObj.AuraCurseCustomString === "itemCustomTextAllResistHealingReceived") {
        $("#select_auracursecustom").val("healingresist");
        $("#select_auracursecustomac").val(itemObj.AuraCurseCustomAC);
        $("#amount_auracursecustomresistances").val(itemObj.AuraCurseCustomModValue1);
        $("#amount_auracursecustomhealing").val(itemObj.AuraCurseCustomModValue2);
    } else if (itemObj.AuraCurseCustomString === "itemCustomTextExplodeChargesMonsters") {
        $("#select_auracursecustom").val("maxcharges");
        $("#select_auracursecustomac").val("dark");
        $("#amount_auracursecustommaxcharges").val(itemObj.AuraCurseCustomModValue1);
    };
    $("#select_auracursegainself1").val(itemObj.AuraCurseGainSelf1);
    $("#amount_auracursegainselfvalue1").val(itemObj.AuraCurseGainSelfValue1);
    $("#select_auracursegainself2").val(itemObj.AuraCurseGainSelf2);
    $("#amount_auracursegainselfvalue2").val(itemObj.AuraCurseGainSelfValue2);
    $("#select_auracursegainself3").val(itemObj.AuraCurseGainSelf3);
    $("#amount_auracursegainselfvalue3").val(itemObj.AuraCurseGainSelfValue3);
    $("#select_auracursegain1").val(itemObj.AuraCurseGain1);
    $("#amount_auracursegainvalue1").val(itemObj.AuraCurseGainValue1);
    $("#check_acg1multiplybyenergyused").prop("checked", itemObj.ACG1MultiplyByEnergyUsed);
    $("#select_auracursegain2").val(itemObj.AuraCurseGain2);
    $("#amount_auracursegainvalue2").val(itemObj.AuraCurseGainValue2);
    $("#check_acg2multiplybyenergyused").prop("checked", itemObj.ACG2MultiplyByEnergyUsed);
    $("#select_auracursegain3").val(itemObj.AuraCurseGain3);
    $("#amount_auracursegainvalue3").val(itemObj.AuraCurseGainValue3);
    $("#check_acg3multiplybyenergyused").prop("checked", itemObj.ACG3MultiplyByEnergyUsed);
    $("#amount_chancetodispel").val(itemObj.ChanceToDispel);
    $("#amount_chancetodispelnum").val(itemObj.ChanceToDispelNum);
    // The card's own sound and the item/enchantment sound are two different fields:
    // CardDataNew.sounds.soundHit vs ItemData.itemSound. They used to share one select,
    // so loading an enchantment overwrote card.Sound with the (usually empty) item sound
    // and the exported card ended up silent in game.
    $("#select_sound").val(card.Sound);
    $("#select_effect_caster").val(card.EffectCaster);
    $("#select_effect_target").val(card.EffectTarget);
    $("#select_item_effect_caster").val(itemObj.EffectCaster);
    $("#select_item_effect_target").val(itemObj.EffectTarget);
    $("#select_itemsound").val(itemObj.ItemSound);
    $("#select_effectitemowner").val(itemObj.EffectItemOwner);

    // card
    for (const kind of ["Aura", "Curse"]) {
        const other = kind === "Aura" ? Enums.Curse : Enums.Aura;
        for (const index of [1, 2, 3]) {
            const suffix = index === 1 ? "" : index;
            const control = kind.toLowerCase() + index;
            $("#amount_" + control + "_target").val(card[kind + "Charges" + suffix]);
            for (const target of ["target", "self"]) {
                const id = card[kind + (target === "self" ? "Self" : "") + suffix];
                const select = document.getElementById("select_" + control + "_" + target);
                select.querySelector("option[data-imported]")?.remove();
                if (id && !Object.hasOwn(Enums[kind], id) && Object.hasOwn(other, id)) {
                    const option = new Option(other[id], id);
                    option.dataset.imported = "true";
                    select.add(option);
                }
                select.value = id || "";
            }
        }
    }
    if (card.AutoplayDraw == true) {
        $("#select_autoplay").val("start");
    } else if (card.AutoplayEndTurn == true) {
        $("#select_autoplay").val("end");
    } else {
        $("#select_autoplay").val("no");
    };
    $("#check_autoplay").prop("checked", card.AutoplayDraw);
    cardTypes = [];
    if (card.CardType) cardTypes.push(card.CardType);
    const auxCardTypes = Array.isArray(card.CardTypeAux) ? card.CardTypeAux : [];
    const suppliedTypes = cardTypes.concat(auxCardTypes);
    const inferredAttack = suppliedTypes.some(type => ["Melee_Attack", "Ranged_Attack"].includes(type));
    const inferredSpell = suppliedTypes.some(type => ["Song", "Fire_Spell", "Cold_Spell", "Lightning_Spell", "Mind_Spell", "Shadow_Spell", "Holy_Spell", "Curse_Spell", "Healing_Spell"].includes(type));
    for (var a = 0; a < auxCardTypes.length; a++) {
        const type = auxCardTypes[a];
        if (type === "Attack" && inferredAttack || type === "Spell" && inferredSpell) continue;
        if (type && !cardTypes.includes(type)) cardTypes.push(type);
    };
    $("#amount_damage_1_target").val(card.Damage);
    $("#amount_damage_1_self").val(card.DamageSelf);
    $("#amount_damage_1_sides").val(card.DamageSides);
    $("#select_damage_1_type").val(card.DamageType);
    $("#amount_damage_2_target").val(card.Damage2);
    $("#amount_damage_2_self").val(card.DamageSelf2);
    $("#amount_damage_2_sides").val(card.DamageSides2);
    $("#select_damage_2_type").val(card.DamageType2);
    $("#amount_damage_overcharge").val(card.DamageEnergyBonus);
    $("#amount_discard_cards").val(card.DiscardCard);
    $("#check_discard_random").prop("checked", card.DiscardCardAutomatic);
    $("#select_discard_place").val(card.DiscardCardPlace);
    discardCardTypes = [];
    discardCardTypes[0] = card.DiscardCardType;
    for (var a = 0; a < card.DiscardCardTypeAux.length; a++) {
        discardCardTypes[a + 1] = card.DiscardCardTypeAux[a];
    };
    $("#dispel_auras").val(card.DispelAuras);
    $("#amount_draw_cards").val(card.DrawCard);
    $("#check_effect_cast_center").prop("checked", card.EffectCastCenter);
    $("#check_effect_caster_repeat").prop("checked", card.EffectCasterRepeat);
    $("#select_effect_pre_action").val(card.EffectPreAction);
    $("#select_effect_trail").val(card.EffectTrail);
    $("#select_effect_trail_angle").val(card.EffectTrailAngle);
    $("#select_auracurse1_overcharge").val(card.AcEnergyBonus);
    $("#amount_auracurse1_overcharge").val(card.AcEnergyBonusQuantity);
    $("#select_auracurse2_overcharge").val(card.AcEnergyBonus2);
    $("#amount_auracurse2_overcharge").val(card.AcEnergyBonus2Quantity);
    if (card.DamageEnergyBonus > 0 || card.HealEnergyBonus > 0 || (card.AcEnergyBonus != "" && card.AcEnergyBonusQuantity > 0) || (card.AcEnergyBonus2 != "" && card.AcEnergyBonus2Quantity > 0)) {
        $("#select_repeat").val("Overcharge");
    } else if (card.EffectRepeatMaxBonus > 1) {
        $("#select_repeat").val("RepeatUpToX");
        $("#amount_repeat").val(card.EffectRepeatMaxBonus);
    } else if (card.EffectRepeat > 1) {
        $("#amount_repeat").val(card.EffectRepeat);
        if (card.EffectRepeatTarget == "Chain") {
            $("#select_repeat option[value='Chain']").length == 0 && $("#select_repeat").append(`<option value="Chain">Chain</option>`);
            $("#select_repeat").val("Chain");
        } else if (card.EffectRepeatTarget == "NoRepeat") {
            $("#select_repeat").val("Jump");
            $("#select_repeat option[value='Jump']").length == 0 && $("#select_repeat").append(`<option value="Jump">Jump (+X%)</option>`);
        } else {
            $("#select_repeat").val("RepeatX");
        };
    } else {
        $("#select_repeat").val("NoRepeat");
    };
    $("#amount_repeat_modifier").val(card.EffectRepeatModificator);
    $("#select_repeat_target").val(card.EffectRepeatTarget);
    $("#check_effect_trail_repeat").prop("checked", card.EffectTrailRepeat);
    $("#amount_energy_cost").val(card.EnergyCost);
    $("#amount_energy_recharge").val(card.EnergyRecharge);
    $("#amount_healing_target").val(card.Heal);
    $("#select_dispel_target").val(card.HealAuraCurseName);
    $("#select_dispel_target2").val(card.HealAuraCurseName2);
    $("#select_dispel_target3").val(card.HealAuraCurseName3);
    $("#select_dispel_target4").val(card.HealAuraCurseName4);
    $("#select_dispel_self").val(card.HealAuraCurseSelf || '');
    $("#amount_dispel_self_percent").val(reductionPercent(card.HealAuraCurseSelfPercent)).prop('disabled', !card.HealAuraCurseSelf);
    $('#status_changes').empty();
    statusChanges(card.AuraCurseReduceIncreaseDatas).forEach(addStatusChange);
    $('#select_status_increase').val('');
    $('#select_status_recipient').val('target');
    $('#amount_status_increase').val(100);
    $('#status_increases').empty();
    $("#heal_curses").val(card.HealCurses);
    $("#amount_healing_overcharge").val(card.HealEnergyBonus);
    $("#amount_healing_self").val(card.HealSelf);
    $("#amount_healing_sides").val(card.HealSides);
    $("#check_ignore_block").prop("checked", card.IgnoreBlock);
    $("#check_ignore_block2").prop("checked", card.IgnoreBlock2);
    $("#increase_auras").val(card.IncreaseAuras);
    $("#increase_curses").val(card.IncreaseCurses);
    $("#reduce_auras").val(card.ReduceAuras);
    $("#reduce_curses").val(card.ReduceCurses);
    $("#check_innate").prop("checked", card.Innate);
    $("#amount_look").val(card.LookCards);
    $("#amount_look_discard").val(card.LookCardsDiscardUpTo);
    $("#amount_look_vanish").val(card.LookCardsVanishUpTo);
    $("#amount_self_health_loss").val(card.SelfHealthLoss);
    $("#select_sound_pre_action").val(card.SoundPreAction);
    $("#select_sound_pre_action_female").val(card.SoundPreActionFemale);
    $("#text_sprite").val(card.Sprite);
    // 同步卡图下拉：若当前卡图不在列表（自定义/上传），临时补一个选项以正确显示。
    if (card.Sprite && !Array.from(document.getElementById("select_sprite_picker").options).some(option => option.value === card.Sprite.toLowerCase())) {
        var pickedName = (typeof spriteDisplayName === "function") ? spriteDisplayName(card.Sprite.toLowerCase()) : card.Sprite;
        $('<option/>', { value: card.Sprite.toLowerCase(), text: pickedName }).appendTo($("#select_sprite_picker"));
    }
    $("#select_sprite_picker").val(card.Sprite ? card.Sprite.toLowerCase() : "");
    if (typeof window.atoSpritePickerSync === "function") window.atoSpritePickerSync();
    $("#steal_auras").val(card.StealAuras);
    $("#transfer_curses").val(card.TransferCurses);
    if (card.TargetPosition == "Front" && $("#select_target_position option[value='Front']").length == 0) { $("#select_target_position").append(`<option value="Front">Front</option>`); };
    if (card.TargetPosition == "Middle" && $("#select_target_position option[value='Middle']").length == 0) { $("#select_target_position").append(`<option value="Middle">Middle</option>`); };
    if (card.TargetPosition == "Back" && $("#select_target_position option[value='Back']").length == 0) { $("#select_target_position").append(`<option value="Back">Back</option>`); };
    $("#select_target_position").val(card.TargetPosition);
    if (card.TargetType == "Global") {
        switch (card.TargetSide) {
            case "Enemy":
                $("#select_target_type").val("AllMonsters");
                break;
            case "Friend":
                $("#select_target_type").val("AllHeroes");
                break;
            default:
                $("#select_target_type").val("Global");
                break;
        };
    } else {
        switch (card.TargetSide) {
            case "Enemy":
                $("#select_target_type").val("AnyMonster");
                break;
            case "Friend":
                $("#select_target_type").val("AnyHero");
                break;
            case "Anyone":
                $("#select_target_type").val("Anyone");
                break;
            case "Self":
                $("#select_target_type").val("Self");
                break;
            case "FriendNotSelf":
                $("#select_target_type").val("OtherHero");
                break;
        };
    };
    $("#check_vanish").prop("checked", card.Vanish);
    $("#amount_gold").val(card.GoldGainQuantity);
    $("#amount_shards").val(card.ShardsGainQuantity);
    $("#select_requires").val(card.EffectRequired);
    $("#check_sv1_aura").prop('checked', card.AuraChargesSpecialValue1);
    $("#check_sv2_aura").prop('checked', card.AuraChargesSpecialValue2);
    $("#check_sv3_aura").prop('checked', card.AuraChargesSpecialValueGlobal);
    $("#check_sv1_aura2").prop('checked', card.AuraCharges2SpecialValue1);
    $("#check_sv2_aura2").prop('checked', card.AuraCharges2SpecialValue2);
    $("#check_sv3_aura2").prop('checked', card.AuraCharges2SpecialValueGlobal);
    $("#check_sv1_aura3").prop('checked', card.AuraCharges3SpecialValue1);
    $("#check_sv2_aura3").prop('checked', card.AuraCharges3SpecialValue2);
    $("#check_sv3_aura3").prop('checked', card.AuraCharges3SpecialValueGlobal);
    $("#check_sv1_curse").prop('checked', card.CurseChargesSpecialValue1);
    $("#check_sv2_curse").prop('checked', card.CurseChargesSpecialValue2);
    $("#check_sv3_curse").prop('checked', card.CurseChargesSpecialValueGlobal);
    $("#check_sv1_curse2").prop('checked', card.CurseCharges2SpecialValue1);
    $("#check_sv2_curse2").prop('checked', card.CurseCharges2SpecialValue2);
    $("#check_sv3_curse2").prop('checked', card.CurseCharges2SpecialValueGlobal);
    $("#check_sv1_curse3").prop('checked', card.CurseCharges3SpecialValue1);
    $("#check_sv2_curse3").prop('checked', card.CurseCharges3SpecialValue2);
    $("#check_sv3_curse3").prop('checked', card.CurseCharges3SpecialValueGlobal);
    $("#check_sv1_damage").prop('checked', card.DamageSpecialValue1);
    $("#check_sv2_damage").prop('checked', card.DamageSpecialValue2);
    $("#check_sv3_damage").prop('checked', card.DamageSpecialValueGlobal);
    $("#check_sv1_damage2").prop('checked', card.Damage2SpecialValue1);
    $("#check_sv2_damage2").prop('checked', card.Damage2SpecialValue2);
    $("#check_sv3_damage2").prop('checked', card.Damage2SpecialValueGlobal);
    $("#check_sv1_heal_self").prop('checked', card.HealSelfSpecialValue1);
    $("#check_sv2_heal_self").prop('checked', card.HealSelfSpecialValue2);
    $("#check_sv3_heal_self").prop('checked', card.HealSelfSpecialValueGlobal);
    $("#check_sv1_heal").prop('checked', card.HealSpecialValue1);
    $("#check_sv2_heal").prop('checked', card.HealSpecialValue2);
    $("#check_sv3_heal").prop('checked', card.HealSpecialValueGlobal);
    $("#check_sv1_health_loss").prop('checked', card.SelfHealthLossSpecialValue1);
    $("#check_sv2_health_loss").prop('checked', card.SelfHealthLossSpecialValue2);
    $("#check_sv3_health_loss").prop('checked', card.SelfHealthLossSpecialGlobal);
    $("#check_sv3_draw_card").prop('checked', card.DrawCardSpecialValueGlobal);
    $("#check_sv3_energy_recharge").prop('checked', card.EnergyRechargeSpecialValueGlobal);
    $("#select_sv1_aura").val(card.SpecialAuraCurseName1);
    $("#select_sv2_aura").val(card.SpecialAuraCurseName2);
    $("#select_sv3_aura").val(card.SpecialAuraCurseNameGlobal);
    $("#select_sv1").val(card.SpecialValue1);
    $("#select_sv2").val(card.SpecialValue2);
    $("#select_sv3").val(card.SpecialValueGlobal);
    $("#amount_sv1_modifier").val(card.SpecialValueModifier1);
    $("#amount_sv2_modifier").val(card.SpecialValueModifier2);
    $("#amount_sv3_modifier").val(card.SpecialValueModifierGlobal);
    $("#amount_vampirism").val(card.HealSelfPerDamageDonePercent);
    $("#amount_add_cards").val(card.AddCard);
    $("#amount_add_cards_choose").val(card.AddCardChoose);
    t = (card.AddCardCostTurn ? "" : "T")
    if (card.AddCardReducedCost == -1) {
        $("#select_discover_cost").val("Free" + t);
    } else if (card.AddCardReducedCost > 0) {
        $("#select_discover_cost").val(card.AddCardReducedCost + t);
    } else {
        $("#select_discover_cost").val("nochange");
    };
    addCardTypes = [];
    addCardList = [];
    if (card.AddCardId !== "") {
        $("#select_discover_what").val("list");
        addCardList[0] = card.AddCardId;
    } else if (card.AddCardList.length > 1) {
        $("#select_discover_what").val("list");
        addCardList = card.AddCardList;
    } else {
        addCardTypes[0] = card.AddCardType;
        for (var a = 0; a < card.AddCardTypeAux.length; a++) {
            addCardTypes[a + 1] = card.AddCardTypeAux[a];
        };
        $("#select_discover_what").val("type");
    };
    $("#select_discover_where_from").val(card.AddCardFrom);
    $("#select_discover_where_to").val(card.AddCardPlace);
    $("#check_discover_vanish").prop('checked', card.AddCardVanish);
    $("#text_summon_aura").val(card.SummonAura);
    $("#text_summon_aura2").val(card.SummonAura2);
    $("#text_summon_aura3").val(card.SummonAura3);
    $("#amount_summon_aura").val(card.SummonAuraCharges);
    $("#amount_summon_aura2").val(card.SummonAuraCharges2);
    $("#amount_summon_aura3").val(card.SummonAuraCharges3);
    $("#text_summon_unit").val(card.SummonUnit);
    $("#amount_summon_unit").val(card.SummonUnitNum);
    $("#amount_effect_post_cast_delay").val(card.EffectPostCastDelay);
    $("#amount_effect_post_target_delay").val(card.EffectPostTargetDelay);
    $("#amount_effect_repeat_delay").val(card.EffectRepeatDelay);
    $("#amount_trail_speed").val(card.EffectTrailSpeed);
    $("#check_is_pet_attack").prop('checked', card.IsPetAttack);
    $("#check_is_pet_cast").prop('checked', card.IsPetCast);
    $("#check_lazy").prop('checked', card.Lazy);
    $("#check_modified_by_trait").prop('checked', card.ModifiedByTrait);
    $("#check_move_to_center").prop('checked', card.MoveToCenter);
    $("#check_pet_front").prop('checked', card.PetFront);
    $("#check_pet_invert").prop('checked', card.PetInvert);
    $("#text_pet_model").val(card.PetModel);
    $("#text_pet_offset").val(card.PetOffset);
    $("#text_pet_size").val(card.PetSize);
    $("#check_playable").prop('checked', card.Playable);
    $("#amount_pull_target").val(card.PullTarget);
    $("#amount_push_target").val(card.PushTarget);
    $("#amount_self_kill_hidden").val(card.SelfKillHiddenSeconds);
    $("#check_show_in_tome").prop('checked', card.ShowInTome);
    $("#check_starter").prop('checked', card.Starter);
    $("#check_visible").prop('checked', card.Visible);
    $("#amount_card_number").val(card.CardNumber);
    $("#check_corrupted").prop('checked', card.Corrupted);
    $("#check_end_turn").prop('checked', card.EndTurn);
    $("#amount_energy_cost_for_show").val(card.EnergyCostForShow);
    $("#amount_energy_reduction_permanent").val(card.EnergyReductionPermanent);
    $("#amount_energy_reduction_temporal").val(card.EnergyReductionTemporal);
    $("#check_energy_reduction_to_zero_permanent").prop('checked', card.EnergyReductionToZeroPermanent);
    $("#check_energy_reduction_to_zero_temporal").prop('checked', card.EnergyReductionToZeroTemporal);
    $("#amount_exhaust_counter").val(card.ExhaustCounter);
    $("#check_flip_sprite").prop('checked', card.FlipSprite);
    $("#text_fluff").val(card.Fluff);
    $("#amount_fluff_percent").val(card.FluffPercent);
    $("#check_kill_pet").prop('checked', card.KillPet);
    $("#amount_max_in_deck").val(card.MaxInDeck);
    $("#check_only_in_weekly").prop('checked', card.OnlyInWeekly);
    $("#text_sku").val(card.Sku);
    syncCardTypeSummary();
    advancedEffects.load(card, itemObj);
};

function syncDrawDiscoverFields() {
    $("#text_discard_card_type").val(discardCardTypes.length === 0 ? "Any" : discardCardTypes.map(a => (Enums.CardTypeFull.hasOwnProperty(a) ? Enums.CardTypeFull[a] : a)).join(', '));
    localizeReadonlySummary("#text_discard_card_type");
    if (discardCardTypes.indexOf($.trim($("#select_discard_card_type option:selected").val())) === -1) {
        $("#btn_discard_card_type_add").html(`<i class="bi bi-plus-lg"></i>`);
        $("#btn_discard_card_type_add").removeClass("btn-danger");
        $("#btn_discard_card_type_add").addClass("btn-success");
    } else {
        $("#btn_discard_card_type_add").html(`<i class="bi bi-x-lg"></i>`);
        $("#btn_discard_card_type_add").removeClass("btn-success");
        $("#btn_discard_card_type_add").addClass("btn-danger");
    };
    if ($("#amount_discard_cards").val() == 0) {
        $("#col_discard_card_type").addClass("visually-hidden");
        $("#col_discard_card_type_add").addClass("visually-hidden");
    } else {
        $("#col_discard_card_type.visually-hidden").removeClass("visually-hidden");
        $("#col_discard_card_type_add.visually-hidden").removeClass("visually-hidden");
    };
    $("#text_add_card_type").val(addCardTypes.length === 0 ? "Any" : addCardTypes.map(a => (Enums.CardTypeFull.hasOwnProperty(a) ? Enums.CardTypeFull[a] : a)).join(', '));
    localizeReadonlySummary("#text_add_card_type");
    if (addCardTypes.indexOf($.trim($("#select_add_card_type option:selected").val())) === -1) {
        $("#btn_add_card_type_add").html(`<i class="bi bi-plus-lg"></i>`);
        $("#btn_add_card_type_add").removeClass("btn-danger");
        $("#btn_add_card_type_add").addClass("btn-success");
    } else {
        $("#btn_add_card_type_add").html(`<i class="bi bi-x-lg"></i>`);
        $("#btn_add_card_type_add").removeClass("btn-success");
        $("#btn_add_card_type_add").addClass("btn-danger");
    };
    $("#text_add_card_list").val(addCardList.length === 0 ? "" : addCardList.join(', '));
    if (addCardList.indexOf($.trim($("#select_add_card_list_add").val()).toLowerCase()) === -1) {
        $("#btn_add_card_list_add").html(`<i class="bi bi-plus-lg"></i>`);
        $("#btn_add_card_list_add").removeClass("btn-danger");
        $("#btn_add_card_list_add").addClass("btn-success");
    } else {
        $("#btn_add_card_list_add").html(`<i class="bi bi-x-lg"></i>`);
        $("#btn_add_card_list_add").removeClass("btn-success");
        $("#btn_add_card_list_add").addClass("btn-danger");
    };
    if ($("#amount_add_cards").val() == 0) {
        $("#show_add_cards_choose").addClass("visually-hidden");
        $("#show_discover_what").addClass("visually-hidden");
        $("#amount_add_cards").addClass("b-r-6");
        $("#show_discover_cost").addClass("visually-hidden");
        $("#show_discover_where").addClass("visually-hidden");
        $("#show_discover_card_type").addClass("visually-hidden");
        $("#show_discover_card_type_add").addClass("visually-hidden");
        $("#show_discover_card_list").addClass("visually-hidden");
        $("#show_discover_card_list_add").addClass("visually-hidden");
    } else {
        if ($("#select_discover_what").val() === "type") {
            $("#show_discover_card_type.visually-hidden").removeClass("visually-hidden");
            $("#show_discover_card_type_add.visually-hidden").removeClass("visually-hidden");
            $("#show_discover_card_list").addClass("visually-hidden");
            $("#show_discover_card_list_add").addClass("visually-hidden");
        } else {
            $("#show_discover_card_list.visually-hidden").removeClass("visually-hidden");
            $("#show_discover_card_list_add.visually-hidden").removeClass("visually-hidden");
            $("#show_discover_card_type").addClass("visually-hidden");
            $("#show_discover_card_type_add").addClass("visually-hidden");
        };
        $("#show_add_cards_choose.visually-hidden").removeClass("visually-hidden");
        $("#show_discover_what.visually-hidden").removeClass("visually-hidden");
        $("#amount_add_cards.b-r-6").removeClass("b-r-6");
        $("#show_discover_cost.visually-hidden").removeClass("visually-hidden");
        $("#show_discover_where.visually-hidden").removeClass("visually-hidden");
    };
}

async function updateDisplay() {
    syncPetImmortality();
    // console.log($("#select_card_class").val());
    if ($("#select_card_upgraded").val() === "No") {
        $("#col_upgrades_to_a.visually-hidden").removeClass("visually-hidden");
        $("#col_upgrades_to_b.visually-hidden").removeClass("visually-hidden");
        $("#col_upgrades_to_rare.visually-hidden").removeClass("visually-hidden");
        $("#col_base_card").addClass("visually-hidden");
        $("#btn_create_upgrades.visually-hidden").removeClass("visually-hidden");
        $("#select_card_upgraded.b-r-6").removeClass("b-r-6");
    } else {
        $("#col_base_card.visually-hidden").removeClass("visually-hidden");
        $("#col_upgrades_to_a").addClass("visually-hidden");
        $("#col_upgrades_to_b").addClass("visually-hidden");
        $("#col_upgrades_to_rare").addClass("visually-hidden");
        $("#btn_create_upgrades").addClass("visually-hidden");
        $("#select_card_upgraded").addClass("b-r-6");
    };
    if (["Weapon", "Armor", "Jewelry", "Accesory", "Pet"].includes($("#select_card_class").val()) || hasEnchantmentFields() || hasCorruptionItem()) {
        $(".show-group-card").addClass("visually-hidden");
        // Enchantment cards can also carry card-level effects (e.g. Enchant Weapons discovers enchantments).
        if (hasEnchantmentFields()) {
            $("#accordion-item-draw-discard-discover.visually-hidden").removeClass("visually-hidden");
            $("#row_discovery_enchantment.visually-hidden").removeClass("visually-hidden");
            // Discovery enchantments are card-level effects, so the normal Vanish
            // checkbox must stay available; consumption is opt-in, not forced.
            $("#check_vanish").prop('disabled', false);
            if (isDiscoveryEnchantment()) {
                $("#col_vanish.visually-hidden").removeClass("visually-hidden");
            } else {
                $("#col_vanish").addClass("visually-hidden");
            };
        } else {
            $("#row_discovery_enchantment").addClass("visually-hidden");
            $("#check_discovery_enchantment").prop('checked', false);
        };
        syncDrawDiscoverFields();
        $(".show-group-item.visually-hidden").removeClass("visually-hidden");
        if (localStorage.getItem("settings_advanced") == "true") {
            $("#show_advanced.visually-hidden").removeClass("visually-hidden");
            $("#accordion-appearance.b-b-6").removeClass("b-b-6");
        } else {
            $("#show_advanced").addClass("visually-hidden");
            $("#accordion-appearance").addClass("b-b-6");
        };
        if (parseIntNoNaN($("#amount_cardnum").val()) > 0) {
            $("#show_cardtogainwhat.visually-hidden").removeClass("visually-hidden");
            $("#show_cardtogain_costreduction.visually-hidden").removeClass("visually-hidden");
            if ($("#select_cardtogainwhat").val() === "duplicate") {
                $("#show_cardtogaintype.visually-hidden").removeClass("visually-hidden");
                $("#show_cardtogainlist").addClass("visually-hidden");
                $("#show_cardtogainlist_add").addClass("visually-hidden");
                $("#show_cardtogainaction").addClass("visually-hidden");
            } else if ($("#select_cardtogainwhat").val() === "list") {
                $("#show_cardtogaintype").addClass("visually-hidden");
                $("#show_cardtogainlist.visually-hidden").removeClass("visually-hidden");
                $("#show_cardtogainlist_add.visually-hidden").removeClass("visually-hidden");
                $("#show_cardtogainaction.visually-hidden").removeClass("visually-hidden");
            } else {
                $("#show_cardtogaintype.visually-hidden").removeClass("visually-hidden");
                $("#show_cardtogainlist").addClass("visually-hidden");
                $("#show_cardtogainlist_add").addClass("visually-hidden");
                $("#show_cardtogainaction.visually-hidden").removeClass("visually-hidden");
            };
        } else {
            $("#show_cardtogainwhat").addClass("visually-hidden");
            $("#show_cardtogain_costreduction").addClass("visually-hidden");
            $("#show_cardtogaintype").addClass("visually-hidden");
            $("#show_cardtogainlist").addClass("visually-hidden");
            $("#show_cardtogainlist_add").addClass("visually-hidden");
            $("#show_cardtogainaction").addClass("visually-hidden");
        };
        $("#text_cardtogainlist").val(cardToGainList.length === 0 ? "None..." : cardToGainList.join(', '));
        if (cardToGainList.indexOf($.trim($("#text_cardtogainlist_add").val()).toLowerCase()) === -1) {
            $("#btn_cardtogainlist_add").html(`<i class="bi bi-plus-lg"></i>`);
            $("#btn_cardtogainlist_add").removeClass("btn-danger");
            $("#btn_cardtogainlist_add").addClass("btn-success");
        } else {
            $("#btn_cardtogainlist_add").html(`<i class="bi bi-x-lg"></i>`);
            $("#btn_cardtogainlist_add").removeClass("btn-success");
            $("#btn_cardtogainlist_add").addClass("btn-danger");
        };
        if ($("#select_auracursecustom").val() === "maxcharges") {
            $("#show_auracursecustomac.visually-hidden").removeClass("visually-hidden");
            $("#show_auracursecustommaxcharges.visually-hidden").removeClass("visually-hidden");
            $("#show_auracursecustomresistanceshealing").addClass("visually-hidden");
        } else if ($("#select_auracursecustom").val() === "healingresist") {
            $("#show_auracursecustomac.visually-hidden").removeClass("visually-hidden");
            $("#show_auracursecustommaxcharges").addClass("visually-hidden");
            $("#show_auracursecustomresistanceshealing.visually-hidden").removeClass("visually-hidden");
        } else {
            $("#show_auracursecustomac").addClass("visually-hidden");
            $("#show_auracursecustommaxcharges").addClass("visually-hidden");
            $("#show_auracursecustomresistanceshealing").addClass("visually-hidden");
        };

        var sActivation = $("#select_activation").val();
        $(".show_activation_component").addClass("visually-hidden");
        switch (sActivation) {
            case "AuraCurseSet":
                $("#show_activation_auracurseset.visually-hidden").removeClass("visually-hidden");
                $("#show_timespercombat.visually-hidden").removeClass("visually-hidden");
                $("#show_timesperturn.visually-hidden").removeClass("visually-hidden");
                $(".show_item_reducedrawdiscover.visually-hidden").removeClass("visually-hidden");
                break;
            case "BeginRound":
            case "EndRound":
                $('#select_activation_roundcycle option[value="every"]').html("Every Round");
                $('#select_activation_roundcycle option[value="everyx"]').html("Every X Rounds");
                $('#select_activation_roundcycle option[value="onx"]').html("On Round X");
                $("#show_activation_rounds.visually-hidden").removeClass("visually-hidden");
                $("#show_timespercombat.visually-hidden").removeClass("visually-hidden");
                break;
            case "BeginTurn":
                $(".show_item_reducedrawdiscover.visually-hidden").removeClass("visually-hidden");
            case "EndTurn":
                $('#select_activation_roundcycle option[value="every"]').html("Every Turn");
                $('#select_activation_roundcycle option[value="everyx"]').html("Every X Turns");
                $('#select_activation_roundcycle option[value="onx"]').html("On Turn X");
                $("#show_activation_rounds.visually-hidden").removeClass("visually-hidden");
                $("#show_timespercombat.visually-hidden").removeClass("visually-hidden");
                break;
            case "CastCard":
            case "PreFinishCast":
            case "FinishFinishCast":
            case "EchoSpellCastFinish":
            case "FinishCast":
                $("#show_castedcardtype.visually-hidden").removeClass("visually-hidden");
                $("#show_timespercombat.visually-hidden").removeClass("visually-hidden");
                $("#show_timesperturn.visually-hidden").removeClass("visually-hidden");
                $(".show_item_reducedrawdiscover.visually-hidden").removeClass("visually-hidden");
                break;
            case "Hit":
            case "Damage":
            case "medsEmptyHand":
            case "Block":
            case "Blocked":
            case "Evade":
            case "Evaded":
            case "Heal":
            case "Healed":
            case "Killed":
                $("#show_timespercombat.visually-hidden").removeClass("visually-hidden");
                $("#show_timesperturn.visually-hidden").removeClass("visually-hidden");
                $(".show_item_reducedrawdiscover.visually-hidden").removeClass("visually-hidden");
                break;
            case "Hitted":
            case "Damaged":
            case "PhysicalDamaged":
            case "ElementalDamaged":
            case "MysticalDamaged":
                $("#show_lowerorequalpercenthp.visually-hidden").removeClass("visually-hidden");
                $("#show_timespercombat.visually-hidden").removeClass("visually-hidden");
                $("#show_timesperturn.visually-hidden").removeClass("visually-hidden");
                $("#show_lowerorequalpercenthp.visually-hidden").removeClass("visually-hidden");
                $(".show_item_reducedrawdiscover.visually-hidden").removeClass("visually-hidden");
            case "None":
            case "BeginCombat":
            case "BeginCombatEnd":
                break;
            default:
                $("#show_timespercombat, #show_timesperturn, .show_item_reducedrawdiscover").removeClass("visually-hidden");
                break;
        };
        const duration = $("#select_activation_destroy").val();
        const timed = duration === "start" || duration === "end";
        $("#show_activation_destroy_turns").toggleClass("visually-hidden", !timed);
        $("#show_activation_destroy_uses").toggleClass("visually-hidden", !timed && duration !== "afterx");
        $('[for="amount_destroyafteruses"]').text(timed ? "Uses (0 = unlimited)" : "How many uses?");
        if ($("#select_activation_roundcycle").val() === "onx") {
            $('label[for="amount_roundcycle"]').text("Which?");
            $("#select_activation_roundcycle.b-r-6").removeClass("b-r-6");
            $("#show_roundcycle.visually-hidden").removeClass("visually-hidden");
            $("#show_timespercombat").addClass("visually-hidden");
        } else if ($("#select_activation_roundcycle").val() === "everyx") {
            $('label[for="amount_roundcycle"]').text("Every...");
            $("#select_activation_roundcycle.b-r-6").removeClass("b-r-6");
            $("#show_roundcycle.visually-hidden").removeClass("visually-hidden");
        } else {
            $("#select_activation_roundcycle").addClass("b-r-6");
            $("#show_roundcycle").addClass("visually-hidden");
        };
        if (hasEnchantmentFields() || hasCorruptionItem()) {
            $("#col_vanish.visually-hidden").removeClass("visually-hidden");
            $("#col_innate.visually-hidden").removeClass("visually-hidden");
            $("#col_types_1.visually-hidden").removeClass("visually-hidden");
            $("#col_types_2.visually-hidden").removeClass("visually-hidden");
            $("#col_requires.visually-hidden").removeClass("visually-hidden");
            $("#col_cursed").addClass("visually-hidden");
            $("#accordion_group_energy_target.visually-hidden").removeClass("visually-hidden");
            $("#row_repeat").addClass("visually-hidden");
            syncCardTypeSummary();

            if ($("#select_card_class").val() == "Monster") {
                $("#select_target_position option[value='Anywhere']").remove();
                $("#select_target_type option[value='AnyMonster']").text("Any Hero");
                $("#select_target_type option[value='AnyHero']").text("Any Monster");
                $("#select_target_type option[value='AllHeroes']").text("All Monsters");
                $("#select_target_type option[value='AllMonsters']").text("All Heroes");
                $("#select_target_type option[value='OtherHero']").text("Other Monster");
                $("#col_energy").addClass("visually-hidden");
                $("#col_innate").addClass("visually-hidden");
            } else {
                $("#select_target_position option[value='Anywhere']").length == 0 && $("#select_target_position").prepend(`<option value="Anywhere">Anywhere</option>`);
                $("#select_target_type option[value='AnyMonster']").text("Any Monster");
                $("#select_target_type option[value='AnyHero']").text("Any Hero");
                $("#select_target_type option[value='AllHeroes']").text("All Heroes");
                $("#select_target_type option[value='AllMonsters']").text("All Monsters");
                $("#select_target_type option[value='OtherHero']").text("Other Hero");
                $("#col_energy.visually-hidden").removeClass("visually-hidden");
                $("#col_innate.visually-hidden").removeClass("visually-hidden");
            };
            if ($("#select_target_type").val() == "Anyone") {
                $("#select_target_position option[value='Front']").remove();
                $("#select_target_position option[value='Middle']").remove();
                $("#select_target_position option[value='Back']").remove();
                $("#col_target_position.visually-hidden").removeClass("visually-hidden");
            } else if (["Self", "OtherHero"].includes($("#select_target_type").val())) {
                $("#col_target_position").addClass("visually-hidden");
            } else if (["AnyHero", "AnyMonster"].includes($("#select_target_type").val())) {
                $("#select_target_position option[value='Front']").length == 0 && $("#select_target_position").append(`<option value="Front">Front</option>`);
                $("#select_target_position option[value='Middle']").length == 0 && $("#select_target_position").append(`<option value="Middle">Middle</option>`);
                $("#select_target_position option[value='Back']").length == 0 && $("#select_target_position").append(`<option value="Back">Back</option>`);
                $("#col_target_position.visually-hidden").removeClass("visually-hidden");
            } else {
                $("#col_target_position").addClass("visually-hidden");
            };

        };
    } else {
        $(".show-group-item").addClass("visually-hidden");
        $(".show-group-card.visually-hidden").removeClass("visually-hidden");
        $("#accordion-appearance.b-b-6").removeClass("b-b-6");
        $("#row_repeat.visually-hidden").removeClass("visually-hidden");
        if (localStorage.getItem("settings_advanced") === "true") {
            $("#show_advanced.visually-hidden").removeClass("visually-hidden");
            $("#accordion-x-equals.b-b-6").removeClass("b-b-6");
        } else {
            $("#show_advanced").addClass("visually-hidden");
            $("#accordion-x-equals").addClass("b-b-6");
        };
        if ($("#select_card_upgraded").val() === "Rare") {
            $("#check_vanish").prop("checked", true);
            $("#check_vanish").prop("disabled", true);
        } else {
            $("#check_vanish").prop("disabled", false);
        };
        syncCardTypeSummary();
        syncDrawDiscoverFields();

        if ($("#select_card_class").val() == "Monster") {
            $("#select_target_position option[value='Anywhere']").remove();
            $("#select_target_type option[value='AnyMonster']").text("Any Hero");
            $("#select_target_type option[value='AnyHero']").text("Any Monster");
            $("#select_target_type option[value='AllHeroes']").text("All Monsters");
            $("#select_target_type option[value='AllMonsters']").text("All Heroes");
            $("#select_target_type option[value='OtherHero']").text("Other Monster");
            $("#col_energy").addClass("visually-hidden");
            $("#col_autoplay").addClass("visually-hidden");
            $("#col_resources").addClass("visually-hidden");
            $("#col_innate").addClass("visually-hidden");
            $("#col_vanish").addClass("visually-hidden");
        } else {
            $("#select_target_position option[value='Anywhere']").length == 0 && $("#select_target_position").prepend(`<option value="Anywhere">Anywhere</option>`);
            $("#select_target_type option[value='AnyMonster']").text("Any Monster");
            $("#select_target_type option[value='AnyHero']").text("Any Hero");
            $("#select_target_type option[value='AllHeroes']").text("All Heroes");
            $("#select_target_type option[value='AllMonsters']").text("All Monsters");
            $("#select_target_type option[value='OtherHero']").text("Other Hero");
            $("#col_energy.visually-hidden").removeClass("visually-hidden");
            $("#col_autoplay.visually-hidden").removeClass("visually-hidden");
            $("#col_resources.visually-hidden").removeClass("visually-hidden");
            $("#col_innate.visually-hidden").removeClass("visually-hidden");
            $("#col_vanish.visually-hidden").removeClass("visually-hidden");
        };
        if ($("#select_target_type").val() == "Anyone") {
            $("#select_repeat option[value='Chain']").length == 0 && $("#select_repeat").append(`<option value="Chain">Chain</option>`);
            $("#select_repeat option[value='Jump']").length == 0 && $("#select_repeat").append(`<option value="Jump">Jump (+X%)</option>`);
            $("#select_target_position option[value='Front']").remove();
            $("#select_target_position option[value='Middle']").remove();
            $("#select_target_position option[value='Back']").remove();
            $("#col_target_position.visually-hidden").removeClass("visually-hidden");
        } else if (["Self", "OtherHero"].includes($("#select_target_type").val())) {
            $("#select_repeat option[value='Chain']").length == 0 && $("#select_repeat").append(`<option value="Chain">Chain</option>`);
            $("#select_repeat option[value='Jump']").length == 0 && $("#select_repeat").append(`<option value="Jump">Jump (+X%)</option>`);
            $("#col_target_position").addClass("visually-hidden");
        } else if (["AnyHero", "AnyMonster"].includes($("#select_target_type").val())) {
            $("#select_repeat option[value='Chain']").length == 0 && $("#select_repeat").append(`<option value="Chain">Chain</option>`);
            $("#select_repeat option[value='Jump']").length == 0 && $("#select_repeat").append(`<option value="Jump">Jump (+X%)</option>`);
            $("#select_target_position option[value='Front']").length == 0 && $("#select_target_position").append(`<option value="Front">Front</option>`);
            $("#select_target_position option[value='Middle']").length == 0 && $("#select_target_position").append(`<option value="Middle">Middle</option>`);
            $("#select_target_position option[value='Back']").length == 0 && $("#select_target_position").append(`<option value="Back">Back</option>`);
            $("#col_target_position.visually-hidden").removeClass("visually-hidden");
        } else {
            $("#select_repeat option[value='Chain']").remove();
            $("#select_repeat option[value='Jump']").remove();
            $("#col_target_position").addClass("visually-hidden");
        };
        /*if ($("#select_target_type").val() == "Self") {
            $('label[for="amount_damage_1_target"]').text("Self");
            $('label[for="amount_damage_2_target"]').text("Self");
            $('label[for="amount_healing_target"]').text("Self");
            $('label[for="select_aura1_target"]').text("Self");
            $('label[for="select_aura2_target"]').text("Self");
            $('label[for="select_aura3_target"]').text("Self");
            $('label[for="select_curse1_target"]').text("Self");
            $('label[for="select_curse2_target"]').text("Self");
            $('label[for="select_curse3_target"]').text("Self");
            $("#display_healing_self").addClass("visually-hidden");
            $("#display_damage1_self").addClass("visually-hidden");
            $("#display_damage2_self").addClass("visually-hidden");
            $("#display_aura1_self").addClass("visually-hidden");
            $("#display_aura2_self").addClass("visually-hidden");
            $("#display_aura3_self").addClass("visually-hidden");
            $("#display_curse1_self").addClass("visually-hidden");
            $("#display_curse2_self").addClass("visually-hidden");
            $("#display_curse3_self").addClass("visually-hidden");
        } else {
            $('label[for="amount_damage_1_target"]').text("Target");
            $('label[for="amount_damage_2_target"]').text("Target");
            $('label[for="amount_healing_target"]').text("Target");
            $('label[for="select_aura1_target"]').text("Target");
            $('label[for="select_aura2_target"]').text("Target");
            $('label[for="select_aura3_target"]').text("Target");
            $('label[for="select_curse1_target"]').text("Target");
            $('label[for="select_curse2_target"]').text("Target");
            $('label[for="select_curse3_target"]').text("Target");
            $("#display_healing_self.visually-hidden").removeClass("visually-hidden");
            $("#display_damage1_self.visually-hidden").removeClass("visually-hidden");
            $("#display_damage2_self.visually-hidden").removeClass("visually-hidden");
            $("#display_aura1_self.visually-hidden").removeClass("visually-hidden");
            $("#display_aura2_self.visually-hidden").removeClass("visually-hidden");
            $("#display_aura3_self.visually-hidden").removeClass("visually-hidden");
            $("#display_curse1_self.visually-hidden").removeClass("visually-hidden");
            $("#display_curse2_self.visually-hidden").removeClass("visually-hidden");
            $("#display_curse3_self.visually-hidden").removeClass("visually-hidden");
        };*/
        switch ($("#select_repeat").val()) {
            case "NoRepeat":
                $("#col_repeat_target").addClass("visually-hidden");
                $("#col_repeat_amount").addClass("visually-hidden");
                $("#col_repeat_modifier").addClass("visually-hidden");
                $("#col_overcharge").addClass("visually-hidden");
                break;
            case "RepeatX":
                (["AnyHero", "AnyMonster"].includes($("#select_target_type").val())) ? $("#col_repeat_target.visually-hidden").removeClass("visually-hidden") : $("#col_repeat_target").addClass("visually-hidden");
                $("#col_repeat_amount.visually-hidden").removeClass("visually-hidden");
                $("#col_repeat_modifier").addClass("visually-hidden");
                $("#col_overcharge").addClass("visually-hidden");
                break;
            case "RepeatUpToX":
                (["AnyHero", "AnyMonster"].includes($("#select_target_type").val())) ? $("#col_repeat_target.visually-hidden").removeClass("visually-hidden") : $("#col_repeat_target").addClass("visually-hidden");
                $("#col_repeat_amount.visually-hidden").removeClass("visually-hidden");
                $("#col_repeat_modifier").addClass("visually-hidden");
                $("#col_overcharge").addClass("visually-hidden");
                break;
            case "Chain":
                $("#col_repeat_target").addClass("visually-hidden");
                $("#col_repeat_amount.visually-hidden").removeClass("visually-hidden");
                $("#col_repeat_modifier").addClass("visually-hidden");
                $("#col_overcharge").addClass("visually-hidden");
                break;
            case "Jump":
                $("#col_repeat_target").addClass("visually-hidden");
                $("#col_repeat_amount.visually-hidden").removeClass("visually-hidden");
                $("#col_repeat_modifier.visually-hidden").removeClass("visually-hidden");
                $("#col_overcharge").addClass("visually-hidden");
                break;
            case "Overcharge":
                $("#col_repeat_target").addClass("visually-hidden");
                $("#col_repeat_amount").addClass("visually-hidden");
                $("#col_repeat_modifier").addClass("visually-hidden");
                $("#col_overcharge.visually-hidden").removeClass("visually-hidden");
                break;
        };
    }
    var oldObj = cardObj;

    var oldID = cardObj.hasOwnProperty("ID") ? cardObj.ID : "";
    // console.log("OLDID: " + oldID);
    cardObj = generateCardObj();
    advancedEffects.refresh(cardObj);
    const statusTrigger = itemObj.Activation === 'AuraCurseSet';
    if ((cardObj.Item || cardObj.ItemEnchantment) && [1,2,3].some(slot => itemXNeedsAura(itemObj,slot))) {
        $('#show_activation_auracurseset').removeClass('visually-hidden');
    }
    $('#amount_auracursenumforoneevent').parent().toggleClass('visually-hidden', !statusTrigger);
    const clearsSpellsword = cardObj.HealAuraCurseSelf === 'spellsword';
    $('#spellsword_clear_hint').prop('hidden', !clearsSpellsword);
    $('#amount_dispel_self_percent').prop('disabled', !cardObj.HealAuraCurseSelf || clearsSpellsword);
    showStatusIncreases();
    // console.log("?");
    // console.log(cardObj);
    // console.log("CARDOBJITEM");
    // console.log((cardObj.Item.length > 0 ? JSON.parse(cardObj.Item) : "BLANK"));
    var baseCard = cardObj.CardUpgraded === "No" ? cardObj : (customCards.hasOwnProperty(oldObj.BaseCard) ? customCards[oldObj.BaseCard] : cardObj);
    var baseID = baseCard.ID;
    var newA = "";
    if (cardObj.CardUpgraded === "No" && oldObj.UpgradesTo1.length > 0 && customCards.hasOwnProperty(oldObj.UpgradesTo1)) {
        newA = customCards[oldObj.UpgradesTo1];
    } else if (cardObj.CardUpgraded !== "A" && baseCard.UpgradesTo1.length > 0 && customCards.hasOwnProperty(baseCard.UpgradesTo1)) {
        newA = customCards[baseCard.UpgradesTo1];
    };
    var newAID = newA === "" ? "" : newA.ID;
    var newB = "";
    if (cardObj.CardUpgraded === "No" && oldObj.UpgradesTo2.length > 0 && customCards.hasOwnProperty(oldObj.UpgradesTo2)) {
        newB = customCards[oldObj.UpgradesTo2];
    } else if (cardObj.CardUpgraded !== "B" && baseCard.UpgradesTo2.length > 0 && customCards.hasOwnProperty(baseCard.UpgradesTo2)) {
        newB = customCards[baseCard.UpgradesTo2];
    };
    var newBID = newB === "" ? "" : newB.ID;

    var newRare = "";
    if (cardObj.CardUpgraded === "No" && oldObj.UpgradesToRare.length > 0 && customCards.hasOwnProperty(oldObj.UpgradesToRare)) {
        newRare = customCards[oldObj.UpgradesToRare];
    } else if (cardObj.CardUpgraded !== "Rare" && baseCard.UpgradesToRare.length > 0 && customCards.hasOwnProperty(baseCard.UpgradesToRare)) {
        newRare = customCards[baseCard.UpgradesToRare];
    };
    var newRareID = newRare === "" ? "" : newRare.ID;
    if (oldObj.CardName !== cardObj.CardName && (!medsLocks.hasOwnProperty(oldObj.BaseCard) || !medsLocks[oldObj.BaseCard].includes("name"))) {
        baseCard.CardName = cardObj.CardName;
        if (newA !== "") {
            newA.CardName = cardObj.CardName;
        };
        if (newB !== "") {
            newB.CardName = cardObj.CardName;
        };
        if (newRare !== "") {
            newRare.CardName = cardObj.CardName;
        };
    };
    if (oldObj.ID !== cardObj.ID && (!medsLocks.hasOwnProperty(oldObj.BaseCard) || !medsLocks[oldObj.BaseCard].includes("id"))) {
        if (oldObj.CardUpgraded === "No") {
            if (newA !== "") {
                newA.BaseCard = cardObj.ID;
                newA.UpgradedFrom = cardObj.ID;
            };
            if (newB !== "") {
                newB.BaseCard = cardObj.ID;
                newB.UpgradedFrom = cardObj.ID;
            };
            if (newRare !== "") {
                newRare.BaseCard = cardObj.ID;
                newRare.UpgradedFrom = cardObj.ID;
            };
        } else if (oldObj.CardUpgraded === "A") {
            baseCard.UpgradesTo1 = cardObj.ID;
        } else if (oldObj.CardUpgraded === "B") {
            baseCard.UpgradesTo2 = cardObj.ID;
        } else {
            baseCard.UpgradesToRare = cardObj.ID;
        };
    };
    if (oldObj.Sprite !== cardObj.Sprite && (!medsLocks.hasOwnProperty(oldObj.BaseCard) || !medsLocks[oldObj.BaseCard].includes("sprite"))) {
        baseCard.Sprite = cardObj.Sprite;
        if (newA !== "") {
            newA.Sprite = cardObj.Sprite;
        };
        if (newB !== "") {
            newB.Sprite = cardObj.Sprite;
        };
        if (newRare !== "") {
            newRare.Sprite = cardObj.Sprite;
        };
    };
    // Audio & visual feedback is shared by every upgrade of a card, exactly like the card
    // art: an upgraded version that keeps the base sprite but silently loses its sound (or
    // swaps in a different effect) is almost never intended, and it is invisible until you
    // are in combat. Editing any version writes the changed fields through to the family.
    for (var avi = 0; avi < sharedAVFields.length; avi++) {
        var avField = sharedAVFields[avi];
        if (oldObj[avField] === cardObj[avField]) {
            continue;
        };
        baseCard[avField] = cardObj[avField];
        if (newA !== "") {
            newA[avField] = cardObj[avField];
        };
        if (newB !== "") {
            newB[avField] = cardObj[avField];
        };
        if (newRare !== "") {
            newRare[avField] = cardObj[avField];
        };
    };
    if (oldObj.CardClass !== cardObj.CardClass && (!medsLocks.hasOwnProperty(oldObj.BaseCard) || !medsLocks[oldObj.BaseCard].includes("class"))) {
        baseCard.CardClass = cardObj.CardClass;
        if (newA !== "") {
            newA.CardClass = cardObj.CardClass;
        };
        if (newB !== "") {
            newB.CardClass = cardObj.CardClass;
        };
        if (newRare !== "") {
            newRare.CardClass = cardObj.CardClass;
        };
    };
    if (oldObj.CardUpgraded === "No") {
        if (oldObj.UpgradesTo1 !== cardObj.UpgradesTo1 && (!medsLocks.hasOwnProperty(oldObj.BaseCard) || !medsLocks[oldObj.BaseCard].includes("upgradeA")) && newA !== "") {
            newA.ID = cardObj.UpgradesTo1;
        };
        if (oldObj.UpgradesTo2 !== cardObj.UpgradesTo2 && (!medsLocks.hasOwnProperty(oldObj.BaseCard) || !medsLocks[oldObj.BaseCard].includes("upgradeB")) && newB !== "") {
            newB.ID = cardObj.UpgradesTo2;
        };
        if (oldObj.UpgradesToRare !== cardObj.UpgradesToRare && (!medsLocks.hasOwnProperty(oldObj.BaseCard) || !medsLocks[oldObj.BaseCard].includes("upgradeRare")) && newRare !== "") {
            newRare.ID = cardObj.UpgradesToRare;
        };
    } else {
        if (oldObj.BaseCard !== cardObj.BaseCard && (!medsLocks.hasOwnProperty(oldObj.BaseCard) || !medsLocks[oldObj.BaseCard].includes("baseCard"))) {
            baseCard.ID = cardObj.BaseCard;
            baseCard.BaseCard = cardObj.BaseCard;
            if (newA !== "") {
                newA.BaseCard = cardObj.BaseCard;
            };
            if (newB !== "") {
                newB.BaseCard = cardObj.BaseCard;
            };
            if (newRare !== "") {
                newRare.BaseCard = cardObj.BaseCard;
            };
        };
    };

    $("[meds-lock]").each(function () {
        if (medsLocks.hasOwnProperty(cardObj.BaseCard) && medsLocks[cardObj.BaseCard].includes($(this).attr("meds-lock"))) {
            $(this).removeClass("btn-success");
            $(this).addClass("btn-danger");
            $(this).children("i").removeClass("bi-lock-fill");
            $(this).children("i").addClass("bi-unlock-fill");
        } else {
            $(this).removeClass("btn-danger");
            $(this).addClass("btn-success");
            $(this).children("i").removeClass("bi-unlock-fill");
            $(this).children("i").addClass("bi-lock-fill");
        };
    });

    // delete previous customcard if ID has changed (if ID has not changed, they just get overwritten)
    if (oldID != cardObj.ID) {
        if (customCards.hasOwnProperty(oldID)) { delete customCards[oldID]; };
    };
    // save to custom card deck
    customCards[cardObj.ID] = cardObj;
    // pregen SVG

    // same for base/a/b/rare
    if (baseCard !== cardObj) {
        if (customCards.hasOwnProperty(baseID) && baseCard.ID !== baseID) {
            delete customCards[baseID];
        };
        customCards[baseCard.ID] = baseCard;
    };
    if (newA !== "") {
        if (customCards.hasOwnProperty(newAID) && newA.ID !== newAID) {
            delete customCards[newAID];
        };
        customCards[newA.ID] = newA;
    };
    if (newB !== "") {
        if (customCards.hasOwnProperty(newBID) && newB.ID !== newBID) {
            delete customCards[newBID];
        };
        customCards[newB.ID] = newB;
    };
    if (newRare !== "") {
        if (customCards.hasOwnProperty(newRareID) && newRare.ID !== newRareID) {
            delete customCards[newRareID];
        };
        customCards[newRare.ID] = newRare;
    };

    $("#text_json").val(JSON.stringify(cardExportSnapshot(cardObj), null, 4));

    // $("#svg_card_output").html(generateCardSVG(cardObj));
    $("#svg_card_side").html(await generateCardSVG(cardObj));
    localStorage.setItem("customCards", JSON.stringify(customCards));
    localStorage.setItem("currentCardID", cardObj.ID);
    updateCardList();
    boxfitCard("#svg_card_side");
};

async function generateCardSVG(card) {
    if (card == null) { return ""; }
    var cardHTML = `<svg viewBox="0 0 681 1024" style="overflow: hidden;">
                        <g>
                            <image width="681" height="1024" x="0" y="0" xlink:href="AtO_images/card_base_background_`;
    // console.log("CARD: " + card.CardName);
    // console.log(card);
    // console.log("DEFAULTITEM");
    // console.log(defaultItem);
    card = advancedEffects.previewCard(card);
    var cardItem = defaultItem;
    var bItem = false;
    var bEnch = false;
    // console.log("card.Item" + card.Item);
    // console.log("card.ItemEnchantment" + card.ItemEnchantment);
    if (card.Item.length > 0) {
        cardItem = normalizeItemObj(JSON.parse(card.Item));
        bItem = true;
    } else if (card.ItemEnchantment.length > 0) {
        cardItem = normalizeItemObj(JSON.parse(card.ItemEnchantment));
        bItem = true;
        bEnch = true;
    };
    // console.log("CARDITEM" + bItem);
    // console.log(cardItem);
    // console.log(card.CardClass);
    if (card.CardClass == null) { card.CardClass = bItem ? (bEnch ? "Special" : "Weapon") : "Warrior"; };
    switch (card.CardClass) {
        case "Weapon":
        case "Armor":
        case "Jewelry":
        case "Accesory":
        case "Pet":
            cardHTML += "item";
            break;
        case "MagicKnight":
            cardHTML += "special";
            break;
        /*case "Enchantment":
            cardHTML += "special";
            break;*/
        default:
            cardHTML += card.CardClass.toLowerCase();
            break;
    }
    cardHTML += `.png"></image>`
    const alternate = !card.Sprite && Object.hasOwn(vanillaAssets.preview, card.ID) ? vanillaAssets.preview[card.ID] : "";
    const spriteKey = String(card.Sprite || alternate).toLowerCase();
    if (Object.hasOwn(uploadingSprites, spriteKey) && !Object.hasOwn(customSpriteObjURLs, spriteKey)) {
        customSpriteObjURLs[spriteKey] = URL.createObjectURL(uploadingSprites[spriteKey]);
    }
    const spriteUrl = !alternate && Object.hasOwn(customSpriteObjURLs, spriteKey) ? customSpriteObjURLs[spriteKey] : vanillaSpriteUrl(spriteKey);
    if (spriteUrl) {
        cardHTML += `<image width="472" height="472" x="105" y="47" xlink:href="${spriteUrl}"></image>`;
    }
    if (!card.Sprite && (spriteUrl || vanillaAssets.missing.includes(card.ID))) {
        cardHTML += `<text x="50%" y="408" text-anchor="middle" fill="white" stroke="black" stroke-width="4" paint-order="stroke" font-size="24">${spriteUrl ? "Alternate art · preview only" : "No original art available"}</text>`;
    }
    cardHTML += `<image width="681" height="1024" x="0" y="0" xlink:href="AtO_images/card_base_border_` + card.CardRarity.toLowerCase() + `.png"></image>`;
    if (bItem && !bEnch) {
        // item type for top left of itemcards
        if (card.CardType === "Weapon") {
            cardHTML += `<image width="681" height="1024" x="0" y="0" xlink:href="AtO_images/card_base_item_weapon.png"></image>`;
        } else if (card.CardType === "Armor") {
            cardHTML += `<image width="681" height="1024" x="0" y="0" xlink:href="AtO_images/card_base_item_armor.png"></image>`;
        } else if (card.CardType === "Jewelry") {
            cardHTML += `<image width="681" height="1024" x="0" y="0" xlink:href="AtO_images/card_base_item_jewelry.png"></image>`;
        } else if (card.CardType === "Accesory") {
            cardHTML += `<image width="681" height="1024" x="0" y="0" xlink:href="AtO_images/card_base_item_accessory.png"></image>`;
        };
    } else if (card.CardClass != "Monster") {
        cardHTML += `<image width="681" height="1024" x="0" y="0" xlink:href="AtO_images/card_base_energy_` + card.CardRarity.toLowerCase() + `.png"></image>`;
    };
    cardHTML += `<image width="681" height="1024" x="0" y="0" xlink:href="AtO_images/card_base_description.png"></image>
                            <image width="681" height="1024" x="0" y="0" xlink:href="AtO_images/card_base_name.png"></image>` + (bItem && !bEnch ? "" : `
                            <image width="681" height="1024" x="0" y="0" xlink:href="AtO_images/card_base_target.png"></image>
                            <image width="681" height="1024" x="0" y="0" xlink:href="AtO_images/card_base_type.png"></image>`) + `
                            ` + (card.Innate ? `<image width="681" height="1024" x="0" y="0" xlink:href="AtO_images/card_base_innate.png"></image>` : "") + `
                            ` + (card.Vanish ? `<image width="681" height="1024" x="0" y="0" xlink:href="AtO_images/card_base_vanish.png"></image>` : "") + `
                            <foreignObject width="575" height="100" x="50" y="465">
                                <div class="d-flex h-100 w-100">
                                    <div class="boxfit_card_name meds-text-upgrade-` + card.CardUpgraded.toLowerCase() + ` m-auto text-nowrap">` + cardDisplayName(card) + `
                                    </div>
                                </div>
                            </foreignObject>`;
    
    if (!bItem || bEnch) {
        cardHTML += `<text x="50%" y="614" class="svg-text-target" text-anchor="middle" dominant-baseline="middle">`;
        // target: see AtO CardData.SetTarget() for details, though the implementation is slightly different
        if (card.AutoplayDraw) {
            cardHTML += "On draw";
        } else if (card.AutoplayEndTurn) {
            cardHTML += "On end turn";
        } else if (card.TargetType == "Global" & card.TargetSide == "Anyone") {
            cardHTML += "Global";
        } else if (card.TargetType == "Global" & card.TargetSide == "Friend") {
            cardHTML += "All " + (card.CardClass == "Monster" && !card.HeroSideLabel ? "Monsters" : "Heroes");
        } else if (card.TargetType == "Global" & card.TargetSide == "Enemy") {
            cardHTML += "All " + (card.CardClass == "Monster" && !card.HeroSideLabel ? "Heroes" : "Monsters");
        } else if (card.TargetSide == "Self") {
            cardHTML += "Self";
        } else if (card.TargetSide == "Anyone" && card.TargetPosition == "Random") {
            cardHTML += "Random";
        } else if (card.TargetType == "Single" && card.TargetSide == "Anyone" && card.TargetPosition == "Anywhere") {
            cardHTML += "Anyone";
        } else if (card.TargetSide == "FriendNotSelf") {
            cardHTML += "Other " + (card.CardClass == "Monster" && !card.HeroSideLabel ? "Monster" : "Hero");
        } else {
            if (card.TargetPosition !== "Anywhere") {
                cardHTML += Enums.CardTargetPosition[card.TargetPosition] + " ";
            };
            const monster = card.CardClass == "Monster" && !card.HeroSideLabel;
            cardHTML += card.TargetSide.replace("Friend", monster ? "Monster" : "Hero").replace("Enemy", monster ? "Hero" : "Monster").replace("Anyone", "Unit");
        };
        cardHTML += `</text>
                            <text x="50%" y="983" class="svg-text-type" text-anchor="middle" dominant-baseline="middle">` + (card.CardType == "None" ? (card.CardClass == "Monster" ? "Monster" : "None") : (Enums.CardTypeFull[card.CardType] || card.CardType)) + (card.CardTypeAux.length === 0 ? "" : " [...]") + `</text>`;
    };
    // description: we use foreignObject for the description in the SVG because otherwise multiple lines are v. hard to do :‘(
    cardHTML += `<foreignObject width="` + (bItem && !bEnch ? "530" : "530") + `" height="` + (bItem && !bEnch ? "380" : "300") + `" x="` + (bItem && !bEnch ? "75" : "75") + `" y="` + (bItem && !bEnch ? "585" : "630") + `">
                                    <div class="d-flex h-100 w-100">
                                    <div class="boxfit_` + (bItem && !bEnch ? "item" : "card") + `_description w-100 my-auto text-center svg-text-description">`;
    
    var desc = "";
    if (bItem) {
        if (cardItem.MaxHealth != 0) {
            desc += `<p>Max HP&nbsp;<span style="color: var(--meds-color-` + (cardItem.MaxHealth > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.MaxHealth) + `</span></p>`;
        };
        var done2 = false;
        var done3 = false;
        if (cardItem.ResistModified1 === "All" && cardItem.ResistModifiedValue1 !== 0) {
            desc += `<p>All resistances&nbsp;<span style="color: var(--meds-color-` + (cardItem.ResistModifiedValue1 > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.ResistModifiedValue1) + `%</span></p>`;
        } else if (cardItem.ResistModified1 !== "None" && cardItem.ResistModifiedValue1 !== 0) {
            desc += `<p>` + inlineIconHTML(cardItem.ResistModified1);
            if (cardItem.ResistModified2 !== "None" && cardItem.ResistModifiedValue2 == cardItem.ResistModifiedValue1) {
                desc += inlineIconHTML(cardItem.ResistModified2);
                done2 = true;
            }
            if (cardItem.ResistModified3 !== "None" && cardItem.ResistModifiedValue3 == cardItem.ResistModifiedValue1) {
                desc += inlineIconHTML(cardItem.ResistModified3);
                done3 = true;
            }
            desc += `&nbsp;resistance&nbsp;<span style="color: var(--meds-color-` + (cardItem.ResistModifiedValue1 > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.ResistModifiedValue1) + `%</span>`;
        };
        if (!done2 && cardItem.ResistModified2 !== "None" && cardItem.ResistModifiedValue2 !== 0) {
            desc += `<p>` + inlineIconHTML(cardItem.ResistModified2);
            if (!done3 && cardItem.ResistModified3 !== "None" && cardItem.ResistModifiedValue3 == cardItem.ResistModifiedValue2) {
                desc += inlineIconHTML(cardItem.ResistModified3);
                done3 = true;
            }
            desc += `&nbsp;resistance&nbsp;<span style="color: var(--meds-color-` + (cardItem.ResistModifiedValue2 > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.ResistModifiedValue2) + `%</span>`;
        };
        if (!done3 && cardItem.ResistModified3 !== "None" && cardItem.ResistModifiedValue3 !== 0) {
            desc += `<p>` + inlineIconHTML(cardItem.ResistModified3) + `&nbsp;resistance&nbsp;<span style="color: var(--meds-color-` + (cardItem.ResistModifiedValue3 > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.ResistModifiedValue3) + `%</span>`;
        };
        if (cardItem.CharacterStatModifiedValue !== 0) {
            if (cardItem.CharacterStatModified === "Speed") {
                desc += `<p>Speed&nbsp;<span style="color: var(--meds-color-` + (cardItem.CharacterStatModifiedValue > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.CharacterStatModifiedValue) + `</span></p>`;
            } else if (cardItem.CharacterStatModified === "EnergyTurn") {
                desc += `<p>` + inlineIconHTML("energy") +`&nbsp;regeneration&nbsp;<span style="color: var(--meds-color-` + (cardItem.CharacterStatModifiedValue > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.CharacterStatModifiedValue) + `</span></p>`;
            };
        };
        if (cardItem.CharacterStatModifiedValue2 !== 0) {
            if (cardItem.CharacterStatModified2 === "Speed") {
                desc += `<p>Speed&nbsp;<span style="color: var(--meds-color-` + (cardItem.CharacterStatModifiedValue2 > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.CharacterStatModifiedValue2) + `</span></p>`;
            } else if (cardItem.CharacterStatModified2 === "EnergyTurn") {
                desc += `<p>` + inlineIconHTML("energy") +`&nbsp;regeneration&nbsp;<span style="color: var(--meds-color-` + (cardItem.CharacterStatModifiedValue2 > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.CharacterStatModifiedValue2) + `</span></p>`;
            };
        };
        if (cardItem.CharacterStatModifiedValue3 !== 0) {
            if (cardItem.CharacterStatModified3 === "Speed") {
                desc += `<p>Speed&nbsp;<span style="color: var(--meds-color-` + (cardItem.CharacterStatModifiedValue3 > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.CharacterStatModifiedValue3) + `</span></p>`;
            } else if (cardItem.CharacterStatModified3 === "EnergyTurn") {
                desc += `<p>` + inlineIconHTML("energy") +`&nbsp;regeneration&nbsp;<span style="color: var(--meds-color-` + (cardItem.CharacterStatModifiedValue3 > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.CharacterStatModifiedValue3) + `</span></p>`;
            };
        };

        // flat damage
        done2 = false;
        done3 = false;
        // console.log("DamageFlatBonus: " + cardItem.DamageFlatBonus + " " + cardItem.DamageFlatBonusValue)
        if (cardItem.DamageFlatBonus === "All" && cardItem.DamageFlatBonusValue !== 0) {
            desc += `<p class="text-nowrap">All damage&nbsp;<span style="color: var(--meds-color-` + (cardItem.DamageFlatBonusValue > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.DamageFlatBonusValue) + `</span></p>`;
        } else if (cardItem.DamageFlatBonus !== "None" && cardItem.DamageFlatBonusValue !== 0) {
            desc += `<p class="text-nowrap">` + inlineIconHTML(cardItem.DamageFlatBonus);
            if (cardItem.DamageFlatBonus2 !== "None" && cardItem.DamageFlatBonusValue2 === cardItem.DamageFlatBonusValue) {
                desc += inlineIconHTML(cardItem.DamageFlatBonus2);
                done2 = true;
            };
            if (cardItem.DamageFlatBonus3 !== "None" && cardItem.DamageFlatBonusValue3 === cardItem.DamageFlatBonusValue) {
                desc += inlineIconHTML(cardItem.DamageFlatBonus3);
                done3 = true;
            };
            desc += `&nbsp;damage&nbsp;<span style="color: var(--meds-color-` + (cardItem.DamageFlatBonusValue > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.DamageFlatBonusValue) + `</span></p>`;
        };
        if (!done2 && cardItem.DamageFlatBonus2 !== "None" && cardItem.DamageFlatBonusValue2 !== 0) {
            desc += `<p class="text-nowrap">` + inlineIconHTML(cardItem.DamageFlatBonus2);
            if (!done3 && cardItem.DamageFlatBonus3 !== "None" && cardItem.DamageFlatBonusValue3 === cardItem.DamageFlatBonusValue2) {
                desc += inlineIconHTML(cardItem.DamageFlatBonus3);
                done3 = true;
            };
            desc += `&nbsp;damage&nbsp;<span style="color: var(--meds-color-` + (cardItem.DamageFlatBonusValue2 > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.DamageFlatBonusValue2) + `</span></p>`;
        };
        if (!done3 && cardItem.DamageFlatBonus3 !== "None" && cardItem.DamageFlatBonusValue3 !== 0) {
            desc += `<p class="text-nowrap">` + inlineIconHTML(cardItem.DamageFlatBonus3);
            desc += `&nbsp;damage&nbsp;<span style="color: var(--meds-color-` + (cardItem.DamageFlatBonusValue3 > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.DamageFlatBonusValue3) + `</span></p>`;
        };

        // percent damage
        done2 = false;
        done3 = false;
        if (cardItem.DamagePercentBonus === "All" && cardItem.DamagePercentBonusValue !== 0) {
            desc += `<p>All damage&nbsp;<span style="color: var(--meds-color-` + (cardItem.DamagePercentBonusValue > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.DamagePercentBonusValue) + `%</span></p>`;
        } else if (cardItem.DamagePercentBonus !== "None" && cardItem.DamagePercentBonusValue !== 0) {
            desc += `<p>` + inlineIconHTML(cardItem.DamagePercentBonus);
            if (cardItem.DamagePercentBonus2 !== "None" && cardItem.DamagePercentBonusValue2 === cardItem.DamagePercentBonusValue) {
                desc += inlineIconHTML(cardItem.DamagePercentBonus2);
                done2 = true;
            };
            if (cardItem.DamagePercentBonus3 !== "None" && cardItem.DamagePercentBonusValue3 === cardItem.DamagePercentBonusValue) {
                desc += inlineIconHTML(cardItem.DamagePercentBonus3);
                done3 = true;
            };
            desc += `&nbsp;damage&nbsp;<span style="color: var(--meds-color-` + (cardItem.DamagePercentBonusValue > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.DamagePercentBonusValue) + `%</span></p>`;
        };
        if (!done2 && cardItem.DamagePercentBonus2 !== "None" && cardItem.DamagePercentBonusValue2 !== 0) {
            desc += `<p>` + inlineIconHTML(cardItem.DamagePercentBonus2);
            if (!done3 && cardItem.DamagePercentBonus3 !== "None" && cardItem.DamagePercentBonusValue3 === cardItem.DamagePercentBonusValue2) {
                desc += inlineIconHTML(cardItem.DamagePercentBonus3);
                done3 = true;
            };
            desc += `&nbsp;damage&nbsp;<span style="color: var(--meds-color-` + (cardItem.DamagePercentBonusValue2 > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.DamagePercentBonusValue2) + `%</span></p>`;
        };
        if (!done3 && cardItem.DamagePercentBonus3 !== "None" && cardItem.DamagePercentBonusValue3 !== 0) {
            desc += `<p>` + inlineIconHTML(cardItem.DamagePercentBonus3);
            desc += `&nbsp;damage&nbsp;<span style="color: var(--meds-color-` + (cardItem.DamagePercentBonusValue3 > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.DamagePercentBonusValue3) + `%</span></p>`;
        };

        const castType = Enums.CardTypeFull[cardItem.CastedCardType];
        const castLabel = !castType || cardItem.CastedCardType === "None" ? inlineIconHTML("card") : castType.replaceAll(" ", "&nbsp;");
        const triggerLine = text => `<p style="color: var(--meds-color-repeat); font-size: 70%; line-height: 85%; font-weight: 600;">[${text}]</p>`;
        const nextCast = triggerLine(`The next ${cardItem.DestroyAfterUses > 1 ? `(${cardItem.DestroyAfterUses}) ` : ""}<span style="color: var(--meds-color-system);">${castLabel}</span>`);
        if (cardItem.UseTheNextInsteadWhenYouPlay && cardItem.HealPercentBonus != 0) desc += nextCast;
        // flat heal
        if (cardItem.HealFlatBonus != 0) {
            desc += `<p>` + inlineIconHTML("heal") + `&nbsp;heal done&nbsp;<span style="color: var(--meds-color-` + (cardItem.HealFlatBonus > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.HealFlatBonus) + `</span></p>`;
        };
         // percent heal
        if (cardItem.HealPercentBonus != 0) {
            desc += `<p>` + inlineIconHTML("heal") + `&nbsp;heal done&nbsp;<span style="color: var(--meds-color-` + (cardItem.HealPercentBonus > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.HealPercentBonus) + `%</span></p>`;
        };
        // flat heal received
        if (cardItem.HealReceivedFlatBonus != 0) {
            desc += `<p>` + inlineIconHTML("heal") + `&nbsp;heal received&nbsp;<span style="color: var(--meds-color-` + (cardItem.HealReceivedFlatBonus > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.HealReceivedFlatBonus) + `</span></p>`;
        };
        // percent heal received
        if (cardItem.HealReceivedPercentBonus != 0) {
            desc += `<p>` + inlineIconHTML("heal") + `&nbsp;heal received&nbsp;<span style="color: var(--meds-color-` + (cardItem.HealReceivedPercentBonus > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.HealReceivedPercentBonus) + `%</span></p>`;
        };
        // + auracurse
        done2 = false;
        if (cardItem.AuraCurseBonus1.length > 0 && cardItem.AuraCurseBonusValue1 > 0) {
            desc += `<p>` + inlineIconHTML(cardItem.AuraCurseBonus1);
            if (cardItem.AuraCurseBonus2.length > 0 && cardItem.AuraCurseBonusValue2 === cardItem.AuraCurseBonusValue1) {
                desc += inlineIconHTML(cardItem.AuraCurseBonus2);
                done2 = true;
            };
            desc += `&nbsp;charges&nbsp;<span style="color: var(--meds-color-` + (cardItem.AuraCurseBonusValue1 > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.AuraCurseBonusValue1) + `</span></p>`;
        };
        if (!done2 && cardItem.AuraCurseBonus2.length > 0 && cardItem.AuraCurseBonusValue2 > 0) {
            desc += `<p>` + inlineIconHTML(cardItem.AuraCurseBonus2) + `&nbsp;charges&nbsp;<span style="color: var(--meds-color-` + (cardItem.AuraCurseBonusValue2 > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.AuraCurseBonusValue2) + `</span></p>`;
        };
        // auracurse immunity
        if (cardItem.AuraCurseImmune1.length > 0 || cardItem.AuraCurseImmune2.length > 0) {
            desc += `<p>Immune to:&nbsp;` + (cardItem.AuraCurseImmune1.length > 0 ? inlineIconHTML(cardItem.AuraCurseImmune1) : "") + (cardItem.AuraCurseImmune2.length > 0 ? inlineIconHTML(cardItem.AuraCurseImmune2) : "") + `</span></p>`;
        };
        // shop discount
        if (cardItem.PercentDiscountShop != 0) {
            desc += `<p><span style="color: var(--meds-color-` + (cardItem.PercentDiscountShop > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.PercentDiscountShop) + `%</span>&nbsp;extra discount</p>`;
        };
        // percent gold/shards retained
        if (cardItem.PercentRetentionEndGame != 0) {
            desc += `<p>When you die, retain an additional&nbsp;<span style="color: var(--meds-color-` + (cardItem.PercentRetentionEndGame > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.PercentRetentionEndGame) + `%</span>&nbsp;gold and shards</p>`;
        };
        // custom aura/curse mods
        if (cardItem.AuraCurseCustomString.length > 0 && cardItem.AuraCurseCustomAC.length > 0) {
            if (cardItem.AuraCurseCustomString === "itemCustomTextMaxChargesIncrasedOnEnemies" && cardItem.AuraCurseCustomModValue1 > 0) { // nullifier
                desc += `<p>` + inlineIconHTML(cardItem.AuraCurseCustomAC) + `&nbsp;on monsters have&nbsp;<span style="color: var(--meds-color-` + (cardItem.AuraCurseCustomModValue1 > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.AuraCurseCustomModValue1) + `</span> Max. charges</p>`;
            } else if (cardItem.AuraCurseCustomString === "itemCustomTextMaxChargesIncrasedOnHeroes") { // power coil
                desc += `<p>` + inlineIconHTML(cardItem.AuraCurseCustomAC) + `&nbsp;on heroes have&nbsp;<span style="color: var(--meds-color-` + (cardItem.AuraCurseCustomModValue1 > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.AuraCurseCustomModValue1) + `</span> Max. charges</p>`;
            } else if (cardItem.AuraCurseCustomString === "itemCustomTextAllResistHealingReceived") { // golden laurel
                desc += `<p>` + inlineIconHTML(cardItem.AuraCurseCustomAC) + `&nbsp;on heroes give&nbsp;<span style="color: var(--meds-color-` + (cardItem.AuraCurseCustomModValue1 > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.AuraCurseCustomModValue1) + `%</span>&nbsp;all resist and&nbsp;<span style="color: var(--meds-color-` + (cardItem.AuraCurseCustomModValue2 > 0 ? `aura);">+` : `curse);">-`) + Math.abs(cardItem.AuraCurseCustomModValue2) + `%</span>&nbsp;healing received per charge</p>`;
            } else if (cardItem.AuraCurseCustomString === "itemCustomTextExplodeChargesMonsters") { // dark one, cup of death
                desc += `<p>` + inlineIconHTML(cardItem.AuraCurseCustomAC) + `&nbsp;charged on monsters explode at &nbsp;<span style="color: var(--meds-color-system);">` + cardItem.AuraCurseCustomModValue1 + `</span></p>`;
            };
        };
        if (card.CardType === "Pet" && (card.PetImmortal === true || hasNativePetImmortality(card.ID))) {
            desc += "<p>Immortal</p>";
        }
        // transform damage
        if (cardItem.ModifiedDamageType !== "None") {
            desc += `<p>Transform damage to&nbsp;` + inlineIconHTML(cardItem.ModifiedDamageType) + `</p>`;
        };
        if (cardItem.IsEnchantment && (cardItem.CastedCardType !== "None" || (cardItem.Activation === "PreFinishCast" || cardItem.Activation === "FinishCast" || cardItem.Activation === "FinishFinishCast") && !(cardItem.EmptyHand))) {
            if (cardItem.UseTheNextInsteadWhenYouPlay) {
                if (cardItem.HealPercentBonus == 0) desc += nextCast;
            } else {
                desc += triggerLine(`When you play a&nbsp;<span style="color: var(--meds-color-system);">${castLabel}</span>`);
            };
        };
        if (cardItem.Activation !== "None" && cardItem.Activation !== "PreBeginCombat") {
            if (cardItem.TimesPerTurn === 1) {
                desc += `<p style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">[1 time/turn]</p>`;
            } else if (cardItem.TimesPerTurn > 1) {
                desc += `<p style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">[` + cardItem.TimesPerTurn + ` times/turn]</p>`;
            };
            if (["BeginCombat", "CorruptionCombatStart"].includes(cardItem.Activation)) {
                desc += `<p style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">[Combat start]</p>`;
            } else if (cardItem.Activation === "BeginCombatEnd") {
                desc += `<p style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">[Combat end]</p>`;
            } else if (cardItem.Activation === "BeginTurnAboutToDealCards" || cardItem.Activation === "BeginTurnCardsDealt") {
                if (cardItem.RoundCycle > 1) {
                    desc += `<p style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">[Every ` + cardItem.RoundCycle + ` turns]</p>`;
                } else if (cardItem.ExactRound > 1) {
                    desc += `<p style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">[On turn ` + cardItem.ExactRound + `]</p>`;
                } else if (cardItem.ExactRound === 1) {
                    desc += `<p style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">[First turn]</p>`;
                } else {
                    desc += `<p style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">[Every turn]</p>`;
                }
            } else if (cardItem.Activation === "Damage") {
                desc += `<p style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">[Damage with hit]</p>`;
            } else if (cardItem.Activation === "Damaged") {
                desc += `<p style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">[Damaged by others` + (cardItem.LowerOrEqualPercentHP < 100 ? ` <` + cardItem.LowerOrEqualPercentHP + `%` : "") + `]</p>`;
            } else if (cardItem.Activation === "Hitted") {
                desc += `<p style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">[When hit]</p>`;
            } else if (cardItem.Activation === "Block") {
                desc += `<p style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">[When you block]</p>`;
            } else if (cardItem.Activation === "Heal") {
                desc += `<p style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">[When you heal a hero]</p>`;
            } else if (cardItem.Activation === "Healed") {
                desc += `<p style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">[When healed]</p>`;
            } else if (cardItem.Activation === "Evaded") {
                desc += `<p style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">[When evaded]</p>`;
            } else if (cardItem.Activation === "Evade") {
                desc += `<p style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">[When you evade]</p>`;
            } else if (["BeginRound", "CorruptionBeginRound"].includes(cardItem.Activation)) {
                if (cardItem.RoundCycle > 1) {
                    desc += triggerLine(`Every ${cardItem.RoundCycle} rounds`);
                } else {
                    desc += `<p style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">[Every round]</p>`;
                }
            } else if (cardItem.Activation === "BeginTurn") {
                if (cardItem.RoundCycle > 1) {
                    desc += `<p style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">[Every ` + cardItem.RoundCycle + ` turns]</p>`;
                } else if (cardItem.ExactRound > 1) {
                    desc += `<p style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">[On turn ` + cardItem.ExactRound + `]</p>`;
                } else if (cardItem.ExactRound === 1) {
                    desc += `<p style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">[First turn]</p>`;
                } else {
                    desc += `<p style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">[Every turn]</p>`;
                }
            } else if (cardItem.Activation === "Killed") {
                desc += `<p>When you die,</p>`;
            } else if (cardItem.Activation === "AuraCurseSet") {
                const icons = [...new Set([cardItem.AuraCurseSetted, cardItem.AuraCurseSetted2, cardItem.AuraCurseSetted3].map(inlineIconHTML).filter(Boolean))];
                const count = cardItem.AuraCurseNumForOneEvent;
                if (icons.length) desc += triggerLine((count > 0 ? `For every ${count} charge${count === 1 ? "" : "s"} of ` : "When you apply ") + icons.join(" or "));
            } else if (Object.hasOwn(Enums.EventActivation, cardItem.Activation) && !["PreFinishCast", "FinishCast", "FinishFinishCast", "EchoSpellCastFinish"].includes(cardItem.Activation)) {
                desc += triggerLine(`<span>${Enums.EventActivation[cardItem.Activation]}</span>`);
            };
            if (cardItem.UsedEnergy) {
                desc += `<p>For every&nbsp;` + inlineIconHTML("energy") + `&nbsp;used:</p>`;
            };
            if (cardItem.EmptyHand) {
                desc += `<p>If you play a&nbsp;` + inlineIconHTML("card") + `&nbsp;that leaves your hand empty</p>`;
            };
            if (cardItem.ChanceToDispel > 0 && cardItem.ChanceToDispelNum > 0) {
                desc += `<p>` + (cardItem.ChanceToDispel < 100 ? (`<span style="color: var(--meds-color-aura);">` + cardItem.ChanceToDispel + `%</span>&nbsp;chance to: d`) : "D") + `ispel&nbsp;<span style="color: var(--meds-color-aura);">` + cardItem.ChanceToDispelNum + `</span></p>`;
            };
            if (!(cardItem.IsEnchantment)) {
                if (cardItem.CastedCardType !== "None") {
                    desc += `<p>When you play a&nbsp;<span style="color: var(--meds-color-system);">` + castLabel + `</span>:</p>`;
                } else if (["PreFinishCast", "FinishCast", "FinishFinishCast"].includes(cardItem.Activation) && !(cardItem.EmptyHand)) {
                    desc += `<p>When you play a&nbsp;<span style="color: var(--meds-color-system);">` + inlineIconHTML("card") + `</span>:</p>`;
                };
            };
            // draw cards
            if (cardItem.DrawCards > 0) {
                desc += `<p>Draw ` + cardItem.DrawCards + inlineIconHTML("card") + `</p>`;
            };
            // flat heal
            if (cardItem.HealQuantity > 0 && !cardItem.HealQuantitySpecialValue?.Use) {
                if (cardItem.ItemTarget === "AllHero") {
                    desc += `<p>All heroes recover&nbsp;<span style="color: var(--meds-color-aura);">+` + cardItem.HealQuantity + `</span>&nbsp;HP</p>`;
                } else if (cardItem.ItemTarget === "Self") {
                    if (cardItem.Activation === "Killed") {
                        desc += `<p>resurrect with&nbsp;<span style="color: var(--meds-color-aura);">+` + cardItem.HealQuantity + `</span>&nbsp;of your HP</p>`;
                    } else {
                        desc += `<p>recover&nbsp;<span style="color: var(--meds-color-aura);">+` + cardItem.HealQuantity + `</span>&nbsp;HP</p>`;
                    };
                } else if (cardItem.ItemTarget === "AllEnemy") {
                    desc += `<p>All monsters recover&nbsp;<span style="color: var(--meds-color-aura);">+` + cardItem.HealQuantity + `</span>&nbsp;HP</p>`;
                };
            };
            var gainText = "";
            var sufferText = "";
            var applyText = "";


            // energy
            if (cardItem.EnergyQuantity > 0 && cardItem.ItemTarget === "Self") {
                gainText += `<span style="color: var(--meds-color-aura);">` + cardItem.EnergyQuantity + `</span>` + inlineIconHTML("energy");
            };

            // percent heal
            if (cardItem.HealPercentQuantity > 0) {
                if (cardItem.ItemTarget === "AllHero") {
                    desc += `<p>All heroes recover&nbsp;<span style="color: var(--meds-color-aura);">+` + cardItem.HealPercentQuantity + `%</span>&nbsp;HP</p>`;
                } else if (cardItem.ItemTarget === "Self") {
                    if (cardItem.Activation === "Killed") {
                        desc += `<p>resurrect with&nbsp;<span style="color: var(--meds-color-aura);">+` + cardItem.HealPercentQuantity + `%</span>&nbsp;of your HP</p>`;
                    } else {
                        desc += `<p>recover&nbsp;<span style="color: var(--meds-color-aura);">+` + cardItem.HealPercentQuantity + `%</span>&nbsp;HP</p>`;
                    };
                } else if (cardItem.ItemTarget === "LowestFlatHpEnemy") {
                    desc += `<p>lowest HP monster recovers&nbsp;<span style="color: var(--meds-color-aura);">+` + cardItem.HealPercentQuantity + `%</span>&nbsp;HP</p>`;
                } else if (cardItem.ItemTarget === "LowestFlatHpHero") {
                    desc += `<p>lowest HP hero recovers&nbsp;<span style="color: var(--meds-color-aura);">+` + cardItem.HealPercentQuantity + `%</span>&nbsp;HP</p>`;
                } else if (cardItem.ItemTarget === "AllEnemy") {
                    desc += `<p>All monsters recover&nbsp;<span style="color: var(--meds-color-aura);">+` + cardItem.HealPercentQuantity + `%</span>&nbsp;HP</p>`;
                };
            };
            if (cardItem.HealPercentQuantitySelf < 0) {
                desc += `<p>You lose&nbsp;<span style="color: var(--meds-color-damage)">` + cardItem.HealPercentQuantitySelf + `% HP</span>`;
            };

            // deal damage
            const target = itemTargetText(cardItem.ItemTarget);
            var dttX1 = !!(cardItem.DttSpecialValues1 && cardItem.DttSpecialValues1.Use);
            var dttX2 = !!(cardItem.DttSpecialValues2 && cardItem.DttSpecialValues2.Use);
            if ((cardItem.DamageToTarget > 0 || dttX1) && cardItem.DamageToTargetType !== "None") {
                var dmg1 = dttX1 ? "X" : cardItem.DamageToTarget;
                if (cardItem.ItemTarget == "Self") {
                    sufferText += `<span style="color: var(--meds-color-damage);">` + dmg1 + `</span>` + inlineIconHTML(cardItem.DamageToTargetType);
                } else {
                    desc += `<p>Deal${target}&nbsp;<span style="color: var(--meds-color-damage);">` + dmg1 + `</span>` + inlineIconHTML(cardItem.DamageToTargetType) + `</p>`;
                };
            };
            if ((cardItem.DamageToTarget2 > 0 || dttX2) && cardItem.DamageToTargetType2 !== "None") {
                var dmg2 = dttX2 ? "X" : cardItem.DamageToTarget2;
                if (cardItem.ItemTarget == "Self") {
                    sufferText += `<span style="color: var(--meds-color-damage);">` + dmg2 + `</span>` + inlineIconHTML(cardItem.DamageToTargetType2);
                } else {
                    desc += `<p>Deal${target}&nbsp;<span style="color: var(--meds-color-damage);">` + dmg2 + `</span>` + inlineIconHTML(cardItem.DamageToTargetType2) + `</p>`;
                };
            };
            const formulas = new Set();
            function addFormula(special, source) {
                if (!dttXUsesAura(special) && special.Name !== "RuneCharges") {
                    formulas.add(`<p style="font-size: 70%;">(X = <span>${Enums.SpecialValueModifierName[special.Name] || "?"}</span> ×${Number(special.Multiplier)})</p>`);
                    return;
                }
                const label = special.Name.startsWith("AuraCurseYours") ? "your" : special.Name === "RuneCharges" ? "rune" : "target";
                formulas.add(`<p style="font-size: 70%;">(X = ${label}&nbsp;${inlineIconHTML(source)}&nbsp;×${Number(special.Multiplier)})</p>`);
            }
            if (dttX1) addFormula(cardItem.DttSpecialValues1, cardItem.AuraCurseSetted);
            if (dttX2) addFormula(cardItem.DttSpecialValues2, cardItem.AuraCurseSetted);
            if (cardItem.HealQuantitySpecialValue?.Use) {
                const base = Number(cardItem.HealQuantity) || 0;
                desc += `<p><span>Heal</span> ${base ? base + "+" : ""}X${inlineIconHTML("heal")}</p>`;
                addFormula(cardItem.HealQuantitySpecialValue, cardItem.AuraCurseSetted);
            }
            for (const prefix of ["AuraCurseGain", "AuraCurseGainSelf"]) {
                for (let slot = 1; slot <= 3; slot++) {
                    const status = cardItem[prefix + slot];
                    const icon = inlineIconHTML(status);
                    const special = cardItem[prefix + slot + "SpecialValue"] || cardItem[prefix.replace("AuraCurse", "Auracurse") + slot + "SpecialValue"];
                    const amount = special?.Use ? "X" : cardItem[prefix + "Value" + slot];
                    if (!icon || !(amount === "X" || amount > 0)) continue;
                    if (special?.Use) addFormula(special, cardItem["AuraCurseSetted" + (slot === 1 ? "" : slot)] || cardItem.AuracurseHeal1);
                    const aura = Object.hasOwn(Enums.Aura, status);
                    const required = cardItem[prefix.replace("AuraCurse", "Auracurse") + slot + "RequireStanza"];
                    const text = (required ? `[<span>Stanza Level</span> ≥ ${Number(required)}] ` : "") + `<span style="color: var(--meds-color-${aura ? "aura" : "curse"});">${amount}</span>${icon}`;
                    if (prefix === "AuraCurseGain" && cardItem.ItemTarget !== "Self") applyText += text;
                    else if (aura) gainText += text;
                    else sufferText += text;
                }
            }

            if (gainText !== "") {
                desc += `<p>Gain&nbsp;` + gainText + `</p>`;
            };
            if (sufferText !== "") {
                desc += `<p>Suffer&nbsp;` + sufferText + `</p>`;
            };
            if (applyText) desc += `<p>Apply${target}&nbsp;${applyText}</p>`;
            desc += Array.from(formulas).join("");
            if (cardItem.CardNum > 0) {
                var tempCardToAdd = "";
                var cardGainList = [];
                if (cardItem.CardToGainList.length > 0) {
                    cardGainList = cardItem.CardToGainList;
                } else if (cardItem.CardToGain.length > 0) {
                    cardGainList[0] = cardItem.CardToGain;
                };
                if (cardGainList.length > 0) {
                    tempCardToAdd += (cardItem.CardNum > 1 ? cardItem.CardNum : "");
                    for (var a = 0; a < cardGainList.length; a++) {
                        tempCardToAdd += inlineIconHTML("card") + `&nbsp;<span style="color: #`;
                        if (customCards.hasOwnProperty(cardGainList[a])) {
                            if (customCards[cardGainList[a]].CardUpgraded === "Rare") {
                                tempCardToAdd += `7F15A6;">`;
                            } else if (customCards[cardGainList[a]].CardUpgraded === "B") {
                                tempCardToAdd += `875700;">`;
                            } else if (customCards[cardGainList[a]].CardUpgraded === "A") {
                                tempCardToAdd += `215382;">`;
                            } else {
                                tempCardToAdd += `5E3016;">`;
                            };
                            tempCardToAdd += descCardName(customCards[cardGainList[a]].CardName, cardGainList[a]);
                        } else if (vanillaCardList["No"].hasOwnProperty(cardGainList[a])) {
                            tempCardToAdd += `5E3016;">` + descCardName(vanillaCardList["No"][cardGainList[a]], cardGainList[a]);
                        } else if (vanillaCardList["A"].hasOwnProperty(cardGainList[a])) {
                            tempCardToAdd += `215382;">` + descCardName(vanillaCardList["A"][cardGainList[a]], cardGainList[a]);
                        } else if (vanillaCardList["B"].hasOwnProperty(cardGainList[a])) {
                            tempCardToAdd += `875700;">` + descCardName(vanillaCardList["B"][cardGainList[a]], cardGainList[a]);
                        } else if (vanillaCardList["Rare"].hasOwnProperty(cardGainList[a])) {
                            tempCardToAdd += `7F15A6;">` + descCardName(vanillaCardList["Rare"][cardGainList[a]], cardGainList[a]);
                        } else {
                            tempCardToAdd += `5E3016;">` + cardGainList[a];
                        };
                        tempCardToAdd += `</span>` + (a == cardGainList.length - 2 ? "&nbsp;or&nbsp;" : (a < cardGainList.length - 2 ? ",&nbsp;" : ""));
                    };
                } else {
                    tempCardToAdd += (cardItem.CardNum > 1 ? cardItem.CardNum : "") + inlineIconHTML("card") + (cardItem.CardToGainType == "None" ? "" : (`<span style="color: var(--meds-color-system);">` + Enums.CardTypeFull[cardItem.CardToGainType] + `</span>`));
                };
                desc += `<p>`;
                if (cardItem.DuplicateActive) {
                    if (cardItem.CardPlace === "Hand") {
                        desc += `Put a copy of it into your hand`;
                    };
                } else if (cardItem.CardPlace === "RandomDeck") {
                    desc += `Shuffle&nbsp;` + tempCardToAdd + `&nbsp;into your deck`;
                } else if (cardItem.CardPlace === "TopDeck" || cardItem.CardPlace === "Discard") {
                    desc += `Place&nbsp;` + tempCardToAdd + (cardItem.CardPlace === "TopDeck" ? `&nbsp;on top of your deck` : `&nbsp;into your discard pile`);
                } else if (cardItem.CardPlace === "Cast") {
                    desc += `Cast card&nbsp;` + tempCardToAdd;
                } else if (cardItem.CardPlace === "Hand") {
                    desc += `Put&nbsp;` + tempCardToAdd + `&nbsp;into your hand`;
                };
                if (cardItem.CostZero) {
                    desc += `<span style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">&nbsp;(cost 0` + (cardItem.Vanish ? " and vanish" : "") + (cardItem.Permanent ? "" : " this turn") + `)</span>`;
                } else if (cardItem.CostReduction > 0) {
                    desc += `<span style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">&nbsp;(cost reduced by ` + cardItem.CostReduction + (cardItem.Vanish ? " and vanish" : "") + (cardItem.Permanent ? "" : " this turn") + `)</span>`;
                };
                desc += `</p>`;
            };
            if (cardItem.CardsReduced > 0 && cardItem.CostReduceReduction > 0) {
                const reduceTarget = cardItem.ReduceLowestCost
                    ? (` the ` + (cardItem.CardsReduced > 1 ? "(" + cardItem.CardsReduced + ") " : "") + `lowest cost`)
                    : (cardItem.ReduceHighestCost
                        ? (` the ` + (cardItem.CardsReduced > 1 ? "(" + cardItem.CardsReduced + ") " : "") + `highest cost`)
                        : (`&nbsp;<span style="color: var(--meds-color-system);">` + cardItem.CardsReduced + `</span>&nbsp;random`));
                desc += `<p>Reduce the cost of` + reduceTarget + `&nbsp;` + (cardItem.CardToReduceType == "None" ? inlineIconHTML("card") : (`<span style="color: var(--meds-color-system);">` + Enums.CardTypeFull[cardItem.CardToReduceType] + `</span>`)) + `&nbsp;in your hand` + (cardItem.CostReduceEnergyRequirement > 0 ? `<span style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%;">&nbsp;(with cost ≥ ` + cardItem.CostReduceEnergyRequirement + `)&nbsp;</span>` : " ") + `by ` + cardItem.CostReduceReduction + (cardItem.CostReducePermanent ? "" : " until discarded") + `</p>`;
            };
        };
        desc += advancedEffects.describeItem(cardItem);
        if (cardItem.DestroyStartOfTurn || cardItem.DestroyEndOfTurn) {
            const turns = Number(cardItem.DestroyStartOfTurn || cardItem.DestroyEndOfTurn);
            desc += `<p class="text-nowrap" style="color: var(--meds-color-lasts);">- Lasts ${turns > 1 ? turns + " turns" : "one turn"} -</p>`;
        }
        if (cardItem.DestroyAfterUses > 0 && (!cardItem.UseTheNextInsteadWhenYouPlay || (cardItem.CastedCardType === "None" && !["PreFinishCast", "FinishCast", "FinishFinishCast"].includes(cardItem.Activation)))) {
            if (cardItem.DestroyAfterUses > 1) {
                desc += `<p class="text-nowrap" style="color: var(--meds-color-lasts);">- Lasts ` + cardItem.DestroyAfterUses + ` uses -</p>`;
            } else {
                desc += `<p class="text-nowrap" style="color: var(--meds-color-lasts);">- Lasts 1 use -</p>`;
            };
        };
        if (cardItem.TimesPerCombat === 1) {
            desc += `<p class="text-nowrap" style="color: var(--meds-color-lasts);">- Once per combat -</p>`;
        } else if (cardItem.TimesPerCombat === 2) {
            desc += `<p class="text-nowrap" style="color: var(--meds-color-lasts);">- Twice per combat -</p>`;
        } else if (cardItem.TimesPerCombat === 3) {
            desc += `<p class="text-nowrap" style="color: var(--meds-color-lasts);">- Thrice per combat -</p>`;
        };
        if (cardItem.PassSingleAndCharacterRolls) {
            desc += `<p>100% success in single character event rolls</p>`;
        };
    } else {
        if (card.EffectRequired != "") {
            desc += `<p style="color: var(--meds-color-damage);">Requires ` + (card.EffectRequired === "customwindsofamnesia" ? "<span>Winds of Amnesia</span>" : inlineIconHTML(card.EffectRequired)) + `</p>`;
        };
        const values = cardEffectValues(card);
        if (!card.DiscardCard && ["DiscardedCards", "VanishedCards"].includes(card.SpecialValueGlobal)) {
            const vanish = card.DiscardCardPlace === "Vanish" || card.SpecialValueGlobal === "VanishedCards";
            desc += `<p>${vanish ? "Vanish" : "Discard"} <span>X</span>${inlineIconHTML("card")}</p>`;
        }
        if (card.DrawCard || card.DrawCardSpecialValueGlobal || card.NativeEffects?.DrawFormula) {
            desc += `<p>Draw ${values.amount("DrawCard", "aura")}${inlineIconHTML("card")}</p>`;
        }

        let str5 = "";
        if (card.AddCard > 0) {
            if (card.AddCardId !== "") {
                str5 = (card.AddCard > 1 ? card.AddCard : "") + inlineIconHTML("card");
                var cardName = card.AddCardId;
                if (customCards.hasOwnProperty(card.AddCardId)) {

                    if (customCards[card.AddCardId].CardUpgraded === "Rare") {
                        str5 += `<span style="color: #7F15A6;">`;
                    } else if (customCards[card.AddCardId].CardUpgraded === "B") {
                        str5 += `<span style="color: #875700;">`;
                    } else if (customCards[card.AddCardId].CardUpgraded === "A") {
                        str5 += `<span style="color: #215382;">`;
                    } else {
                        str5 += `<span style="color: #5E3016;">`;
                    };
                    cardName = descCardName(customCards[card.AddCardId].CardName, card.AddCardId);
                } else if (vanillaCardList["No"].hasOwnProperty(card.AddCardId)) {
                    str5 += `<span style="color: #5E3016;">`;
                    cardName = descCardName(vanillaCardList["No"][card.AddCardId], card.AddCardId);
                } else if (vanillaCardList["A"].hasOwnProperty(card.AddCardId)) {
                    str5 += `<span style="color: #215382;">`;
                    cardName = descCardName(vanillaCardList["A"][card.AddCardId], card.AddCardId);
                } else if (vanillaCardList["B"].hasOwnProperty(card.AddCardId)) {
                    str5 += `<span style="color: #875700;">`;
                    cardName = descCardName(vanillaCardList["B"][card.AddCardId], card.AddCardId);
                } else if (vanillaCardList["Rare"].hasOwnProperty(card.AddCardId)) {
                    str5 += `<span style="color: #7F15A6;">`;
                    cardName = descCardName(vanillaCardList["Rare"][card.AddCardId], card.AddCardId);
                } else {
                    str5 += `<span style="color: #5E3016;">`;
                };
                str5 += cardName + `</span>`;
                if (card.AddCardPlace === "RandomDeck") {
                    desc += `<p>Shuffle&nbsp;` + str5 + `&nbsp;into ` + (card.TargetSide === "Self" ? "your" : "target's") + ` deck`;
                } else if (card.AddCardPlace === "Hand") {
                    desc += `<p>Put&nbsp;` + str5 + `&nbsp;into your hand`;
                } else if (card.AddCardPlace === "TopDeck") {
                    desc += card.TargetSide === "Self" ? `<p>Place&nbsp;` + str5 + `&nbsp;on top of your deck</p>` : `<p>Put&nbsp;` + str5 + `&nbsp;on top of target's deck`;
                } else if (card.AddCardPlace === "Discard") {
                    desc += `<p>Place&nbsp;` + str5 + `&nbsp;on ` + (card.TargetSide === "Self" ? "your" : `target's`) + ` discard pile`;
                };
            } else {
                if (card.AddCardChoose > 0) {
                    str5 = (card.AddCardChoose > 1 ? card.AddCardChoose : "") + inlineIconHTML("card");
                } else {
                    str5 = (card.AddCard > 1 ? card.AddCard : "") + inlineIconHTML("card");
                };
                if (card.AddCardType !== "None") {
                    str5 += `<span style="color: #5E3016;">` + Enums.CardTypeFull[card.AddCardType] + (card.AddCardTypeAux.length === 0 ? "" : " [...]") + `</span>`;
                };

                if (card.AddCardFrom === "Game") {
                    if (card.AddCardPlace === "RandomDeck") {
                        desc += `<p>Discover&nbsp;` + str5 + `&nbsp;and shuffle ` + (card.AddCardChoose !== 0 ? card.AddCard : "them") + ` into your deck`;
                    } else if (card.AddCardPlace === "Hand") {
                        desc += `<p>Discover&nbsp;` + str5 + `&nbsp;and place ` + (card.AddCardChoose !== 0 ? card.AddCard : "them") + ` into your hand`;
                    } else if (card.AddCardPlace === "TopDeck") {
                        desc += `<p>Discover&nbsp;` + str5 + `&nbsp;and place ` + (card.AddCardChoose !== 0 ? card.AddCard : "them") + ` on top of your deck`;
                    };
                } else if (card.AddCardFrom === "Deck") {
                    if (card.AddCardPlace === "Hand") {
                        desc += `<p>Reveal&nbsp;` + str5 + `&nbsp;from your draw pile and put ` + (card.AddCardChoose !== 0 ? card.AddCard : "them") + ` into your hand`;
                    } else if (card.AddCardPlace === "TopDeck") {
                        desc += `<p>Reveal&nbsp;` + str5 + `&nbsp;from your draw pile and place ` + (card.AddCardChoose !== 0 ? card.AddCard : "them") + ` on top of your deck`;
                    };
                } else if (card.AddCardFrom === "Discard") {
                    desc += `<p>Pick&nbsp;` + str5 + `&nbsp;from your discard pile and place it `;
                    if (card.AddCardPlace === "TopDeck") {
                        desc += `on top of your deck`;
                    } else if (card.AddCardPlace === "RandomDeck") {
                        desc += `into your hand`;
                    };
                } else if (card.AddCardFrom === "Hand") {
                    desc += `<p>Duplicate&nbsp;` + str5 + `&nbsp;from your hand`;
                    if (card.TargetSide === "Friend") {
                        if (card.AddCardPlace === "TopDeck") {
                            desc += ` and put it at top of target's deck`;
                        } else if (card.AddCardPlace === "RandomDeck") {
                            desc += ` and shuffle it in target's deck`;
                        };
                    };
                } else if (card.AddCardFrom === "Vanish") {
                    desc += `<p>Pick&nbsp;` + str5 + `&nbsp;from your vanish pile and `
                    if (card.AddCardPlace === "TopDeck") {
                        desc += `place it on top of your deck`;
                    } else if (card.AddCardPlace === "Hand") {
                        desc += `put it into your hand`;
                    };
                };
            };
            if (card.AddCardReducedCost !== 0) {
                desc += `<span style="color: var(--meds-color-repeat); font-size: 70%; line-height: 60%; font-weight: 600;">&nbsp;(cost ` + (card.AddCardReducedCost < 0 ? "0" : "reduced by " + card.AddCardReducedCost);
                if (card.AddCardVanish) {
                    desc += ` and vanish`;
                } else if (card.AddCardCostTurn) {
                    desc += ` until discarded`;
                }
                desc += `)</span>`;
            };
            desc += `</p>`;
        };

        if (card.DiscardCard > 0) {
            var discardText = card.DiscardCardType === "None" ? "" : (`&nbsp;<span style="color: var(--meds-color-system)">` + Enums.CardTypeFull[card.DiscardCardType] + (card.DiscardCardTypeAux.length === 0 ? "" : " [...]") + `</span>`);
            if (card.DiscardCardPlace == "Discard") {
                desc += "<p>Discard " + card.DiscardCard + inlineIconHTML(card.DiscardCardAutomatic ? "card_random" : "card") + discardText + `</p>`;
            } else if (card.DiscardCardPlace == "Vanish") {
                desc += "<p>Vanish " + card.DiscardCard + inlineIconHTML(card.DiscardCardAutomatic ? "card_random" : "card") + discardText + `</p>`;
            } else {
                desc += `<p>Place&nbsp;` + card.DiscardCard + inlineIconHTML(card.DiscardCardAutomatic ? "card_random" : "card") + discardText + `&nbsp;from your hand on top of your deck</p>`;
            };
        };
        if (card.LookCards > 0) {
            desc += `<p>Look ` + card.LookCards + inlineIconHTML("card") + `</p>`;
            if (card.LookCardsDiscardUpTo == -1) {
                desc += `<p>Discard any of them</p>`;
            } else if (card.LookCardsDiscardUpTo > 0) {
                desc += `<p>Discard up to ` + card.LookCardsDiscardUpTo + ` of them</p>`;
            } else if (card.LookCardsVanishUpTo > 0) {
                desc += `<p>Vanish up to ` + card.LookCardsVanishUpTo + ` of them</p>`;
            };
        };


        if (card.SummonUnit != "" & card.SummonUnitNum > 0) {
            desc += `<p style="color: var(--meds-color-system);">Summon ` + (card.SummonUnitNum > 1 ? card.SummonUnitNum + " " : "") + card.SummonUnit + `</p>`;
        };
        if (card.DispelAuras == -1) {
            desc += `<p>Purge all</p>`;
        } else if (card.DispelAuras > 0) {
            desc += `<p>Purge <span style="color: var(--meds-color-curse);">` + card.DispelAuras + `</span></p>`;
        };
        var purgeTarget = "";
        var dispelTarget = "";
        if (card.HealAuraCurseName != "") {
            if (Object.keys(Enums.Aura).includes(card.HealAuraCurseName)) {
                purgeTarget += inlineIconHTML(card.HealAuraCurseName);
            } else {
                dispelTarget += inlineIconHTML(card.HealAuraCurseName);
            };
        };
        if (card.HealAuraCurseName2 != "") {
            if (Object.keys(Enums.Aura).includes(card.HealAuraCurseName2)) {
                purgeTarget += inlineIconHTML(card.HealAuraCurseName2);
            } else {
                dispelTarget += inlineIconHTML(card.HealAuraCurseName2);
            };
        };
        if (card.HealAuraCurseName3 != "") {
            if (Object.keys(Enums.Aura).includes(card.HealAuraCurseName3)) {
                purgeTarget += inlineIconHTML(card.HealAuraCurseName3);
            } else {
                dispelTarget += inlineIconHTML(card.HealAuraCurseName3);
            };
        };
        if (card.HealAuraCurseName4 != "") {
            if (Object.keys(Enums.Aura).includes(card.HealAuraCurseName4)) {
                purgeTarget += inlineIconHTML(card.HealAuraCurseName4);
            } else {
                dispelTarget += inlineIconHTML(card.HealAuraCurseName4);
            };
        };
        if (purgeTarget !== "") {
            desc += `<p>Purge ` + (card.TargetSide == "Self" ? "your " : "") + purgeTarget + `</p>`;
        };
        if (dispelTarget != "") {
            desc += `<p>Dispel ` + (card.TargetSide == "Self" ? "your " : "") + dispelTarget + `</p>`;
        };
        if (card.HealCurses == -1) {
            desc += `<p>Dispel all</p>`;
        } else if (card.HealCurses > 0) {
            desc += `<p>Dispel <span style="color: var(--meds-color-aura);">` + card.HealCurses + `</span></p>`;
        };
        if (card.HealAuraCurseSelf != "") {
            if (card.HealAuraCurseSelf !== 'spellsword' && card.HealAuraCurseSelfPercent > 0 && card.HealAuraCurseSelfPercent < 100) {
                desc += `<p>Reduce your ${inlineIconHTML(card.HealAuraCurseSelf)} <span>${Number(card.HealAuraCurseSelfPercent)}%</span></p>`;
            } else if (Object.keys(Enums.Aura).includes(card.HealAuraCurseSelf)) {
                desc += `<p>Purge your ` + inlineIconHTML(card.HealAuraCurseSelf) + `</p>`;
            } else {
                desc += `<p>Dispel your ` + inlineIconHTML(card.HealAuraCurseSelf) + `</p>`;
            };
        };
        for (const change of statusChanges(card.AuraCurseReduceIncreaseDatas)) {
            const icon = inlineIconHTML(change.AuraCurse);
            if (change.ChargesAmount < 0) {
                desc += `<p>Reduce your ${icon} <span>${-change.ChargesAmount}</span></p>`;
            } else {
                desc += `<p>Apply to target <span>Your stacks</span>${icon} +${change.ChargesAmount}</p>`;
            }
        }
        if (card.TransferCurses > 0) {
            desc += `<p>Transfer ` + card.TransferCurses + ` curses</p>`;
        };
        if (card.StealAuras > 0) {
            desc += `<p>Steal ` + card.StealAuras + ` auras</p>`;
        };
        if (card.IncreaseAuras > 0) {
            desc += `<p>Increase aura charges by ` + card.IncreaseAuras + `%</p>`;
        };
        if (card.IncreaseCurses > 0) {
            desc += `<p>Increase curse charges by ` + card.IncreaseCurses + `%</p>`;
        };
        if (card.ReduceAuras > 0) {
            desc += `<p>Reduce aura charges by ` + card.ReduceAuras + `%</p>`;
        };
        if (card.ReduceCurses > 0) {
            desc += `<p>Reduce curse charges by ` + card.ReduceCurses + `%</p>`;
        };
        desc += describeCardEffects(card, values);
        if (card.KillPet) {
            desc += `<p>Kill hero's pet (<span style="color: var(--meds-color-damage);">you&nbsp;monster!</span>)</p>`;
        };
        // overcharge damage
        if (card.DamageEnergyBonus > 0) {
            desc += `<p><span style="color: var(--meds-color-repeat);">[OC]</span>&nbsp;Deal&nbsp;<span style="color: var(--meds-color-damage);">` + card.DamageEnergyBonus + `</span>` + inlineIconHTML(card.DamageType) + `</p>`;
        };
        // overcharge auracurse
        let auraTarget = "";
        let curseTarget = "";
        // I'm pretty sure this could be better. v. repetitive.
        if (card.AcEnergyBonus != "" && card.AcEnergyBonusQuantity > 0) {
            if (card.TargetSide == "Self") {
                // gain / suffer
                if (Object.keys(Enums.Aura).includes(card.AcEnergyBonus)) {
                    auraTarget += (auraTarget == "" ? "Gain" : "") + `&nbsp;<span style="color: var(--meds-color-aura);">` + card.AcEnergyBonusQuantity + `</span>` + inlineIconHTML(card.AcEnergyBonus);
                } else {
                    curseTarget += (curseTarget == "" ? "Suffer" : "") + `&nbsp;<span style="color: var(--meds-color-curse);">` + card.AcEnergyBonusQuantity + `</span>` + inlineIconHTML(card.AcEnergyBonus);
                };
            } else if (card.TargetSide == "Friend" && Object.keys(Enums.Aura).includes(card.AcEnergyBonus)) {
                // grant
                auraTarget += (auraTarget == "" ? "Grant" : "") + `&nbsp;&nbsp;<span style="color: var(--meds-color-aura);">` + card.AcEnergyBonusQuantity + `</span>` + inlineIconHTML(card.AcEnergyBonus);
            } else {
                // apply
                if (Object.keys(Enums.Aura).includes(card.AcEnergyBonus)) {
                    auraTarget += (auraTarget == "" ? "Apply" : "") + `&nbsp;<span style="color: var(--meds-color-aura);">` + card.AcEnergyBonusQuantity + `</span>` + inlineIconHTML(card.AcEnergyBonus);
                } else {
                    curseTarget += (curseTarget == "" ? "Apply" : "") + `&nbsp;<span style="color: var(--meds-color-curse);">` + card.AcEnergyBonusQuantity + `</span>` + inlineIconHTML(card.AcEnergyBonus);
                };
            };
        };
        if (card.AcEnergyBonus2 != "" && card.AcEnergyBonus2Quantity > 0) {
            if (card.TargetSide == "Self") {
                // gain / suffer
                if (Object.keys(Enums.Aura).includes(card.AcEnergyBonus2)) {
                    auraTarget += (auraTarget == "" ? "Gain" : "") + `&nbsp;<span style="color: var(--meds-color-aura);">` + card.AcEnergyBonus2Quantity + `</span>` + inlineIconHTML(card.AcEnergyBonus2);
                } else {
                    curseTarget += (curseTarget == "" ? "Suffer" : "") + `&nbsp;<span style="color: var(--meds-color-curse);">` + card.AcEnergyBonus2Quantity + `</span>` + inlineIconHTML(card.AcEnergyBonus2);
                };
            } else {
                // grant / apply
                if (Object.keys(Enums.Aura).includes(card.AcEnergyBonus2)) {
                    auraTarget += (auraTarget == "" ? "Grant" : "") + `&nbsp;<span style="color: var(--meds-color-aura);">` + card.AcEnergyBonus2Quantity + `</span>` + inlineIconHTML(card.AcEnergyBonus2);
                } else {
                    curseTarget += (curseTarget == "" ? "Apply" : "") + `&nbsp;<span style="color: var(--meds-color-curse);">` + card.AcEnergyBonus2Quantity + `</span>` + inlineIconHTML(card.AcEnergyBonus2);
                };
            };
        };
        if (auraTarget != "") {
            desc += `<p><span style="color: var(--meds-color-repeat);">[OC]</span>&nbsp;` + auraTarget + `</p>`;
        };
        if (curseTarget != "") {
            desc += `<p><span style="color: var(--meds-color-repeat);">[OC]</span>&nbsp;` + curseTarget + `</p>`;
        };
        // overcharge heal
        if (card.HealEnergyBonus > 0) {
            desc += `<p><span style="color: var(--meds-color-repeat);">[OC]</span>&nbsp;Heal&nbsp;<span style="color: var(--meds-color-heal);">` + card.HealEnergyBonus + `</span>` + inlineIconHTML("heal") + `</p>`;
        };
        var gainText = "";
        var lossText = "";

        if (card.GoldGainQuantity > 0) {
            gainText += card.GoldGainQuantity + inlineIconHTML("gold");
        } else if (card.GoldGainQuantity < 0) {
            lossText += card.GoldGainQuantity + inlineIconHTML("gold");
        };
        if (card.ShardsGainQuantity > 0) {
            if (gainText != "") { gainText += " and " };
            gainText += card.ShardsGainQuantity + inlineIconHTML("shards");
        } else if (card.ShardsGainQuantity < 0) {
            if (lossText != "") { lossText += " and " };
            lossText += card.ShardsGainQuantity + inlineIconHTML("shards");
        };
        if (gainText != "") {
            desc += `<p style="color: var(--meds-color-heal);">Gain ` + gainText + ` per hero</p>`;
        };
        if (lossText != "") {
            desc += `<p style="color: var(--meds-color-damage);">Lose ` + lossText + ` per hero</p>`;
        };
        if (card.EffectRepeatMaxBonus > 1) {
            desc += `<p style="color: var(--meds-color-lasts);">- Repeat up to ` + card.EffectRepeatMaxBonus + ` -</p>`;
        } else if (card.EffectRepeat > 1) {
            if (card.EffectRepeatTarget == "Chain") {
                desc += `<p style="color: var(--meds-color-lasts);">- Chain ` + (card.EffectRepeat - 1) + ` -</p>`;
            } else if (card.EffectRepeatTarget == "NoRepeat") {
                desc += `<p style="color: var(--meds-color-lasts);">- Jump ` + (card.EffectRepeat - 1) + ` (+` + card.EffectRepeatModificator + `%) -</p>`;
            } else {
                desc += `<p style="color: var(--meds-color-lasts);">- Repeat ` + (card.EffectRepeat - 1) + ` -</p>`;
            };
        };
        if (card.IgnoreBlock || card.IgnoreBlock2) {
            desc += `<p style="color: var(--meds-color-repeat);">Ignore block</p>`;
        };
        if (card.SelfKillHiddenSeconds > 0) {
            desc += `<p>Escapes</p>`;
        };
    };
    desc += advancedEffects.describe(card);
    cardHTML += desc + `</div></div></foreignObject>` + ((!bItem || bEnch) && card.CardClass != "Monster" ? (`<text class="svg-text-energy" x="90" y="105" text-anchor="middle" dominant-baseline="middle">` + card.EnergyCost + `</text>`) : "") + `</g>
                    </svg>`;
    return cardHTML;
};

function cardEffectValues(card) {
    const formulas = new Map();
    function symbol(effect) {
        const slot = ["Global", "1", "2"].find(key => card[specialValueKey(effect, key)]);
        if (!slot) return "";
        let type = card["SpecialValue" + slot];
        const name = card["SpecialAuraCurseName" + slot] || "";
        const modifier = parseFloatNoNaN(card["SpecialValueModifier" + slot]);
        return formula(type, name, modifier);
    }
    function formula(type, name, modifier) {
        if (type === "DiscardedCards" && card.DiscardCardPlace === "Vanish") type = "VanishedCards";
        const signature = JSON.stringify([type, name, modifier]);
        if (!formulas.has(signature)) {
            const letter = ["X", "Y", "Z"][formulas.size] || `X${formulas.size + 1}`;
            let source = Object.hasOwn(Enums.CardSpecialValue, type) ? Enums.CardSpecialValue[type] : "";
            let icon = "";
            if (type === "AuraCurseYours" || type === "AuraCurseTarget") {
                icon = inlineIconHTML(name);
                if (icon) source = type === "AuraCurseYours" || card.TargetSide === "Self" ? "Your stacks" : "Target stacks";
            } else if (type === "AuraCurseFrontEnemy" || type === "AuraCurseAllEnemies") {
                icon = inlineIconHTML(name);
            } else if (type === "None") {
                source = card.SpecialCardEnum === "MindSpike" ? "Nightmare Echoes played" : "";
            }
            const factor = type === "TotalCursesTarget" || type === "None" ? modifier : modifier / 100;
            const multiplier = factor === 1 || !modifier ? "" : " × " + Number(factor.toFixed(8));
            const text = source ? `${letter} = <span>${source}</span>${icon}${multiplier}` : "";
            formulas.set(signature, { letter, text });
        }
        return formulas.get(signature).letter;
    }
    function amount(effect, color, field = effect) {
        const override = effect === "DrawCard" ? card.NativeEffects?.DrawFormula : effect === "SelfHealthLoss" ? card.NativeEffects?.SelfHealthLossFormula : null;
        const base = Math.abs(Number(card[field]) || 0);
        const quantity = override ? advancedEffects.nativeAmount(override, base, {formula}) : symbol(effect) || base;
        return `<span style="color: var(--meds-color-${color});">${quantity}</span>`;
    }
    function notes() {
        return [...formulas.values()].filter(formula => formula.text).map(formula =>
            `<p style="color: var(--meds-color-system); font-size: 70%; line-height: 1.1; font-weight: 600;">(${formula.text})</p>`).join("");
    }
    return { symbol, formula, amount, notes };
}

function describeCardEffects(card, values) {
    const self = card.TargetSide === "Self";
    let desc = "";
    function line(verb, content) {
        if (content) desc += `<p>${verb} ${content}</p>`;
    }
    function damage(destination) {
        let result = "";
        for (const suffix of ["", "2"]) {
            const field = destination + suffix;
            const type = card["DamageType" + suffix];
            if (!(card[field] > 0) && !(destination === "Damage" && type && type !== "None" && values.symbol(field))) continue;
            if (result && type === card.DamageType) result += "+";
            result += values.amount("Damage" + suffix, "damage", field) + inlineIconHTML(type);
        }
        return result;
    }
    line("Deal", damage("Damage"));
    if (card.HealSelfPerDamageDonePercent > 0) line("Heal yourself for", card.HealSelfPerDamageDonePercent + "% of the damage done");
    if (card.SelfHealthLoss > 0 || card.NativeEffects?.SelfHealthLossFormula || values.symbol("SelfHealthLoss")) line("Lose", values.amount("SelfHealthLoss", "damage") + " HP");

    function charges(kind, own) {
        const color = kind.toLowerCase();
        const combined = new Map();
        for (const suffix of ["", "2", "3"]) {
            const name = card[kind + (own ? "Self" : "") + suffix];
            const effect = kind + "Charges" + suffix;
            if (!name || !(card[effect] > 0 || values.symbol(effect))) continue;
            const previous = combined.get(name);
            combined.set(name, (previous ? previous + "+" : "") + values.amount(effect, color));
        }
        return [...combined].map(([name, amount]) => amount + inlineIconHTML(name)).join("");
    }
    const aura = charges("Aura", false);
    const curse = charges("Curse", false);
    if (!self) {
        line("Grant", aura);
        line(card.SpecialValueGlobal === "TotalCursesTarget" ? "Convert all curses into" : "Apply", curse);
    }
    const energy = card.EnergyRecharge || card.EnergyRechargeSpecialValueGlobal ? values.amount("EnergyRecharge", "system") + inlineIconHTML("energy") : "";
    line(self ? "Gain" : "You gain", (card.EnergyRecharge < 0 ? "" : energy) + (self ? aura : "") + charges("Aura", true));
    line(self ? "Suffer" : "You suffer", damage("DamageSelf") + (self ? curse : "") + charges("Curse", true));
    if (card.Heal > 0 || values.symbol("Heal")) line(self ? "Self heal" : "Heal", values.amount("Heal", "heal") + inlineIconHTML("heal"));
    if (card.HealSelf > 0 || values.symbol("HealSelf")) line("Self heal", values.amount("HealSelf", "heal") + inlineIconHTML("heal"));
    if (card.EnergyRecharge < 0) line("Lose", energy);
    line("Target sides", damage("DamageSides"));
    if (card.HealSides > 0) line("Heal sides", values.amount("HealSides", "heal") + inlineIconHTML("heal"));
    return desc + advancedEffects.describeRows(card, values) + values.notes();
}

function itemTargetText(key) {
    const targets = {
        AllEnemy: "all monsters", AllHero: "all heroes", RandomHero: "a random hero", RandomEnemy: "a random monster",
        HighestFlatHpEnemy: "the highest HP monster", LowestFlatHpEnemy: "the lowest HP monster",
        HighestFlatHpHero: "the highest HP hero", LowestFlatHpHero: "the lowest HP hero",
        LowestBlockHero: "the hero with least Block", Random: "a random character", CurrentTarget: "the current target"
    };
    if (Object.hasOwn(targets, key)) return " to " + targets[key];
    if (key && !["Self", "None"].includes(key) && Object.hasOwn(Enums.ItemTarget, key)) return ` <span>${Enums.ItemTarget[key]}</span>`;
    return "";
}

function inlineIconHTML(iconName) {
    const key = String(iconName || "").trim().toLowerCase();
    if (!/^[a-z0-9_-]+$/.test(key) || ["null", "none", "undefined"].includes(key)) return "";
    const label = Enums.Aura[key] || Enums.Curse[key] || key.charAt(0).toUpperCase() + key.slice(1);
    return `<img src="AtO_images/icon_${key}.${key === 'charm' ? 'svg' : 'png'}" class="img-fluid" style="max-height: 3rem; position: relative; bottom: 7px;" alt="${label}" title="${label}"/>`;
};

function cardExportSnapshot(card) {
    if (!card || typeof card !== "object") return card;
    const snapshot = Object.assign({}, card);
    if (card.CardClass === "Item" && card.CardType === "Pet" && hasNativePetImmortality(card.ID ?? card.Id)) {
        snapshot.PetImmortal = true;
    }
    snapshot.KeyNotes = normalizedKeyNotes(card);
    return snapshot;
}

function normalizedKeyNotes(card) {
    if (!card || typeof card !== "object") return [];
    card = cardCaseClean(card);
    const notes = [];
    const seen = new Set();
    const valid = new Set(Object.keys(window.ATO_GAME_DATA.keywords));
    const auraIds = new Set(Object.keys(Enums.Aura || {}).map(key => key.toLowerCase()));
    const curseIds = new Set(Object.keys(Enums.Curse || {}).map(key => key.toLowerCase()));
    const cleanNote = value => {
        if (typeof value !== "string") return "";
        const text = value.trim();
        return ["", "none", "null", "undefined"].includes(text.toLowerCase()) ? "" : text;
    };
    const addNote = value => {
        const text = cleanNote(value);
        if (!text) return;
        const folded = text.toLowerCase();
        if (!valid.has(folded) && (auraIds.has(folded) || curseIds.has(folded))) return;
        if (seen.has(folded)) return;
        seen.add(folded);
        notes.push(valid.has(folded) ? folded : text);
    };
    const addStatus = value => {
        const name = cleanNote(value).toLowerCase();
        const id = name === "sighthero" ? "sight" : name;
        if (valid.has(id)) addNote(id);
    };
    const existingNotes = Array.isArray(card.KeyNotes)
        ? card.KeyNotes
        : (typeof card.KeyNotes === "string" ? card.KeyNotes.split(",") : []);
    existingNotes.forEach(addNote);
    const nativeEffects = card.NativeEffects || {};
    const current = advancedEffects.previewCard(card);
    const formulas = [];
    const statusEffects = [];
    function formulaFor(effect) {
        const slot = ["Global", "1", "2"].find(key => card[specialValueKey(effect, key)] === true);
        if (!slot) return null;
        return {ValueType: card["SpecialValue" + slot], AuraCurseName: card["SpecialAuraCurseName" + slot], Modifier: card["SpecialValueModifier" + slot], Operation: "REPLACE"};
    }
    function collectFormula(value, effect) {
        if (!activeSpecialValue(value)) return;
        formulas.push({value, effect});
        addStatus(value.AuraCurseName);
    }
    function collectConditions(source) {
        if (!source || typeof source !== "object") return;
        for (const [key, value] of Object.entries(source)) {
            if (/^(RequiredTargetAuraCurse2?|IgnoreBlockRequireTargetAuraCurse|TargetRequiresAuraCurse)$/.test(key)) addStatus(value);
            if (/Stanza(?:Lead)?$/.test(key) && Number(value) >= 1 && Number(value) <= 3) {
                const enemy = card.CardClass === "Monster" || card.TargetSide === "Enemy" && key !== "GrantStanza";
                addNote((enemy ? "stanzaenemy" : "stanza") + ["", "i", "ii", "iii"][Number(value)]);
            }
        }
    }
    collectConditions(card);
    for (const kind of ["Aura", "Curse"]) {
        const key = kind === "Aura" ? "Auras" : "Curses";
        const entries = Array.isArray(nativeEffects[key]) ? nativeEffects[key] : [];
        if (!Array.isArray(nativeEffects[key])) {
            for (const suffix of ["", "2", "3"]) for (const self of ["", "Self"]) {
                const id = current[kind + self + suffix];
                if (id) entries.push({[kind]: id, Target: self || "Target", SpecialValue: formulaFor(kind + "Charges" + suffix)});
            }
        }
        for (const entry of entries) {
            if (!entry || typeof entry !== "object") continue;
            const id = cleanNote(entry[kind]).toLowerCase();
            addStatus(id);
            statusEffects.push({id, target: entry.Target || "Target", value: entry.SpecialValue});
            collectFormula(entry.SpecialValue, kind);
            collectConditions(entry);
        }
    }
    for (const [key, effects] of [["DamageOriginal", ["Damage", "Damage2"]], ["HealEffects", ["Heal", "HealSelf"]], ["EnergyRecharges", ["EnergyRecharge"]]]) {
        if (Array.isArray(nativeEffects[key])) {
            for (const entry of nativeEffects[key]) {
                collectFormula(entry?.SpecialValue ?? entry?.EnergyRechargeSpecialValue, key);
                collectConditions(entry);
            }
        } else {
            for (const effect of effects) collectFormula(formulaFor(effect), key);
        }
    }
    collectFormula(nativeEffects.DrawFormula || formulaFor("DrawCard"), "DrawCard");
    collectFormula(nativeEffects.SelfHealthLossFormula || formulaFor("SelfHealthLoss"), "SelfHealthLoss");
    collectFormula(nativeEffects.CardSpecialValue, "CardSpecialValue");
    const sameFormula = (left, right) => left && right &&
        (left.ValueType || left.Value || "None") === (right.ValueType || right.Value || "None") &&
        cleanNote(left.AuraCurseName).toLowerCase() === cleanNote(right.AuraCurseName).toLowerCase() &&
        Number(left.Modifier || 0) === Number(right.Modifier || 0) && (left.Operation || "REPLACE") === (right.Operation || "REPLACE");
    function isTransform(id) {
        if (Number(card.HealAuraCurseSelfPercent) > 0) return false;
        return statusEffects.some(entry => {
            const value = entry.value;
            if (!activeSpecialValue(value) || (value.Operation || "REPLACE") !== "REPLACE" || cleanNote(value.AuraCurseName).toLowerCase() !== id) return false;
            if (formulas.some(formula => ["DamageOriginal", "HealEffects"].includes(formula.effect) && sameFormula(value, formula.value))) return false;
            const self = entry.target === "Self" || entry.target === "Target" && card.TargetSide === "Self";
            const type = value.ValueType || value.Value;
            if (entry.target === "Self" && type === "AuraCurseTarget" || type !== "AuraCurseTarget" && !(type === "AuraCurseYours" && self)) return false;
            const clears = self ? card.HealAuraCurseSelf === id : ["HealAuraCurseName", "HealAuraCurseName2", "HealAuraCurseName3", "HealAuraCurseName4"].some(key => card[key] === id);
            return entry.id !== id ? clears : clears ? Number(value.Modifier) < 100 : [100, 200].includes(Number(value.Modifier));
        });
    }
    const addStatusWithClear = value => {
        const text = cleanNote(value).toLowerCase();
        if (!text) return;
        addStatus(text);
        const percent = Number(card.HealAuraCurseSelfPercent) || 0;
        if (!isTransform(text) && (!card.HealAuraCurseSelf || percent === 0 || percent === 100)) {
            if (auraIds.has(text)) addNote("purge");
            else if (curseIds.has(text)) addNote("dispel");
        }
    };

    if (Number(card.EffectRepeat) > 1) {
        if (card.EffectRepeatTarget === "Chain") addNote("chain");
        else if (card.EffectRepeatTarget === "NoRepeat") addNote(Number(card.EffectRepeatModificator) > 0 ? "jump(bonus%)" : "jump");
        else addNote("repeat");
    };
    if (Number(card.EffectRepeatMaxBonus) > 0) addNote("repeatupto");
    if (card.Innate) addNote("innate");
    if (card.Vanish) addNote("vanish");
    if (Array.isArray(nativeEffects.EnergyRecharges) ? nativeEffects.EnergyRecharges.length > 0 : Number(card.EnergyRecharge) !== 0 || card.EnergyRechargeSpecialValueGlobal) addNote("energy");
    if (Number(card.DamageEnergyBonus) > 0 || Number(card.HealEnergyBonus) > 0 ||
        (card.AcEnergyBonus && card.AcEnergyBonus !== "None") || (card.AcEnergyBonus2 && card.AcEnergyBonus2 !== "None") ||
        Number(card.AcEnergyBonusQuantity) > 0 || Number(card.AcEnergyBonus2Quantity) > 0) addNote("overcharge");
    if (Number(card.StealAuras) > 0 || (Array.isArray(card.AuraCurseStealDatas) && card.AuraCurseStealDatas.length > 0)) addNote("steal");
    if (Number(card.TransferCurses) !== 0) addNote("transfer");

    if (Number(card.HealCurses) !== 0) addNote("dispel");
    if (Number(card.DispelAuras) !== 0) addNote("purge");
    const selfClear = cleanNote(card.HealAuraCurseSelf).toLowerCase();
    if (selfClear) addStatusWithClear(selfClear);
    ["HealAuraCurseName", "HealAuraCurseName2", "HealAuraCurseName3", "HealAuraCurseName4"].forEach(key => addStatusWithClear(card[key]));
    for (const entry of statusChanges(card.AuraCurseReduceIncreaseDatas)) addStatus(entry.AuraCurse);
    for (const entry of card.PercentPurges || []) {
        addStatus(entry.AuraCurse);
        if (Number(entry.Percent) >= 100) addStatusWithClear(entry.AuraCurse);
    }
    for (const entry of card.TeamReduceCurses || []) addStatus(entry.Curse);
    for (const id of card.TeamHealAuraCurses || []) addStatusWithClear(id);
    if ((Number(card.TeamHealCursesCount) || 0) !== 0 || card.TeamReduceCurses?.length) addNote("dispel");
    for (const entry of card.AuraCurseStealDatas || []) addStatus(entry.AuraCurse);
    if (card.NextCardEffects?.NextAttackCurse) addStatus(card.NextCardEffects.NextAttackCurse);

    const itemObjects = [];
    ["Item", "ItemEnchantment"].forEach(key => {
        const value = card[key];
        if (!value) return;
        if (typeof value === "object") {
            itemObjects.push(value);
        } else if (typeof value === "string") {
            try {
                const parsed = JSON.parse(value);
                if (parsed && typeof parsed === "object") itemObjects.push(parsed);
            } catch (error) {}
        };
    });
    itemObjects.forEach(item => {
        item = normalizeItemObj(item);
        collectConditions(item);
        addStatus(item.TargetRequiresAuraCurse);
        for (const entry of item.RandomChoiceOptions || []) addStatus(entry.AuraCurse);
        if (item.UsedEnergy || Number(item.EnergyQuantity) > 0 || ["", "2", "3"].some(suffix => item["CharacterStatModified" + suffix] === "EnergyTurn")) addNote("energy");
        if (Number(item.StealAuras) > 0) addNote("steal");
        if ((Number(item.ChanceToDispel) > 0 && Number(item.ChanceToDispelNum) !== 0) || (Number(item.ChanceToDispelSelf) > 0 && Number(item.ChanceToDispelNumSelf) !== 0)) addNote("dispel");
        if (Number(item.ChanceToPurge) > 0 && Number(item.ChanceToPurgeNum) !== 0) addNote("purge");
        addStatus(item.AuraCurseSetted);
        addStatus(item.AuraCurseSetted2);
        addStatus(item.AuraCurseSetted3);
        if (item.Vanish) addNote("vanish");
        if (item.Resurge) addNote("repeat");
        for (const slot of [1, 2, 3]) {
            const gain = item["AuraCurseGain" + slot] ?? item["AuracurseGain" + slot];
            const gainValue = Number(item["AuraCurseGainValue" + slot] ?? item["AuracurseGainValue" + slot]) || 0;
            const special = item["AuraCurseGain" + slot + "SpecialValue"] ?? item["AuracurseGain" + slot + "SpecialValue"];
            if (gain && (gainValue > 0 || special?.Use)) addStatus(gain);
            const selfGain = item["AuraCurseGainSelf" + slot] ?? item["AuracurseGainSelf" + slot];
            const selfValue = Number(item["AuraCurseGainSelfValue" + slot] ?? item["AuracurseGainSelfValue" + slot]) || 0;
            if (selfGain && selfValue > 0) addStatus(selfGain);
            const immune = item["AuraCurseImmune" + slot] ?? item["AuracurseImmune" + slot];
            if (immune) addStatus(immune);
            if (slot <= 2) {
                const bonus = item["AuraCurseBonus" + slot] ?? item["AuracurseBonus" + slot];
                if (bonus) addStatus(bonus);
            };
            const heal = item["AuraCurseHeal" + slot] ?? item["AuracurseHeal" + slot];
            if (heal) addStatusWithClear(heal);
        };
    });

    if (cleanNote(card.EffectRequired)) addStatus(card.EffectRequired);
    if (Number(card.SelfKillHiddenSeconds) > 0) addNote("escapes");
    if (card.CardType === "Echo_Spell" || card.CardTypeAux.includes("Echo_Spell") || itemObjects.some(item => item.Activation === "EchoSpellCastFinish" || item.CastedCardType === "Echo_Spell")) addNote("echospell");
    if (card.Metamorph === true || card.Summon?.Metamorph === true || nativeEffects.Metamorph === true) addNote("metamorph");
    if (card.SpecialCardEnum === "NightmareEcho" || card.SpecialCardEnum === "NightmareEchoTemplate") addNote(card.ID === "nightmareechoa" ? "nightmareechoa" : card.ID === "nightmareechob" ? "nightmareechob" : "nightmareecho");
    if (card.SpecialCardEnum === "NightmareImage") addNote("nightmareimage");
    if (card.SpecialCardEnum === "TransferPain") addNote("transferpain");
    if (Number(card.AddCard) > 0 && card.AddCardFrom === "Game" && !card.AddCardId && card.AddCardPlace !== "Cast" &&
        (card.AddCardList.length > 0 || Number(card.AddCardReducedCost) !== 0 && (Number(card.AddCardChoose) > 0 || card.AddCardType !== "None"))) addNote("discover");
    if (Number(card.AddCard) > 0 && card.AddCardFrom === "Deck" && !card.AddCardId && (card.AddCardType !== "None" || Number(card.AddCardChoose) > 0 && Number(card.AddCardReducedCost) === -1)) addNote("reveal");
    if (card.SummonUnit && Number(card.SummonUnitNum) > 0 || card.ExtraSummons?.some(entry => entry.SummonUnit)) addNote("summon");
    return notes;
}

function generateCardObj() {
    var newCard = {};
    var newItem = {};
    var discoveryEnchantment = isDiscoveryEnchantment();
    newCard.Aura = $("#select_aura1_target").val();
    newCard.Aura2 = $("#select_aura2_target").val();
    newCard.Aura3 = $("#select_aura3_target").val();
    newCard.AuraCharges = parseIntNoNaN($("#amount_aura1_target").val());
    newCard.AuraCharges2 = parseIntNoNaN($("#amount_aura2_target").val());
    newCard.AuraCharges3 = parseIntNoNaN($("#amount_aura3_target").val());
    newCard.AuraSelf = $("#select_aura1_self").val();
    newCard.AuraSelf2 = $("#select_aura2_self").val();
    newCard.AuraSelf3 = $("#select_aura3_self").val();
    newCard.AutoplayEndTurn = false;
    newCard.AutoplayDraw = false;
    if ($("#select_autoplay").val() == "start") {
        newCard.AutoplayDraw = true;
    } else if ($("#select_autoplay").val() == "end") {
        newCard.AutoplayEndTurn = true;
    };
    newCard.CardUpgraded = $("#select_card_upgraded").val()
    if ($("#select_card_upgraded").val() == "No") {
        newCard.BaseCard = $("#text_id").val();
        newCard.UpgradedFrom = "";
        newCard.UpgradesTo1 = $("#text_upgrades_to_a").val();
        newCard.UpgradesTo2 = $("#text_upgrades_to_b").val();
        newCard.UpgradesToRare = $("#text_upgrades_to_rare").val();
    } else {
        newCard.BaseCard = $("#text_base_card").val();
        newCard.UpgradedFrom = $("#text_base_card").val();
        newCard.UpgradesTo1 = "";
        newCard.UpgradesTo2 = "";
        newCard.UpgradesToRare = "";
    }
    newItem.IsEnchantment = false;
    if (["Weapon", "Armor", "Jewelry", "Accesory", "Pet"].includes($("#select_card_class").val())) {
        // console.log("we have seen cardclass item");
        newCard.CardClass = "Item";
        newCard.CardType = $("#select_card_class").val();
        if (newCard.CardType === "Pet" && $("#check_pet_immortal").is(":checked")) newCard.PetImmortal = true;
        newCard.CardTypeAux = [];
    } else {
        newCard.CardClass = $("#select_card_class").val();
        newItem.IsEnchantment = hasEnchantmentFields();
        if (newCard.CardClass == "Boon" && !cardTypes.includes("Boon")) {
            if (cardTypes[0] == "None") {
                cardTypes[0] = "Boon";
            } else {
                cardTypes.push("Boon");
            };
        };
        if (newCard.CardClass == "Injury" && !cardTypes.includes("Injury")) {
            if (cardTypes[0] == "None") {
                cardTypes[0] = "Injury";
            } else {
                cardTypes.push("Injury");
            };
        };
        if (cardTypes.length == 0) {
            newCard.CardType = "None";
            newCard.CardTypeAux = [];
        } else {
            newCard.CardType = cardTypes[0];
            newCard.CardTypeAux = cardTypes.slice(1);
            if ((cardTypes.includes("Melee_Attack") || cardTypes.includes("Ranged_Attack")) && !cardTypes.includes("Attack")) { newCard.CardTypeAux.push("Attack"); }
            if (!cardTypes.includes("Spell") && ["Song", "Fire_Spell", "Cold_Spell", "Lightning_Spell", "Mind_Spell", "Shadow_Spell", "Holy_Spell", "Curse_Spell", "Healing_Spell"].some(type => cardTypes.includes(type))) { newCard.CardTypeAux.push("Spell"); }
        };
    };
    newCard.CardName = $("#text_name").val().trim();
    newCard.CardRarity = $("#select_card_rarity").val();
    newCard.Curse = $("#select_curse1_target").val();
    newCard.Curse2 = $("#select_curse2_target").val();
    newCard.Curse3 = $("#select_curse3_target").val();
    newCard.CurseCharges = parseIntNoNaN($("#amount_curse1_target").val());
    newCard.CurseCharges2 = parseIntNoNaN($("#amount_curse2_target").val());
    newCard.CurseCharges3 = parseIntNoNaN($("#amount_curse3_target").val());
    newCard.CurseSelf = $("#select_curse1_self").val();
    newCard.CurseSelf2 = $("#select_curse2_self").val();
    newCard.CurseSelf3 = $("#select_curse3_self").val();
    newCard.Damage = parseIntNoNaN($("#amount_damage_1_target").val());
    newCard.DamageSelf = parseIntNoNaN($("#amount_damage_1_self").val());
    newCard.DamageSides = parseIntNoNaN($("#amount_damage_1_sides").val());
    newCard.DamageType = $("#select_damage_1_type").val();
    newCard.Damage2 = parseIntNoNaN($("#amount_damage_2_target").val());
    newCard.DamageSelf2 = parseIntNoNaN($("#amount_damage_2_self").val());
    newCard.DamageSides2 = parseIntNoNaN($("#amount_damage_2_sides").val());
    newCard.DamageType2 = $("#select_damage_2_type").val();
    newCard.DamageEnergyBonus = $("#select_repeat").val() == "Overcharge" ? parseIntNoNaN($("#amount_damage_overcharge").val()) : 0;
    newCard.DiscardCard = parseIntNoNaN($("#amount_discard_cards").val());
    newCard.DiscardCardAutomatic = $("#check_discard_random").is(':checked');
    newCard.DiscardCardPlace = $("#select_discard_place").val();
    if (discardCardTypes.length == 0) {
        newCard.DiscardCardType = "None";
        newCard.DiscardCardTypeAux = [];
    } else {
        newCard.DiscardCardType = discardCardTypes[0];
        newCard.DiscardCardTypeAux = discardCardTypes.slice(1);
    };
    newCard.DispelAuras = parseIntNoNaN($("#dispel_auras").val());
    newCard.DrawCard = parseIntNoNaN($("#amount_draw_cards").val());
    newCard.EffectCastCenter = $("#check_effect_cast_center").is(':checked');
    newCard.EffectCaster = $("#select_effect_caster").val();
    newCard.EffectCasterRepeat = $("#check_effect_caster_repeat").is(':checked');
    newCard.EffectPreAction = $("#select_effect_pre_action").val();
    newCard.EffectTarget = $("#select_effect_target").val();
    newCard.EffectTrail = $("#select_effect_trail").val();
    newCard.EffectTrailAngle = $("#select_effect_trail_angle").val();
    newCard.AcEnergyBonus = "";
    newCard.AcEnergyBonusQuantity = 0;
    newCard.AcEnergyBonus2 = "";
    newCard.AcEnergyBonus2Quantity = 0;
    newCard.EffectRepeat = 1;
    newCard.EffectRepeatTarget = "Same";
    newCard.EffectRepeatMaxBonus = 0;
    newCard.EffectRepeatModificator = 0;
    switch ($("#select_repeat").val()) {
        case "NoRepeat":
            break;
        case "RepeatX":
            newCard.EffectRepeat = parseIntNoNaN($("#amount_repeat").val());
            if (["AnyHero", "AnyMonster"].includes($("#select_target_type").val())) {
                newCard.EffectRepeatTarget = $("#select_repeat_target").val();
            };
            break;
        case "RepeatUpToX":
            newCard.EffectRepeatMaxBonus = parseIntNoNaN($("#amount_repeat").val());
            if (["AnyHero", "AnyMonster"].includes($("#select_target_type").val())) {
                newCard.EffectRepeatTarget = $("#select_repeat_target").val();
            };
            break;
        case "Chain":
            newCard.EffectRepeat = parseIntNoNaN($("#amount_repeat").val());
            newCard.EffectRepeatModificator = -50;
            newCard.EffectRepeatTarget = "Chain";
            break;
        case "Jump":
            newCard.EffectRepeat = parseIntNoNaN($("#amount_repeat").val());
            newCard.EffectRepeatModificator = parseIntNoNaN($("#amount_repeat_modifier").val());
            newCard.EffectRepeatTarget = "NoRepeat";
            break;
        case "Overcharge":
            newCard.AcEnergyBonus = $("#select_auracurse1_overcharge").val();
            newCard.AcEnergyBonusQuantity = parseIntNoNaN($("#amount_auracurse1_overcharge").val());
            newCard.AcEnergyBonus2 = $("#select_auracurse2_overcharge").val();
            newCard.AcEnergyBonus2Quantity = parseIntNoNaN($("#amount_auracurse2_overcharge").val());
            break;
    };
    newCard.EffectRepeatEnergyBonus = newCard.EffectRepeatMaxBonus;
    newCard.EffectTrailRepeat = $("#check_effect_trail_repeat").is(':checked');
    newCard.EnergyCost = parseIntNoNaN($("#amount_energy_cost").val());
    newCard.EnergyRecharge = parseIntNoNaN($("#amount_energy_recharge").val());
    newCard.Heal = parseIntNoNaN($("#amount_healing_target").val());
    newCard.HealAuraCurseName = $("#select_dispel_target").val();
    newCard.HealAuraCurseName2 = $("#select_dispel_target2").val();
    newCard.HealAuraCurseName3 = $("#select_dispel_target3").val();
    newCard.HealAuraCurseName4 = $("#select_dispel_target4").val();
    newCard.HealAuraCurseSelf = $("#select_dispel_self").val() || '';
    newCard.HealAuraCurseSelfPercent = newCard.HealAuraCurseSelf ? reductionPercent($('#amount_dispel_self_percent').val()) : 0;
    newCard.AuraCurseReduceIncreaseDatas = statusChanges([...document.querySelectorAll('#status_changes .status-change')].map(row => ({
        AuraCurse: row.querySelector('.status-name').value,
        ChargesAmount: row.querySelector('.status-direction').value * Math.abs(row.querySelector('.status-amount').valueAsNumber)
    })));
    newCard.HealCurses = parseIntNoNaN($("#heal_curses").val());
    newCard.HealEnergyBonus = $("#select_repeat").val() == "Overcharge" ? parseIntNoNaN($("#amount_healing_overcharge").val()) : 0;
    newCard.HealSelf = parseIntNoNaN($("#amount_healing_self").val());
    newCard.HealSides = parseIntNoNaN($("#amount_healing_sides").val());
    newCard.ID = $("#text_id").val().trim();
    // console.log("ID: " + newCard.ID);
    newCard.IgnoreBlock = $("#check_ignore_block").is(':checked');
    newCard.IgnoreBlock2 = $("#check_ignore_block2").is(':checked');
    newCard.IncreaseAuras = parseIntNoNaN($("#increase_auras").val());
    newCard.IncreaseCurses = parseIntNoNaN($("#increase_curses").val());
    newCard.ReduceAuras = parseIntNoNaN($("#reduce_auras").val());
    newCard.ReduceCurses = parseIntNoNaN($("#reduce_curses").val());
    newCard.Innate = $("#check_innate").is(':checked');
    newCard.LookCards = parseIntNoNaN($("#amount_look").val());
    newCard.LookCardsDiscardUpTo = parseIntNoNaN($("#amount_look_discard").val());
    newCard.LookCardsVanishUpTo = parseIntNoNaN($("#amount_look_vanish").val());
    newCard.SelfHealthLoss = parseIntNoNaN($("#amount_self_health_loss").val());
    newCard.Sound = $("#select_sound").val();
    newCard.SoundPreAction = $("#select_sound_pre_action").val();
    newCard.SoundPreActionFemale = $("#select_sound_pre_action_female").val();
    newCard.Sprite = $("#text_sprite").val();
    newCard.StealAuras = parseIntNoNaN($("#steal_auras").val());
    newCard.TransferCurses = parseIntNoNaN($("#transfer_curses").val());
    newCard.TargetPosition = "Anywhere";
    newCard.TargetSide = "Anyone";
    newCard.TargetType = "Single";
    switch ($("#select_target_type").val()) {
        case "Anyone":
            newCard.TargetPosition = $("#select_target_position").val();
            newCard.TargetSide = "Anyone";
            newCard.TargetType = "Single";
            break;
        case "Self":
            newCard.TargetPosition = "Anywhere";
            newCard.TargetSide = "Self";
            newCard.TargetType = "Single";
            break;
        case "AnyHero":
            newCard.TargetPosition = $("#select_target_position").val();
            newCard.TargetSide = "Friend";
            newCard.TargetType = "Single";
            break;
        case "OtherHero":
            newCard.TargetPosition = $("#select_target_position").val();
            newCard.TargetSide = "FriendNotSelf";
            newCard.TargetType = "Single";
            break;
        case "AnyMonster":
            newCard.TargetPosition = $("#select_target_position").val();
            newCard.TargetSide = "Enemy";
            newCard.TargetType = "Single";
            break;
        case "AllHeroes":
            newCard.TargetPosition = "Anywhere";
            newCard.TargetSide = "Friend";
            newCard.TargetType = "Global";
            break;
        case "AllMonsters":
            newCard.TargetPosition = "Anywhere";
            newCard.TargetSide = "Enemy";
            newCard.TargetType = "Global";
            break;
        case "Global":
            newCard.TargetPosition = "Anywhere";
            newCard.TargetSide = "Anyone";
            newCard.TargetType = "Global";
            break;
    };
    if ((newCard.TargetType === "Global" || newCard.TargetSide === "Self") && cardObj.TargetSide === newCard.TargetSide && cardObj.TargetType === newCard.TargetType) {
        newCard.TargetPosition = cardObj.TargetPosition || "Anywhere";
    }
    newCard.Vanish = $("#check_vanish").is(':checked');
    newCard.GoldGainQuantity = parseIntNoNaN($("#amount_gold").val());
    newCard.ShardsGainQuantity = parseIntNoNaN($("#amount_shards").val());
    newCard.HealSelfPerDamageDonePercent = parseFloat($("#amount_vampirism").val());
    newCard.EffectRequired = $("#select_requires").val();
    newCard.AuraChargesSpecialValue1 = $("#check_sv1_aura").is(':checked');
    newCard.AuraChargesSpecialValue2 = $("#check_sv2_aura").is(':checked');
    newCard.AuraChargesSpecialValueGlobal = $("#check_sv3_aura").is(':checked');
    newCard.AuraCharges2SpecialValue1 = $("#check_sv1_aura2").is(':checked');
    newCard.AuraCharges2SpecialValue2 = $("#check_sv2_aura2").is(':checked');
    newCard.AuraCharges2SpecialValueGlobal = $("#check_sv3_aura2").is(':checked');
    newCard.AuraCharges3SpecialValue1 = $("#check_sv1_aura3").is(':checked');
    newCard.AuraCharges3SpecialValue2 = $("#check_sv2_aura3").is(':checked');
    newCard.AuraCharges3SpecialValueGlobal = $("#check_sv3_aura3").is(':checked');
    newCard.CurseChargesSpecialValue1 = $("#check_sv1_curse").is(':checked');
    newCard.CurseChargesSpecialValue2 = $("#check_sv2_curse").is(':checked');
    newCard.CurseChargesSpecialValueGlobal = $("#check_sv3_curse").is(':checked');
    newCard.CurseCharges2SpecialValue1 = $("#check_sv1_curse2").is(':checked');
    newCard.CurseCharges2SpecialValue2 = $("#check_sv2_curse2").is(':checked');
    newCard.CurseCharges2SpecialValueGlobal = $("#check_sv3_curse2").is(':checked');
    newCard.CurseCharges3SpecialValue1 = $("#check_sv1_curse3").is(':checked');
    newCard.CurseCharges3SpecialValue2 = $("#check_sv2_curse3").is(':checked');
    newCard.CurseCharges3SpecialValueGlobal = $("#check_sv3_curse3").is(':checked');
    newCard.DamageSpecialValue1 = $("#check_sv1_damage").is(':checked');
    newCard.DamageSpecialValue2 = $("#check_sv2_damage").is(':checked');
    newCard.DamageSpecialValueGlobal = $("#check_sv3_damage").is(':checked');
    newCard.Damage2SpecialValue1 = $("#check_sv1_damage2").is(':checked');
    newCard.Damage2SpecialValue2 = $("#check_sv2_damage2").is(':checked');
    newCard.Damage2SpecialValueGlobal = $("#check_sv3_damage2").is(':checked');
    newCard.HealSelfSpecialValue1 = $("#check_sv1_heal_self").is(':checked');
    newCard.HealSelfSpecialValue2 = $("#check_sv2_heal_self").is(':checked');
    newCard.HealSelfSpecialValueGlobal = $("#check_sv3_heal_self").is(':checked');
    newCard.HealSpecialValue1 = $("#check_sv1_heal").is(':checked');
    newCard.HealSpecialValue2 = $("#check_sv2_heal").is(':checked');
    newCard.HealSpecialValueGlobal = $("#check_sv3_heal").is(':checked');
    newCard.SelfHealthLossSpecialValue1 = $("#check_sv1_health_loss").is(':checked');
    newCard.SelfHealthLossSpecialValue2 = $("#check_sv2_health_loss").is(':checked');
    newCard.SelfHealthLossSpecialGlobal = $("#check_sv3_health_loss").is(':checked');
    newCard.DrawCardSpecialValueGlobal = $("#check_sv3_draw_card").is(':checked');
    newCard.EnergyRechargeSpecialValueGlobal = $("#check_sv3_energy_recharge").is(':checked');
    for (const slot of ["1", "2", "Global"]) {
        const index = slot === "Global" ? 3 : slot;
        newCard["SpecialAuraCurseName" + slot] = $("#select_sv" + index + "_aura").val() || "";
        newCard["SpecialValue" + slot] = $("#select_sv" + index).val() || "None";
        newCard["SpecialValueModifier" + slot] = parseFloatNoNaN($("#amount_sv" + index + "_modifier").val());
    }
    syncDamageModifiers(newCard);
    newCard.AddCard = parseIntNoNaN($("#amount_add_cards").val());
    newCard.AddCardChoose = parseIntNoNaN($("#amount_add_cards_choose").val());
    newCard.AddCardReducedCost = 0;
    newCard.AddCardCostTurn = false;
    newCard.AddCardFrom = "Deck";
    newCard.AddCardId = "";
    newCard.AddCardList = [];
    newCard.AddCardPlace = "Discard";
    newCard.AddCardType = "None";
    newCard.AddCardTypeAux = [];
    newCard.AddCardVanish = false
    newCard.RelatedCard = "";
    newCard.RelatedCard2 = "";
    newCard.RelatedCard3 = "";
    if (newCard.AddCard > 0) {
        newCard.AddCardChoose = parseIntNoNaN($("#amount_add_cards_choose").val());
        if ($("#select_discover_cost").val() === "nochange") {
        } else if ($("#select_discover_cost").val() === "Free") {
            newCard.AddCardReducedCost = -1;
        } else if ($("#select_discover_cost").val() === "FreeT") {
            newCard.AddCardReducedCost = -1;
            newCard.AddCardCostTurn = true;
        } else if ($("#select_discover_cost").val().slice(-1) == "T") {
            newCard.AddCardReducedCost = parseIntNoNaN($("#select_discover_cost").val().slice(1));
            newCard.AddCardCostTurn = true;
        } else {
            newCard.AddCardReducedCost = parseIntNoNaN($("#select_discover_cost").val());
            newCard.AddCardCostTurn = false;
        };
        if ($("#select_discover_what").val() === "type") {
            if (addCardTypes.length > 1) {
                newCard.AddCardType = addCardTypes[0];
                newCard.AddCardTypeAux = addCardTypes.slice(1);
            } else if (addCardTypes.length === 1) {
                newCard.AddCardType = addCardTypes[0];
                newCard.AddCardTypeAux = addCardTypes.slice(1);
            };
        } else {
            // by card id (e.g. enchant weapons)
            if (addCardList.length > 1) {
                newCard.AddCardList = addCardList;
                newCard.RelatedCard = addCardList[0];
                newCard.RelatedCard2 = addCardList[1];
                if (addCardList.length > 2) { newCard.RelatedCard3 = addCardList[2]; };
            } else if (addCardList.length == 1) {
                newCard.AddCardId = addCardList[0];
                newCard.RelatedCard = addCardList[0];
            };
        };
        newCard.AddCardFrom = $("#select_discover_where_from").val();
        newCard.AddCardPlace = $("#select_discover_where_to").val();
        newCard.AddCardVanish = $("#check_discover_vanish").is(':checked');
    };
    // I think summoning will be difficult, because I suspect that I would need another slot. Could do a jank enchantment version instead, a la blobs?
    newCard.SummonAura = $("#text_summon_aura").val();
    newCard.SummonAura2 = $("#text_summon_aura2").val();
    newCard.SummonAura3 = $("#text_summon_aura3").val();
    newCard.SummonAuraCharges = parseIntNoNaN($("#amount_summon_aura").val());
    newCard.SummonAuraCharges2 = parseIntNoNaN($("#amount_summon_aura2").val());
    newCard.SummonAuraCharges3 = parseIntNoNaN($("#amount_summon_aura3").val());
    newCard.SummonUnit = $("#text_summon_unit").val();
    newCard.SummonUnitNum = parseIntNoNaN($("#amount_summon_unit").val());
    // other, low priority
    newCard.EffectPostCastDelay = parseFloat($("#amount_effect_post_cast_delay").val());
    newCard.EffectPostTargetDelay = parseFloat($("#amount_effect_post_target_delay").val());
    newCard.EffectRepeatDelay = parseFloat($("#amount_effect_repeat_delay").val());
    newCard.EffectTrailSpeed = parseFloat($("#amount_trail_speed").val())
    newCard.IsPetAttack = $("#check_is_pet_attack").is(':checked');
    newCard.IsPetCast = $("#check_is_pet_cast").is(':checked');
    newCard.Lazy = $("#check_lazy").is(':checked');
    newCard.ModifiedByTrait = $("#check_modified_by_trait").is(':checked');
    newCard.MoveToCenter = $("#check_move_to_center").is(':checked');
    newCard.PetFront = $("#check_pet_front").is(':checked');
    newCard.PetInvert = $("#check_pet_invert").is(':checked');
    newCard.PetModel = $("#text_pet_model").val();
    newCard.PetOffset = $("#text_pet_offset").val();
    newCard.PetSize = $("#text_pet_size").val();
    newCard.Playable = discoveryEnchantment || ((newCard.CardClass == "Boon" || newCard.CardClass == "Injury") ? false : $("#check_playable").is(':checked'));
    newCard.PullTarget = parseIntNoNaN($("#amount_pull_target").val());
    newCard.PushTarget = parseIntNoNaN($("#amount_push_target").val());
    newCard.SelfKillHiddenSeconds = parseIntNoNaN($("#amount_self_kill_hidden").val());
    newCard.ShowInTome = $("#check_show_in_tome").is(':checked');
    newCard.Starter = $("#check_starter").is(':checked');
    newCard.Visible = $("#check_visible").is(':checked');
    // probably unnecessary?
    newCard.CardNumber = parseIntNoNaN($("#amount_card_number").val());
    newCard.CardTypeList = []; // #TODO, but probably not
    newCard.Corrupted = $("#check_corrupted").is(':checked'); // #TODO when you do monster cards?
    newCard.EndTurn = $("#check_end_turn").is(':checked');
    newCard.EnergyCostForShow = parseIntNoNaN($("#amount_energy_cost_for_show").val());
    newCard.EnergyReductionPermanent = parseIntNoNaN($("#amount_energy_reduction_permanent").val());
    newCard.EnergyReductionTemporal = parseIntNoNaN($("#amount_energy_reduction_temporal").val());
    newCard.EnergyReductionToZeroPermanent = $("#check_energy_reduction_to_zero_permanent").is(':checked');
    newCard.EnergyReductionToZeroTemporal = $("#check_energy_reduction_to_zero_temporal").is(':checked');
    newCard.ExhaustCounter = parseIntNoNaN($("#amount_exhaust_counter").val());
    newCard.FlipSprite = $("#check_flip_sprite").is(':checked');
    newCard.Fluff = $("#text_fluff").val();
    newCard.FluffPercent = parseFloat($("#amount_fluff_percent").val());
    newCard.KillPet = $("#check_kill_pet").is(':checked');
    newCard.MaxInDeck = parseIntNoNaN($("#amount_max_in_deck").val());
    newCard.OnlyInWeekly = $("#check_only_in_weekly").is(':checked');
    newCard.Sku = $("#text_sku").val();
    newItem.ACG1MultiplyByEnergyUsed = $("#check_acg1multiplybyenergyused").is(':checked');
    newItem.ACG2MultiplyByEnergyUsed = $("#check_acg2multiplybyenergyused").is(':checked');
    newItem.ACG3MultiplyByEnergyUsed = $("#check_acg3multiplybyenergyused").is(':checked');
    newItem.DTTMultiplyByEnergyUsed = $("#check_dttmultiplybyenergyused").is(':checked');
    newItem.DrawMultiplyByEnergyUsed = $("#check_drawmultiplybyenergyused").is(':checked');
    newItem.UsedEnergy = (newItem.ACG1MultiplyByEnergyUsed || newItem.ACG2MultiplyByEnergyUsed || newItem.ACG3MultiplyByEnergyUsed || newItem.DTTMultiplyByEnergyUsed || newItem.DrawMultiplyByEnergyUsed);

    newItem.ActivationOnlyOnHeroes = false; // would only be used for monster cards?
    newItem.AuraCurseBonus1 = $("#select_auracursebonus1").val();
    newItem.AuraCurseBonusValue1 = parseIntNoNaN($("#amount_auracursebonusvalue1").val());
    newItem.AuraCurseBonus2 = $("#select_auracursebonus2").val();
    newItem.AuraCurseBonusValue2 = parseIntNoNaN($("#amount_auracursebonusvalue2").val());
    newItem.AuraCurseCustomAC = $("#select_auracursecustomac").val();
    newItem.AuraCurseCustomString = "";
    newItem.AuraCurseCustomModValue1 = 0;
    newItem.AuraCurseCustomModValue2 = 0;
    if ($("#select_auracursecustom").val() === "healingresist") {
        newItem.AuraCurseCustomString = "itemCustomTextAllResistHealingReceived";
        newItem.AuraCurseCustomModValue1 = parseIntNoNaN($("#amount_auracursecustomresistances").val());
        newItem.AuraCurseCustomModValue2 = parseIntNoNaN($("#amount_auracursecustomhealing").val());
    } else if ($("#select_auracursecustom").val() === "maxcharges") {
        newItem.AuraCurseCustomModValue1 = parseIntNoNaN($("#amount_auracursecustommaxcharges").val());
        if ($("#select_auracursecustomac").val() === "Dark") {
            newItem.AuraCurseCustomString = "itemCustomTextExplodeChargesMonsters";
        } else if (Object.keys(Enums.Aura).includes($("#select_auracursecustomac").val())) {
            newItem.AuraCurseCustomString = "itemCustomTextMaxChargesIncrasedOnHeroes";
        } else if (Object.keys(Enums.Curse).includes($("#select_auracursecustomac").val())) {
            newItem.AuraCurseCustomString = "itemCustomTextMaxChargesIncrasedOnEnemies";
        };
    };
    newItem.AuraCurseGain1 = $("#select_auracursegain1").val();
    newItem.AuraCurseGain2 = $("#select_auracursegain2").val();
    newItem.AuraCurseGain3 = $("#select_auracursegain3").val();
    newItem.AuraCurseGainSelf1 = $("#select_auracursegainself1").val();
    newItem.AuraCurseGainSelf2 = $("#select_auracursegainself2").val();
    newItem.AuraCurseGainSelf3 = $("#select_auracursegainself3").val();
    newItem.AuraCurseGainSelfValue1 = parseIntNoNaN($("#amount_auracursegainselfvalue1").val());
    newItem.AuraCurseGainSelfValue2 = parseIntNoNaN($("#amount_auracursegainselfvalue2").val());
    newItem.AuraCurseGainSelfValue3 = parseIntNoNaN($("#amount_auracursegainselfvalue3").val());
    newItem.AuraCurseGainValue1 = parseIntNoNaN($("#amount_auracursegainvalue1").val());
    newItem.AuraCurseGainValue2 = parseIntNoNaN($("#amount_auracursegainvalue2").val());
    newItem.AuraCurseGainValue3 = parseIntNoNaN($("#amount_auracursegainvalue3").val());
    newItem.AuraCurseImmune1 = $("#select_auracurseimmune1").val();
    newItem.AuraCurseImmune2 = $("#select_auracurseimmune2").val();
    newItem.CardNum = parseIntNoNaN($("#amount_cardnum").val());
    newItem.CardPlace = $("#select_carditem_cardplace").val();
    newItem.DuplicateActive = false;
    newItem.CastEnchantmentOnFinishSelfCast = false;
    newItem.CardToGain = "";
    newItem.CardToGainList = [];
    newItem.CardToGainType = $("#select_cardtogaintype").val();
    
    if ($("#select_cardtogainwhat").val() === "duplicate") {
        newItem.CardPlace = "Hand";
        newItem.DuplicateActive = true;
        newItem.CastEnchantmentOnFinishSelfCast = true;
    } else if ($("#select_cardtogainwhat").val() === "list") {
        newItem.CardPlace = $("#select_carditem_cardplace").val();

        if (addCardList.length > 1) {
            newCard.AddCardList = addCardList;
        } else if (addCardList.length == 1) {
            newCard.AddCardId = addCardList[0];
            newCard.RelatedCard = addCardList[0];
        };

        if (cardToGainList.length > 1) {
            newItem.CardToGainList = cardToGainList;
            newCard.RelatedCard = cardToGainList[0];
            newCard.RelatedCard2 = cardToGainList[1];
            if (cardToGainList.length > 2) { newCard.RelatedCard3 = cardToGainList[2]; };
        } else if (cardToGainList.length > 0) {
            newItem.CardToGain = cardToGainList[0];
            newCard.RelatedCard = cardToGainList[0];
        };
    } else {
        newItem.CardPlace = $("#select_carditem_cardplace").val();
    };
    if (newItem.CardPlace == null) { newItem.CardPlace = "Hand" };

    newItem.CostReduction = 0;
    newItem.Vanish = $("#check_cardtogain_vanish").is(':checked');
    newItem.Permanent = false;
    newItem.CostZero = false;
    if ($("#select_cardtogain_costreduction").val() === "nochange") {
    } else if ($("#select_cardtogain_costreduction").val() === "Free") {
        newItem.CostZero = true;
        newItem.Permanent = true;
    } else if ($("#select_cardtogain_costreduction").val() === "FreeT") {
        newItem.CostZero = true;
    } else if ($("#select_cardtogain_costreduction").val()?.endsWith("T")) {
        newItem.CostReduction = parseIntNoNaN($("#select_cardtogain_costreduction").val().slice(0, -1));
    } else {
        newItem.CostReduction = parseIntNoNaN($("#select_cardtogain_costreduction").val());
        newItem.Permanent = true;
    };


    newItem.CardToReduceType = $("#select_cardtoreducetype").val();
    newItem.CardsReduced = parseIntNoNaN($("#amount_cardsreduced").val());
    newItem.CostReduceReduction = parseIntNoNaN($("#amount_costreducereduction").val());
    newItem.CostReduceEnergyRequirement = parseIntNoNaN($("#amount_costreduceenergyrequirement").val());
    newItem.ReduceHighestCost = $("#check_reducehighestcost").is(':checked');
    newItem.ReduceLowestCost = $("#check_reducelowestcost").is(':checked');
    newItem.CostReducePermanent = $("#check_costreducepermanent").is(':checked');
    
    newItem.EnergyQuantity = parseIntNoNaN($("#amount_energyquantity").val());
    newItem.SpriteBossDrop = ""; // #TODO maybe custom Obeliskial image later?
    newItem.AuraCurseNumForOneEvent = 0;
    newItem.AuraCurseSetted = "";
    newItem.CastedCardType = "None";
    newItem.RoundCycle = 0;
    newItem.EmptyHand = false;
    newItem.ExactRound = 0;
    var sActivation = $("#select_activation").val();
    newItem.ItemTarget = $("#select_itemtarget").val() || "None";
    newItem.LowerOrEqualPercentHP = parseIntNoNaN($("#amount_lowerorequalpercenthp").val());
    newItem.TimesPerCombat = parseIntNoNaN($("#amount_timespercombat").val());
    newItem.TimesPerTurn = parseIntNoNaN($("#amount_timesperturn").val());
    const duration = $("#select_activation_destroy").val();
    const turns = Math.max(1, parseIntNoNaN($("#amount_destroyturns").val()));
    newItem.DestroyEndOfTurn = duration === "end" ? turns : 0;
    newItem.DestroyStartOfTurn = duration === "start" ? turns : 0;
    newItem.DestroyAfterUse = duration === "afterx" && !newItem.IsEnchantment;
    newItem.DestroyAfterUses = duration === "never" ? 0 : Math.max(0, parseIntNoNaN($("#amount_destroyafteruses").val()));
    newItem.UseTheNextInsteadWhenYouPlay = newItem.IsEnchantment && duration === "afterx" && sActivation === "FinishCast" && newItem.DestroyAfterUses > 0;
    newItem.ChanceToDispel = parseIntNoNaN($("#amount_chancetodispel").val());
    newItem.ChanceToDispelNum = parseIntNoNaN($("#amount_chancetodispelnum").val());

    newItem.CharacterStatModified = "None";
    newItem.CharacterStatModified2 = "None";
    newItem.CharacterStatModified3 = "None";
    newItem.CharacterStatModifiedValue = 0;
    newItem.CharacterStatModifiedValue2 = 0;
    newItem.CharacterStatModifiedValue3 = 0;
    if ($("#amount_characterstatspeed").val() != 0) {
        newItem.CharacterStatModified = "Speed";
        newItem.CharacterStatModifiedValue = parseIntNoNaN($("#amount_characterstatspeed").val());
        if ($("#amount_characterstatenergyperturn").val() != 0) {
            newItem.CharacterStatModified2 = "EnergyTurn";
            newItem.CharacterStatModifiedValue2 = parseIntNoNaN($("#amount_characterstatenergyperturn").val());
        };
    } else if ($("#amount_characterstatenergyperturn").val() != 0) {
        newItem.CharacterStatModified = "EnergyTurn";
        newItem.CharacterStatModifiedValue = parseIntNoNaN($("#amount_characterstatenergyperturn").val());
    };
    newItem.CursedItem = $("#check_curseditem").is(':checked');
    newItem.DamageFlatBonus = $("#select_damageflatbonus").val();
    // console.log($("#select_damageflatbonus").val());
    // console.log(newItem.DamageFlatBonus);
    newItem.DamageFlatBonus2 = $("#select_damageflatbonus2").val();
    newItem.DamageFlatBonus3 = $("#select_damageflatbonus3").val();
    newItem.DamageFlatBonusValue = parseIntNoNaN($("#amount_damageflatbonusvalue").val());
    newItem.DamageFlatBonusValue2 = parseIntNoNaN($("#amount_damageflatbonusvalue2").val());
    newItem.DamageFlatBonusValue3 = parseIntNoNaN($("#amount_damageflatbonusvalue3").val());
    if ((newItem.DamageFlatBonus == "None" || newItem.DamageFlatBonusValue == 0) && newItem.DamageFlatBonus2 != "None" && newItem.DamageFlatBonusValue2 != 0) {
        //damage1 not used, damage2 used
        newItem.DamageFlatBonus = newItem.DamageFlatBonus2;
        newItem.DamageFlatBonusValue = newItem.DamageFlatBonusValue2;
        newItem.DamageFlatBonus2 = "None";
        newItem.DamageFlatBonusValue2 = 0;
    };
    if ((newItem.DamageFlatBonus == "None" || newItem.DamageFlatBonusValue == 0) && newItem.DamageFlatBonus3 != "None" && newItem.DamageFlatBonusValue3 != 0) {
        //damage1 not used, damage3 used
        newItem.DamageFlatBonus = newItem.DamageFlatBonus3;
        newItem.DamageFlatBonusValue = newItem.DamageFlatBonusValue3;
        newItem.DamageFlatBonus3 = "None";
        newItem.DamageFlatBonusValue3 = 0;
    };
    if ((newItem.DamageFlatBonus2 == "None" || newItem.DamageFlatBonusValue2 == 0) && newItem.DamageFlatBonus3 != "None" && newItem.DamageFlatBonusValue3 != 0) {
        //damage2 not used, damage3 used
        newItem.DamageFlatBonus2 = newItem.DamageFlatBonus3;
        newItem.DamageFlatBonusValue2 = newItem.DamageFlatBonusValue3;
        newItem.DamageFlatBonus3 = "None";
        newItem.DamageFlatBonusValue3 = 0;
    };
    newItem.DamagePercentBonus = $("#select_damagepercentbonus").val();
    newItem.DamagePercentBonus2 = $("#select_damagepercentbonus2").val();
    newItem.DamagePercentBonus3 = $("#select_damagepercentbonus3").val();
    newItem.DamagePercentBonusValue = parseIntNoNaN($("#amount_damagepercentbonusvalue").val());
    newItem.DamagePercentBonusValue2 = parseIntNoNaN($("#amount_damagepercentbonusvalue2").val());
    newItem.DamagePercentBonusValue3 = parseIntNoNaN($("#amount_damagepercentbonusvalue3").val());
    if ((newItem.DamagePercentBonus == "None" || newItem.DamagePercentBonusValue == 0) && newItem.DamagePercentBonus2 != "None" && newItem.DamagePercentBonusValue2 != 0) {
        //damage1 not used, damage2 used
        newItem.DamagePercentBonus = newItem.DamagePercentBonus2;
        newItem.DamagePercentBonusValue = newItem.DamagePercentBonusValue2;
        newItem.DamagePercentBonus2 = "None";
        newItem.DamagePercentBonusValue2 = 0;
    };
    if ((newItem.DamagePercentBonus == "None" || newItem.DamagePercentBonusValue == 0) && newItem.DamagePercentBonus3 != "None" && newItem.DamagePercentBonusValue3 != 0) {
        //damage1 not used, damage3 used
        newItem.DamagePercentBonus = newItem.DamagePercentBonus3;
        newItem.DamagePercentBonusValue = newItem.DamagePercentBonusValue3;
        newItem.DamagePercentBonus3 = "None";
        newItem.DamagePercentBonusValue3 = 0;
    };
    if ((newItem.DamagePercentBonus2 == "None" || newItem.DamagePercentBonusValue2 == 0) && newItem.DamagePercentBonus3 != "None" && newItem.DamagePercentBonusValue3 != 0) {
        //damage2 not used, damage3 used
        newItem.DamagePercentBonus2 = newItem.DamagePercentBonus3;
        newItem.DamagePercentBonusValue2 = newItem.DamagePercentBonusValue3;
        newItem.DamagePercentBonus3 = "None";
        newItem.DamagePercentBonusValue3 = 0;
    };
    newItem.DamageToTarget = parseIntNoNaN($("#amount_damagetotarget").val());
    newItem.DamageToTargetType = $("#select_damagetotargettype").val();
    newItem.DamageToTarget2 = parseIntNoNaN($("#amount_damagetotarget2").val());
    newItem.DamageToTargetType2 = $("#select_damagetotargettype2").val();
    newItem.DttSpecialValues1 = itemSpecialValuesFromFields("dttsv1");
    newItem.DttSpecialValues2 = itemSpecialValuesFromFields("dttsv2");
    newItem.DrawCards = parseIntNoNaN($("#amount_drawcards").val());
    newItem.DropOnly = $("#check_droponly").is(':checked');
    newItem.EffectCasterDelay = parseFloat($("#amount_effect_caster_delay").val());
    newItem.EffectTargetDelay = parseFloat($("#amount_effect_target_delay").val());

    newItem.HealFlatBonus = parseIntNoNaN($("#amount_healflatbonus").val());
    newItem.HealPercentBonus = parseIntNoNaN($("#amount_healpercentbonus").val());
    newItem.HealPercentQuantity = parseIntNoNaN($("#amount_healpercentquantity").val());
    newItem.HealPercentQuantitySelf = parseIntNoNaN($("#amount_healpercentquantityself").val());
    newItem.HealQuantity = parseIntNoNaN($("#amount_healquantity").val());
    newItem.HealReceivedFlatBonus = parseIntNoNaN($("#amount_healreceivedflatbonus").val());
    newItem.HealReceivedPercentBonus = parseIntNoNaN($("#amount_healreceivedpercentbonus").val());
    newItem.MaxHealth = parseIntNoNaN($("#amount_maxhealth").val());
    newItem.ModifiedDamageType = $("#select_modifieddamagetype").val();
    newItem.OnlyAddItemToNPCs = $("#check_onlyadditemtonpcs").is(':checked');
    newItem.PassSingleAndCharacterRolls = $("#check_passsingleandcharacterrolls").is(':checked');
    newItem.PercentDiscountShop = parseIntNoNaN($("#amount_percentdiscountshop").val());
    newItem.PercentRetentionEndGame = parseIntNoNaN($("#amount_percentretentionendgame").val());
    newItem.QuestItem = $("#check_questitem").is(':checked');
    newItem.ResistModified1 = $("#select_resistmodified1").val()
    newItem.ResistModified2 = $("#select_resistmodified2").val()
    newItem.ResistModified3 = $("#select_resistmodified3").val()
    newItem.ResistModifiedValue1 = parseIntNoNaN($("#amount_resistmodifiedvalue1").val());
    newItem.ResistModifiedValue2 = parseIntNoNaN($("#amount_resistmodifiedvalue2").val());
    newItem.ResistModifiedValue3 = parseIntNoNaN($("#amount_resistmodifiedvalue3").val());
    switch (sActivation) {
        case "AuraCurseSet":
            newItem.Activation = sActivation;
            newItem.AuraCurseNumForOneEvent = parseIntNoNaN($("#amount_auracursenumforoneevent").val());
            newItem.AuraCurseSetted = $("#select_auracursesetted").val() || "";
            newItem.AuraCurseSetted2 = $("#select_auracursesetted2").val() || "";
            newItem.AuraCurseSetted3 = $("#select_auracursesetted3").val() || "";
            newItem.RoundCycle = 0;
            newItem.ExactRound = 0;
            break;
        case "BeginTurn":
            if (["BeginTurn", "BeginTurnCardsDealt", "BeginTurnAboutToDealCards"].includes(itemObj.Activation) && itemObj.CardPlace === newItem.CardPlace && itemObj.CardNum === newItem.CardNum) {
                newItem.Activation = itemObj.Activation;
            } else if (["RandomDeck", "TopDeck"].includes(newItem.CardPlace)) {
                newItem.Activation = "BeginTurnAboutToDealCards";
            } else if ($("#select_carditem_cardplace").val() === "Cast") {
                newItem.Activation = "BeginTurn";
            } else {
                newItem.Activation = "BeginTurnCardsDealt";
            };
            if ($("#select_activation_roundcycle").val() === "onx") {
                newItem.ExactRound = parseIntNoNaN($("#amount_roundcycle").val());
            } else if ($("#select_activation_roundcycle").val() === "everyx") {
                newItem.RoundCycle = parseIntNoNaN($("#amount_roundcycle").val());
            };
            break;
        case "BeginRound":
        // if corruption card, CorruptionBeginRound
        case "EndRound":
        case "EndTurn":
            newItem.Activation = sActivation === "BeginRound" && itemObj.Activation === "CorruptionBeginRound" ? itemObj.Activation : sActivation;
            if ($("#select_activation_roundcycle").val() === "onx") {
                newItem.ExactRound = parseIntNoNaN($("#amount_roundcycle").val());
            } else if ($("#select_activation_roundcycle").val() === "everyx") {
                newItem.RoundCycle = parseIntNoNaN($("#amount_roundcycle").val());
            };
            break;
        case "EchoSpellCastFinish":
            newItem.Activation = sActivation;
            newItem.CastedCardType = $("#select_castedcardtype").val();
            newItem.UseTheNextInsteadWhenYouPlay = newItem.DestroyAfterUses > 0;
            break;
        case "PreFinishCast":
        case "FinishFinishCast":
        case "CastCard":
            newItem.Activation = sActivation;
            newItem.CastedCardType = $("#select_castedcardtype").val() || "None";
            break;
        case "FinishCast":
            newItem.CastedCardType = $("#select_castedcardtype").val() || "None";
            newItem.Activation = sActivation;
            if (itemObj.DuplicateActive !== newItem.DuplicateActive && newItem.DuplicateActive) newItem.Activation = "PreFinishCast";
            else if (itemObj.CardNum !== newItem.CardNum && newItem.CardNum > 0) newItem.Activation = "FinishFinishCast";
            break;
        case "medsEmptyHand":
            newItem.Activation = "FinishCast";
            newItem.EmptyHand = true;
            break;
        case "BeginCombat":
            if (["CorruptionCombatStart", "BeginCombat"].includes(itemObj.Activation)) {
                newItem.Activation = itemObj.Activation;
                break;
            }
            const hasStatus = ["AuraCurseGain", "AuraCurseGainSelf"].some(prefix => [1, 2, 3].some(slot => newItem[prefix + slot] && newItem[prefix + "Value" + slot] !== 0));
            if (hasStatus || (newItem.CardNum > 0) || (newItem.CostReduceReduction !== 0 && newItem.CardsReduced !== 0) || (newItem.EnergyQuantity !== 0) || (newItem.DrawCards !== 0) || (newItem.ChanceToDispel > 0 && newItem.ChanceToDispelNum !== 0) || (newItem.DamageToTarget > 0 && newItem.DamageToTargetType !== "None") || (newItem.DamageToTarget2 > 0 && newItem.DamageToTargetType2 !== "None") || (newItem.DttSpecialValues1.Use && newItem.DamageToTargetType !== "None") || (newItem.DttSpecialValues2.Use && newItem.DamageToTargetType2 !== "None") || (newItem.HealQuantity !== 0) || (newItem.HealPercentQuantity !== 0)) {
                newItem.Activation = sActivation; 
            } else {
                newItem.Activation = "PreBeginCombat"; 
            };
            break;
        default:
            newItem.Activation = sActivation || "None";
            break;
    };
    advancedEffects.save(newCard, newItem);
    if (itemObj.Activation === newItem.Activation && itemObj.DestroyAfterUses === newItem.DestroyAfterUses) {
        newItem.UseTheNextInsteadWhenYouPlay = itemObj.UseTheNextInsteadWhenYouPlay;
    }
    for (const slot of [1, 2, 3]) {
        if (itemXNeedsAura(newItem,slot)) {
            const suffix = slot === 1 ? "" : slot;
            newItem["AuraCurseSetted" + suffix] = $("#select_auracursesetted" + suffix).val() || "";
        }
    }
    newItem.NotShowCharacterBonus = !!newItem.AuraCurseSetted && (newItem.AuraCurseNumForOneEvent > 0 || !!itemObj.NotShowCharacterBonus);
    // NaN checks?
    Object.keys(newCard).forEach((key) => {
        // console.log("KEY :" + key + " TYPE: " + typeof newCard[key]);
        if (typeof newCard[key] === typeof 0 && isNaN(newCard[key])) { newCard[key] = defaultCard[key] };
    });
    Object.keys(newItem).forEach((key) => {
        if (typeof newItem[key] === typeof 0 && isNaN(newItem[key])) { newItem[key] = defaultItem[key] };
    });

    itemObj = newItem;
    newCard.Item = "";
    newCard.ItemEnchantment = "";
    const summonOnly = newItem.IsEnchantment && newCard.SummonUnit && newCard.SummonUnitNum > 0 && !cardObj.ItemEnchantment;
    if (!discoveryEnchantment && !summonOnly && (newCard.CardClass == "Item" || newItem.IsEnchantment || hasCorruptionItem())) {
        newItem.EffectCaster = $("#select_item_effect_caster").val();
        newItem.EffectItemOwner = $("#select_effectitemowner").val();
        newItem.EffectTarget = $("#select_item_effect_target").val();
        newItem.ID = $("#text_id").val().trim();
        newItem.ItemSound = $("#select_itemsound").val();
        //console.log("DIFFERENT!!!!!");
        //console.log(Object.entries(newItem).sort().toString());
        //console.log(Object.entries(defaultItem).sort().toString());
        if (newItem.IsEnchantment) {
            newCard.ItemEnchantment = JSON.stringify(newItem);
            newCard.Playable = true; // enchantments always playable! this prevents issues w/ copying them from monster cards
            // newCard.Corrupted = false; // likewise
        } else {
            if (newCard.CardClass === "Item") newCard.Playable = false;
            newCard.Item = JSON.stringify(newItem);
        };
        
    };

    // console.log("ID4: " + newCard.ID);
    return newCard;
};

function neverBlank(str) {
    return (str === "" ? " " : str);
};

function neverBlankName(str) {
    return (str === "" ? "(no name)" : str);
};

// 中文界面下的卡名只做显示翻译：card.CardName / card.ID 本身（以及写进 JSON 的
// 字段）永远是英文 key，游戏靠它识别内容。
// 判定标准是「名字本身是不是原版卡名」：是就显示官方译名；用户自己起的新名字
// 一律原样显示（新建卡名称/ID 都是新的，显示要跟着用户输入走，不能被 ID 带偏，
// 也不能被通用界面词表当成文案翻掉，比如取名 Speed / Back 之类）。
var vanillaNameSet = null;
function isVanillaCardName(name) {
    var key = String(name == null ? "" : name).trim().toLowerCase();
    if (!key) return false;
    if (!vanillaNameSet) {
        var set = {};
        try {
            ["No", "A", "B", "Rare"].forEach(function (t) {
                var m = vanillaCardList[t] || {};
                Object.keys(m).forEach(function (k) { set[String(m[k]).trim().toLowerCase()] = 1; });
            });
        } catch (e) { return false; }; // 原版卡表还没加载
        if (!Object.keys(set).length) return false;
        vanillaNameSet = set;
    };
    return Object.prototype.hasOwnProperty.call(vanillaNameSet, key);
};
// 描述正文里引用的卡名（"获得 X 卡"）：同样只翻译显示，id 参数用于找回中文名。
function descCardName(name, id) {
    var nm = (name === "" || name == null) ? "" : String(name);
    if (!nm) return "";
    if (!(typeof window.atoIsLocalized === "function" && window.atoIsLocalized())) return nm;
    if (isVanillaCardName(nm)) return (typeof window.atoCardName === "function") ? window.atoCardName(nm, id) : nm;
    // 自定义卡的名字按原样显示；其余（原版 ID 兜底）沿用按 ID 查译名。
    if (customCards && id && customCards.hasOwnProperty(id)) return nm;
    return (typeof window.atoCardName === "function") ? window.atoCardName(nm, id) : nm;
};

// 只读的类型汇总框（#text_card_type 等）：中文界面显示中文，悬停看英文原文。
// 这些框 disabled，不参与数据回写，所以翻译显示是安全的。
// 注意 updateDisplay 会反复调用：只处理「当前值是英文」的情况，并把英文原文
// 记在 summaryRawCache 里，避免二次翻译把原文弄丢。
var summaryRawCache = {};
function localizeReadonlySummary(sel) {
    var el = $(sel);
    if (!el.length) return;
    var cur = String(el.val() == null ? "" : el.val());
    var uiLang = (typeof window.atoLang === "function") ? window.atoLang() : "en";
    var label = (uiLang === "de") ? "Original: " : "英文原文：";
    // 记住「上次翻译出来的值」：德语译文同样带字母，不能再用「含字母就算英文」判断，
    // 否则 updateDisplay 每次调用都会把德语再翻一遍。
    if (el.attr("data-ato-localized") === cur) {
        if (summaryRawCache[sel]) el.attr("title", label + summaryRawCache[sel]);
        return;
    };
    if (!/[A-Za-z]/.test(cur)) {
        if (summaryRawCache[sel]) el.attr("title", label + summaryRawCache[sel]);
        return;
    };
    summaryRawCache[sel] = cur;
    if (!(typeof window.atoIsLocalized === "function" && window.atoIsLocalized())) {
        el.removeAttr("data-ato-localized").removeAttr("title");
        return;
    };
    var parts = cur.split(/,\s*/);
    var out = parts.map(function (p) {
        return (window.__atoI18N && window.__atoI18N.tr) ? window.__atoI18N.tr(p) : p;
    }).join(uiLang === "de" ? ", " : "，");
    el.val(out).attr("data-ato-localized", out).attr("title", label + cur);
};

function syncCardTypeSummary() {
    if (!$("#text_card_type").length) return;
    const types = Array.isArray(cardTypes) ? cardTypes.filter(type => typeof type === "string" && type.trim()) : [];
    const labels = types.length === 0 ? ["None"] : types.map(type => (Object.prototype.hasOwnProperty.call(Enums.CardTypeFull, type) ? Enums.CardTypeFull[type] : type));
    if ((types.includes("Melee_Attack") || types.includes("Ranged_Attack")) && !labels.includes("Attack")) labels.push("Attack");
    if (["Song", "Fire_Spell", "Cold_Spell", "Lightning_Spell", "Mind_Spell", "Shadow_Spell", "Holy_Spell", "Curse_Spell", "Healing_Spell"].some(type => types.includes(type)) && !labels.includes("Spell")) labels.push("Spell");
    const rawSummary = labels.join(", ");
    const summary = $("#text_card_type");
    summary.removeAttr("data-ato-localized").removeAttr("title").val(rawSummary);
    localizeReadonlySummary("#text_card_type");
    const selectedType = $.trim($("#select_card_type option:selected").val() || "");
    if (types.indexOf(selectedType) === -1) {
        $("#btn_card_type_add").html(`<i class="bi bi-plus-lg"></i>`).removeClass("btn-danger").addClass("btn-success");
    } else {
        $("#btn_card_type_add").html(`<i class="bi bi-x-lg"></i>`).removeClass("btn-success").addClass("btn-danger");
    };
}

function cardDisplayName(card) {
    if (!card) return "";
    var uiLang = (typeof window.atoLang === "function") ? window.atoLang() : "en";
    var nm = (card.CardName === "" || card.CardName == null) ? "(no name)" : String(card.CardName);
    var zhOn = (typeof window.atoIsLocalized === "function" && window.atoIsLocalized());
    if (!zhOn) return nm;
    if (nm === "(no name)") return (uiLang === "de") ? "(kein Name)" : "（未命名）";
    // 只有名字本身就是原版卡名时才显示官方译名，其余按用户输入原样显示。
    if (!isVanillaCardName(nm)) return nm;
    return (typeof window.atoCardName === "function") ? window.atoCardName(nm, card.ID) : nm;
};

function getMenuCardHTML(card, groupCards) {
    // card: 组里用于展示的卡（优先基础卡）；groupCards: 同一基础卡当前存在的所有变体。
    // 基础卡被删除后，A/B/Rare 依旧要合并成一行，所以变体按钮不能只依赖基础卡的
    // UpgradesTo*，而是按组内真实存在的卡去解析（各变体是独立 ID）。
    groupCards = (groupCards && groupCards.length) ? groupCards : [card];
    var byTier = { No: null, A: null, B: null, Rare: null };
    groupCards.forEach(function (c) {
        if (!c) return;
        if (c.CardUpgraded === "No") byTier.No = c;
        else if (c.CardUpgraded === "A" && !byTier.A) byTier.A = c;
        else if (c.CardUpgraded === "B" && !byTier.B) byTier.B = c;
        else if (c.CardUpgraded === "Rare" && !byTier.Rare) byTier.Rare = c;
    });
    var base = byTier.No;
    var labelCard = base || groupCards[0] || card;
    var newMenuCardHTML = `<div class="input-group flex-nowrap mt--1 b-t-0">`;
    if (base) {
        newMenuCardHTML += `<button data-ato-skip class="btn btn-lg b-t-0 btn-outline-card-no` + (base.ID === cardObj.ID ? " active" : "") + ` w-100" type="button" hover-card-id="` + neverBlank(base.ID) + `">` + cardDisplayName(base) + `</button>`;
    } else {
        // 基础卡不存在：只展示名字，不能再当成可点击的卡
        newMenuCardHTML += `<button data-ato-skip disabled class="btn btn-lg b-t-0 btn-outline-card-no text-secondary w-100" type="button">` + cardDisplayName(labelCard) + `</button>`;
    };
    [["A", "a"], ["B", "b"], ["Rare", "rare"]].forEach(function (pair) {
        var tier = pair[0];
        var cls = pair[1];
        var variant = byTier[tier];
        var label = (tier === "Rare") ? "C" : tier;
        if (variant) {
            newMenuCardHTML += `<button class="btn btn-lg b-t-0 btn-outline-card-` + cls + (variant.ID === cardObj.ID ? " active" : "") + `" type="button" hover-card-id="` + neverBlank(variant.ID) + `">` + label + `</button>`;
        } else {
            newMenuCardHTML += `<button disabled class="btn btn-lg b-t-0 btn-outline-card-` + cls + ` text-secondary" type="button">` + label + `</button>`;
        };
    });
    groupCards.forEach(function (c) {
        if (c && c.ID && cardsAdded.indexOf(c.ID) < 0) cardsAdded.push(c.ID);
    });
    newMenuCardHTML += `</div>`;
    return newMenuCardHTML;
};

async function getNewCardObjects() {
    uploadingCards = {};
    uploadingSprites = {};
    var first = true;
    var newCardObj = defaultCard;
    $("#btn_new_card_create").html("Create").attr("data-create-mode", "create");
    $("#label_new_card_json_invalid").addClass("visually-hidden");
    const promises = [];
    const promisedSprites = [];
    var promisedSpriteNames = [];
    var incomingPromiseCardType = "card";
    var otherDone = false;
    /*// wait for all new cards to be added to the array
    await new Promise((resolve, reject) => {

    })*/
    if ($("#radio_new_card_vanilla").prop("checked")) {
        await addVanillaCard($("#select_new_card_vanilla").val());
        if (vanillaCards.hasOwnProperty($("#select_new_card_vanilla").val())) {
            // card has already been downloaded
            newCardObj = vanillaCards[$("#select_new_card_vanilla").val()];
            if (newCardObj.UpgradesTo1.length > 0) {
                await addVanillaCard(newCardObj.UpgradesTo1);
            };
            if (newCardObj.UpgradesTo2.length > 0) {
                await addVanillaCard(newCardObj.UpgradesTo2);
            };
            if (newCardObj.UpgradesToRare.length > 0) {
                await addVanillaCard(newCardObj.UpgradesToRare);
            };
            promises.push(newCardObj);
            if (newCardObj.UpgradesTo1.length > 0 && vanillaCards.hasOwnProperty(newCardObj.UpgradesTo1)) {
                promises.push(vanillaCards[newCardObj.UpgradesTo1]);
            };
            if (newCardObj.UpgradesTo2.length > 0 && vanillaCards.hasOwnProperty(newCardObj.UpgradesTo2)) {
                promises.push(vanillaCards[newCardObj.UpgradesTo2]);
            };
            if (newCardObj.UpgradesToRare.length > 0 && vanillaCards.hasOwnProperty(newCardObj.UpgradesToRare)) {
                promises.push(vanillaCards[newCardObj.UpgradesToRare]);
            };
        };
    } else if ($("#radio_new_card_custom").prop("checked") && customCards.hasOwnProperty($("#select_new_card_custom").val())) {
        newCardObj = customCards[$("#select_new_card_custom").val()];
        promises.push(newCardObj);
        if (newCardObj.UpgradesTo1.length > 0 && customCards.hasOwnProperty(newCardObj.UpgradesTo1)) {
            promises.push(customCards[newCardObj.UpgradesTo1]);
        };
        if (newCardObj.UpgradesTo2.length > 0 && customCards.hasOwnProperty(newCardObj.UpgradesTo2)) {
            promises.push(customCards[newCardObj.UpgradesTo2]);
        };
        if (newCardObj.UpgradesToRare.length > 0 && customCards.hasOwnProperty(newCardObj.UpgradesToRare)) {
            promises.push(customCards[newCardObj.UpgradesToRare]);
        };
    } else if ($("#radio_new_card_upload").prop("checked")) {
        incomingPromiseCardType = "text";
        for (var a = 0; a < $("#file_new_card_upload")[0].files.length; a++) {
            if ($("#file_new_card_upload")[0].files[a].type == "application/zip" || $("#file_new_card_upload")[0].files[a].type == "application/zip-compressed" || $("#file_new_card_upload")[0].files[a].type == "application/x-zip-compressed" || $("#file_new_card_upload")[0].files[a].type == "application/x-zip") {
                await JSZip.loadAsync($("#file_new_card_upload")[0].files[a]).then(function (incomingZip) {
                    incomingZip.forEach(async function (relativePath, file) {
                        if (file.name.length > 4 && file.name.slice(-5).toLowerCase() == ".json") {
                            try {
                                promises.push(file.async("text"));
                            } catch (err) {
                                console.log("Error parsing JSON in zip file: " + relativePath);
                            };
                        } else if (file.name.length > 3 && file.name.slice(-4).toLowerCase() == ".png") {
                            try {
                                var spriteName = file.name.toLowerCase().replace(".png", "")
                                if (spriteName.lastIndexOf("/") > 0) {
                                    spriteName = spriteName.slice(spriteName.lastIndexOf("/") + 1);
                                };
                                promisedSpriteNames.push(spriteName);
                                promisedSprites.push(file.async("base64"));
                            } catch (err) {
                                console.log("Error parsing PNG in zip file: " + relativePath);
                            };
                        };
                    });
                }, function (err) {
                    console.log("Error reading zip: " + $("#file_new_card_upload")[0].files[a].name);
                });
            } else if ($("#file_new_card_upload")[0].files[a].type == "application/json" || $("#file_new_card_upload")[0].files[a].type == "text/plain") {
                const fileText = await new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onloadend = async () => {
                        resolve(reader.result);
                    };
                    reader.onerror = async (err) => {
                        console.log("Error reading file: " + $("#file_new_card_upload")[0].files[a].name);
                        reject(err);
                    };
                    reader.readAsText($("#file_new_card_upload")[0].files[a]);
                });
                try {
                    promises.push(fileText);
                } catch (err) {
                    console.log("Error parsing JSON in file: " + $("#file_new_card_upload")[0].files[a].name);
                };
            } else if ($("#file_new_card_upload")[0].files[a].type == "image/png") {
                //#TODO: png (though why would they put it here)

            } else {
                console.log("Unknown type of file: " + $("#file_new_card_upload")[0].files[a].name);
                continue;
            };
        };
    } else if ($("#radio_new_card_json").prop("checked")) {
        try {
            promises.push(cardCaseClean(JSON.parse($("#text_new_card_json").val())));
        } catch {
            $("#label_new_card_json_invalid.visually-hidden").removeClass("visually-hidden");
        };
    } else {
        promises.push(defaultCard);
    };
    Promise.all(promisedSprites).then(async (newSprites) => {
        uploadingSprites = {};
        if (newSprites.length < 1)
            return;
        for (var a = 0; a < newSprites.length; a++) {
            uploadingSprites[promisedSpriteNames[a]] = await resizeAndBlob("data:image/png;base64," + newSprites[a], 256, 256);
        };
        if (otherDone) {
            generateCardSVG(newCardObj).then((newCardSVG) => {
                var newCardHTML = `<div>` + newCardSVG + `</div><div class="d-flex mt-1 mx-auto">`;
                var more = Object.keys(uploadingCards).length - 1;
                if (newCardObj.UpgradesTo1.length > 0 && (customCards.hasOwnProperty(newCardObj.UpgradesTo1) || vanillaCards.hasOwnProperty(newCardObj.UpgradesTo1) || uploadingCards.hasOwnProperty(newCardObj.UpgradesTo1))) {
                    newCardHTML += `<img id="svg_card_new_upgrade_a" src="AtO_images/icon_upgrade_a.png" class="mx-auto w-30p" hover-card-id="` + newCardObj.UpgradesTo1 + `" tabindex="0" role="button" aria-pressed="true" alt="upgrade A"/>`;
                    more = more - 1;
                };
                if (newCardObj.UpgradesTo2.length > 0 && (customCards.hasOwnProperty(newCardObj.UpgradesTo2) || vanillaCards.hasOwnProperty(newCardObj.UpgradesTo2) || uploadingCards.hasOwnProperty(newCardObj.UpgradesTo2))) {
                    newCardHTML += `<img id="svg_card_new_upgrade_b" src="AtO_images/icon_upgrade_b.png" class="mx-auto w-30p" hover-card-id="` + newCardObj.UpgradesTo2 + `" tabindex="0" role="button" aria-pressed="true" alt="upgrade B"/>`;
                    more = more - 1;
                };
                if (newCardObj.UpgradesToRare.length > 0 && (customCards.hasOwnProperty(newCardObj.UpgradesToRare) || vanillaCards.hasOwnProperty(newCardObj.UpgradesToRare) || uploadingCards.hasOwnProperty(newCardObj.UpgradesToRare))) {
                    newCardHTML += `<img id="svg_card_new_upgrade_rare" src="AtO_images/icon_upgrade_rare.png" class="mx-auto w-30p" hover-card-id="` + newCardObj.UpgradesToRare + `" tabindex="0" role="button" aria-pressed="true" alt="upgrade Rare"/>`;
                    more = more - 1;
                };
                newCardHTML += `</div>`;
                if (more > 0) {
                    newCardHTML += `<div class="mx-auto w-100 text-center">... and ` + more + ` more!</div>`;
                    // #TODO: it would be nice to instead have these listed out (rhs of card?) and hoverable.
                };
                $("#svg_card_new [hover-card-id]").popover("dispose");
                $("#svg_card_new").html(newCardHTML);
                boxfitCard("#svg_card_new");
                if ($("#svg_card_new [hover-card-id]").length > 0) {
                    setupHoverCards("#svg_card_new", "nothing");
                };
            });
        } else {
            otherDone = true;
        };
    });
    Promise.all(promises).then((newCards) => {
        uploadingCards = {};
        if (newCards.length < 1)
            return;
        var first = true;
        for (var a = 0; a < newCards.length; a++) {
            if (incomingPromiseCardType === "text") {
                newCards[a] = cardCaseClean(JSON.parse(newCards[a]));
            };
            if (newCards[a].hasOwnProperty("ID")) {
                uploadingCards[newCards[a].ID] = Object.assign({}, newCards[a]);
                if (first) {
                    newCardObj = newCards[a];
                    first = false;
                };
            };
        };
        // 空 ID 是站点首次启动时塞进来的占位空卡，不算“已存在”，否则打开
        // 新建弹窗就顶着红字 “Already exists!”。
        if (newCardObj.ID !== "" && customCards.hasOwnProperty(newCardObj.ID)) {
            // card already exists!
            newCardObj = customCards[newCardObj.ID];
            $("#btn_new_card_create").html(`Show in Editor`).attr("data-create-mode", "show");
            if ($("#radio_new_card_custom").prop("checked")) {
                $("#btn_new_card_overwrite").addClass("visually-hidden");
            } else {
                $("#btn_new_card_overwrite.visually-hidden").removeClass("visually-hidden");
            };
            if ($("#radio_new_card_default").prop("checked")) {
                $("#btn_new_card_copy").html(`Add New Blank`);
            } else {
                $("#btn_new_card_copy").html(`Make Copy`);
            };
            $("#btn_new_card_copy.visually-hidden").removeClass("visually-hidden");
            $("#label_new_card_already_exists.visually-hidden").removeClass("visually-hidden");
        } else {
            $("#btn_new_card_create").html(`Create`).attr("data-create-mode", "create");
            $("#btn_new_card_overwrite").addClass("visually-hidden");
            $("#btn_new_card_copy").addClass("visually-hidden");
            $("#label_new_card_already_exists").addClass("visually-hidden");
        };
        if (otherDone || promisedSprites.length < 1) {
            generateCardSVG(newCardObj).then((newCardSVG) => {
                var newCardHTML = `<div>` + newCardSVG + `</div><div class="d-flex mt-1 mx-auto">`;
                var more = Object.keys(uploadingCards).length - 1;
                if (newCardObj.UpgradesTo1.length > 0 && (customCards.hasOwnProperty(newCardObj.UpgradesTo1) || vanillaCards.hasOwnProperty(newCardObj.UpgradesTo1) || uploadingCards.hasOwnProperty(newCardObj.UpgradesTo1))) {
                    newCardHTML += `<img id="svg_card_new_upgrade_a" src="AtO_images/icon_upgrade_a.png" class="mx-auto w-30p" hover-card-id="` + newCardObj.UpgradesTo1 + `" tabindex="0" role="button" aria-pressed="true" alt="upgrade A"/>`;
                    more = more - 1;
                };
                if (newCardObj.UpgradesTo2.length > 0 && (customCards.hasOwnProperty(newCardObj.UpgradesTo2) || vanillaCards.hasOwnProperty(newCardObj.UpgradesTo2) || uploadingCards.hasOwnProperty(newCardObj.UpgradesTo2))) {
                    newCardHTML += `<img id="svg_card_new_upgrade_b" src="AtO_images/icon_upgrade_b.png" class="mx-auto w-30p" hover-card-id="` + newCardObj.UpgradesTo2 + `" tabindex="0" role="button" aria-pressed="true" alt="upgrade B"/>`;
                    more = more - 1;
                };
                if (newCardObj.UpgradesToRare.length > 0 && (customCards.hasOwnProperty(newCardObj.UpgradesToRare) || vanillaCards.hasOwnProperty(newCardObj.UpgradesToRare) || uploadingCards.hasOwnProperty(newCardObj.UpgradesToRare))) {
                    newCardHTML += `<img id="svg_card_new_upgrade_rare" src="AtO_images/icon_upgrade_rare.png" class="mx-auto w-30p" hover-card-id="` + newCardObj.UpgradesToRare + `" tabindex="0" role="button" aria-pressed="true" alt="upgrade Rare"/>`;
                    more = more - 1;
                };
                newCardHTML += `</div>`;
                if (more > 0) {
                    newCardHTML += `<div class="mx-auto w-100 text-center">... and ` + more + ` more!</div>`;
                    // #TODO: it would be nice to instead have these listed out (rhs of card?) and hoverable.
                };
                $("#svg_card_new [hover-card-id]").popover("dispose");
                $("#svg_card_new").html(newCardHTML);
                boxfitCard("#svg_card_new");
                if ($("#svg_card_new [hover-card-id]").length > 0) {
                    setupHoverCards("#svg_card_new", "nothing");
                };
            });
        } else {
            otherDone = true;
        };
    });
};

function updateCardList() {
    $("#menu_card_list [hover-card-id]").popover("dispose");
    $("#menu_card_list").html("");
    cardsAdded = [];
    // 同一基础卡的 A/B/Rare 变体是独立 ID，但共用卡名。按「基础 ID」聚合：
    // 即使基础卡被删除，也能靠变体 ID 的升级后缀（a/b/rare）归到同一行，
    // 否则会散成多行、A/B/C 按钮失去对应关系。
    // 常规变体 ID 是「基础 ID + a/b/rare」，直接剥后缀归组。
    function suffixKeyOf(card) {
        var id = String(card.ID || "");
        var suffix = null;
        if (card.CardUpgraded === "A") suffix = /a$/;
        else if (card.CardUpgraded === "B") suffix = /b$/;
        else if (card.CardUpgraded === "Rare") suffix = /rare$/;
        if (!suffix) return id;
        return id.replace(suffix, "");
    };
    var groups = {};
    var groupOrder = [];
    var leftover = [];
    Object.keys(customCards).forEach(function (cardID) {
        var card = customCards[cardID];
        if (!card) return;
        var id = String(card.ID || "");
        var key = suffixKeyOf(card) || id;
        if (key === id && card.CardUpgraded && card.CardUpgraded !== "No") {
            // 不符合后缀约定的变体（如 blessedsteelb 是 A 升级），先放一边
            leftover.push(card);
            return;
        };
        if (!groups.hasOwnProperty(key)) {
            groups[key] = [];
            groupOrder.push(key);
        };
        groups[key].push(card);
    });
    leftover.forEach(function (card) {
        var declared = String(card.BaseCard || "").toLowerCase().replace(/\s+/g, "");
        var target = (declared && groups.hasOwnProperty(declared)) ? groups[declared] : null;
        var occupied = target && target.some(function (c) { return c.CardUpgraded === card.CardUpgraded; });
        if (target && !occupied) {
            target.push(card);
        } else {
            var key = String(card.ID);
            if (!groups.hasOwnProperty(key)) {
                groups[key] = [];
                groupOrder.push(key);
            };
            groups[key].push(card);
        };
    });
    function groupLabel(key) {
        var list = groups[key];
        var base = list.filter(function (c) { return c.CardUpgraded === "No"; })[0] || list[0];
        return String((base && base.CardName) || key);
    };
    groupOrder.sort(function (a, b) {
        return groupLabel(a).localeCompare(groupLabel(b), undefined, { sensitivity: "base" }) || a.localeCompare(b);
    });
    groupOrder.forEach(function (key) {
        var list = groups[key];
        if (list.every(function (c) { return cardsAdded.indexOf(c.ID) >= 0; })) return;
        $("#menu_card_list").append(getMenuCardHTML(list[0], list));
    });
    setupHoverCards("#menu_card_list", "go");
    updateCardListDisplay();
};

function updateCardListDisplay() {
    var height = $(window).height() - $("nav.navbar").height() - $("#side_menu_buttons").height();
    if (localStorage.getItem("cardview_open") === "false" && localStorage.getItem("cardlist_open") === "false") {
        // both closed
        $("#btn_menu_new.b-bl-0").removeClass("b-bl-0");
        $("#btn_menu_list.b-br-0").removeClass("b-br-0");
    } else {
        $("#btn_menu_new").addClass("b-bl-0");
        $("#btn_menu_list").addClass("b-br-0");
    };

    if (localStorage.getItem("cardview_open") === "false") {
        // card view closed
        $("#btn_menu_show.active").removeClass("active");
        $("#btn_menu_show i.bi-eye-fill").removeClass("bi-eye-fill");
        $("#btn_menu_show i").addClass("bi-eye-slash-fill");
        bsSideCardShow.hide();
    } else {
        // card view open
        $("#btn_menu_show").addClass("active");
        $("#btn_menu_show i.bi-eye-slash-fill").removeClass("bi-eye-slash-fill");
        $("#btn_menu_show i").addClass("bi-eye-fill");
        bsSideCardShow.show();
        // await delay(1000);
        height -= 524;
    };
    if (localStorage.getItem("cardlist_open") === "false") {
        // card list closed
        $("#svg_card_side.b-b-0").removeClass("b-b-0");
        $("#svg_card_side").addClass("b-b-6");
        $("#btn_menu_list.active").removeClass("active");
        bsSideCardList.hide();
    } else {
        // card list open
        $("#svg_card_side.b-b-6").removeClass("b-b-6");
        $("#svg_card_side").addClass("b-b-0");
        $("#btn_menu_list").addClass("active");
        bsSideCardList.show();
    };
    $("#menu_card_list").css({ "max-height": height - 48 });
};

function getComputedProp(el, prop) {
    return window.getComputedStyle(el, null).getPropertyValue(prop);
};

async function setupHoverCards(where, clickAction) {
    for (var a = 0; a < $(where + " [hover-card-id]").length; a++) {
        const el = $(where + " [hover-card-id]")[a];
        var hoverCardID = $(el).attr("hover-card-id");
        if (typeof hoverCardID !== 'undefined' && hoverCardID !== false) {
            const cardID = (hoverCardID === " " ? "" : hoverCardID);
            hoverCardSVGs[cardID] = "card not found!";
            if (customCards.hasOwnProperty(cardID)) {
                hoverCardSVGs[cardID] = await generateCardSVG(customCards[cardID]);
            } else if (vanillaCards.hasOwnProperty(cardID)) {
                hoverCardSVGs[cardID] = await generateCardSVG(vanillaCards[cardID]);
            } else if (uploadingCards.hasOwnProperty(cardID)) {
                hoverCardSVGs[cardID] = await generateCardSVG(uploadingCards[cardID]);
            } else {
                console.log("Card not found for setupHoverCards: " + cardID);
                return;
            };
            if (clickAction == "go") {
                $(el).on('click', function () {
                    var targetID = $(this).attr("hover-card-id") === " " ? "" : $(this).attr("hover-card-id");
                    if (!customCards.hasOwnProperty(targetID)) return;
                    // 切换到目标变体（A/B/Rare 是独立 ID）。不走 updateDisplay()：
                    // 它会用表单内容重建 cardObj，可能把刚选中的变体还原成基础卡。
                    // 这里直接填充表单、刷新预览和列表。
                    cardObj = customCards[targetID];
                    cardObject2Fields(cardObj);
                    $("#text_json").val(JSON.stringify(cardExportSnapshot(cardObj), null, 4));
                    localStorage.setItem("currentCardID", targetID);
                    localStorage.setItem("customCards", JSON.stringify(customCards));
                    generateCardSVG(cardObj).then(function (svg) {
                        $("#svg_card_side").html(svg);
                        boxfitCard("#svg_card_side");
                    });
                    updateCardList();
                    // #TODO: clicking on vanilla card goes to it?
                });
            };
            $(el).popover({
                html: true,
                content: function () {
                    if (typeof $(el).attr("hover-card-id") !== 'undefined' && $(el).attr("hover-card-id") !== false && hoverCardSVGs.hasOwnProperty($(this).attr("hover-card-id") === " " ? "" : $(this).attr("hover-card-id"))) {
                        return `<div class="text-center" style="width: 250px;">` + hoverCardSVGs[$(this).attr("hover-card-id") === " " ? "" : $(this).attr("hover-card-id")] + `</div>`;
                    } else {
                        return `card not found!`
                    };
                    
                },
                title: "",
                sanitize: false,
                trigger: 'hover',
                placement: 'top',
                delay: { "show": 0, "hide": 0 }
            });
            $(el).on('inserted.bs.popover', function () {
                boxfitCard(".popover");
            });
        };
    };
};

function boxfitCard(where) {
    if (window.__atoI18N && window.__atoI18N.isEnabled()) $(where).each(function () { window.__atoI18N.apply(this); });
    $(where + " .boxfit_card_name").boxfit({ width: 570, height: 80 });
    if ($(where + " .boxfit_card_description").length > 0) {
        $(where + " .boxfit_card_description").boxfit({ width: 530, height: 290, multiline: true, maximum_font_size: 68 });
        if ($(where + " .boxfit_card_description p img").length > 0) {
            // boxfit twice because it results in more consistent appearance
            $(where + " .boxfit_card_description p img").css("max-height", window.getComputedStyle($(where + " .boxfit_card_description p")[0], null).getPropertyValue('font-size'));
            $(where + " .boxfit_card_description p img").css("height", window.getComputedStyle($(where + " .boxfit_card_description p")[0], null).getPropertyValue('font-size'));
            $(where + " .boxfit_card_description").boxfit({ width: 530, height: 290, multiline: true, maximum_font_size: 68 });
            /*$(where + " .boxfit_card_description p img").css("max-height", window.getComputedStyle($(where + " .boxfit_card_description p")[0], null).getPropertyValue('font-size'));
            $(where + " .boxfit_card_description p img").css("height", window.getComputedStyle($(where + " .boxfit_card_description p")[0], null).getPropertyValue('font-size'));
            // still occasionally wiggy, so maybe thrice?
            $(where + " .boxfit_card_description").boxfit({ width: 530, height: 290, multiline: true, maximum_font_size: 70 });
            $(where + " .boxfit_card_description p img").css("max-height", window.getComputedStyle($(where + " .boxfit_card_description p")[0], null).getPropertyValue('font-size'));
            $(where + " .boxfit_card_description p img").css("height", window.getComputedStyle($(where + " .boxfit_card_description p")[0], null).getPropertyValue('font-size'));*/
        };
    };
    if ($(where + " .boxfit_item_description").length > 0) {
        $(where + " .boxfit_item_description").boxfit({ width: 530, height: 370, multiline: true, maximum_font_size: 68 });
        if ($(where + " .boxfit_item_description p img").length > 0) {
            // boxfit twice because it results in more consistent appearance
            $(where + " .boxfit_item_description p img").css("max-height", window.getComputedStyle($(where + " .boxfit_item_description p")[0], null).getPropertyValue('font-size'));
            $(where + " .boxfit_item_description p img").css("height", window.getComputedStyle($(where + " .boxfit_item_description p")[0], null).getPropertyValue('font-size'));
            $(where + " .boxfit_item_description").boxfit({ width: 530, height: 370, multiline: true, maximum_font_size: 68 });
        };
    };
};

function activeSpecialValue(value) {
    if (!value || typeof value !== "object") return false;
    return value.HasValue ?? ((value.ValueType || value.Value || "None") !== "None" || !!value.AuraCurseName || !!Number(value.Modifier));
}

function specialValueKey(effect, slot) {
    return effect === "SelfHealthLoss" && slot === "Global" ? "SelfHealthLossSpecialGlobal" : effect + "SpecialValue" + slot;
}

function syncDamageModifiers(card) {
    for (const slot of [1, 2]) {
        if (card["DamageSpecialValue" + slot]) card["DamageSpecialValueModifier" + slot] = card["SpecialValueModifier" + slot];
    }
}

function projectSpecialValues(card, effects) {
    const assigned = new Map();
    function bind(effect, value) {
        if (!activeSpecialValue(value)) return;
        const type = value.ValueType || value.Value || "None";
        const name = String(value.AuraCurseName || "").toLowerCase();
        const modifier = parseFloatNoNaN(value.Modifier);
        const signature = JSON.stringify([type, name, modifier]);
        const global = value.IsGlobal || effect === "DrawCard" || effect === "EnergyRecharge" || !effect;
        const slots = global ? ["Global", "1", "2"] : ["1", "2"];
        const slot = slots.find(key => assigned.get(key) === signature) || slots.find(key => !assigned.has(key));
        if (!slot) return;
        assigned.set(slot, signature);
        card["SpecialValue" + slot] = type;
        card["SpecialAuraCurseName" + slot] = name;
        card["SpecialValueModifier" + slot] = modifier;
        if (effect) card[specialValueKey(effect, slot)] = true;
    }
    bind("DrawCard", card.DrawCardSpecialValue);
    const recharges = card.EnergyRecharges?.length ? card.EnergyRecharges : card.Energy?.EnergyRecharges;
    if (Array.isArray(recharges)) {
        const recharge = recharges.find(entry => activeSpecialValue(entry?.EnergyRechargeSpecialValue));
        bind("EnergyRecharge", recharge?.EnergyRechargeSpecialValue);
    }
    for (const [effect, value] of effects) bind(effect, value);
    if (!assigned.has("Global")) bind(null, card.CardSpecialValue);
}

function cardCaseClean(card) {
    // Merge onto the editor's defaultCard so every field the UI expects exists.
    // 1.7.6 exports use a different schema (Id / nested Auras, Energy, Upgrade,
    // TargetData objects / null strings); normalize both schemas into the legacy
    // flat shape this editor was built around, instead of crashing on .toLowerCase().
    var newCard = Object.assign({}, defaultCard, card || {});
    const flat = card?.SpecialValue1 != null || card?.SpecialValue2 != null || card?.SpecialValueGlobal != null;
    const effects = new Map();
    for (const slot of [1, 2]) {
        const key = "SpecialValueModifier" + slot;
        newCard[key] = parseFloatNoNaN(card?.[key] ?? card?.["DamageSpecialValueModifier" + slot]);
    }
    var lc = function (v) { return (typeof v === "string") ? v.toLowerCase() : ""; };
    newCard.HealAuraCurseSelf = lc(card?.HealAuraCurseSelf ?? card?.healAuraCurseSelf);
    newCard.HealAuraCurseSelfPercent = newCard.HealAuraCurseSelf ? reductionPercent(card?.HealAuraCurseSelfPercent ?? card?.healAuraCurseSelfPercent) : 0;
    newCard.AuraCurseReduceIncreaseDatas = statusChanges(card?.AuraCurseReduceIncreaseDatas ?? card?.auraCurseReduceIncreaseDatas);
    function firstString() {
        for (var i = 0; i < arguments.length; i++) {
            if (typeof arguments[i] === "string" && arguments[i] !== "") return arguments[i];
        }
        return "";
    }
    // identity: legacy ID, new Id / Card
    newCard.ID = lc(firstString(newCard.ID, newCard.Id, newCard.Card));
    // 1.7.6 nests upgrade targets in Upgrade{}
    if (newCard.Upgrade && typeof newCard.Upgrade === "object") {
        var u = newCard.Upgrade;
        newCard.CardUpgraded = firstString(u.CardUpgraded, newCard.CardUpgraded) || "No";
        newCard.UpgradedFrom = firstString(u.UpgradedFrom, newCard.UpgradedFrom);
        newCard.UpgradesTo1 = firstString(u.UpgradesTo1, newCard.UpgradesTo1);
        newCard.UpgradesTo2 = firstString(u.UpgradesTo2, newCard.UpgradesTo2);
        newCard.UpgradesToRare = firstString(u.UpgradesToRare, newCard.UpgradesToRare);
    }
    if (newCard.TargetData && typeof newCard.TargetData === "object") {
        var t = newCard.TargetData;
        newCard.TargetPosition = firstString(t.TargetPosition, newCard.TargetPosition) || "Anywhere";
        newCard.TargetSide = firstString(t.TargetSide, newCard.TargetSide) || "Anyone";
        newCard.TargetType = firstString(t.TargetType, newCard.TargetType) || "Single";
    }
    if (newCard.Energy && typeof newCard.Energy === "object" && typeof newCard.EnergyCost !== "number") {
        newCard.EnergyCost = newCard.Energy.EnergyCost || 0;
    }
    // 1.7.6 Auras/Curses 是对象数组，且带 Target（Target / Self）。旧编辑器用
    // Aura/Curse（作用于目标）与 AuraSelf/CurseSelf（作用于自己）两套扁平字段，
    // 这里按 Target 分流，避免把「自身获得」渲染成「施加给目标」。
    function flatIdx(base, idx) { return base + (idx === 0 ? "" : (idx + 1)); }
    if (!flat && Array.isArray(newCard.HealAuraCurses)) {
        newCard.HealAuraCurses.slice(0, 4).forEach((name, index) => {
            newCard[flatIdx("HealAuraCurseName", index)] = lc(name);
        });
    }
    var auras = flat ? null : newCard.Auras;
    var auraToTarget = [];
    var auraToSelf = [];
    if (auras && typeof auras === "object" && Array.isArray(auras.Auras)) {
        auras.Auras.forEach(function (a) {
            if (!a || typeof a !== "object" || !a.Aura) return;
            (a.Target === "Self" ? auraToSelf : auraToTarget).push(a);
        });
    }
    function projectCharges(kind, target, self) {
        const separate = target.length + self.length <= 3 && target.concat(self).some(entry => activeSpecialValue(entry.SpecialValue));
        function add(entry, index, own) {
            const charges = flatIdx(kind + "Charges", index);
            newCard[flatIdx(own ? kind + "Self" : kind, index)] = lc(entry[kind]);
            if (!own || !newCard[charges]) newCard[charges] = Number(entry.Charges) || 0;
            if (activeSpecialValue(entry.SpecialValue)) effects.set(charges, entry.SpecialValue);
        }
        target.slice(0, 3).forEach((entry, index) => add(entry, index, false));
        self.slice(0, 3).forEach((entry, index) => add(entry, separate ? index + target.length : index, true));
    }
    var curses = flat ? null : newCard.Curses;
    var curseToTarget = [];
    var curseToSelf = [];
    if (Array.isArray(curses)) {
        curses.forEach(function (c) {
            if (!c) return;
            var obj = (typeof c === "object") ? c : { Curse: c, Charges: 1, Target: "Target" };
            var name = obj.Curse || "";
            if (!name) return;
            (obj.Target === "Self" ? curseToSelf : curseToTarget).push(obj);
        });
    }
    newCard.DescriptionID = firstString(card?.DescriptionID, card?.DescriptionId);
    // string fields that are null/undefined in new exports -> ""
    ["BaseCard", "UpgradedFrom", "UpgradesTo1", "UpgradesTo2", "UpgradesToRare",
     "Sprite", "AddCardId", "EffectCaster", "EffectPreAction", "EffectTarget",
     "EffectTrail", "Sound", "SoundPreAction", "SoundPreActionFemale",
     "HealAuraCurseName", "HealAuraCurseName2", "HealAuraCurseName3", "HealAuraCurseName4",
     "RelatedCard", "RelatedCard2", "RelatedCard3", "AcEnergyBonus", "AcEnergyBonus2",
     "CardName", "CardClass", "CardRarity", "CardType", "CardUpgraded",
     "TargetPosition", "TargetSide", "TargetType", "Description"].forEach(function (k) {
        if (typeof newCard[k] !== "string") newCard[k] = "";
    });
    ["UpgradesTo1", "UpgradesTo2", "UpgradesToRare", "Sprite", "AddCardId", "BaseCard"] .forEach(function (k) {
        newCard[k] = newCard[k].toLowerCase();
    });
    // 新 schema 的 BaseCard 是展示名（如 "Absorption"），而编辑器表单/锁/查表都用
    // 小写 ID。不统一会导致 updateDisplay 认为 BaseCard 变了，把变体的 ID 改写成
    // 基础卡 ID（删掉基础卡后点开变体尤其明显）。
    newCard.AddCardList = Array.isArray(newCard.AddCardList)
        ? newCard.AddCardList.map(function (a) { return lc(a); }) : [];
    if (!Array.isArray(newCard.CardTypeAux)) newCard.CardTypeAux = [];
    // generateCardSVG expects Item/ItemEnchantment as JSON strings; 1.7.6 exports
    // them as objects or null, which would crash on .length / JSON.parse.
    ["Item", "ItemEnchantment"].forEach(function (k) {
        var v = newCard[k];
        if (v == null) { newCard[k] = ""; }
        else if (typeof v === "object") { newCard[k] = JSON.stringify(v); }
    });
    // 1.7.6 导出没有这批旧字段，编辑器/generateCardSVG 会直接读 .length。
    // 统一补齐成安全默认值，避免 undefined.length / null.length 导致预览与创建失败。
    ["AuraCurseBonus1", "AuraCurseBonus2", "AuraCurseCustomAC", "AuraCurseCustomString",
     "AuraCurseImmune1", "AuraCurseImmune2", "AuraCurseSetted", "CardToGain",
     "BaseCard", "AddCardTypeAux", "DiscardCardTypeAux"].forEach(function (k) {
        if (newCard[k] == null) newCard[k] = "";
    });
    ["CardToGainList", "CardTypeAux", "AddCardList"].forEach(function (k) {
        if (!Array.isArray(newCard[k])) newCard[k] = [];
    });
    // 1.7.6 把绝大多数扁平字段置为 null：先按 defaultCard 的类型补默认值，
    // 否则 `card.HealAuraCurseSelf != ""` 这类判断会把 null 当成“有值”，
    // 预览里就会凭空出现 “Dispel your” 之类的空图标行。
    Object.keys(defaultCard).forEach(function (k) {
        var dv = defaultCard[k];
        var v = newCard[k];
        if (v === null || typeof v === "undefined") {
            newCard[k] = Array.isArray(dv) ? [] : dv;
        } else if (Array.isArray(dv) && !Array.isArray(v)) {
            newCard[k] = [];
        };
    });
    // ---- 嵌套结构 -> 扁平字段投影（预览/表单读的是扁平字段）----
    // 伤害：DamageOriginal（含 Split 后的每段）优先，其次 DamageMerged / PrimaryDamage
    const rawDamage = flat ? [] : [newCard.DamageOriginal, newCard.DamageMerged].find(list => Array.isArray(list) && list.length) || [newCard.PrimaryDamage];
    var dmgToTarget = [];
    var dmgToSelf = [];
    var dmgToSides = [];
    rawDamage.forEach(function (e) {
        if (!e || typeof e !== "object" || !(Number(e.Damage) > 0 || activeSpecialValue(e.SpecialValue))) return;
        var tgt = e.DamageTarget || "Target";
        if (tgt === "Self") dmgToSelf.push(e);
        else if (tgt === "SideLeft" || tgt === "SideRight" || tgt === "Sides") dmgToSides.push(e);
        else dmgToTarget.push(e);
    });
    function addDamage(entry, index, destination) {
        const damage = flatIdx("Damage", index);
        newCard[flatIdx(destination, index)] = Number(entry.Damage) || 1;
        newCard[flatIdx("DamageType", index)] = entry.DamageType || "None";
        if (entry.IgnoreBlock) newCard[flatIdx("IgnoreBlock", index)] = true;
        if (activeSpecialValue(entry.SpecialValue)) effects.set(damage, entry.SpecialValue);
    }
    dmgToTarget.slice(0, 2).forEach((entry, index) => addDamage(entry, index, "Damage"));
    for (const [destination, entries] of [["DamageSelf", dmgToSelf], ["DamageSides", dmgToSides]]) {
        for (const entry of entries) {
            const matches = [0, 1].find(index => newCard[flatIdx("DamageType", index)] === entry.DamageType &&
                effects.has(flatIdx("Damage", index)) === activeSpecialValue(entry.SpecialValue));
            const index = matches ?? [0, 1].find(idx => !newCard[flatIdx("Damage", idx)] && !newCard[flatIdx(destination, idx)]);
            if (index != null && !newCard[flatIdx(destination, index)]) addDamage(entry, index, destination);
        }
    }
    projectCharges("Aura", auraToTarget, auraToSelf);
    projectCharges("Curse", curseToTarget, curseToSelf);
    // 治疗：Heal.HealEffects
    var healObj = newCard.Heal;
    if (healObj && typeof healObj === "object" && Array.isArray(healObj.HealEffects)) {
        healObj.HealEffects.forEach(function (e) {
            if (!e || typeof e !== "object" || !(Number(e.Heal) > 0 || activeSpecialValue(e.SpecialValue))) return;
            var tgt = e.HealTarget || "Target";
            if (activeSpecialValue(e.SpecialValue)) effects.set(tgt === "Self" ? "HealSelf" : "Heal", e.SpecialValue);
            if (tgt === "Self") {
                if (e.HealType === "PerDamageDonePercent") {
                    if (!(Number(newCard.HealSelfPerDamageDonePercent) > 0)) newCard.HealSelfPerDamageDonePercent = Number(e.Heal) || 0;
                } else if (!(Number(newCard.HealSelf) > 0)) {
                    newCard.HealSelf = Number(e.Heal) || 0;
                };
            } else if (tgt === "Sides") {
                if (!(Number(newCard.HealSides) > 0)) newCard.HealSides = Number(e.Heal) || 0;
            } else if (!(Number(newCard.Heal) > 0)) {
                newCard.Heal = Number(e.Heal) || 0;
            };
        });
    };
    // 没有目标治疗时，Heal 仍是那个嵌套对象；表单/预览要的是数字。
    if (newCard.Heal && typeof newCard.Heal === "object") newCard.Heal = 0;
    // SelfHealthLoss / Summon 在新 schema 里是对象，与旧扁平字段同名/同义
    if (newCard.SelfHealthLoss && typeof newCard.SelfHealthLoss === "object") {
        effects.set("SelfHealthLoss", newCard.SelfHealthLoss.SpecialValue);
        newCard.SelfHealthLoss = Number(newCard.SelfHealthLoss.SelfHealthLoss) || 0;
    };
    if (!flat) projectSpecialValues(newCard, effects);
    syncDamageModifiers(newCard);
    if (newCard.Summon && typeof newCard.Summon === "object") {
        var summonObj = newCard.Summon;
        if (summonObj.SummonUnit) newCard.SummonUnit = String(summonObj.SummonUnit);
        if (Number(summonObj.SummonUnitNum) > 0) newCard.SummonUnitNum = Number(summonObj.SummonUnitNum);
    };
    if (!flat && card) advancedEffects.project(newCard, card);
    return newCard;
};

async function addVanillaCard(cardID) {
    if (!vanillaCards.hasOwnProperty(cardID)) {
        // download card json
        const response = await fetch('AtO_other/vanilla_cards/' + String(cardID).toLowerCase() + '.json');
        if (response.ok) {
            const template = cardCaseClean(await response.json());
            if (!template.Sprite && Object.hasOwn(vanillaAssets.sprites, template.ID)) template.Sprite = vanillaAssets.sprites[template.ID];
            vanillaCards[cardID] = template;
            // console.log("VANILLACARD ADDED: " + cardID);
            // console.log(vanillaCards[cardID]);
        } else {
            console.log("Unable to retrieve vanilla card " + cardID + "! Error: " + response.status);
        };
    };
};

async function newCardCreate(createType) {
    if (uploadingCards == {}) {
        // do nothing? shake a lil?
    } else {
        // console.log("THE ENTIRE UPLOADINGCARDS");
        // console.log(uploadingCards);
        for (var a = 0; a < Object.keys(uploadingSprites).length; a++) {
            await addCustomSprite(Object.keys(uploadingSprites)[a], uploadingSprites[Object.keys(uploadingSprites)[a]]);
            // how do you deal with duplicates? probs just overwrite tbh
        };
        for (var a = 0; a < Object.keys(uploadingCards).length; a++) {
            var newCardObj = defaultCard;
            if (createType == "show") {
                newCardObj = uploadingCards[Object.keys(uploadingCards)[a]];
                if (customCards.hasOwnProperty(newCardObj.ID)) {
                    cardObj = customCards[newCardObj.ID];
                } else {
                    // ... ??? I mean, this only arises if the user has... cleared customCards while the new card modal is open?
                    // I think just close it and let the user reopen
                }
                break;
            } else if (createType == "copy") {
                newCardObj = Object.assign({}, uploadingCards[Object.keys(uploadingCards)[a]]);
                for (var b = 2; b < 1000; b++) {
                    if (!customCards.hasOwnProperty(newCardObj.ID + b) && !vanillaCards.hasOwnProperty(newCardObj.ID + b)) {
                        newCardObj.ID = newCardObj.ID + b;
                        newCardObj.BaseCard = newCardObj.BaseCard + b;
                        if (newCardObj.UpgradedFrom.length > 0) { newCardObj.UpgradedFrom += b; };
                        if (newCardObj.UpgradesTo1.length > 0) { newCardObj.UpgradesTo1 += b; };
                        if (newCardObj.UpgradesTo2.length > 0) { newCardObj.UpgradesTo2 += b; };
                        if (newCardObj.UpgradesToRare.length > 0) { newCardObj.UpgradesToRare += b; };
                        break;
                    };
                };
                customCards[newCardObj.ID] = newCardObj;
            } else { // create, overwrite
                newCardObj = Object.assign({}, uploadingCards[Object.keys(uploadingCards)[a]]);
                // console.log("creating card: " + newCardObj.ID);
                // console.log(newCardObj);
                customCards[newCardObj.ID] = Object.assign({}, uploadingCards[Object.keys(uploadingCards)[a]]);;
                // console.log(customCards[newCardObj.ID]);
            };
            if (a === 0) { cardObj = newCardObj; };
        };
    };
    closeNewCardModal();
};

function closeNewCardModal() {
    cardObject2Fields(cardObj);
    updateDisplay();
    $("#text_new_card_json").val("");
    $("#svg_card_new").html("");
    bootstrap.Modal.getOrCreateInstance("#modal_new_card").hide();
};

async function startUp() {
    // this is literally only off in its own async function because I am a noob that doesn't know how to cleanly await generateCardSVG :(
    // (I think the answer is to just .then it?)

    db.open().then(() => {
        return db.sprites.where('type').equals('card').toArray();
    }).then((sprites) => {
        for (var a = 0; a < sprites.length; a++) {
            addCustomSprite(sprites[a]["name"], sprites[a]["blob"], true);
        };
    }).catch(Dexie.MissingAPIError, () => {
        console.log("database ERROR: could not find indexedDB API");
    }).catch((e) => {
        console.log("database ERROR: " + e);
    });

    

    if (localStorage.getItem("medsLocks") !== null) { medsLocks = JSON.parse(localStorage.getItem("medsLocks")); };
    if (localStorage.getItem("settings_advanced") == "true") { $("#check_show_advanced").prop("checked", true) };
    if (localStorage.getItem("settings_side_menu_absolute") == "false") { $("#check_side_menu_absolute").prop("checked", false) };
    resizeWindow();

    // 这 110 张 Secret Sisters 卡图原本是逐个 await 串行拉取。托管到 GitHub Pages 后
    // 单张要走一次 CDN 往返（约 300~500ms），串行下来首屏会卡 60 秒以上，看起来像
    // 死在了 "Loading card & item creator..."。改成每批 12 个并发请求，再按原顺序
    // 渲染，DOM 顺序和点击逻辑都不变，最坏耗时约等于最慢的一批。
    var spritePrefetch = [];
    for (var p = 0; p < defaultCustomSprites.length; p += 12) {
        spritePrefetch = spritePrefetch.concat(await Promise.all(
            defaultCustomSprites.slice(p, p + 12).map(function (spriteName) {
                return fetch('AtO_images/card/custom/' + spriteName + '.png').then(function (response) {
                    if (!response.ok) return { name: spriteName, blob: null, status: response.status };
                    return response.blob().then(function (blob) { return { name: spriteName, blob: blob }; });
                }).catch(function (e) {
                    return { name: spriteName, blob: null, error: String(e) };
                });
            })
        ));
    };
    for (var a = 0; a < spritePrefetch.length; a++) {
        var prefetched = spritePrefetch[a];
        if (prefetched.blob) {
            // create object URL
            vanillaSprites[prefetched.name] = prefetched.blob;
            if (!Object.hasOwn(customSpriteObjURLs, prefetched.name)) customSpriteObjURLs[prefetched.name] = URL.createObjectURL(prefetched.blob);
            $("#secret_sprite_container").append(`<div class="col"><img class="img-fluid rounded-2" role="button" src="` + customSpriteObjURLs[prefetched.name] + `" custom-sprite-id="` + prefetched.name + `" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-title="` + prefetched.name + `.png" aria-label="` + prefetched.name + `"/></div>`);
            bootstrap.Tooltip.getOrCreateInstance('[custom-sprite-id="' + prefetched.name + '"]');
            $('[custom-sprite-id="' + prefetched.name + '"]').on('click', function () {
                $("#text_sprite").val($(this).attr("custom-sprite-id"));
                if (typeof window.atoSpritePickerSync === "function") window.atoSpritePickerSync();
                bootstrap.Modal.getOrCreateInstance("#modal_sprite_library").hide();
                updateDisplay();
            });
        } else {
            console.log("Unable to retrieve secret sisters custom card sprite: " + prefetched.name + "! Error: " + (prefetched.status || prefetched.error));
        };
    };

    if (localStorage.getItem("customCards") !== null) { customCards = JSON.parse(localStorage.getItem("customCards")); };
    if (Object.keys(customCards).length < 1) { customCards[""] = defaultCard; };

    if (localStorage.getItem("currentCardID") !== null && customCards.hasOwnProperty(localStorage.getItem("currentCardID"))) {
        cardObj = customCards[localStorage.getItem("currentCardID")];
    } else {
        // currentCardID either not stored or not found in customCards
        cardObj = customCards[Object.keys(customCards)[0]];
    };
    cardObject2Fields(cardObj);
    updateDisplay();
    $("#show_side_menu.visually-hidden").removeClass("visually-hidden");
    $("#accordion_card_data.visually-hidden").removeClass("visually-hidden");
    $("#loading_card_creator").addClass("visually-hidden");

    updateDisplay();
    if (localStorage.getItem("cardview_open") === "false") {
        $("#btn_menu_show.active").removeClass("active");
        $("#btn_menu_show i.bi-eye-fill").removeClass("bi-eye-fill");
        $("#btn_menu_show i").addClass("bi-eye-slash-fill");
        bsSideCardShow.hide();
    } else {
        bsSideCardShow.show();
    };
    if (localStorage.getItem("cardlist_open") === "false") {
        $("#svg_card_side.b-b-0").removeClass("b-b-0");
        $("#svg_card_side").addClass("b-b-6");
        $("#btn_menu_list.active").removeClass("active");
        bsSideCardList.hide();
    } else {
        bsSideCardList.show();
    };
    if (localStorage.getItem("cardview_open") === "false" && localStorage.getItem("cardlist_open") === "false") {
        $("#btn_menu_new.b-bl-0").removeClass("b-bl-0");
        $("#btn_menu_list.b-br-0").removeClass("b-br-0");
    };

    if (localStorage.getItem("seen_help") != "true") {
        localStorage.setItem("seen_help", "true");
        bootstrap.Modal.getOrCreateInstance("#modal_help").show();
    };
};

async function addCustomSprite(originalSpriteName, sprite, startup = false) {
    var spriteName = originalSpriteName.toLowerCase();
    customSprites[spriteName] = sprite;
    // revoke object URL if it already exists
    if (customSpriteObjURLs.hasOwnProperty(spriteName)) { URL.revokeObjectURL(customSpriteObjURLs[spriteName]); };
    // create object URL
    customSpriteObjURLs[spriteName] = URL.createObjectURL(customSprites[spriteName]);
    $("#custom_sprite_container").prepend(`<div class="col"><img class="img-fluid rounded-2" role="button" src="` + customSpriteObjURLs[spriteName] + `" custom-sprite-id="` + spriteName + `" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-title="` + spriteName + `.png" aria-label="` + spriteName + `"/></div>`);
    const tooltip = bootstrap.Tooltip.getOrCreateInstance('[custom-sprite-id="' + spriteName + '"]');
    $('[custom-sprite-id="' + spriteName + '"]').on('click', function () {
        $("#text_sprite").val($(this).attr("custom-sprite-id"));
        if (typeof window.atoSpritePickerSync === "function") window.atoSpritePickerSync();
        bootstrap.Modal.getOrCreateInstance("#modal_sprite_library").hide();
        updateDisplay();
    });
    // JSON
    if (!startup) {
        db.open().then(() => {
            return db.sprites.put({ name: spriteName, type: "card", blob: sprite })
        }).catch(Dexie.MissingAPIError, () => {
            console.log("database ERROR: could not find indexedDB API");
        }).catch((e) => {
            console.log("database ERROR: " + e);
        });
    };
};

function resizeAndBlob(data, newWidth, newHeight) {
    return new Promise(async function (resolve, reject) {
        var img = document.createElement('img');
        img.onload = function () {
            var canvas = document.createElement('canvas');
            var context = canvas.getContext('2d');
            canvas.width = newWidth;
            canvas.height = newHeight;
            context.drawImage(this, 0, 0, newWidth, newHeight);
            canvas.toBlob((blob) => {
                resolve(blob);
            });
        };
        img.src = data;
    });
};

function vanillaSpriteUrl(key) {
    return vanillaSpriteList.includes(key) ? 'AtO_images/card/' + encodeURIComponent(key) + '.png' : '';
}

async function addSpriteToZip(zip, name) {
    if (!name) return false;
    const key = name.toLowerCase();
    const source = [uploadingSprites, customSprites, vanillaSprites].find(group => Object.hasOwn(group, key));
    let blob = source && source[key];
    const url = vanillaSpriteUrl(key);
    if (!blob && url) {
        try {
            const response = await fetch(url);
            if (response.ok) blob = await response.blob();
        } catch (error) {
            console.warn('Unable to retrieve sprite', name, error);
        }
    }
    if (!blob) {
        atoExportLog.info("未找到卡图，仅导出 JSON：" + name);
        return false;
    }
    zip.folder("Obeliskial_importing").folder("TESTING").folder("sprite").file(name + ".png", blob);
    return true;
}

function resizeWindow() {
    if (localStorage.getItem("settings_side_menu_absolute") == "false") {
        $("#nav-card > .mw-1920").css({ "max-width": $(window).width() - 350 - 48 });
    } else {
        $("#nav-card > .mw-1920").css({ "max-width": 1920 });
    };
};

function parseIntNoNaN(incoming) {
    return isNaN(parseInt(incoming)) ? 0 : parseInt(incoming);
};

const vanillaSpriteList = ["3ghost", "absorption", "abstraction", "abyssal dive", "abyssalwrath", "accelerate", "acolytetunic", "acrobaticstrike", "active cleansing", "adrenaline", "adultspider", "advancedhandbook", "adventure", "aegis", "aftershock", "agateamulet", "aggravate", "aimedshot", "alarmbell", "albatrosspendant", "alchemypot", "all-seeingamulet", "allin", "amberamulet", "ambidextrous", "ambush", "amethystring", "ammunitions", "amplify", "amplifyingfield", "amuletofprotection", "amuletofspeed", "amuletofthorns", "anathema", "ancestor_s feather", "ancestral aegis", "ancestral prayer", "ancestral-comfort", "ancient pact", "ancient_shell", "anemic chill", "ankhoflife", "annihilation", "annoyingwhistle", "anoint", "anthemofhope", "antimagicfield", "antiscorbutic", "apex-tooth", "apocalipse", "apotheosis", "aquamarinebracelet", "arbiter of parity", "arcane drain", "arcane reflux", "arcaneconduit", "architectsring", "archmagebook", "arctic blast", "arctic winds", "ardilla", "arenachampion", "armagedon", "arsenal", "ash", "ashen madness", "ashenhide guard", "ashes to embers", "ashstormb", "ashy", "ashysky", "asmody", "assassintools", "astral mend", "astralblessing", "astralhowl", "astralwolfcard", "atonement", "attack cards", "avoidancecollar", "awfultantrum", "axesweep", "baby lion", "baby panda", "backbone", "backlash", "backstab", "badaugury", "badkid", "bake", "balladofconquest", "balladofevasion", "ballista", "balllighting", "ballofwool", "bamboo grove anklets", "bandages", "bane", "banish", "baptism", "barbed feathers", "barbedwire", "barbel of the deep frost", "barbercuts", "barkskin", "barnaby_s charm", "barrage", "barricade", "barrier", "bass", "basthetgrace", "bastion", "bastion flow", "bat bite", "bat blight", "bat burn", "battle hymn", "battle hymn mst", "battleaxe", "battleplan", "battleshout", "bear fortitude", "beartrap", "beast tamer", "beermug", "bell", "belphyorpipe", "belphyorspeed", "benediction", "berserkerclaw", "berserkpotion", "betty", "bettysheep", "bewilder", "bfighter", "bindingheal", "bird", "bird corrupted", "bird-dive", "bite", "blackdeath", "blackdeck", "blackguard", "blackhole", "blackkarma", "blackpyramid", "blackpyre", "blacksea", "blacktalons", "bladedance", "bladeflurry", "bladestorm", "blasphemy", "blast", "blazing command", "blazing shriek", "blazingblow", "bleeding edge", "bleeding-blight", "bleedout", "blessed", "blessednight", "blessedsteel", "blink reprisal", "blinky", "blizzard", "blob_blood", "blob_chaos", "blob_dark", "blob_electric", "blob_holy", "blob_ice", "blob_lava", "blob_metal", "blob_toxic", "blob_water", "blockofregret", "blood alchemy", "blood amulet", "blood feast", "blood tornado", "blood-bargain", "bloodbath", "bloodblob", "blooddrinker", "bloodfeeding", "bloodforblood", "bloodgoblet", "bloodguardian", "bloodinfection", "bloodletter's fang", "bloodlust unleashed", "bloodpuddle", "bloodrage", "bloodrain", "bloodseeker", "bloodsplash", "bloodstone", "bloodthirsty", "bloodycleave", "bloodyfeather", "bloodyfeatherboss", "bloodyretaliation", "blossom", "blossom-charm", "blowgun", "blowup", "bludgeon", "blueflame", "blueprints", "bluff", "blunderbuss", "blur", "bmage", "boar", "boar corrupted", "boar-charge", "bogstrider boots", "bolt", "bomb", "bombard", "bomblottery", "bone rattle totem", "bone war drum", "bone-staff", "boneclaws", "bonemage", "bonepriest", "bonering", "bonewarlock", "bonkhammer", "bookofnightmares", "bookofthedead", "bookworm", "bootsofswiftness", "bossnucleoportraitpequeño", "boulderthrow", "bouncingshield", "bouncyembers", "boundless hoard", "bounty marked", "bow", "bowling", "bpriest", "brainfreeze", "brand", "brass knuckles", "brassamulet", "brasslantern", "breastplate", "brigandarmor", "bristlefur", "broccoli", "brokenbone", "brokenitem", "bronzegear", "broodmother", "broody moody", "bucket", "bulkheal", "bulletshot", "bulwark", "bunny", "bunnyhopping", "burialmask", "burneditem", "burning artifact", "burningblood", "burningcore", "burningjav", "burningorb", "burningshot", "burningweapons", "burntcarp", "burrow", "butchering", "butcherknife", "butcherstable", "bwarlock", "call her bluff", "call of the wild", "calldrone", "callmechanic", "caltrops", "camouflage", "candy", "cannonshot", "capeofsanity", "captainhowl", "captainpet", "captainspresence", "captainspresenceblack", "captainspresencered", "captainspresencewhite", "captivatingvoice", "carnage", "carp", "carrioneater", "carrot", "castorharponeropet", "castormagopet", "castorwarriorpet", "cataclysm", "catapult", "catharsis", "cauldron", "causticbeam", "cauterize", "celestial claws", "celestialbrillance", "celestialtoll", "celestialwrath", "chain-bolt", "chainheal", "chainlighting", "chainsaw", "chaliceofkings", "chaliceofqueens", "challengingshout", "champion's belt", "champy", "changeweapon", "chant of renewal", "chantofaccuracy", "chantofinitiative", "chaos", "chaosblob", "chaospuddle", "chaossplash", "chaoticspear", "chaoticwind", "charge", "chargebattery", "charged elixir", "chargedclaw", "chargedlunge", "chargedtrident", "charm attack", "charmed", "cheese", "chemical x", "cherry-blossom-storm", "chieftainspeed", "chilling chord", "chillinggaze", "chomp chomp", "chompy", "christmastree", "chrysalis", "chumpy", "circleofhealing", "circuitoverload", "citadel", "clairvoyance", "clairvoyantscroll", "clarifying gaze", "clarity", "cleansing_prayer", "clearinstructions", "cleave", "clergyamulet", "cloackofevasion", "cloackofspeed", "cloak of feathers", "closing argument", "cloudpeak incense", "cloudsong", "club", "coatofarms", "cocoon", "coldbonegoblet", "coldbook", "coldbreath", "coldfeet", "coldfront", "coldhands", "coldlaser", "coldrune", "coldsnap", "coldspark", "coldweapons", "collectwaste", "colorfulpuddle", "colosasalblow", "combatbandages", "combust", "combustion", "commandandconquer", "communal force", "compass", "compassion", "compromise", "concusiveshot", "condemnation", "conductor_s command", "conejopet", "consecration", "consume", "continuumblade", "conviction", "coolingcube", "coordinating bite", "cornstorm burst", "corrosivetouch", "corrupted baby lion", "corrupted baby panda", "corrupted benediction", "corrupted blinky", "corrupted filchy", "corrupted fox", "corrupted incense", "corrupted maw", "corrupted wishy", "corruptedblade", "corruptedplate", "corruptharpoons", "corrupting parasite", "corruption", "corsairhat", "count's amulet", "count_s cloak", "counterspell", "court gavel", "crabbait", "cracked wind chime", "crackling call", "crane and bear sash", "crane lightness", "crankcrossbow", "crashlightning", "crescendo", "crescentlight", "crescentmoon", "crimsonraiment", "cross cut", "crossbow", "crosshair", "croupier_s signet", "crucifixion", "crusaderhelmet", "crushing bite", "crushing downbeat", "crushingdarkness", "crystalescape", "crystalitzation", "crystallball", "cubedark", "cubelight", "cuby", "cubyd", "cupcake", "cupofdeath", "curativetherapy", "curse catalyst", "curse of blood", "cursedcard", "curseddagger", "cursedjewelersring", "cursedlick", "cursedmirror", "cursemancy", "curseofagony", "curseofdecay", "curseofelements", "curseofexhaustion", "curseoffragility", "curseofmadness", "curseofshadows", "curseoftorment", "curseofvulnerability", "curseofweakness", "custodian", "dagger", "daley", "daleyb", "dampenmagic", "dampingfield", "dangerous leap", "dark torture", "dark wisdom", "dark-succor", "dark_tide", "darkblob", "darkconcoction", "darkcremation", "darkembrace", "darkflamering", "darkflash", "darkfuture", "darkgag", "darkguard", "darkhood", "darklighning", "darkmiasma", "darknessfalls", "darkone", "darkoutbreak", "darkpack", "darkpuddle", "darkrancor", "darkritual", "darkshot", "darkspike", "darksplash", "dartpouch", "dash", "dawnlight", "dawnpunisher", "deadlychime", "deadlystrikes", "death's cause", "deatha", "deathcoil", "deathdoor", "deathduel", "deathsembrace", "deathsgrab", "deathsreach", "deathstoll", "debilitate", "debt collector", "deepcut", "deepdarkness", "deeproots", "defectivesummon", "defenceresonance", "defend", "defense-cards", "defensive aura", "defensivestrategy", "defiledlegacy", "defilement", "deflect", "deformed item", "defrost", "dejavu", "delayresponse", "delirium", "demanding caution", "demandobedience", "dementia", "demolishingblow", "demonicflame", "demonictutor", "demoralizingshout", "denied stamp", "desecration", "desertjam", "despair", "desperateprayer", "dessert", "destiny", "destroyerguantlets", "detection", "deterrentshot", "detoxify", "detoxpotion", "devastate", "diamondring", "dilute", "dimensionalcleave", "dimensionalcrystal", "dimensionalshift", "dinnersready", "dirtybandages", "disable", "discordant wail", "disengage", "disintegrate", "dispelmagic", "disruptiveray", "divinationorb", "divine execution", "divine purge", "divinechime", "divinegrace", "divineguidance", "divineinsight", "divineire", "divinepower", "divinepunishment", "divineretribution", "divinestrike", "divinghelmet", "doityourself", "dolly", "doublebubble", "doublechop", "doubleshot", "doublestrike", "doubletrouble", "dracomancerstaff", "draconic-embrace", "dragon1", "dragon2", "dragon3", "dragonbite", "dragonbossportraitpequeño", "dragonfreezerportraitpequeño", "dragongeneralportraitpequeño", "dragonroar", "dragonscales", "drain", "drainingdespair", "drainlife", "dreadfulwave", "dream claw", "dream prison", "dream-tuskbarrage", "dreambite", "dreamcatcher", "dreamcocoon", "dreamcut", "dreamharmony", "dreamsphere", "driadbspeed", "drill", "drinkup", "driving tempo", "druidicamulet", "drumskin buckler", "dryada", "dryadb", "dryadmask", "dualstrike", "dualwield", "ducttape", "dungtoss", "durandal", "duskforged armor", "duskfur mantle", "duskpunisher", "dustboots", "dustdevil", "dustdevil-ring", "dwarvenhelmet", "dynamite", "ear shredder", "eardestroyer", "earthquake", "earthwave", "echoadaptation", "echoedguard", "echoedhunt", "echoednightmare", "echoes of madness", "echoesofpower", "echoing tantrum", "echolocation", "echoofyou", "eclipse", "eclipse ritual", "eclipsing wings", "edgeoffury", "eeriering", "egg_pet", "eggshell", "eldrich discharge", "eldritchcloak", "eldritchrestart", "eldritchring", "eldritchsword", "eldritchwand", "electricaldischarge", "electricblob", "electricitymanual", "electricnova", "electricpuddle", "electricsplash", "electricweapons", "electrocute", "electroshock", "elemental-fury", "elementalbolt", "elementalnova", "elementalproliferation", "elementalward", "elvencuirass", "elvenquiver", "ember spray", "embers", "emberstorm", "emeraldneackle", "emeraldstaff", "empower", "empty hand wraps", "enchantweapons", "endlessabyss", "endlessbag", "endurepain", "energizingserenade", "energyshield", "enervate", "enervating pulse", "enhancement injection", "enlightened", "enrage", "enragedylmer", "ensnaring-bloom", "entanglingroot", "entomb", "entranced", "entrench", "envenom", "equivalentexchange", "erekhalspeed", "erratic gash", "essencedrain", "eternal vigor", "eternalcandle", "eternallullaby", "ethereal", "ethereal cloak", "etherealknives", "etherealweapons", "evanescence", "evaporate", "eviscerate", "eviscerateb", "evocation", "excaliburn", "exoticspices", "expectedprophecy", "experimentation", "experttracker", "exploitopenings", "explosivegift", "explosiveshot", "exposearmor", "exsanguinate", "extragunpowder", "fade", "faeborgscale", "faithring", "falconshot", "falling petal blade", "familyjewels", "fanatism", "fanoficicles", "fanofknives", "fantheflames", "farshot", "fastandfurious", "faststrike", "fatedfuture", "featherearring", "feathered bastion", "featheredarmor", "feedtherich", "feint", "fenec_a", "fenec_c", "fenny", "fennyrare", "feral instinct", "feral lunge", "feral suppression", "feral-ripping", "ferventring", "fiend", "fieryfist", "fieryjabs", "fieryshield", "fierywand", "fieryweapons", "filchy", "final appraisal", "final sentence", "findweakness", "findweaknessb", "finewine", "fireball", "fireblast", "firebook", "firebrand", "fireclaw", "firedancer", "fireember", "fireemberitem", "fireinthehole", "firelaser", "fireproof", "firerune", "fireslash", "firestorm", "firesword", "fireweaver’s chant", "firstaid", "fishbone", "fishbonesoup", "fishcage", "fishingnet", "fishingrod", "fishplosion", "fistofthedamned", "flail", "flame relic", "flame wave", "flamehoarding", "flamestorm", "flamestrike", "flamy", "flankingstrike", "flare", "flash", "flash freeze", "flashfreeze", "flashheal", "flay", "flicker strike", "floaty", "floatyrare", "flowershuriken", "flowerstream", "flurry", "flute", "flyhigh", "flynest", "focus fire", "focusheal", "fog of forfeiture", "followup", "forbidden feast", "foresight", "forestallies", "forestbanner", "forestbossspeed", "forestcrown", "fork", "fortify", "fortunetelling", "foulremedy", "fountainpen", "fourleafclover", "fox", "fractal gaze", "fraying sanity", "freelover", "freeze", "freezingink", "freezingslash", "frenziedcarnage", "frenziedtermites", "freshmeat", "freshmeatb", "friendlytadpole", "frightened", "frightening roar", "frontline ascension", "frost discharge", "frostaxe", "frostbite arrow", "frostbolt", "frostbreath", "frostburned souls", "frostfirering", "frostguard", "frostnova", "frostvolley", "frostweapons", "frozenarrows", "frozenaxes", "frozenbash", "frozencarp", "frozenheirloom", "frozenorb", "frozenpufferfish", "frozentear", "frozentomahawk", "fungaloutbreak", "fungusroot", "furious screech", "furious slash", "furiouscarp", "fusionlaser", "future", "gambit", "gardenofthorns", "garnetearrring", "gatlinggun", "gauntlets", "genie_s brass lamp", "getout", "geyser", "ghostcaptain", "gihlrunestone", "gilded wishplate", "gildedplate", "givetothepoor", "glacial-spike", "glacialhammer", "gladiatorhelmet", "gloomyburst", "gloves", "glovesofagility", "gobble", "goblinamulet", "godlystrengh", "goggles", "goldcard", "goldchain", "goldenbell", "goldenchalice", "goldencloak", "goldencross", "goldenharp", "goldenlaurel", "goldescape", "goldring", "goldyshardscard1", "goldyshardscard2", "goodkid", "gourmetmeat", "grainmachinegun", "grandcross", "grandcrossshadow", "graspheart", "gravitywell", "greaterheal", "greaterhealth (2)", "greatermana", "grimoireofflames", "grinchsteal", "grindingwheel", "groovy", "groundslam", "groundslamb", "grudge", "guard", "guardian's tusk", "guardian_s ritual bell", "guardianangel", "guardian’s shield", "gunshot", "halfmanportrait", "hallucinate", "hallucination", "hamstring", "handbook", "harbinger of death", "hardening", "hardshell", "harley", "harleyrare", "harshcauterize", "hatch", "haunt", "haunting curse", "hawkeye", "headbutt", "heal", "healing potion", "healing tonic", "healing_flask", "healingbook", "healingrain", "healingserenade", "healingtotem", "healthpotion", "heartamulet", "heartbreaker", "heartofthorns", "heat retention", "heatassimilation", "heatlaser", "heatshield", "heatsurge", "heattramsfer", "heatwave", "heavenlyarmaments", "heavenlyblessing", "heavenlyjustice", "heavenlyprotection", "heavy slam", "heavybelt", "heavymetal", "heavypackage", "heavystrike", "heavyweaponry", "held in contempt", "hellblade", "hellfire", "hellflame", "hellmark", "helmet", "helpinghand", "helpme", "hemocraft renewal", "herding", "heresy", "heronscourage", "hexproof", "hexstorm", "hiddenhand", "hiddenweapon", "highchancellor", "hit", "hitandrun", "holy touch", "holy_hatchery", "holyaegis", "holybarrage", "holyblast", "holyblob", "holybook", "holycleave", "holycrusader", "holyfire", "holygrail", "holyhammer", "holylance", "holynova", "holypuddle", "holyripple", "holyrune", "holyslash", "holysmite", "holysplash", "holystorm", "holysymbol", "holywater", "honed instinct", "honorable", "hornedhelmet", "horseshoe", "hot-headed", "houndcard", "houndtrack blade", "hourglassofdeath", "house rules", "hunter_s charm", "hunter_s focus", "hunter_s whip", "huntersmark", "hunter’s command", "hunting glint", "huntingring", "hurryup", "hush purse", "hydrabite", "hydrablood", "hydraegg", "hydrahealerspeed", "hyena fang", "hypnoshell", "hypnotism", "hypotermia", "ice palace", "icebarrier", "icebreaker", "iceclaws", "icecomet", "icefall", "icelance", "iceorb", "iceprison", "iceshot", "icicle", "iciclebarrage", "icy totem", "icyblob", "icyblow", "icypuddle", "icyssplash", "icytornado", "icyveins", "icywand", "ignidohscore", "ignidospeed", "igniscloak", "ignite", "ignite the grass", "imbued shield", "immolate", "immunity spell", "impale", "impalingroot", "impfire", "impstatuette", "indictment", "inevitable doom", "inferno", "inferno-burst", "infestation", "infuriate", "infusecourage", "infused gem", "inkrain", "inkshot", "inky", "inkypro", "innercombustion", "innerfire", "innervate", "insanityresonance", "instability", "insulate armor", "insulating ward", "intercept", "interdimensional snare", "intimidate", "intothevoid", "invigoratingblow", "invisibility", "iron-stance", "ironclad", "ironfortress", "ironkanabo", "ironwand", "itchyburn", "ivorytower", "jade cliffbreaker", "jadeescape", "jadering", "jagged skin", "jaw", "jelly", "jellyfishnormal", "jellyfishsigrun_pet", "jellymorph", "jellypro", "jewelersring", "jinglebell", "jollyroger", "judge_s wig", "judgement bolt", "judication", "justfire gem", "justicarring", "justifire", "keen eye", "kick dust", "killerinstinc", "kindle", "king_s-challenge", "king_s-crown", "kingscrown", "kingspresencered", "kitehield", "knightspride", "krakensushi", "lapisnecklace", "largepouchofweapons", "largeshield", "lash", "last straw", "lastguardian", "lastrequiem", "lastreward", "laststand", "latch on", "lavablob", "lavabomb", "lavaburst", "lavacrystal", "lavaeruption", "lavaorb", "lavapotion", "lavapuddle", "lavasplash", "lavaspray", "layofpaws", "lead the charge", "leafclaw", "leaping-strike-", "leapslam", "leatherarmor", "leatherboots", "leathergloves", "leech", "leech-v2", "lesser wish", "lethalshot", "lethargy", "letthefeastbegin", "liante", "librarian", "lichstouch", "life drain", "life surge", "lifebinder_s ashes", "lifebloom", "lifeessence", "lifetap", "lightbringer", "lightfeet", "lightningbook", "lightningbreath", "lightningrod", "lightningrune", "lightningspear", "lightspider_pet", "lightspider_pet_pro", "livingflame", "livingforest", "loaded deck", "lobotomy", "lockpicks", "lonelyblob", "longbow", "longevitypotion", "lose a tooth", "lostmail", "loveenhancer", "lowselfsteem", "lucid outburst", "lucid shear", "luckypaw", "lullaby bell", "luminescence", "luminousbarrier", "luminousbeam", "lunaring", "lunge", "luring ritual", "machineoil", "madnessring", "magic lily", "magic_rune", "magicdevour", "magicmushroom", "magictome", "magmaprison", "magmasurge", "magusstaff", "maim", "malediction", "maliciouseye", "managem", "manaloop", "manapotion", "manashield", "manasurge", "maneuver", "manipulate", "marble cuirass", "marked shot", "marktheprey", "mask-of-terror", "maskofanger", "maskofjoy", "maskoftolerance", "massdispel", "masshisteria", "massinvisibility", "master reweaver", "master's command", "matey", "mateypro", "matriarchclaw", "matriarchspeed", "mauling swipe", "meat", "meatbag", "meatfeast", "meditate", "meditation beads", "meditative-recovery", "megaphone", "melancholy", "melodicrhythm", "melt armor", "meltedplating", "meltingflame", "mental leash", "mentalscavengers", "mentalscavengersrare", "mentalshake", "mentalshell", "merchantbadge", "merciful", "merciless", "mesmericmirage", "metalblob", "metalpuddle", "metalsplash", "meteor shower", "meteorite", "midnight gloves", "mighty stomp", "mildbroth", "mimic", "mimy", "minbook", "mind fog", "mind numbing", "mind shatter", "mind spike", "mindblast", "mindbolt", "mindgame", "mindhavoc", "mindhavocblue", "mindpiercer", "mindshard", "mindsilence", "mindsoul", "mindstorm", "mindtheft", "mindtrick", "mindtwist", "mindvisions", "minotaurhorn", "minotaurspeed", "miracle mommy", "mirror buckler", "mirror shard lash", "mirrorimages", "mirrorofkalandra", "misery", "missilebarrage", "mistveil", "mixedsalad", "mjolnir", "mnemrunestone", "molebuster", "mom power", "monarch’s hand", "monkey agility", "moonbeam", "mooncatalyst", "moonclaw fragment", "moonfire", "moonguard", "moonhide cloak", "morningstar", "mortalstrike", "mortarandpestle", "mortisportrait", "mosquito", "motherly  instinct", "mountainking", "mozzy", "multishot", "musicsheet", "mysticalice", "mysticstaff", "naturescall", "necromancerrobe", "necronomicon", "necropotence", "necroticburst", "nephridiumacid", "netherblade", "neurotoxin", "neverendingstory", "neverfrost", "newfound power", "nightmare", "nightmare coils", "nightmare echo", "nightmare hide", "nightmare image", "nightmare requiem", "nightmare sweep", "nightmarestorm", "nightterror", "nightveil", "ninjascroll", "nobleshield", "nochefarolillos", "nochemistica", "nocturnal assault", "nomad_s-wrap", "noxiouseruption", "noxiousinjection", "noxiousparasites", "nullifier", "numbing mist", "numbingstrike", "obelisk scroll", "obfuscate", "oblivion", "oblivion pulse", "obscurebarrier", "obsianvil", "obsiboots", "obsidian-imprint", "obsidiandagger", "obsidianflyingmachine", "obsidianflyingmachinepet", "obsidiantower", "obsiring", "obsirod", "octopus_pet", "octopus_petupgraded", "oculy", "odeofwar", "odins_wisdom", "omenofperil", "omnipotenceb", "omniscience", "one lion army", "onslaught", "onyxamulet", "opalring", "opening riff", "openwound", "oppresionholy", "oppresionshadow", "oppressivegrip", "orbofstorms", "orby", "osobossportraitpequeño", "overbearingroar", "overgrowth", "overheat", "overpower", "owl_s eye pendant", "owlblessing", "owlscreech", "oxidant", "oxpecker-charm", "oxy", "oxy-corrupted", "pacifism", "pack instinct", "painful thorns", "painsuppression", "paladingauntlets", "panacea", "pancakes", "panda dumpling", "pandemonium", "pandorasbox", "panicscream", "panopticon gaze", "paralizingvenom", "parasite", "parrot", "parrot_upgraded", "parry", "parting-trick", "past", "payback", "pearlbelt", "pebblethrow", "peck", "penance", "pendulum", "penitencering", "perceptive", "perfectparry", "perniciousclaw", "pestilence", "pet (leech)", "pet (leech) skin1", "pet (vampire bat)", "pet (vampire bat) skin1", "pet (wraith)", "pet (wraith) skin1", "pet oxy corrupted sliced", "pet oxy sliced", "pet trainer", "pet1_boar", "pet1b_boar", "pet2_bird", "pet2b_bird", "petardos", "petcocoon", "phantasmal charge", "phantom", "phantomcannon", "phantomechoes", "phantoms wrath", "phantomslash", "phase pounce", "phase step", "phoenix", "pickpocket", "piercing blink", "piercing gaze", "piercing roar", "piercing sight", "piercing thrust", "piercinghowl", "piercingstrikefire", "piercingstrikeshadow", "piercingstrikesholy", "piggybank", "pillage", "piousring", "pirategrog", "piratehat", "piratejoke", "placeholder", "plaguerat", "plagueshot", "plains-pride", "planarguard", "planarretreat", "planarrifts", "plasmacannon", "platemail", "platinumring", "plumbing", "pointblankblast", "pointyhat", "poison immunity", "poison spray", "poisoncatalyst", "poisondart", "poisoneddagger", "poisoneddaggers", "poisonfields", "poisonflask", "poisonousassault", "poisonousbite", "poisonousbreath", "poisonousshot", "poisonsplash", "poisonsplashitem", "poisonspray", "pommel", "pouchofweapons", "pounce from shadows", "pound", "powdercask", "powercoil", "powerglove", "praisethesun", "prayerofhealing", "prayerofprotection", "precaution", "precisestrike", "precision strike", "predator", "predator_s charge", "predator_s claim", "premature_hatchling", "premiummeat", "prescription", "present", "primal fury", "primalnecklace", "prism eye-gem", "prismatic-wrath", "prismaticfield", "profane", "proficient", "prophetstaff", "protect", "protectfromevil", "protective beat", "provocative bellow", "provoke", "provokeb", "prowl", "prowler_s bite", "proximitymines", "psychic drain", "psychichscream", "psychological-knot", "pufferfish", "pulsingheal", "pulsingvitality", "pulverize", "pulverizing peck", "pummel", "punch", "puncture", "purgethewicked", "purgingflame", "purgingray", "purgingwind", "purifyingresonance", "purpletentacle", "purrification", "pushforward", "putrefaction", "pyroblast", "pyromancerrobe", "qilin's charging horn", "quench thirst", "quick_concoction", "quickshot", "quill", "rabid", "rabidbite", "radiance", "radiant plumage", "radiant smite", "radiantassault", "radiantburst", "radioactivity", "raiderslicer", "rain", "raincoat", "rainofarrows", "rainofthorns", "rally", "rally cry", "rampage", "rangerarmor", "rapid punches", "rapidfire", "rapidmultiplication", "rapture", "ratareyportraitpequeño", "raven_s oath", "raven_s pact", "ravenrage", "ravenstaff", "raven’s mercy", "rayoffrost", "rayofhope", "razor", "razor plumage", "reactivelaser", "reassemble", "recklesscharge", "recollection", "reconstruct", "recurringnightmare", "redcape", "redemption", "redsteelcloack", "redstorm", "reflective lens", "reforgedcore", "regal cold", "reinforcedarmor", "reinforcedsteel", "rejuvenationpotion", "rend", "renew", "repairarmor", "repairkit", "repetitiontraining", "replenishment", "reprisal", "requiem of sanity", "resonantblast", "resonantstrike", "restless spirit charm", "restorative light", "restorative shadow", "resurrection", "retaliator", "revealingflask", "revealingstrike", "revenge", "revenge swing", "reverberantverse", "reverie", "reverie_sgift", "rhino-hide", "rhogorspeed", "ricochet", "rift force", "rift maw", "riftaxe", "riftclaw", "riftpet", "riftpetpro", "riftshard", "riftshield", "rifty", "riftyrare", "ringoffire", "ringofhope", "ringofprotection", "ringsofpower", "riposte", "rise my guardian", "ritual dagger", "roar of the wild", "rob", "rocketboots", "rocky", "rosegarden", "roundshield", "royalcoin", "royalram", "rubyamulet", "rubycuirass", "rudder", "ruinbolt", "ruminant", "rune-catalyst", "runicdice", "runicring", "rupture", "rustbarrage", "rustkingportrait", "rustvolley", "rustyarmor", "rustyboots", "rustyhook", "rustyjaw", "rustyring", "sacred_weaver", "sacredaxe", "sacredblow", "sacredbolt", "sacredceremony", "sacredclaw", "sacredfeather", "sacredfeatherboss", "sacredfist", "sacredground", "sacredguard", "sacredlightning", "sacredrancor", "sacredshot", "sacredtablet", "sactx-0-4096x4096-crunch-items-accesory-jewelry-126ab328", "sad", "safeguard", "sahtipendant", "salt", "salt_water", "samuraiarmor", "sanctification", "sanctuary", "sandstorm", "sandtornado", "sanguine legion", "sanguine rush", "sanguine ward", "sapphireamulet", "sapphirering", "sarcasticsonnet", "sausage", "sausagefactory", "savannah grace", "savannah-claw", "savantrobe", "saveitforlater", "sawblade", "sawtoothknife", "scarabcrystal", "scarabgolden", "scarabshield", "scarabya", "scarabyb", "scarred mane tuft", "scatter curse", "scattershot", "scavangerspider_pet", "scavangerspider_pet_pro", "scavenge", "scholarrobe", "scorching gust", "scorching shadows", "scorchingflame", "scorchingray", "scourgeescape", "scrappy", "scrappy1", "scrappy10", "scrappy11", "scrappy12", "scrappy13", "scrappy14", "scrappy15", "scrappy16", "scrappy17", "scrappy18", "scrappy19", "scrappy2", "scrappy20", "scrappy21", "scrappy22", "scrappy23", "scrappy24", "scrappy25", "scrappy3", "scrappy4", "scrappy5", "scrappy6", "scrappy7", "scrappy8", "scrappy9", "scrappyeyes", "scratch", "screwdriver", "scrollofresurection", "scrollofspeed", "scrolloidefense", "scrollointellect", "scry", "scryerstaff", "seahorse", "searing shot", "searingdagger", "searingnova", "searingtouch", "seashell", "seashellamulet", "seashellring", "secondwind", "seductive-gaze", "seed of madness", "selfsacrifice", "selfsuction", "sentryalarm", "serenityring", "serratedweapons", "settarget", "setup", "setupb", "severartery", "severeburn", "sextant", "shacklesofwar", "shadow aegis", "shadow blade", "shadow pounce", "shadow shear", "shadow talons", "shadow toll", "shadowawakening", "shadowbarrage", "shadowbinding", "shadowbolt", "shadowbook", "shadowbound", "shadowcleave", "shadowcloack", "shadowimbuement", "shadowlance", "shadowmend", "shadownova", "shadoworb", "shadowpng", "shadowrune", "shadowslash", "shadowstep", "shadowveil cowl", "shakeitoff", "shamanism", "shardcannon", "shardcicle", "shardscard", "shared suffering", "sharingiscaring", "sharpened sai", "sharpeningknife", "sharpenup", "sharper_s deck", "sharpscimitar", "sharpy", "shateringfists", "shatter", "shatter shot", "shear", "shield maxing", "shieldbash", "shieldbreaker", "shieldcharge", "shieldgenerator", "shieldjammer", "shieldofthorns", "shieldofwarding", "shieldslam", "shieldsmelter", "shieldthrow", "shieldwall", "shieldwallb", "shifting resonance", "shiftingscroll", "shiningforce", "shiv", "shock", "shocknova", "shortsword", "shoulderplate", "shrapnelshot", "sicklestrike", "sidearm", "siege tusk", "siegebreaker", "silencing decree", "silentbacklash", "silver lining", "silverchalice", "silverring", "simplehat", "singingsword", "sinister beam", "siphonlife", "skewering", "skill cards", "skillful", "skullring", "skullsplitter", "skyhunter2", "slash", "slice", "sliceandice", "slime", "slimy", "slingshot", "slippers", "smack down", "small weapon cards", "smallcannon", "smallchest", "smallpouchofweapons", "smellblood", "smite", "smoke and mirrors", "smoke step charm", "smokebomb", "snatchingclaw", "sneakpeek", "sneakystrike", "snipershot", "snowfall", "soap", "solarflare", "solring", "songofcelerity", "songofquickness", "soul creep", "soul reaver", "soul shroud", "soulamulet", "souldrain", "soulharvest", "soullanterrn", "soulseer’s curse", "sovereign rebutal", "sparkoflife", "spear", "spectral shield", "spectral swarm", "spectralbarrage", "spectralcold", "spectralmissiles", "spectralscales", "spell cards", "spellecho", "spicydish", "spider", "spider_hatching", "spiderling", "spiderqueeneye", "spiked armor", "spikedball", "spikedbracers", "spikedshield", "spikedshoulderpads", "spiky gauntlets", "spire rapier", "spirit ember censer", "spirit-deflection", "spiritual cleansing", "spiritualvampirism", "spiritworld", "spoiledmeat", "spreadcorruption", "sprint", "sprout", "spyglass", "squall", "squidtoken", "staff of echoes", "staff-sweep", "stainlesscuirass", "stalking", "stalking gait", "stampede", "stampede-ring", "standardbearer", "standing verdict", "starfall", "staringcontest", "starlit edge", "starrynight", "static field", "static field mfe", "staticcharge", "statustransfer", "steadfastboots", "steadfastshield", "steamroller", "steelfishingarod", "steelforge", "steelskin", "stifle", "stimulantpills", "stimulatingsting", "stingerlaucnher", "stockade", "stomp", "stoneamulet", "stoneconstruct", "stoneconstruct gem", "stonefist", "stonemaul", "stoneskin", "stonewall", "storm", "storm shield", "storm-wrought plating", "storm_channeler", "stormcallerfeather", "stormfury", "storminabottle", "stormjavelin", "stormtiara", "stormtrident", "stormward", "stormy", "stormyfeather", "stormyfeatherboss", "strawhat", "strengthen armor", "stressfulfumes", "strike on strike", "strongmagnet", "strongmojo", "stungrenade", "sturdy stance", "submerge", "subterfuge", "subzero", "success", "suction", "sugarrush", "summonimp", "sun-bound circlet", "sunbeam", "sunder wing", "sunderarmor", "sunforged greatsword", "superconductor", "superhuman punch", "superhuman strength", "supernova", "suppressionhelmet", "surprisebox", "surprisegiftbox", "sweeping slash", "sweepingstrikes", "sweetmelody", "swellup", "swing", "sylviepetpro", "sylviepetregular", "table_s closed", "tabularasa", "tacticalnuke", "tacticalthinking", "tai's staff", "taintedfishingrod", "takecover", "takingaim", "tantrum", "tantrumitem", "target focus", "target vitals", "targeted hunger", "targetshooting", "taste of blood", "tattereddoll", "tax ledger", "tediouspoem", "tempest", "templeamulet", "templelurkers", "templelurkersrare", "temporalchains", "temptation", "terrifying roar", "terrorize", "terrorizinghowl", "teslacoil", "tesseract", "the riddling mask", "the unwritten scroll", "thechosenone", "thedefiler", "theencyclopedia", "thegrinch", "thehunt", "thejuggernaut", "theone", "thepolluter", "theporcupine", "thermalamulet", "thermalring", "thewall", "thick hide", "thick-skull", "thorimsrod", "thorneater", "thornproliferation", "thornyring", "thors_might", "thought-pipe", "thousand-strikes", "thousandneedles", "threadbare reality", "threaten", "three stances sash", "throwbolas", "throwspear", "throwwrench", "thrustwhorty", "thunderbolt", "thunderclap", "thunderslash", "thunderstorm", "tikimask", "timeanomaly", "timepiece", "tinker", "titanfall", "titangauntlets", "tomahawk", "tomato", "tombstonepet", "tome_apprentice", "tome_arsenal", "tome_balance", "tome_basthet", "tome_battlefield", "tome_caravan", "tome_croco", "tome_elvenarmory", "tome_elvenemporium", "tome_elvenforest", "tome_feline", "tome_forge", "tome_frozenhouse", "tome_grave", "tome_harpies", "tome_heron", "tome_lavarub", "tome_mansion", "tome_puerto", "tome_reliquary", "tome_restaqua", "tome_rings", "tome_sdomes", "tome_serpent", "tome_sfortres", "tome_shop4", "tome_shopaqua", "tome_shopsen", "tome_skraken", "tome_smedic", "tome_smith", "tome_srestautant", "tome_sshell", "tome_streasure", "tome_sunkenaltar", "tome_sunkenboss", "tome_sunkenmine", "tome_sunkenpit", "tome_sunkentulah", "tome_svillage", "tome_throne", "tome_treasure", "tome_tsnemo", "tome_upriforgee", "tome_upriforgel", "tome_upriforgeu", "tome_velkashop", "tome_voodoo", "tomeofintellect", "toolbox", "topazring", "torch", "torching", "tormentofthorns", "totaleclipse", "totem of flames", "touristmap", "toxic ambush", "toxic nocturne", "toxic suffocation", "toxicblob", "toxicpuddle", "toxicrain", "toxicretaliation", "toxicsplash", "toxicstrike", "trace", "tradingicons_56", "trample", "tranquility", "transcend", "transcendence", "transcribe", "transfer pain", "transfusion", "transmision", "treasure avalanche", "treat", "trebuchet", "tresdragones", "tribal-drum", "tribal-shield", "trick", "trickortreat", "trickortreat2", "trunk whip", "trunkya", "tsavorite ring", "tulahspeed", "tuneup", "turban", "turboboots", "turtle shell", "tuskbarrage", "tuskcharge", "twilight moon staff", "twilightslauger", "twilightswamp", "twin fangs", "twin fury", "twin impact", "twin strike", "twinblades", "twinscrolls", "twistedmindfulness", "twitching frenzy", "typhoon", "tyrant_s eye", "tyrantnecklace", "ultraregeneration", "umbral descent", "umbral pulse", "umbral veil", "undeathichor", "undying embrace", "undyingwill", "unforgivingnature", "ungodlystrengh", "unholyhammer", "unholysmite", "unholysotrm", "unleashed", "unstablepower", "unstoppable charge", "unthrustwhorty", "unwaveringfaith", "up_robo_balanced", "up_robo_blowtorch", "up_robo_cannon", "up_robo_charged", "up_robo_cooling", "up_robo_disc", "up_robo_engraved", "up_robo_heavy", "up_robo_lightweight", "up_robo_spiked", "uproot", "upwind", "useless item", "uselessletter", "vaccine", "valiantdefender", "vampire-bat", "vampire-bat-v2", "vampiric-frenzy", "vampirictouch", "vampirictutor", "vampirism", "vanish", "vanishinglight", "vault of riches", "veiled bonds", "veilofshadows", "veloguard", "vengance", "vengeful screech", "venomamulet", "venomfang", "venomflask", "venomous bite", "veteranarmor", "vexingcrescendo", "viciousbite", "vigilance", "vigor", "vigorous", "vigorousfury", "vilegas", "vilegash", "vilelance", "vilering", "vindictive precision", "violentburst", "violet flask", "viper strike", "viperring", "viperstrike", "virulentreaction", "virulentring", "viscousshield", "visionring", "vitality totem", "vitalitydrain", "vitalize", "vitalizingserenade", "vodoodoll", "void gaze", "void-repulse", "voidcrush", "voidmemory", "volatilecore", "volcanicaxe", "volley", "vow of embers", "vow of madness", "vow of ruin", "warbanner", "wardrum", "warhammer", "warpaint", "warriorcode", "warseal", "waterblob", "waterhole-flask", "watering", "waterjet", "waterpuddle", "waterskin", "watersplash", "waterspray", "watervase", "wayfarer's-sack", "weakeningaze", "weaponcache", "weave unraveling", "web", "webweaver", "wellfed", "whack", "whirlwind", "whisperinglies", "whiteflame", "whoolyhat", "wickedcraftsman", "wildcharge", "wildclaw", "wildhunt", "wildroar", "winds of removal", "windsofamnesia", "wingblade", "wingedhelm", "wingedwand", "wings_of_heaven", "winteriscoming", "winterorb", "wintersnighttale", "wishy", "witch_s curse", "wither", "withering", "wolf", "wolfastral", "wolfguard", "wolfhound", "wolfskincloack", "wolfslayer", "wolfycard", "wolfyrarecard", "wollyshell", "woodencrosier", "worldinflames", "wraith", "wraith-v2", "wraithconvertation", "wraithencourage", "wraithtransfer", "wreckingball", "wrench", "xulrunestone", "yangritual", "yggdrasilroot", "yinritual", "yinyangbadge", "yinyangbolt", "ylmerbranch", "yoggercleaver", "yoggerspeed", "yoggersteal", "zap"];

const defaultCustomSprites = ["ss_arcaneritual", "ss_astralprojection", "ss_awakening", "ss_beckoningdeath", "ss_bladeofnature", "ss_blight", "ss_bloodmoney", "ss_bloodthirsty", "ss_bombearrings", "ss_book1", "ss_book2", "ss_book3", "ss_calloftheobelisk", "ss_cataclysm", "ss_celestialbeing", "ss_charge_rattery", "ss_crackofthunder", "ss_darkblade", "ss_darkmatter", "ss_darknlight", "ss_despairingdepths", "ss_devour", "ss_divinepresence", "ss_duplikate", "ss_eclipse", "ss_fireicelightning", "ss_flowerblade", "ss_flushwithfrogs", "ss_flyfree", "ss_frogchoir", "ss_frogfam", "ss_frostblade", "ss_furiousflames", "ss_gearup", "ss_glassring", "ss_goldenapple", "ss_goldrubyring", "ss_handoffate", "ss_hands_darkness", "ss_hedgewitch_breakthrough", "ss_hedgewitch_concordance", "ss_hedgewitch_control", "ss_hedgewitch_crossover", "ss_hedgewitch_defensive", "ss_hedgewitch_delight", "ss_hedgewitch_family", "ss_hedgewitch_hoard", "ss_hedgewitch_incandescent", "ss_hedgewitch_innerfury", "ss_hedgewitch_invocation", "ss_hedgewitch_magictouch", "ss_hedgewitch_portal1", "ss_hedgewitch_portal2", "ss_hedgewitch_portal3", "ss_hedgewitch_portal4", "ss_hedgewitch_powerglow", "ss_hedgewitch_sacrifice", "ss_hedgewitch_spiritswithin", "ss_hedgewitch_spiritswithout", "ss_hedgewitch_terror", "ss_hedgewitch_uncontrolled", "ss_hellfire_earrings", "ss_horde", "ss_imbuedelectricity", "ss_koalesce", "ss_luckydice", "ss_luckydice2", "ss_mindhammer", "ss_murderousintent", "ss_naturalbeauty", "ss_naturebloom", "ss_naturesblessing", "ss_naturesfury", "ss_newdawn", "ss_purpleblade", "ss_ratarmy", "ss_ratarmy2", "ss_righteousrod", "ss_ringofstone", "ss_risingdarkness", "ss_rune1", "ss_rune2", "ss_runicshackles", "ss_sanguinescroll", "ss_scroll1", "ss_scroll2", "ss_selfenchant", "ss_serpent", "ss_silverrubyring", "ss_songofthesea", "ss_spicypasta", "ss_starbody", "ss_stormblade", "ss_sunrise", "ss_sunspot", "ss_swashbucklunge", "ss_swordofflowers", "ss_thousandyardstare", "ss_triumph", "ss_unadultpern", "ss_virtuousjustice", "ss_voidstone", "ss_wand1", "ss_wand2", "ss_wand3", "ss_wand4", "ss_weatherblade", "ss_whiteflag", "ss_whiteflag2"];
