window.ATO_EFFECTS = (() => {
    const data = window.ATO_GAME_DATA;
    const labels = {};
    const names = {};
    const words = key => key.replaceAll('_', ' ').replace(/([a-z])([A-Z0-9])/g, '$1 $2');
    for (const line of `
Advanced card effects|高级卡牌效果|Erweiterte Karteneffekte
Search effects or field names|搜索效果或字段名|Effekte oder Felder suchen
Individual effects override basic fields. Matching healing amounts and linked formulas stay in sync.|逐段效果优先。唯一对应的治疗量和已绑定的公式会与基础栏同步。|Einzeleffekte haben Vorrang. Eindeutige Heilwerte und verknüpfte Formeln werden synchronisiert.
Use individual effects|启用逐段效果|Einzeleffekte verwenden
Add entry|添加一项|Eintrag hinzufügen
Remove entry|删除此项|Eintrag entfernen
Move up|上移|Nach oben
Requires an item or enchantment|请先选择物品或附魔卡|Benötigt Gegenstand oder Verzauberung
allseeing|全视|Allsehend|All-Seeing
grantedwish|愿望成真|Erfüllter Wunsch|Granted Wish
scrambled|混乱|Durcheinander|Scrambled
thehouse|庄家|Das Haus|The House
charm|魅惑|Verzaubern|Charm
DiscardedCardsEnergyCost|弃牌能量消耗总和|Energiekosten abgeworfener Karten
StanzaLevel|诗节等级|Strophenstufe
DamageType|伤害类型|Schadensart
AuraCurseFrontEnemy|前排敌人状态层数|Stapel des vordersten Gegners
DamageDealt|已造成伤害|Verursachter Schaden
AuraCurseAllEnemies|全体敌人状态总层数|Stapel aller Gegner
AuraCurseYoursAddedToBase|基础值加自身状态层数|Basis plus eigene Stapel
TotalCurseCharges|诅咒总层数|Fluchstapel insgesamt
MissingHealthTarget|目标已损生命值|Fehlende LP des Ziels
MostMark|标记最多|Meiste Markierungen
MostBurn|燃烧最多|Meistes Brennen
MostSpark|火花最多|Meiste Funken
HighestBlock|格挡最高|Höchster Block
LowestBlock|格挡最低|Niedrigster Block
FrontEnemy|前排敌人|Vorderster Gegner
FrontHero|前排英雄|Vorderster Held
LowestBlockEnemy|格挡最低的敌人|Gegner mit wenigstem Block
AllCharacters|所有角色|Alle Charaktere
RandomAlly|随机友方|Zufälliger Verbündeter
LowestHPHero|生命最低的英雄|Held mit wenigsten LP
HighestCurseEnemy|诅咒种类最多的敌人|Gegner mit meisten Flüchen
HighestCurseStackedEnemy|诅咒层数最多的敌人|Gegner mit meisten Fluchstapeln
FastestHero|速度最快的英雄|Schnellster Held
FastestEnemy|速度最快的敌人|Schnellster Gegner
AllyDeath|友方死亡时|Beim Tod eines Verbündeten
OnKill|击杀时|Bei einem Kill
DealSlashing|造成斩击伤害时|Bei Hiebschaden
DealPiercing|造成穿刺伤害时|Bei Stichschaden
HeroCardPlayed|英雄打出卡牌时|Wenn ein Held eine Karte spielt
DrawCard|抽牌时|Beim Kartenziehen
CastCard|打出卡牌时|Beim Ausspielen
CharacterAssign|分配角色时|Bei Charakterzuweisung
PreBeginCombat|战斗开始前|Vor Kampfbeginn
BeginTurnCardsDealt|回合开始发牌后|Nach dem Austeilen
BeginTurnAboutToDealCards|回合开始发牌前|Vor dem Austeilen
DestroyItem|物品销毁时|Bei Zerstörung
CorruptionCombatStart|腐化战斗开始|Verderbnis bei Kampfbeginn
CorruptionBeginRound|腐化轮次开始|Verderbnis bei Rundenbeginn
DamagedSecondary|次级受伤事件|Sekundärer Schaden
FinishFinishCast|出牌结算结束后|Nach der Kartenauflösung
PreFinishCast|出牌结算结束前|Vor der Kartenauflösung
Resurrect|复活时|Bei Wiederbelebung
ItemActivation|物品触发时|Bei Gegenstandsaktivierung
TraitActivation|特性触发时|Bei Eigenschaftsaktivierung
FinishFinishCastCorruption|腐化出牌结算后|Nach Verderbniskarte
DamagedDueToACConsumption|消耗状态受到伤害时|Schaden durch Statusverbrauch
AuraCurseRemoved|光环或诅咒移除时|Bei Statusentfernung
EnemyBeginTurnDelay|敌方回合开始后|Nach gegnerischem Zugbeginn
ResetDeck|重置牌库时|Beim Zurücksetzen des Decks
PetActivatedByCard|卡牌触发宠物时|Haustier durch Karte aktiviert
CardMoved|移动卡牌时|Bei Kartenbewegung
DarkExploded|黑暗爆发时|Bei Dunkelheitsexplosion
CurseRemoved|移除诅咒时|Bei Fluchentfernung
ResurgeCastFinish|复苏施放完成时|Nach Wiederaufleben
CombatCorruptionCombatStart|战斗腐化开始时|Bei Kampfverderbnis
CombatFinishFinishCastCorruption|战斗腐化出牌结束时|Nach Kampfverderbnis
Petrare|稀有宠物|Seltenes Haustier
Magic_Attack|魔法攻击|Magischer Angriff
Power|力量|Kraft
Winds of Amnesia|遗忘之风|Wind des Vergessens
NextCardEffects|下一张牌与击杀|Nächste Karte und Kill
NextCardEnergyCostReduce|下一张牌减费|Kostenreduktion der nächsten Karte
NextAttackRepeat|下次攻击额外重复次数|Zusätzliche Wiederholungen des nächsten Angriffs
NextAttackBonusDamage|下次攻击额外伤害|Bonusschaden des nächsten Angriffs
NextAttackCurse|下次攻击施加诅咒|Fluch beim nächsten Angriff
NextAttackCurseCharges|下次攻击诅咒层数|Fluchstapel beim nächsten Angriff
EnergyRefundOnKill|击杀返还能量|Energierückgabe bei Kill
GrantStanza|获得诗节等级|Strophenstufe erhalten
EnchantCaster|附魔施法者|Anwender verzaubern
NativeEffects|逐段效果|Einzeleffekte
DamageOriginal|逐段伤害|Schadensinstanzen
HealEffects|逐段治疗|Heilungsinstanzen
EnergyRecharges|逐段充能|Energieeffekte
SpecialValue|独立公式|Eigene Formel
ValueType|X 来源|X-Quelle
Modifier|倍率数值|Modifikator
IsGlobal|全局 X|Globales X
Operation|运算|Operation
REPLACE|替换|Ersetzen|Replace
ADD|相加|Addieren|Add to base
MULTIPLY|相乘|Multiplizieren|Multiply
AuraCurseName|来源状态|Quellstatus
Condition|生效条件|Bedingung
RequireStanza|要求诗节等级|Strophenstufe benötigt
RequireStanzaLead|要求首席诗节等级|Leitstrophe benötigt
RequiredTargetAuraCurse|目标状态|Zielstatus
RequiredTargetAuraCurse2|目标第二状态|Zweiter Zielstatus
RequiredTargetAuraCurseAbsent|要求没有该状态|Status muss fehlen
RequiredTargetHpBelowPercent|目标生命低于 (%)|Ziel-LP unter (%)
IgnoreBlockRequireStanza|无视格挡所需诗节|Block ignorieren ab Strophe
IgnoreBlockRequireStanzaLead|无视格挡所需首席诗节|Block ignorieren ab Leitstrophe
IgnoreBlockRequireTargetAuraCurse|无视格挡所需目标状态|Zielstatus für Blockumgehung
IgnoreBlockTargetHpBelowPercent|无视格挡的目标生命上限 (%)|Block ignorieren unter LP (%)
SplitAcrossTeam|均分给全队|Auf das Team verteilen
UseRandomAura|随机选取光环|Zufällige Aura
ApplyMode|施加方式|Anwendungsart
ConvertAllDebuffsIntoSelectedCurse|将所有诅咒转为此诅咒|Alle Flüche umwandeln
SelfTeam|己方全体|Eigenes Team
SelfTeamLeastHP|己方生命最低者|Verbündeter mit wenigsten LP
Sides|目标两侧|Seitliche Ziele
SideLeft|目标左侧|Links vom Ziel
SideRight|目标右侧|Rechts vom Ziel
AllOthers|其余所有角色|Alle anderen
AllEnemies|全体敌人|Alle Gegner
HighestHPEnemy|生命最高的敌人|Gegner mit meisten LP
Unblocked|未被格挡|Nicht geblockt
CursesDispelled|已驱散诅咒|Flüche entfernt
PerDamageDonePercent|按造成伤害的百分比|Anteil des verursachten Schadens
TeamEffects|净化、偷取与团队效果|Reinigung, Diebstahl und Team
PercentPurges|移除目标指定状态 (%)|Zielstatus entfernen (%)
TeamReduceCurses|减少全队指定诅咒|Teamflüche reduzieren
TeamHealCursesCount|全队驱散数量|Anzahl Teamreinigungen
TeamHealAuraCurses|团队移除指定状态|Teamstatus entfernen
TeamHealAuraCursesTarget|团队驱散对象|Teamziel
TeamHealAuraCursesRequireStanza|团队驱散所需诗节|Strophe für Teamreinigung
TeamHealAuraCursesRequireStanzaLead|团队驱散所需首席诗节|Leitstrophe für Teamreinigung
TransferCursesRequireStanza|转移所需诗节|Strophe für Übertragung
TransferCursesRequireStanzaLead|转移所需首席诗节|Leitstrophe für Übertragung
AuraCurseStealDatas|偷取指定光环|Bestimmte Aura stehlen
StealAurasIgnoreSelf|偷取光环时忽略自身|Selbst beim Stehlen ignorieren
CopyAurasAmount|复制光环数|Anzahl kopierter Auren
ChargesType|层数单位|Stapeleinheit
ChargesAmount|层数或百分比|Stapel oder Prozent
Amount|固定值|Menge
Percent|百分比|Prozent
HeroSideLabel|按英雄视角显示目标|Ziel aus Heldensicht
SpecialCardEnum|特殊卡牌机制|Spezialmechanik
CardPools|卡池与复制|Kartenauswahl und Kopie
Companions|宠物与额外召唤|Haustiere und Beschwörung
EchoParody|回响与模仿|Echo und Nachahmung
ItemTriggers|物品／附魔 · 触发与目标|Gegenstände · Auslöser und Ziele
ItemDamage|物品／附魔 · 伤害与防御|Gegenstände · Schaden und Schutz
ItemStatuses|物品／附魔 · 状态与治疗|Gegenstände · Status und Heilung
ItemOther|物品／附魔 · 资源与其他|Gegenstände · Ressourcen und Sonstiges
ActivationSelf|自身触发事件|Eigener Auslöser
TimesPerCombatSelf|自身每场触发上限|Eigenes Limit pro Kampf
TimesPerTurnSelf|自身每回合触发上限|Eigenes Limit pro Zug
SecondaryItemTarget|第二目标|Zweitziel
SecondaryKeepsUses|第二触发保留次数|Zweite Aktivierung ohne Verbrauch
ConvertFromAuraCurse|转换前状态|Ausgangsstatus
ConvertToAuraCurse|转换后状态|Zielstatus der Umwandlung
ConvertMultiplier|转换倍率|Umwandlungsfaktor
ConvertTarget|转换目标|Umwandlungsziel
AuraCurseSpreadToSidesOnKill|击杀时向两侧扩散状态|Status bei Kill auf Nachbarn verteilen
ActivationManual|手动触发|Manuelle Aktivierung
ActivateOnReceive|获得时触发|Bei Erhalt auslösen
PreventApplyForHeroTarget|不施加给英雄|Nicht auf Helden anwenden
TimesPerTurnAfterEffect|效果后计算回合次数|Zuglimit nach Effekt zählen
DontTargetBoss|排除首领|Bosse ausschließen
OverrideTargetText|替换目标说明|Zieltext ersetzen
PetActivation|激活宠物|Haustier aktivieren
CardPetActivation|打出卡牌时激活宠物|Begleiter beim Ausspielen aktivieren|Activate pet on card play
ItemPetActivation|物品／附魔触发时激活宠物|Begleiter beim Auslösen des Gegenstands aktivieren|Activate pet on item or enchantment trigger
ExtraSelfPetActivation|额外激活自身宠物一次|Eigenen Begleiter einmal zusätzlich aktivieren|Activate your own pet one extra time
Independent of normal activation. Self plus this option activates your pet twice. Requires compatible Obeliskial Content.|独立于常规激活。与「自身」同时启用时，每次触发共激活自身宠物两次。需要支持此选项的 Obeliskial Content。|Unabhängig von der normalen Aktivierung. Zusammen mit „Selbst“ wird der eigene Begleiter zweimal aktiviert. Erfordert kompatibles Obeliskial Content.
CurrentTarget|当前目标|Aktuelles Ziel
For your own pet or the whole team, use Item triggers.|激活自身或全队宠物，请在「物品／附魔 · 触发与目标」中设置。|Eigene Begleiter oder das ganze Team unter Gegenstandsauslösern einstellen.
Activates each selected pet once per trigger. Card count does not change this.|每次触发时，选中的宠物各激活一次。生成卡牌的数量不影响激活次数。|Pro Auslösung wird jeder ausgewählte Begleiter einmal aktiviert, unabhängig von der Kartenanzahl.
PetBonusDamageTypeEnchant|附魔宠物伤害类型|Schadensart für Haustier
PetBonusDamageAmountEnchant|附魔宠物伤害加成|Bonusschaden für Haustier
ConvertReceivedDebuffsIntoDamage|受到的诅咒转为伤害|Erhaltene Flüche in Schaden umwandeln
ConvertReceivedDebuffsIntoCurse|受到的诅咒转为其他诅咒|Erhaltene Flüche umwandeln
CombatCorruption|战斗腐化|Kampfverderbnis
RequireCostReduceTargetToActivate|需要可减费的牌才能触发|Kostensenkungsziel erforderlich
HealQuantitySpecialValue|治疗量公式|Heilformel
HealPercentQuantitySelfBase|自身百分比治疗基准|Basis der Selbstheilung
HealSelfPerDamageDonePercent|伤害转自身治疗 (%)|Schaden als Selbstheilung (%)
HealSelfTeamPerDamageDonePercent|按伤害治疗全队|Team durch Schaden heilen
HealBasedOnAuraCurse|按状态治疗|Heilung nach Status
AuracurseBonus3|第三状态加成|Dritter Statusbonus
AuracurseBonusValue3|第三状态加成层数|Stapel des dritten Bonus
ReflectDamagePercent|伤害反射 (%)|Schaden reflektieren (%)
ReflectTimesPerCombat|每场反射次数|Reflexionen pro Kampf
PayGold|支付金币|Gold bezahlen
GoldOnActivation|触发获得金币|Gold bei Aktivierung
BonusDamagePerTargetCurseType|目标每种诅咒的伤害加成|Schaden pro Fluchart
BonusDamageMaxCurseTypes|加成的诅咒种类上限|Maximale Flucharten
FreeFirstCardsPerCombat|每场前几张牌免费|Kostenlose erste Karten pro Kampf
GoldPerMonsterKilled|每击杀怪物获得金币|Gold pro besiegtem Gegner
AuracurseGainExtra|额外状态|Zusatzstatus
AuracurseGainExtraValue|额外状态层数|Zusatzstapel
ItemTargetExtra|额外目标|Zusatzziel
IncreaseAurasSelf|自身光环增幅|Eigene Auren verstärken
ChooseOneACToGain|选择一个状态获得|Status auswählen
AcHealFromTarget|移除目标的状态|Status vom Ziel entfernen
StealAuras|偷取光环|Auren stehlen
ChanceToPurge|净化概率|Läuterungschance
ChanceToPurgeNum|净化数量|Anzahl Läuterungen
ChanceToDispelSelf|自身驱散概率|Eigene Reinigungschance
ChanceToDispelNumSelf|自身驱散数量|Anzahl eigener Reinigungen
ShiftElementalResistance|切换元素抗性|Elementarresistenz wechseln
AddVanishToDeck|将消耗牌加入牌库|Verbannte Karten ins Deck
Resurge|复苏|Wiederaufleben
ResurgeChoose|选择复苏|Wiederaufleben wählen
EchoAdaptationValues|回响适应值|Echoanpassung
ResistanceFromPlayerDamagePercentBonuses|按玩家伤害获得抗性 (%)|Resistenz nach Spielerschaden (%)
CursesPurgeFromPlayerCastsPercent|按玩家出牌移除诅咒 (%)|Fluchentfernung nach Karten (%)
IgnoreBlock|无视格挡|Block ignorieren
DamageToAttacker|伤害攻击者|Angreifer verletzen
RepeatDamagePercent|重复伤害 (%)|Schaden wiederholen (%)
ReduceDamagePercent|减伤 (%)|Schadensreduktion (%)
RedirectNextDamage|转移下次伤害|Nächsten Schaden umlenken
ConditionNoDamageThisTurn|本回合未受伤|In diesem Zug unverletzt
RequireStealth|要求潜行|Verstohlenheit erforderlich
DamageFromOwnAura|自身伤害来源状态|Eigene Schadensquelle
DamageFromOwnAuraType|状态伤害类型|Statusschadensart
DamageFromOwnAuraBonus|状态伤害加成|Statusbonusschaden
DamageFromOwnAuraMultiplier|自身状态伤害倍率|Eigener Statusfaktor
DelayedEffectTurns|延迟触发回合数|Verzögerung in Zügen
AuracurseGainToAttacker|状态施加给攻击者|Status auf Angreifer
UseRandomChoice|随机选择效果|Zufälliger Effekt
RandomChoiceOptions|随机候选效果|Zufallsoptionen
AllCursesChargesBonus|全部诅咒层数加成|Zusatzstapel aller Flüche
CurseDamageBonus|诅咒伤害加成|Fluchbonusschaden
CurseChargesPercentBonus|诅咒层数加成 (%)|Fluchstapelbonus (%)
DamageFromTargetCurseChargesMultiplier|目标诅咒总层数伤害倍率|Schadensfaktor pro Fluchstapel
DamageFromTargetAuraCurse|目标伤害来源状态|Schadensquelle am Ziel
DamageFromTargetAuraCurseMultiplier|目标状态伤害倍率|Statusfaktor am Ziel
TargetRequiresAuraCurse|要求目标具有状态|Erforderlicher Zielstatus
StealAurasFromTarget|从目标偷取光环|Auren vom Ziel stehlen
Weight|权重|Gewichtung
ApplyToSelf|施加给自身|Auf sich selbst anwenden
Value|数值|Wert
Use|启用|Verwenden
Multiplier|倍率|Faktor
AuraCurse|光环或诅咒|Aura oder Fluch
MaxHp|生命上限|Maximale LP
CurrentHp|当前生命|Aktuelle LP
AllTeam|全队|Ganzes Team
HEROES|英雄队伍|Heldenteam
NPC|怪物队伍|Gegnerteam
ANY|任意队伍|Beliebiges Team
SELF|自己|Selbst
TARGET|卡牌目标|Kartenziel
Team|队伍|Team
DamageTarget|伤害目标|Schadensziel
HealType|治疗类型|Heilungsart
HealTarget|治疗目标|Heilungsziel
EnergyRecharge|充能|Energieaufladung
EnergyRechargeSpecialValue|充能公式|Energieformel
TargetTeam|目标队伍|Zielteam
SingleSided|单侧目标|Einseitiges Ziel
IgnoreStealth|无视潜行|Verstohlenheit ignorieren
CombatBased|战斗限定|Kampfgebunden
TraitEarned|特性获得|Durch Eigenschaft erhalten
PreDescriptionId|前置说明 ID|Vortext-ID
PostDescriptionId|后置说明 ID|Nachtext-ID
PreDescriptionArgs|前置参数|Vortextparameter
DescriptionArgs|说明参数|Textparameter
PostDescriptionArgs|后置参数|Nachtextparameter
UseDescriptionFromCard|使用卡牌原说明|Kartentext verwenden
SoundHitReworkDelay|命中音效延迟|Tonverzögerung bei Treffer
AddCardFromVanishPile|从消耗堆加牌|Aus verbannten Karten hinzufügen
AddCardOnlyCheckAuxTypes|只检查副类型|Nur Nebentypen prüfen
SkipCardTypes|排除卡牌类型|Kartentypen ausschließen
AddCardTypeBasedOnHeroClass|按职业选择牌型|Kartentyp nach Klasse
AddCardListBasedOnHeroClass|按职业选择卡池|Kartenliste nach Klasse
CardsList|卡牌 ID 列表|Karten-IDs
CardTypes|卡牌类型|Kartentypen
HeroClass|英雄职业|Heldenklasse
AddCardForModify|选择待修改的卡|Karte zur Änderung
CurrentCardIdProvider|当前卡牌|Aktuelle Karte
TargetRandomCardIdProvider|目标的随机卡牌|Zufällige Karte des Ziels
CopyConfig|复制设置|Kopiereinstellungen
CopyNameFromOriginal|复制名称|Namen kopieren
CopyImageFromOriginal|复制卡图|Bild kopieren
CopyCardUpgradedFromOriginal|复制升级等级|Aufwertung kopieren
CopyCardTypeFromOriginal|复制类型|Typ kopieren
EchoCard|回响卡|Echokarte
EchoCardResult|回响结果|Echoergebnis
EchoCardResurge|回响复苏|Echo-Wiederaufleben
ParodyActivation|触发模仿|Nachahmung aktivieren
ParodyCopyAuraCurse|模仿状态|Status nachahmen
ParodyPurgeDispelAuraCurseSelf|模仿时清除自身状态|Eigene Zustände bei Nachahmung entfernen
ParodyCopyingTargetCardsAmount|模仿目标卡牌数量|Kopierte Zielkarten
ParodySkipModel|跳过模仿模型|Modell überspringen
ParodyCopyAurasOnly|仅复制光环|Nur Auren kopieren
PetBonusDamageType|宠物加伤类型|Haustierschadensart
PetBonusDamageAmount|宠物加伤数值|Haustierbonusschaden
PetTemporal|临时宠物|Temporäres Haustier
PetTemporalAttack|临时宠物攻击|Temporärer Angriff
PetTemporalCast|临时宠物施法|Temporärer Zauber
PetTemporalMoveToCenter|临时宠物移至中央|In die Mitte bewegen
PetTemporalMoveToBack|临时宠物移至后排|Nach hinten bewegen
PetTemporalFadeOutDelay|临时宠物淡出延迟|Ausblendverzögerung
Metamorph|变形|Verwandlung
Evolve|进化|Entwicklung
ExtraSummons|额外召唤|Weitere Beschwörungen
SummonUnit|召唤单位 ID|Einheiten-ID
SummonUnitNum|召唤数量|Anzahl der Einheiten
SummonAuras|召唤光环|Beschwörungsaura
Stanza|诗节|Strophe
Lead|首席|Leitung
Absent|没有|Ohne
Below|低于|Unter
Charges|层数|Stapel
Formula|公式|Formel
Damaged|受伤时|Bei Schaden
AllHero|全体英雄|Alle Helden
DarkSpike|黑暗尖刺|Dunkler Stachel
PurifyingResonance|净化共鸣|Reinigende Resonanz
DrawFormula|抽牌公式|Ziehformel
SelfHealthLossFormula|生命损失公式|Formel für LP-Verlust
CardSpecialValue|卡牌全局公式|Globale Kartenformel
RelatedCards|关联卡牌 ID|Verknüpfte Karten-IDs
SoundDragRework|拖动卡牌音效|Ziehgeräusch
SoundReleaseRework|打出卡牌音效|Ausspielgeräusch
SoundHitRework|命中音效|Treffergeräusch
SoundOverrides|职业音效替换|Klassenabhängige Töne
Subclasses|子职业 ID 列表|Unterklassen-IDs
Audio|音效|Audioclip
Normal|普通|Normal
TransferPain|转移痛苦|Schmerz übertragen
NightmareImage|梦魇幻象|Albtraumbild
NightmareEcho|梦魇回响|Albtraumecho
NightmareEchoTemplate|梦魇回响模板|Albtraumechovorlage
MindSpike|心灵尖刺|Gedankenstachel
AllMonsters|全体怪物|Alle Monster
AllHeroes|全体英雄|Alle Helden
No formula uses the basic value.|公式留空时沿用基础栏。|Leere Formeln verwenden den Basiswert.
`.trim().split('\n')) {
        const [key, chinese, german, english] = line.split('|');
        names[key] = english || words(key);
        labels[names[key]] = [chinese, german];
    }
    const name = key => names[key] || words(key);
    for (const level of ['I','II','III']) {
        labels['Stanza '+level] = ['诗节 '+level,'Strophe '+level];
        labels['Enemy Stanza '+level] = ['敌方诗节 '+level,'Gegnerische Strophe '+level];
    }
    for (const index of [1,2,3]) {
        labels[name(`AuracurseGain${index}SpecialValue`)] = [`目标状态 ${index} 的公式`,`Zielformel ${index}`];
        labels[name(`AuracurseHeal${index}`)] = [`移除状态 ${index}`,`Status ${index} entfernen`];
        for (const side of ['', 'Self']) labels[name(`AuracurseGain${side}${index}RequireStanza`)] = [
            `${side ? '自身' : '目标'}状态 ${index} 所需诗节`, `Strophe für ${side ? 'eigenen' : 'Ziel-'}Status ${index}`];
    }
    const translate = key => window.__atoI18N?.tr(name(key)) || name(key);
    function extendEnums(groups) {
        const aliases = {CardSpecialValue:'CardSpecialValueType', CardTypeFull:'CardType', DamageTypeLazy:'DamageType'};
        for (const group of ['CardType','CardTypeFull','CardSpecialValue','DamageType','DamageTypeLazy','SpecialValueModifierName','CardTargetPosition','EventActivation','ItemTarget']) {
            for (const key of data.enums[aliases[group] || group]) {
                if (key === 'None' && group.startsWith('CardType')) continue;
                groups[group][key] ??= name(key);
            }
        }
        for (const [key, group] of Object.entries(data.extra)) groups[group][key] = name(key);
        for (const [group, options] of Object.entries(data.options)) for (const key of options) groups[group][key] ??= key;
        for (const position of ['MostMark','MostSpark','MostBurn','HighestBlock','LowestBlock']) {
            for (const [side, zh, de] of [['Hero','英雄','Held'],['Monster','怪物','Monster'],['Unit','单位','Einheit']]) {
                const [chinese, german] = labels[name(position)];
                labels[name(position)+' '+side] = [chinese+'的'+zh, de+' · '+german];
            }
        }
    }
    const number = 'Int32', flag = 'Boolean', status = 'AuraCurseData';
    const special = {ValueType:'CardSpecialValueType', AuraCurseName:status, Modifier:'Single', Operation:'OperationType', IsGlobal:flag};
    const conditions = {Condition:'ConditionType',RequireStanza:number,RequireStanzaLead:number,RequiredTargetAuraCurse:status,
        RequiredTargetAuraCurse2:status,RequiredTargetAuraCurseAbsent:flag,RequiredTargetHpBelowPercent:'Single', SpecialValue:special};
    const rows = {
        DamageOriginal:{DamageType:'DamageType',Damage:number,DamageTarget:'DamageTarget',IgnoreBlock:flag,
            IgnoreBlockRequireStanza:number,IgnoreBlockRequireStanzaLead:number,IgnoreBlockRequireTargetAuraCurse:status,IgnoreBlockTargetHpBelowPercent:number,...conditions},
        Auras:{Aura:status, Charges:number, Target:'AuraTarget', SplitAcrossTeam:flag,...conditions},
        Curses:{Curse:status, Charges:number, Target:'CurseTarget', ApplyMode:'CurseApplyMode',...conditions},
        HealEffects:{Heal:number,HealType:'HealType',HealTarget:'HealTarget',...conditions},
        EnergyRecharges:{EnergyRecharge:number,Target:'TargetType',TargetTeam:'TargetTeamType',EnergyRechargeSpecialValue:special}
    };
    const choices = {Provider:['','CurrentCardIdProvider','TargetRandomCardIdProvider']};
    const preservedKeys = [
        'Description','DescriptionID','medsCustomDescription','KeyNotes','RelatedCards','UseDescriptionFromCard','PreDescriptionId','PostDescriptionId',
        'PreDescriptionArgs','DescriptionArgs','PostDescriptionArgs','IgnoreStealth','HeroSideLabel','SpecialCardEnum','CombatBased','TraitEarned',
        'SoundDragRework','SoundReleaseRework','SoundHitRework','SoundHitReworkDelay','SoundOverrides'
    ];
    const groups = {
        NextCardEffects:{GrantStanza:number,EnchantCaster:flag,NextCardEffects:{NextCardEnergyCostReduce:number,NextAttackRepeat:number,
            NextAttackBonusDamage:number,NextAttackCurse:status,NextAttackCurseCharges:number,EnergyRefundOnKill:number}},
        TeamEffects:{PercentPurges:[{AuraCurse:status,Percent:number}],TeamHealCursesCount:number,TeamHealAuraCursesTarget:'TeamDispelTarget',
            TeamHealAuraCurses:[status],TeamHealAuraCursesRequireStanza:number,TeamHealAuraCursesRequireStanzaLead:number,
            TeamReduceCurses:[{Curse:status,Charges:number}],TransferCursesRequireStanza:number,TransferCursesRequireStanzaLead:number,
            AuraCurseStealDatas:[{AuraCurse:status,ChargesAmount:number,ChargesType:'StealChargesType'}],StealAurasIgnoreSelf:flag,CopyAurasAmount:number},
        NativeEffects:{UseRandomAura:flag,DamageOriginal:[rows.DamageOriginal],Auras:[rows.Auras],Curses:[rows.Curses],HealEffects:[rows.HealEffects],EnergyRecharges:[rows.EnergyRecharges],DrawFormula:special,SelfHealthLossFormula:special,CardSpecialValue:special},
        CardPools:{AddCardFromVanishPile:flag,AddCardOnlyCheckAuxTypes:flag,AddVanishToDeck:flag,SkipCardTypes:['CardType'],
            AddCardTypeBasedOnHeroClass:[{HeroClass:'HeroClass',CardTypes:['CardType']}],AddCardListBasedOnHeroClass:[{HeroClass:'HeroClass',CardsList:'Strings'}],
            AddCardForModify:'Provider',CopyConfig:{CopyNameFromOriginal:flag,CopyImageFromOriginal:flag,CopyCardUpgradedFromOriginal:flag,CopyCardTypeFromOriginal:flag}},
        EchoParody:{EchoCard:flag,EchoCardResult:flag,EchoCardResurge:flag,ParodyActivation:flag,ParodyCopyAuraCurse:flag,ParodyPurgeDispelAuraCurseSelf:flag,
            ParodyCopyingTargetCardsAmount:number,ParodySkipModel:flag,ParodyCopyAurasOnly:flag},
        Companions:{PetActivation:'ActivePets',PetBonusDamageType:'DamageType',PetBonusDamageAmount:number,PetTemporal:flag,PetTemporalAttack:flag,
            PetTemporalCast:flag,PetTemporalMoveToCenter:flag,PetTemporalMoveToBack:flag,PetTemporalFadeOutDelay:'Single',Metamorph:flag,Evolve:flag,
            ExtraSummons:[{SummonUnit:'String',SummonUnitNum:number,Metamorph:flag,Evolve:flag,SummonAuras:[{Aura:status,Charges:number}]}]},
        ItemTriggers:{}, ItemDamage:{}, ItemStatuses:{}, ItemOther:{}
    };
    const itemTypes = {SpecialValues:{Use:flag,Name:'SpecialValueModifierName',Multiplier:'Single'},
        'List<ItemRandomChoiceOption>':[{AuraCurse:status,Value:number,ApplyToSelf:flag,Weight:number}],
        'EchoAdaptationValues[]':[{ResistanceFromPlayerDamagePercentBonuses:'Numbers',CursesPurgeFromPlayerCastsPercent:'Numbers'}]};
    for (const [key,type] of Object.entries(data.items)) {
        const section = /Activat|Trigger|TargetText|TimesPerTurn|TimesPerCombatSelf|Secondary|Stealth|Delayed|Condition|TargetRequires|DontTarget|PreventApply/.test(key) ? 'ItemTriggers' :
            /Damage|Reflect|Block|Resistance/.test(key) ? 'ItemDamage' : /Aura|Curse|Heal|Purge|Dispel|Gain|Choice|Stanza/.test(key) ? 'ItemStatuses' : 'ItemOther';
        groups[section][key] = itemTypes[type] || type;
        if (key === 'PetActivation') groups.ItemTriggers.ExtraSelfPetActivation = flag;
    }
    const defaults = {ConvertTarget:'RandomHero',ConvertMultiplier:1,DamageFromOwnAuraMultiplier:1,DamageFromTargetAuraCurseMultiplier:1};
    function baseValue(key,type) {
        if (Object.hasOwn(defaults,key)) return defaults[key];
        const options = data.enums[type] || choices[type];
        if (options) return options.includes('None') ? 'None' : options[0];
        if (type === number || type === 'Single') return 0;
        return type === flag ? false : '';
    }
    function normalized(schema, input, key = '') {
        if (Array.isArray(schema)) return Array.isArray(input) ? input.filter(value=>value!=null).map(value=>normalized(schema[0],value,key)) : [];
        if (typeof schema === 'object') {
            const result = {};
            for (const [field,type] of Object.entries(schema)) {
                const value = input?.[field] ?? (field === 'ValueType' ? input?.Value : field.startsWith('Auracurse') ? input?.[field.replace('Auracurse','AuraCurse')] : null);
                result[field] = normalized(type,value,field);
            }
            return result;
        }
        if (schema === 'Strings' || schema === 'Numbers') return Array.isArray(input) ? input.filter(value=>value!=null) : [];
        if (input == null) return baseValue(key,schema);
        if (schema === flag) return input === true;
        if (schema === number || schema === 'Single') {
            let value = Number(input) || 0;
            if (key.endsWith('HpBelowPercent') || key === 'Percent') value = Math.max(0,Math.min(100,value));
            if (/Stanza(Lead)?$/.test(key)) value = Math.max(0,Math.min(3,value));
            return schema === number ? Math.trunc(value) : value;
        }
        if (schema === status) return typeof input === 'string' ? input.toLowerCase() : '';
        const options = data.enums[schema] || choices[schema];
        if (options && !options.includes(input)) return baseValue(key,schema);
        return String(input);
    }
    function usesFormula(value) {
        return value && ((value.ValueType || value.Value || 'None') !== 'None' || value.AuraCurseName || value.Modifier);
    }
    function needsRows(key, entries) {
        if (!entries.length) return false;
        if (entries.some(row => row.Condition && row.Condition !== 'None' || row.RequireStanza || row.RequireStanzaLead || row.RequiredTargetAuraCurse ||
            row.RequiredTargetAuraCurse2 || row.RequiredTargetHpBelowPercent || row.RequiredTargetAuraCurseAbsent || row.SplitAcrossTeam ||
            row.IgnoreBlockRequireStanza || row.IgnoreBlockRequireStanzaLead || row.IgnoreBlockRequireTargetAuraCurse || row.IgnoreBlockTargetHpBelowPercent ||
            row.SpecialValue?.Operation && row.SpecialValue.Operation !== 'REPLACE' && usesFormula(row.SpecialValue))) return true;
        if (key === 'EnergyRecharges') return entries.length > 1 || entries.some(row=>row.Target !== 'TARGET' || row.TargetTeam !== 'HEROES' ||
            usesFormula(row.EnergyRechargeSpecialValue) && row.EnergyRechargeSpecialValue.Operation !== 'REPLACE');
        if (key === 'DamageOriginal') return entries.length > 2 || entries.some(row=>row.DamageTarget !== 'Target' || !row.Damage);
        if (key === 'HealEffects') return new Set(entries.map(row=>row.HealTarget)).size !== entries.length || entries.some(row=>row.HealType !== 'Normal' || !['Target','Self','Sides'].includes(row.HealTarget));
        return entries.length > 3 || entries.some(row=>!['Self','Target'].includes(row.Target) || row.ApplyMode && row.ApplyMode !== 'Add') ||
            entries.some(row=>row.Target === 'Self') && entries.some(row=>row.Target === 'Target');
    }
    function project(card, raw, flat = false) {
        if (flat) {
            // Imported copies of the basic recharge should follow basic edits, including clearing the amount.
            const entries = raw.NativeEffects?.EnergyRecharges;
            if (!Array.isArray(entries) || entries.length !== 1 || !entries[0]) return;
            const recharge = normalized(rows.EnergyRecharges,entries[0]);
            const [basic] = basicRows('EnergyRecharges',card);
            if (JSON.stringify(recharge) !== JSON.stringify(basic)) return;
            card.NativeEffects = {...raw.NativeEffects};
            delete card.NativeEffects.EnergyRecharges;
            if (!Object.keys(card.NativeEffects).length) delete card.NativeEffects;
            return;
        }
        const source = {DamageOriginal:raw.DamageOriginal, Auras:raw.Auras?.Auras, Curses:raw.Curses, HealEffects:raw.Heal?.HealEffects,
            EnergyRecharges:raw.EnergyRecharges || raw.Energy?.EnergyRecharges};
        const native = {};
        for (const [key,formula] of Object.entries({DrawFormula:raw.DrawCardSpecialValue,SelfHealthLossFormula:raw.SelfHealthLoss?.SpecialValue,CardSpecialValue:raw.CardSpecialValue})) {
            if (usesFormula(formula) && formula.Operation && formula.Operation !== 'REPLACE') native[key] = normalized(special,formula);
        }
        for (const [key,entries] of Object.entries(source)) {
            if (Array.isArray(entries) && needsRows(key,entries)) native[key] = normalized([rows[key]],entries);
        }
        if (Object.keys(native).length) card.NativeEffects = native;
        card.UseRandomAura = raw.Auras?.UseRandomAura ?? raw.UseRandomAura ?? false;
        card.HeroSideLabel = raw.TargetData?.HeroSideLabel ?? raw.HeroSideLabel ?? false;
        card.AuraCurseStealDatas = raw.auraCurseStealDatas || raw.AuraCurseStealDatas || [];
        if (source.EnergyRecharges?.length) card.EnergyRecharge = source.EnergyRecharges[0].EnergyRecharge;
        for (const field of String(raw.Flags || '').split(', ')) if (['Vanish','Innate','Lazy','EndTurn','MoveToCenter','Corrupted','Starter','OnlyInWeekly','CombatBased','TraitEarned'].includes(field)) card[field] = true;
        for (const [index,entry] of (raw.SummonAuras || []).slice(0,3).entries()) {
            const suffix = index ? index+1 : '';
            card['SummonAura'+suffix] = entry.Aura;
            card['SummonAuraCharges'+suffix] = entry.Charges;
        }
    }
    const legacyKeys = {
        DamageOriginal:['Damage','DamageSelf','DamageSides','Damage2','DamageSelf2','DamageSides2','IgnoreBlock','IgnoreBlock2'],
        Auras:['Aura','Aura2','Aura3','AuraSelf','AuraSelf2','AuraSelf3'], Curses:['Curse','Curse2','Curse3','CurseSelf','CurseSelf2','CurseSelf3'],
        HealEffects:['Heal','HealSelf','HealSides','HealSelfPerDamageDonePercent'], EnergyRecharges:['EnergyRecharge']
    };
    const healInputs = {Heal:'amount_healing_target', HealSelf:'amount_healing_self', HealSides:'amount_healing_sides', HealSelfPerDamageDonePercent:'amount_vampirism'};
    const slotFor = (card,effect) => ['Global','1','2'].find(slot=>card[specialValueKey(effect,slot)]);
    function healField(row) {
        if (!row) return;
        if (row.HealType === 'PerDamageDonePercent' && row.HealTarget === 'Self') return 'HealSelfPerDamageDonePercent';
        if (row.HealType !== 'Normal') return;
        return {Target:'Heal',Self:'HealSelf',Sides:'HealSides'}[row.HealTarget];
    }
    function singleHeal(entries,row) {
        const field = healField(row);
        if (!field || row.Condition && row.Condition !== 'None' || row.RequireStanza || row.RequireStanzaLead ||
            row.RequiredTargetAuraCurse || row.RequiredTargetAuraCurse2 || row.RequiredTargetHpBelowPercent || row.RequiredTargetAuraCurseAbsent) return;
        if (entries.filter(other=>healField(other)===field).length === 1) return field;
    }
    function slotFormula(card,slot) {
        return {ValueType:card['SpecialValue'+slot] || 'None', AuraCurseName:card['SpecialAuraCurseName'+slot] || '',
            Modifier:Number(card['SpecialValueModifier'+slot]) || 0, IsGlobal:slot==='Global'};
    }
    function sameSource(value,source) {
        return value && value.ValueType === source.ValueType && (value.AuraCurseName || '') === source.AuraCurseName && !!value.IsGlobal === source.IsGlobal;
    }
    function reconcile(card) {
        const itemKey = card.ItemEnchantment ? 'ItemEnchantment' : card.Item ? 'Item' : null;
        if (itemKey && ['Self','AllTeam'].includes(card.PetActivation)) {
            const serialized = typeof card[itemKey] === 'string';
            let item = card[itemKey];
            if (serialized) {
                try { item = JSON.parse(item); } catch { item = null; }
            }
            if (item && typeof item === 'object' && !Array.isArray(item) &&
                (!item.PetActivation || item.PetActivation === 'None' || item.PetActivation === card.PetActivation)) {
                const updated = {...item,PetActivation:card.PetActivation};
                card = {...card,PetActivation:'None',[itemKey]:serialized ? JSON.stringify(updated) : updated};
            }
        }
        const entries = card.NativeEffects?.HealEffects;
        if (!Array.isArray(entries) || entries.length !== 1 || !entries[0]) return card;
        const row = entries[0];
        const field = singleHeal(entries,row);
        let updated;
        if (field === 'HealSelfPerDamageDonePercent' && !usesFormula(row.SpecialValue) && card[field] > 0 && card[field] !== row.Heal) {
            updated = {...row,Heal:card[field]};
        } else if (field === 'Heal' || field === 'HealSelf') {
            const slot = slotFor(card,field);
            if (slot && card['SpecialValueModifier'+slot] != null) {
                const source = slotFormula(card,slot);
                if (usesFormula(row.SpecialValue) && sameSource(row.SpecialValue,source) && row.SpecialValue.Modifier !== source.Modifier) {
                    updated = {...row,SpecialValue:{...row.SpecialValue,Modifier:source.Modifier}};
                }
            }
        }
        return updated ? {...card,NativeEffects:{...card.NativeEffects,HealEffects:[updated]}} : card;
    }
    function previewCard(card) {
        card = reconcile(card);
        if (!card.NativeEffects) return card;
        const copy = {...card};
        for (const [key,fields] of Object.entries(legacyKeys)) if (card.NativeEffects[key]) {
            for (const field of fields) {
                copy[field] = defaultCard[field];
                for (const slot of ['1','2','Global']) copy[specialValueKey(field,slot)] = false;
            }
        }
        return copy;
    }
    function basicRows(key,card) {
        const result = [];
        function add(effect, entry) {
            const slot = slotFor(card,effect);
            if (slot) entry[key==='EnergyRecharges' ? 'EnergyRechargeSpecialValue' : 'SpecialValue'] = slotFormula(card,slot);
            result.push(normalized(rows[key],entry));
        }
        if (key === 'DamageOriginal') {
            for (const suffix of ['','2']) for (const [field,target] of [['Damage','Target'],['DamageSelf','Self'],['DamageSides','SideLeft'],['DamageSides','SideRight']]) {
                if (card[field+suffix] || field==='Damage' && slotFor(card,field+suffix)) add('Damage'+suffix,{Damage:card[field+suffix],DamageType:card['DamageType'+suffix],DamageTarget:target,IgnoreBlock:card['IgnoreBlock'+suffix]});
            }
        } else if (key === 'HealEffects') {
            for (const [field,target] of [['Heal','Target'],['HealSelf','Self'],['HealSides','Sides'],['HealSelfPerDamageDonePercent','Self']]) {
                if (card[field] || slotFor(card,field)) add(field,{Heal:card[field],HealTarget:target,HealType:field.endsWith('Percent')?'PerDamageDonePercent':'Normal'});
            }
        } else if (key === 'EnergyRecharges') {
            if (card.EnergyRecharge || card.EnergyRechargeSpecialValueGlobal) add('EnergyRecharge',{EnergyRecharge:card.EnergyRecharge});
        } else {
            const kind = key === 'Auras' ? 'Aura' : 'Curse';
            for (const suffix of ['','2','3']) for (const self of ['','Self']) {
                const effect = kind+'Charges'+suffix;
                const id = card[kind+self+suffix];
                if (id) add(effect,{[kind]:id,Charges:card[effect],Target:self || 'Target'});
            }
        }
        return result;
    }
    function exportSnapshot(card) {
        const snapshot = {...reconcile(card)};
        // The game reads HasValue even for flat amounts. Older Content importers leave that formula null.
        const entries = snapshot.NativeEffects?.EnergyRecharges ?? basicRows('EnergyRecharges',snapshot);
        if (Array.isArray(entries) && entries.length) {
            const recharges = entries.filter(row=>row!=null).map(row=>{
                if (row.EnergyRechargeSpecialValue != null) return row;
                return {...row,EnergyRechargeSpecialValue:normalized(special,{})};
            });
            snapshot.NativeEffects = {...snapshot.NativeEffects,EnergyRecharges:recharges};
        }
        return snapshot;
    }
    const state = {};
    let previousCard;
    let preserved;
    let singleSidedTarget;
    const loadedFields = new Set();
    const sections = new Map();
    const hasRows = key => Object.hasOwn(rows,key);
    const isItem = group => group.startsWith('Item');
    const initial = Object.fromEntries(Object.entries(groups).map(([key,schema])=>[key,normalized(schema,{})]));
    function active(group,key) {
        if (hasRows(key)) return state[group][key] != null;
        return JSON.stringify(state[group][key]) !== JSON.stringify(initial[group][key]);
    }
    function load(card,item) {
        previousCard = card;
        const fields = {};
        for (const key of preservedKeys) {
            if (!Object.hasOwn(card,key)) continue;
            const value = card[key];
            if (card.Id && key !== 'Description' && key !== 'DescriptionID' &&
                (!value || key === 'SpecialCardEnum' && value === 'None' || Array.isArray(value) && !value.length)) continue;
            fields[key] = value;
        }
        preserved = structuredClone(fields);
        singleSidedTarget = card.TargetType === 'SingleSided' ? card.TargetSide : null;
        loadedFields.clear();
        for (const [group,schema] of Object.entries(groups)) {
            const source = isItem(group) ? item : card;
            state[group] = normalized(schema,source);
            for (const key of Object.keys(schema)) {
                if (active(group,key) || (!card.Id && Object.hasOwn(source,key))) loadedFields.add(group+'.'+key);
            }
            if (group === 'NativeEffects') for (const [key,type] of Object.entries(schema)) {
                if (type === special) state[group][key] = normalized(special,card.NativeEffects?.[key]);
            }
            if (group === 'NativeEffects') for (const [key,type] of Object.entries(rows)) {
                state[group][key] = Array.isArray(card.NativeEffects?.[key]) ? normalized([type],card.NativeEffects[key]) : null;
            }
        }
        if (card === defaultCard && cardObj !== defaultCard) return;
        if (!sections.size) return;
        document.getElementById('advanced-search').value = '';
        for (const [group,section] of sections) {
            section.hidden = false;
            section.open = false;
            section.lastElementChild.replaceChildren();
        }
        refresh(card);
        if (document.getElementById('advanced-body').classList.contains('show')) showActive();
    }
    function editHeal(path) {
        const [,group,index,key,property] = path.split('.');
        if (group !== 'HealEffects') return;
        const entries = state.NativeEffects.HealEffects;
        const row = entries[index];
        const field = singleHeal(entries,row);
        if (!field) return;
        if (key === 'Heal') document.getElementById(healInputs[field]).value = row.Heal;
        if (key !== 'SpecialValue' || property === 'Operation' || !['Heal','HealSelf'].includes(field)) return;
        const slot = slotFor(previousCard,field);
        if (!slot) return;
        const number = slot === 'Global' ? 3 : Number(slot);
        const binding = document.getElementById('check_sv'+number+(field === 'Heal' ? '_heal' : '_heal_self'));
        const formula = row.SpecialValue;
        const source = slotFormula(previousCard,slot);
        if (sameSource(formula,source) && formula.Modifier === source.Modifier) return;
        if (formula.IsGlobal !== (slot === 'Global') || statusFormulaSlots()[number-1].bindings.length > 1) {
            binding.checked = false;
        } else {
            writeStatusFormula(number,formula.ValueType,formula.AuraCurseName,formula.Modifier);
        }
    }
    function syncBasicEdits(card) {
        const native = state.NativeEffects;
        let changed = false;
        function link(effect,formula) {
            const before = slotFor(previousCard,effect);
            const after = slotFor(card,effect);
            if (before) {
                const source = slotFormula(previousCard,before);
                if (!sameSource(formula,source) || formula.Modifier !== source.Modifier) return;
            } else if (!after || usesFormula(formula)) return;
            const next = after ? slotFormula(card,after) : normalized(special,{});
            if (sameSource(formula,next) && formula.Modifier === next.Modifier) return;
            Object.assign(formula,next);
            changed = true;
        }
        for (const row of native.HealEffects || []) {
            const field = singleHeal(native.HealEffects,row);
            if (!field) continue;
            if (card[field] !== previousCard[field] && row.Heal !== card[field]) {
                row.Heal = card[field];
                changed = true;
            }
            if (field === 'Heal' || field === 'HealSelf') link(field,row.SpecialValue);
        }
        const hits = native.DamageOriginal?.filter(row=>row.DamageTarget === 'Target') || [];
        for (const [index,row] of hits.slice(0,2).entries()) {
            const suffix = index ? '2' : '';
            if (previousCard['DamageType'+suffix] === row.DamageType) link('Damage'+suffix,row.SpecialValue);
        }
        for (const kind of ['Aura','Curse']) {
            const entries = native[kind+'s'] || [];
            for (const row of entries) {
                if (!['Self','Target'].includes(row.Target) || !row[kind]) continue;
                const key = kind+(row.Target === 'Self' ? 'Self' : '');
                const matches = ['','2','3'].filter(suffix=>previousCard[key+suffix] === row[kind]);
                if (matches.length === 1 && entries.filter(other=>other[kind] === row[kind] && other.Target === row.Target).length === 1) {
                    link(kind+'Charges'+matches[0],row.SpecialValue);
                }
            }
        }
        if (native.EnergyRecharges?.length === 1) link('EnergyRecharge',native.EnergyRecharges[0].EnergyRechargeSpecialValue);
        if (usesFormula(native.DrawFormula)) link('DrawCard',native.DrawFormula);
        if (usesFormula(native.SelfHealthLossFormula)) link('SelfHealthLoss',native.SelfHealthLossFormula);
        const global = native.CardSpecialValue;
        const previous = slotFormula(previousCard,'Global');
        if (usesFormula(global) && sameSource(global,previous) && global.Modifier === previous.Modifier) {
            const next = slotFormula(card,'Global');
            if (!sameSource(global,next) || next.Modifier !== global.Modifier) {
                Object.assign(global,next);
                changed = true;
            }
        }
        if (changed && sections.get('NativeEffects')?.lastElementChild.childElementCount) render('NativeEffects');
    }
    function save(card,item) {
        if (!preserved) return;
        syncBasicEdits(card);
        previousCard = card;
        Object.assign(card,structuredClone(preserved));
        if (singleSidedTarget && card.TargetType === 'Single' && card.TargetSide === singleSidedTarget) card.TargetType = 'SingleSided';
        for (const [group,schema] of Object.entries(groups)) {
            const target = isItem(group) ? item : card;
            for (const key of Object.keys(schema)) {
                const value = state[group][key];
                if (schema[key] === special) {
                    if (usesFormula(value)) (card.NativeEffects ??= {})[key] = normalized(special,value);
                } else if (hasRows(key)) {
                    if (value) (card.NativeEffects ??= {})[key] = normalized(schema[key],value);
                } else if (active(group,key) || loadedFields.has(group+'.'+key) || Object.hasOwn(target,key) || group === 'TeamEffects' || group === 'NextCardEffects' || key === 'UseRandomAura') {
                    target[key] = normalized(schema[key],value,key);
                }
            }
        }
        for (const entry of card.AuraCurseStealDatas) entry.TargetType = 'Target';
    }
    function element(tag, parent, style, text) {
        const node = document.createElement(tag);
        if (style) node.className = style;
        if (text != null) node.textContent = text;
        parent.appendChild(node);
        return node;
    }
    function action(parent,label,handler,style = 'outline-primary') {
        const button = element('button',parent,'btn btn-sm btn-'+style,translate(label));
        button.type = 'button';
        button.addEventListener('click',handler);
        return button;
    }
    function formOptions(type) {
        if (type === status) return ['',...Object.keys(Enums.Aura),...Object.keys(Enums.Curse)];
        return data.enums[type] || choices[type];
    }
    function optionLabel(type,value) {
        if (!value) return translate('None');
        const source = type === 'CardSpecialValueType' ? Enums.CardSpecialValue : type === 'CardType' ? Enums.CardTypeFull : Enums[type];
        const label = source?.[value] || Enums.Aura[value] || Enums.Curse[value];
        return label ? (window.__atoI18N?.tr(label) || label) : translate(value);
    }
    function inputField(parent,key,type,value,change,path) {
        const label = element('label',parent,'col-12 col-sm-6 col-xl-4 d-flex flex-column gap-1 small');
        label.title = key;
        const pet = key === 'PetActivation';
        const item = path.startsWith('Item');
        element('span',label,'fw-semibold',translate(pet ? item ? 'ItemPetActivation' : 'CardPetActivation' : key));
        const options = pet ? item ? ['None','Self','AllTeam'] : ['None','CurrentTarget'] : formOptions(type);
        const input = element(options?'select':'input',label,options?'form-select form-select-sm':type===flag?'form-check-input mt-1':'form-control form-control-sm');
        if (pet) element('small',label,'text-body-secondary',translate(item ? 'Activates each selected pet once per trigger. Card count does not change this.' : 'For your own pet or the whole team, use Item triggers.'));
        if (key === 'ExtraSelfPetActivation') element('small',label,'text-body-secondary',translate('Independent of normal activation. Self plus this option activates your pet twice. Requires compatible Obeliskial Content.'));
        input.dataset.field = path;
        const numeric = type === 'Single' || type === number;
        if (options) {
            for (const option of options) input.add(new Option(optionLabel(type,option),option));
            if (value && !options.includes(value)) {
                const legacy = new Option(optionLabel(type,value),value);
                legacy.disabled = pet;
                input.add(legacy);
            }
            input.value = value;
        } else if (type === flag) {
            input.type = 'checkbox';
            input.checked = value;
        } else {
            input.type = numeric ? 'number' : 'text';
            if (numeric) input.step = type === number ? '1' : 'any';
            if (key.endsWith('HpBelowPercent') || key === 'Percent') { input.min = 0; input.max = 100; }
            if (/Stanza(Lead)?$/.test(key)) { input.min = 0; input.max = 3; }
            if (Array.isArray(value)) input.placeholder = 'ID, ID, …';
            input.value = Array.isArray(value) ? value.join(', ') : value;
        }
        input.oninput = () => {
            let next = type === flag ? input.checked : input.value;
            if (type === 'Strings' || type === 'Numbers') {
                next = next.split(/[,，]/).map(part=>part.trim()).filter(Boolean);
                if (type === 'Numbers') next = next.map(part=>Math.trunc(Number(part)||0));
            }
            change(normalized(type,next,key));
            if (path.startsWith('NativeEffects.HealEffects.')) editHeal(path);
            updateDisplay();
        };
        if (numeric) input.onchange = () => { input.value = normalized(type,input.value,key); };
    }
    function fields(parent,schema,model,path) {
        const grid = element('div',parent,'row g-2');
        for (const [key,type] of Object.entries(schema)) {
            const field = path+'.'+key;
            if (typeof type === 'string') {
                inputField(grid,key,type,model[key],value=>model[key]=value,field);
                continue;
            }
            const block = element('div',grid,'col-12');
            const bar = element('div',block,'d-flex align-items-center gap-2 flex-wrap mb-1');
            if (!Array.isArray(type)) {
                const details = element('details',block,'ps-2 border-start');
                details.open = JSON.stringify(model[key]) !== JSON.stringify(normalized(type,{})) || key === 'NextCardEffects';
                element('summary',details,'small text-primary',translate(key));
                if (type === special && path === 'NativeEffects') element('div',details,'small text-muted',translate('No formula uses the basic value.'));
                fields(details,type,model[key],field);
                continue;
            }
            element('strong',bar,'small',translate(key));
            if (hasRows(key)) {
                const label = element('label',bar,'small');
                const toggle = element('input',label,'form-check-input me-2');
                toggle.type = 'checkbox';
                toggle.checked = model[key] != null;
                toggle.dataset.toggle = key;
                label.append(translate('Use individual effects'));
                toggle.oninput = () => {
                    model[key] = toggle.checked ? basicRows(key,cardObj) : null;
                    if (toggle.checked && !model[key].length) model[key].push(normalized(type[0],{}));
                    render(path);
                    updateDisplay();
                };
                if (model[key] == null) continue;
            }
            const list = model[key];
            const container = element('div',block);
            const redraw = () => {
                container.replaceChildren();
                list.forEach((entry,index)=>{
                    const row = element('div',container,'border rounded p-2 mb-2');
                    const tools = element('div',row,'d-flex gap-2 align-items-center mb-1');
                    element('strong',tools,'me-auto',String(index+1));
                    if (index) action(tools,'Move up',()=>{list.splice(index-1,0,...list.splice(index,1)); redraw(); updateDisplay();},'outline-secondary');
                    action(tools,'Remove entry',()=>{list.splice(index,1); redraw(); updateDisplay();},'outline-danger');
                    if (typeof type[0] === 'string') inputField(row,key,type[0],entry,value=>list[index]=value,field+'.'+index);
                    else fields(row,type[0],entry,field+'.'+index);
                });
            };
            const add = action(bar,'Add entry',()=>{list.push(normalized(type[0],null)); redraw(); updateDisplay();});
            add.dataset.add = field;
            redraw();
        }
    }
    function render(group) {
        const body = sections.get(group).lastElementChild;
        body.replaceChildren();
        if (isItem(group) && sections.get(group).dataset.available === 'false') {
            element('div',body,'small',translate('Requires an item or enchantment'));
        } else fields(body,groups[group],state[group],group);
    }
    function refresh(card) {
        let total = 0;
        for (const [group,section] of sections) {
            const available = !isItem(group) || !!(card.Item || card.ItemEnchantment);
            if (section.dataset.available !== String(available)) {
                section.dataset.available = String(available);
                if (section.open) render(group);
            }
            const count = available ? Object.keys(groups[group]).filter(key=>active(group,key)).length : 0;
            total += count;
            section.firstElementChild.lastElementChild.textContent = count || '';
        }
        document.getElementById('advanced-count').textContent = total || '';
    }
    function showActive() {
        for (const section of sections.values()) section.open = !!section.firstElementChild.lastElementChild.textContent;
    }
    function init() {
        const root = document.getElementById('effect-groups');
        const search = document.getElementById('advanced-search');
        search.placeholder = translate('Search effects or field names');
        search.setAttribute('aria-label',search.placeholder);
        document.getElementById('advanced-help').textContent = translate('Individual effects override basic fields. Matching healing amounts and linked formulas stay in sync.');
        for (const [group,schema] of Object.entries(groups)) {
            const section = element('details',root,'border rounded px-2 py-1 mb-2');
            section.dataset.group = group;
            sections.set(group,section);
            const summary = element('summary',section,'fw-semibold py-1',translate(group));
            element('span',summary,'badge bg-primary ms-2');
            element('div',section,'py-2');
            section.ontoggle = () => { if (section.open && !section.lastElementChild.childElementCount) render(group); };
            const tokens = [group,...JSON.stringify(schema).match(/[A-Za-z0-9_]+/g)];
            if (group === 'Companions') tokens.push('CardPetActivation');
            if (group === 'ItemTriggers') tokens.push('ItemPetActivation');
            for (const type of new Set(tokens)) if (data.enums[type]) tokens.push(...data.enums[type]);
            section.dataset.search = [...new Set(tokens)].map(key=>key+' '+translate(key)).join(' ').toLowerCase();
        }
        search.oninput = () => {
            const term = search.value.trim().toLowerCase();
            for (const section of sections.values()) {
                section.hidden = !!term && !section.dataset.search.includes(term);
                section.open = !!term && !section.hidden;
            }
            if (!term) showActive();
        };
        document.getElementById('advanced-body').addEventListener('show.bs.collapse',showActive);
        document.getElementById('select_requires').add(new Option('Winds of Amnesia','customwindsofamnesia'));
        load(defaultCard,defaultItem);
    }
    const span = key => `<span>${name(key)}</span>`;
    const line = content => content ? `<p>${content}</p>` : '';
    const numberText = value => Number(value) || 0;
    function nativeAmount(entry,base,values) {
        if (!usesFormula(entry)) return base;
        const formula = normalized(special,entry);
        const symbol = values.formula(formula.ValueType,formula.AuraCurseName,formula.Modifier);
        return formula.Operation === 'ADD' ? `${base}+${symbol}` : formula.Operation === 'MULTIPLY' ? `${base}×${symbol}` : symbol;
    }
    function describeRows(card,values) {
        let text = '';
        for (const [key,schema] of Object.entries(rows)) {
            for (const entry of normalized([schema],card.NativeEffects?.[key])) {
                const formula = entry.SpecialValue || entry.EnergyRechargeSpecialValue;
                const base = entry.Damage ?? entry.Heal ?? entry.Charges ?? entry.EnergyRecharge;
                const heal = key === 'HealEffects';
                const placeholder = heal && entry.HealType === 'Normal' && base === 1 && formula.Operation === 'ADD' && usesFormula(formula);
                const amount = placeholder ? values.formula(formula.ValueType,formula.AuraCurseName,formula.Modifier) : nativeAmount(formula,base,values);
                const target = entry.Target || entry.HealTarget || entry.DamageTarget;
                const conditions = [];
                if (entry.Condition && entry.Condition !== 'None') conditions.push(span(entry.Condition));
                if (entry.RequireStanza) conditions.push(span('Stanza')+' ≥ '+entry.RequireStanza);
                if (entry.RequireStanzaLead) conditions.push(span('Lead')+' ≥ '+entry.RequireStanzaLead);
                if (entry.RequiredTargetAuraCurse || entry.RequiredTargetAuraCurse2) conditions.push((entry.RequiredTargetAuraCurseAbsent ? span('Absent') : '') + inlineIconHTML(entry.RequiredTargetAuraCurse) + inlineIconHTML(entry.RequiredTargetAuraCurse2));
                if (entry.RequiredTargetHpBelowPercent) conditions.push(`HP &lt; ${entry.RequiredTargetHpBelowPercent}%`);
                let content = conditions.length ? `<small>[${conditions.join(' · ')}]</small> ` : '';
                if (heal && target === 'Self' && entry.HealType === 'PerDamageDonePercent' && !usesFormula(formula)) {
                    if (base > 0) text += line(content+'Heal yourself for '+base+'% of the damage done');
                    continue;
                }
                if (!['Target','TARGET'].includes(target)) content += span(target)+' ';
                if (entry.TargetTeam && entry.TargetTeam !== 'HEROES') content += span(entry.TargetTeam)+' ';
                if (entry.ApplyMode === 'ConvertAllDebuffsIntoSelectedCurse') content += span('Convert all curses into');
                if (key === 'HealEffects' && entry.HealType !== 'Normal') content += span(entry.HealType)+' ';
                const icon = entry.DamageType || entry.Aura || entry.Curse || (key === 'HealEffects' ? 'heal' : key==='EnergyRecharges' ? 'energy' : '');
                const verb = {DamageOriginal:'Deal',Auras:'Grant',Curses:'Apply',HealEffects:'Heal',EnergyRecharges:'Gain'}[key];
                content += span(verb)+' '+ amount + (heal && entry.HealType !== 'Normal' ? '%' : '') + inlineIconHTML(icon);
                if (entry.SplitAcrossTeam) content += ' '+span('SplitAcrossTeam');
                if (entry.IgnoreBlock) content += ' '+span('IgnoreBlock');
                for (const gate of ['IgnoreBlockRequireStanza','IgnoreBlockRequireStanzaLead','IgnoreBlockTargetHpBelowPercent','IgnoreBlockRequireTargetAuraCurse']) {
                    if (entry[gate]) content += ` <small>${span(gate)} ${typeof entry[gate]==='string' ? inlineIconHTML(entry[gate]) : entry[gate]}</small>`;
                }
                text += line(content);
            }
        }
        if (usesFormula(card.NativeEffects?.CardSpecialValue)) text += line(span('CardSpecialValue')+' '+nativeAmount(card.NativeEffects.CardSpecialValue,0,values));
        return text;
    }
    function summary(schema,source,skip = []) {
        const result = [];
        for (const [key,type] of Object.entries(schema)) {
            if (skip.includes(key) || !source?.[key]) continue;
            const value = normalized(type,source[key],key);
            if (JSON.stringify(value) === JSON.stringify(normalized(type,null,key))) continue;
            let tail = '';
            if (type === status) tail = inlineIconHTML(value);
            else if (type === number || type === 'Single') tail = value;
            else if (data.enums[type]) tail = span(value);
            else if (type === itemTypes.SpecialValues) {
                if (!value.Use) continue;
                tail = span(value.Name)+' × '+value.Multiplier;
            } else if (type !== flag) continue;
            result.push(span(key)+(tail ? ' '+tail : ''));
        }
        return result.map(line).join('');
    }
    function describe(card) {
        const next = card.NextCardEffects || {};
        let text = summary(groups.NextCardEffects,card) + summary(groups.NextCardEffects.NextCardEffects,next,['NextAttackCurse','NextAttackCurseCharges']);
        if (next.NextAttackCurse) text += line(span('NextAttackCurse')+' '+numberText(next.NextAttackCurseCharges)+inlineIconHTML(next.NextAttackCurse));
        if (card.UseRandomAura) text += line(span('UseRandomAura'));
        if (card.IgnoreStealth) text += line(span('IgnoreStealth'));
        text += summary(groups.TeamEffects,card);
        for (const entry of card.PercentPurges || []) text += line(span('Purge')+' '+numberText(entry.Percent)+'%'+inlineIconHTML(entry.AuraCurse));
        for (const entry of card.TeamReduceCurses || []) text += line(span('TeamReduceCurses')+' '+numberText(entry.Charges)+inlineIconHTML(entry.Curse));
        if (card.TeamHealAuraCurses?.length) text += line(span('TeamHealAuraCurses')+' '+card.TeamHealAuraCurses.map(inlineIconHTML).join(''));
        for (const entry of card.AuraCurseStealDatas || []) text += line(span('AuraCurseStealDatas')+' '+numberText(entry.ChargesAmount)+(entry.ChargesType==='Percent'?'%':'')+inlineIconHTML(entry.AuraCurse));
        text += summary(groups.EchoParody,card) + summary(groups.Companions,card,['PetTemporalFadeOutDelay','PetTemporalMoveToCenter','PetTemporalMoveToBack']);
        for (const entry of card.ExtraSummons || []) text += line(span('ExtraSummons')+' × '+numberText(entry.SummonUnitNum));
        return text;
    }
    function describeItem(item) {
        let text = '';
        for (const [group,schema] of Object.entries(groups)) if (isItem(group)) {
            text += summary(schema,item,['HealQuantitySpecialValue','AuracurseGain1SpecialValue','AuracurseGain2SpecialValue','AuracurseGain3SpecialValue','EchoAdaptationValues']);
        }
        if (item.UseRandomChoice) for (const entry of item.RandomChoiceOptions || []) {
            text += line((entry.ApplyToSelf ? span('Self') : span('Target'))+' '+numberText(entry.Value)+inlineIconHTML(entry.AuraCurse)+(entry.Weight ? ' · '+span('Weight')+' '+numberText(entry.Weight) : ''));
        }
        return text;
    }
    return {labels,extendEnums,init,load,save,refresh,project,reconcile,exportSnapshot,previewCard,describe,describeRows,describeItem,nativeAmount};
})();
