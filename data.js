/**
 * Path of Exile 2 (v1.0 瓦爾克拉斯征服者) 流派排名、天賦技能與裝備統計資料
 * 參考來源：poe.ninja / Maxroll / Mobalytics 1.0 賽季天梯統計
 */

export const CLASSES_META = [
  {
    id: "暗影刺客",
    en: "Shadow",
    icon: "🗡️",
    attributes: ["dex", "int"],
    attrLabel: "敏捷 / 智慧",
    color: "#5698f5",
    tagline: "陷阱機關與極致暴擊暗殺大師，兼顧安全控場與高上限單體爆發。"
  },
  {
    id: "傭兵",
    en: "Mercenary",
    icon: "🏹",
    attributes: ["str", "dex"],
    attrLabel: "力量 / 敏捷",
    color: "#d49a45",
    tagline: "十字弓彈藥切換與全屬性堆疊專家，從開荒到終局皆穩居 T0。"
  },
  {
    id: "僧侶",
    en: "Monk",
    icon: "☯️",
    attributes: ["dex", "int"],
    attrLabel: "敏捷 / 智慧",
    color: "#b565f5",
    tagline: "高速細杖連招、閃避護盾雙防禦，能駕馭元素雷霆或查尤拉混沌之力。"
  },
  {
    id: "決鬥者",
    en: "Duelist",
    icon: "⚔️",
    attributes: ["str", "dex"],
    attrLabel: "力量 / 敏捷",
    color: "#e05252",
    tagline: "1.0 新登場的人氣王者，精通雙手劍蓄力斬與旋風斬，攻守節奏流暢。"
  },
  {
    id: "遊俠",
    en: "Ranger",
    icon: "🍃",
    attributes: ["dex"],
    attrLabel: "純敏捷",
    color: "#36b877",
    tagline: "全遊戲最頂級的移動速度與遠程清圖效率，涵蓋元素弓與劇毒持續傷。"
  },
  {
    id: "女巫",
    en: "Witch",
    icon: "🔥",
    attributes: ["int"],
    attrLabel: "純智慧",
    color: "#f0683c",
    tagline: "操縱地獄犬、狂靈與幽魂大軍，搭配物理轉火減傷輕鬆攻略異界。"
  },
  {
    id: "女術者",
    en: "Sorceress",
    icon: "❄️",
    attributes: ["int"],
    attrLabel: "純智慧",
    color: "#4aa8f0",
    tagline: "純粹元素法術巔峰，三系精靈輪轉與高魔力心靈昇華毀天滅地。"
  },
  {
    id: "戰士",
    en: "Warrior",
    icon: "🔨",
    attributes: ["str"],
    attrLabel: "純力量",
    color: "#c9463e",
    tagline: "重擊暈眩與超高護甲格擋的硬派堡壘，一鎚定音正面硬扛終局頭目。"
  },
  {
    id: "女獵人",
    en: "Huntress",
    icon: "⚡",
    attributes: ["dex"],
    attrLabel: "純敏捷",
    color: "#52c4b8",
    tagline: "長矛近遠雙修與首領野獸光環馴服者，高機動連鎖清場手感極佳。"
  },
  {
    id: "德魯伊",
    en: "Druid",
    icon: "🌿",
    attributes: ["str", "int"],
    attrLabel: "力量 / 智慧",
    color: "#6bc96b",
    tagline: "自然纏繞法術與衝擊波圖騰大師，零預算拓荒極度平順的開荒首選。"
  }
];

export const ASCENDANCY_STATS = [
  { name: "兵器大師", en: "Master at Arms", baseClass: "決鬥者", pct: 15.2, color: "#e05252" },
  { name: "滲透者", en: "Infiltrator", baseClass: "暗影刺客", pct: 12.6, color: "#5698f5" },
  { name: "戰術家", en: "Tactician", baseClass: "傭兵", pct: 9.4, color: "#d49a45" },
  { name: "查尤拉侍僧", en: "Acolyte of Chayula", baseClass: "僧侶", pct: 8.2, color: "#b565f5" },
  { name: "武術家", en: "Martial Artist", baseClass: "僧侶", pct: 7.9, color: "#4cc275" },
  { name: "刺客", en: "Assassin", baseClass: "暗影刺客", pct: 7.8, color: "#7687f7" },
  { name: "古靈軍團", en: "Gemling Legionnaire", baseClass: "傭兵", pct: 6.8, color: "#e8b34f" },
  { name: "獄火師", en: "Infernalist", baseClass: "女巫", pct: 6.3, color: "#f0683c" },
  { name: "銳眼", en: "Deadeye", baseClass: "遊俠", pct: 5.4, color: "#36b877" },
  { name: "瓦拉什塔門徒", en: "Disciple of Varashta", baseClass: "女術者", pct: 5.1, color: "#4aa8f0" },
  { name: "泰坦", en: "Titan", baseClass: "戰士", pct: 4.6, color: "#c9463e" },
  { name: "魂靈行者", en: "Spirit Walker", baseClass: "女獵人", pct: 4.2, color: "#52c4b8" }
];

export const WEAPON_STATS = [
  { name: "雙手劍（Two-Handed Swords）", pct: 19.6, color: "#e05252" },
  { name: "雙持匕首（Dual Daggers）", pct: 18.1, color: "#5698f5" },
  { name: "十字弓（Crossbows）", pct: 15.8, color: "#e8c47d" },
  { name: "長杖 / 細杖（Quarterstaves）", pct: 13.4, color: "#4cc275" },
  { name: "弓與箭袋（Bow & Quiver）", pct: 10.9, color: "#36b877" },
  { name: "魔杖 / 法器（Wands & Focus）", pct: 10.2, color: "#b565f5" },
  { name: "長矛 / 其他（Spears & Traps）", pct: 12.0, color: "#8c93a8" }
];

export const SPIRIT_STATS = [
  { name: "暗影帷幕（Shroud）", pct: 32.4, tag: "防禦 / 迴避" },
  { name: "冰霜之捷（Herald of Ice）", pct: 26.1, tag: "冰凍碎裂清圖" },
  { name: "暴擊時施放（Cast on Critical）", pct: 21.8, tag: "100 精魂觸發" },
  { name: "灰燼之捷（Herald of Ash）", pct: 17.4, tag: "火焰溢傷清圖" },
  { name: "元素異常時施放（Cast on Elemental Ailment）", pct: 14.9, tag: "100 精魂觸發" },
  { name: "閃避時施放（Cast on Dodge）", pct: 11.3, tag: "100 精魂觸發" },
  { name: "召喚物死亡時施放（Cast on Minion Death）", pct: 8.7, tag: "30 精魂觸發" }
];

export const POPULAR_UNIQUES = [
  {
    name: "獵首（Headhunter）",
    slot: "腰帶",
    adopt: 24.6,
    desc: "擊殺稀有怪物後竊取其詞綴 60 秒，終局 T15+ 異界高速刷圖的絕對霸主。"
  },
  {
    name: "智巧（Ingenuity）",
    slot: "腰帶",
    adopt: 21.3,
    desc: "大幅放大左右戒指提供的詞綴效果，讓高詞綴稀有戒指成為傷害與抗性核心。"
  },
  {
    name: "群星之兆（Astramentis）",
    slot: "項鍊",
    adopt: 18.7,
    desc: "提供巨額全屬性加成，古靈軍團、武術家與屬性堆疊流派的核心畢業項鍊。"
  },
  {
    name: "命運之抗爭（Defiance of Destiny）",
    slot: "項鍊",
    adopt: 16.4,
    desc: "受到敵人擊中前依已損失生命立即回復，大幅降低終局地圖連擊猝死風險。"
  },
  {
    name: "馬胡索特爾的陰謀（Mahuxotl's Machination）",
    slot: "盾牌",
    adopt: 13.8,
    desc: "強化靈魂核心插槽效果並提供獨特減傷轉換，為高坦度單手/法術流派首選。"
  },
  {
    name: "時光裂片（Temporalis）",
    slot: "胸甲（1.0 新傳奇）",
    adopt: 11.2,
    desc: "顯著縮短技能冷卻時間，解鎖零延遲瞬移與高頻率爆發技能循環。"
  },
  {
    name: "信仰稜鏡（Prism of Belief）",
    slot: "珠寶（1.0 新傳奇）",
    adopt: 10.5,
    desc: "直接提供指定核心主動技能 +1 至 +3 等級，為法術與陷阱流派帶來質變。"
  }
];

export const POPULAR_KEYSTONES = [
  {
    name: "異靈之體（Chaos Inoculation）",
    slot: "生存基石",
    adopt: 23.4,
    desc: "最大生命變為 1，完全免疫混沌傷害與流血致死風險，搭配高能量護盾與閃避稱霸終局。"
  },
  {
    name: "心靈昇華（Mind Over Matter）",
    slot: "資源防禦",
    adopt: 18.9,
    desc: "所有傷害優先由魔力承受，法系與高魔力回復流派的核心防禦層。"
  },
  {
    name: "巨人之血（Giant's Blood）",
    slot: "近戰武器",
    adopt: 16.2,
    desc: "允許單手裝備雙手劍、斧或錘（力量需求變為三倍），決鬥者與戰士爆發傷害來源。"
  },
  {
    name: "靈巧步伐（Acrobatics）",
    slot: "閃避強化",
    adopt: 14.7,
    desc: "使閃避值能閃避所有類型的擊中（含頭目範圍技），高閃避遊俠與僧侶必點。"
  },
  {
    name: "狂熱誓言（Zealot's Oath）",
    slot: "護盾回復",
    adopt: 11.8,
    desc: "溢出的生命回復轉為回復能量護盾，強化護盾型近戰與法師的續戰力。"
  },
  {
    name: "堅定決心（Resolute Technique）",
    slot: "拓荒必點",
    adopt: 9.6,
    desc: "攻擊絕對命中但無法造成暴擊；因應 1.0 天賦樹暴擊率移除，前期近戰拓荒極高性價比。"
  }
];

export const BUILDS_DATA = [
  {
    id: "master-at-arms-charged-slash",
    rank: 1,
    name: "蓄力斬旋風雙手劍",
    enName: "Charged Slash / Cyclone Two-Hander",
    baseClass: "決鬥者",
    ascendancy: "兵器大師",
    ascendancyEn: "Master at Arms",
    tier: "T0",
    popularity: 15.2,
    players: 21710,
    damageType: "物理 / 冰霜轉傷",
    defenseLayer: "高護甲 + 暗影帷幕 / 吸血",
    budget: "中",
    ratings: { clearSpeed: 93, bossing: 91, survivability: 86 },
    summary: "1.0 版本天梯人氣冠軍！結合「蓄力斬」的超大範圍收割與「旋風斬」的絲滑移動清圖，雙手劍高基礎點傷完美避開天賦樹暴擊率下修的痛點。",
    mainSkill: {
      name: "蓄力斬（Charged Slash）",
      gemColor: "str",
      supports: [
        { name: "殘暴 II（Brutality II）", color: "str", adopt: 89 },
        { name: "快速攻擊 II（Rapid Attacks II）", color: "dex", adopt: 84 },
        { name: "近戰物理傷害（Melee Physical Damage）", color: "str", adopt: 79 },
        { name: "範圍擴大（Magnified Effect）", color: "int", adopt: 74 },
        { name: "斬殺者血脈（Lineage: Executioner）", color: "str", adopt: 58 }
      ]
    },
    secondarySkills: [
      { name: "旋風斬（Cyclone）", role: "移動清怪 / 疊層", color: "dex" },
      { name: "暗影帷幕（Shroud）", role: "精魂防禦核心", color: "spirit" },
      { name: "冰霜之捷（Herald of Ice）", role: "碎冰連鎖清圖", color: "spirit" }
    ],
    ascendancyOrder: [
      { step: 1, name: "武器專精（Weapon Mastery）", desc: "依裝備武器類型提供大量基礎攻擊速度與範圍" },
      { step: 2, name: "鋼鐵之勢（Iron Momentum）", desc: "連續攻擊堆疊更多物理傷害與移動速度" },
      { step: 3, name: "無瑕格架（Flawless Parry）", desc: "大幅提高防禦減傷並在格擋後賦予必暴反擊" },
      { step: 4, name: "百兵宗師（Grandmaster）", desc: "雙武器切換零延遲並同時享受部分副手增益" }
    ],
    keystones: [
      { name: "巨人之血（Giant's Blood）", adopt: 62, note: "後期可單手雙手劍配盾牌，坦度與傷害兼具" },
      { name: "堅定決心（Resolute Technique）", adopt: 48, note: "前期裝備未成型時確保 100% 命中率" }
    ],
    gear: [
      { slot: "武器", name: "高物理 DPS 瓦爾巨劍（稀有）", rarity: "rare", adopt: 94, affixes: ["物理傷害 +170% 以上", "附加高額基礎物理點傷", "攻擊速度 +20% / 基礎暴擊率"] },
      { slot: "胸甲", name: "高護甲防禦胸甲 / 時光裂片", rarity: "rare", adopt: 81, affixes: ["護甲值 1800+", "最大生命 +140", "精魂（Spirit）+45 以上"] },
      { slot: "頭盔", name: "精準護甲戰盔（稀有）", rarity: "rare", adopt: 77, affixes: ["最大生命與雙元素抗性", "命中值或近戰技能等級 +2"] },
      { slot: "手套", name: "暴擊攻速護手（稀有）", rarity: "rare", adopt: 88, affixes: ["攻擊速度 +14%", "基礎暴擊率（1.0 必備）", "物理攻擊偷取生命"] },
      { slot: "腰帶", name: "獵首（Headhunter） / 智巧", rarity: "unique", adopt: 44, affixes: ["終局刷圖首選獵首", "打王或平價期改用智巧放大雙戒"] },
      { slot: "飾品", name: "命運之抗爭 + 雙點傷鋼戒", rarity: "unique", adopt: 56, affixes: ["戒指補齊物理點傷、命中與混沌抗性", "項鍊塗油核心雙手劍天賦"] }
    ],
    pros: [
      "拓荒到終局曲線極度平滑，雙手劍高基礎傷讓劇情章節暢通無阻",
      "蓄力斬與旋風斬雙技能手感極佳，清圖速度名列近戰第一梯隊",
      "可依預算自由切換純物理必中流或高配雙手劍暴擊流"
    ],
    cons: [
      "極致終局需要高額力量撐起巨人之血，裝備詞綴壓力較大",
      "面對超高傷害地面持續效果（DoT）時仍需仰賴走位與生命藥水"
    ]
  },
  {
    id: "infiltrator-freezing-trap",
    rank: 2,
    name: "冰凍與震盪雙陷阱",
    enName: "Freezing & Concussive Trap Saboteur",
    baseClass: "暗影刺客",
    ascendancy: "滲透者",
    ascendancyEn: "Infiltrator",
    tier: "T0",
    popularity: 12.6,
    players: 18000,
    damageType: "冰霜 / 物理震盪",
    defenseLayer: "高閃避 + 能量護盾 + 全場凍結控場",
    budget: "低",
    ratings: { clearSpeed: 90, bossing: 95, survivability: 91 },
    summary: "1.0 新昇華滲透者的王牌玩法！可預先在頭目腳下鋪設大量冰凍與震盪陷阱，開戰瞬間凍結並秒殺頭目，零預算拓荒與專家模式（HC）人氣雙冠。",
    mainSkill: {
      name: "冰凍陷阱（Freezing Trap）",
      gemColor: "int",
      supports: [
        { name: "冰霜協調（Cold Attunement）", color: "int", adopt: 91 },
        { name: "多重陷阱（Cluster Traps）", color: "dex", adopt: 88 },
        { name: "受控破壞（Controlled Destruction）", color: "int", adopt: 76 },
        { name: "急凍（Hypothermia）", color: "dex", adopt: 72 },
        { name: "連鎖觸發（Chain Reaction）", color: "dex", adopt: 67 }
      ]
    },
    secondarySkills: [
      { name: "震盪陷阱（Concussive Trap）", role: "破甲與對王爆發", color: "dex" },
      { name: "冰霜之捷（Herald of Ice）", role: "冰爆清圖核心", color: "spirit" },
      { name: "暗影帷幕（Shroud）", role: "高頻閃避保護", color: "spirit" }
    ],
    ascendancyOrder: [
      { step: 1, name: "精密機關（Precision Mechanisms）", desc: "陷阱投擲速度與觸發範圍大幅提升" },
      { step: 2, name: "弱點滲透（Exploit Weakness）", desc: "對被冰緩、凍結或破甲敵人造成額外更多傷害" },
      { step: 3, name: "煙幕撤離（Smoke Veil）", desc: "閃避翻滾留下致盲煙霧並恢復能量護盾" },
      { step: 4, name: "連環引爆（Chain Detonation）", desc: "陷阱引爆時有機率再次免費觸發" }
    ],
    keystones: [
      { name: "異靈之體（Chaos Inoculation）", adopt: 59, note: "後期轉純護盾免疫混沌傷，徹底解決血量不足問題" },
      { name: "靈巧步伐（Acrobatics）", adopt: 43, note: "搭配高閃避衣服閃避頭目大招" }
    ],
    gear: [
      { slot: "武器", name: "雙持法術/陷阱等級匕首（稀有）", rarity: "rare", adopt: 86, affixes: ["所有冰霜法術技能等級 +3", "陷阱投擲速度 +18%", "冰霜傷害與法術暴擊率"] },
      { slot: "胸甲", name: "高閃避能量護盾法衣（稀有）", rarity: "rare", adopt: 89, affixes: ["閃避值 1100+ / 能量護盾 450+", "精魂 +40 以上", "全元素抗性"] },
      { slot: "項鍊", name: "全技能等級 +2 稀有項鍊", rarity: "rare", adopt: 82, affixes: ["所有法術或投射物技能 +2", "精魂與能量護盾百分比"] },
      { slot: "手套", name: "基礎法術暴擊與投擲速度手套", rarity: "rare", adopt: 79, affixes: ["陷阱投擲速度", "最大能量護盾與抗性"] },
      { slot: "珠寶", name: "信仰稜鏡（Prism of Belief）", rarity: "unique", adopt: 52, affixes: ["冰凍陷阱技能等級 +2~+3", "搭配範圍或冰霜穿抗稀有珠寶"] },
      { slot: "鞋子", name: "35% 移速閃盾鞋（稀有）", rarity: "rare", adopt: 95, affixes: ["移動速度 30%~35%", "雙抗性與高能量護盾"] }
    ],
    pros: [
      "無須站樁輸出，邊走位邊丟陷阱即可安全處理 T15+ 高難度頭目",
      "凍結控場覆蓋率極高，對裝備門檻要求極低，極適合開季拓荒",
      "天賦樹路徑緊湊，幾乎沒有浪費的過路點"
    ],
    cons: [
      "陷阱有短暫落地引爆延遲，節奏不如瞬發箭矢流派直接",
      "極限速刷時需要熟練預判怪物移動位置"
    ]
  },
  {
    id: "tactician-stormblast-crossbow",
    rank: 3,
    name: "風暴爆裂矢支援火力十字弓",
    enName: "Stormblast Bolts & Supporting Fire Tactician",
    baseClass: "傭兵",
    ascendancy: "戰術家",
    ascendancyEn: "Tactician",
    tier: "T0",
    popularity: 9.4,
    players: 13430,
    damageType: "閃電 / 元素混合",
    defenseLayer: "護甲 + 閃避 + 釘身控場",
    budget: "低",
    ratings: { clearSpeed: 94, bossing: 92, survivability: 85 },
    summary: "被 Maxroll 與各大攻略站評為 1.0 最穩妥的 T0 拓荒神流派！十字弓從 1 級強到終局，搭配「支援火力」自動覆蓋清怪與風暴爆裂矢的高額感電爆發。",
    mainSkill: {
      name: "風暴爆裂矢（Stormblast Bolts）",
      gemColor: "dex",
      supports: [
        { name: "閃電協調（Lightning Attunement）", color: "int", adopt: 93 },
        { name: "元素武裝（Elemental Armament）", color: "str", adopt: 86 },
        { name: "快速裝填（Rapid Reload）", color: "dex", adopt: 81 },
        { name: "感電增幅（Overcharge）", color: "int", adopt: 74 },
        { name: "精準射擊（Concentrated Effect）", color: "int", adopt: 65 }
      ]
    },
    secondarySkills: [
      { name: "支援火力（Supporting Fire）", role: "自動砲火掩護清圖", color: "str" },
      { name: "電流碎片（Galvanic Shards）", role: "高速散射清怪", color: "dex" },
      { name: "閃電之捷（Herald of Thunder）", role: "連鎖雷擊補傷", color: "spirit" }
    ],
    ascendancyOrder: [
      { step: 1, name: "火力壓制（Suppressing Fire）", desc: "投射物傷害可累積釘身值，直接定身威脅怪物" },
      { step: 2, name: "戰術裝填（Tactical Reload）", desc: "顯著縮短十字弓換彈時間並賦予增傷" },
      { step: 3, name: "旗幟專家（Banner Master）", desc: "強化戰術增益與光環覆蓋效率" },
      { step: 4, name: "砲火協同（Artillery Synergy）", desc: "支援火力繼承更多角色武器點傷與暴擊" }
    ],
    keystones: [
      { name: "鐵之反射（Iron Reflexes）", adopt: 44, note: "將閃避全轉為高護甲，站樁對射更安穩" },
      { name: "靈巧步伐（Acrobatics）", adopt: 38, note: "偏重機動的雙防閃避路線選擇" }
    ],
    gear: [
      { slot: "武器", name: "高元素點傷雙膛十字弓（稀有）", rarity: "rare", adopt: 97, affixes: ["高物理與閃電點傷", "投射物技能等級 +4~+6", "裝填速度與基礎暴擊率"] },
      { slot: "胸甲", name: "護甲閃避複合甲（稀有）", rarity: "rare", adopt: 84, affixes: ["高雙防基底 + 最大生命", "精魂 +40", "混沌抗性"] },
      { slot: "手套", name: "攻速點傷護手（稀有）", rarity: "rare", adopt: 91, affixes: ["附加閃電/冰霜攻擊點傷", "攻擊速度 +12% 以上", "投射物技能等級"] },
      { slot: "戒指", name: "雙高點傷穿透戒（稀有）", rarity: "rare", adopt: 93, affixes: ["雙條以上 T1 元素攻擊點傷", "命中值與抗性"] },
      { slot: "腰帶", name: "智巧（Ingenuity）", rarity: "unique", adopt: 61, affixes: ["放大雙戒指點傷收益高達 60%~80%", "十字弓傷害質變關鍵"] },
      { slot: "項鍊", name: "投射物技能 +2 稀有項鍊", rarity: "rare", adopt: 78, affixes: ["所有投射物技能 +2", "精魂與暴擊傷害加成"] }
    ],
    pros: [
      "開荒體驗頂級，全程無卡關期，釘身控場讓精英怪幾乎無法近身",
      "操作直覺類似俯視角射擊遊戲，清圖與打王表現極為均衡",
      "裝備升級路徑明確，每換一把高點傷十字弓都有立竿見影的提升"
    ],
    cons: [
      "頂級高點傷 +6 技能十字弓造價高昂，終局追求極限需投入大量通貨",
      "需要注意彈藥切換節奏，避免在頭目大招時卡在裝填動作"
    ]
  },
  {
    id: "chayula-chaos-monk",
    rank: 4,
    name: "查尤拉混沌烈焰細杖",
    enName: "Chaos Flames & Darkness Acolyte",
    baseClass: "僧侶",
    ascendancy: "查尤拉侍僧",
    ascendancyEn: "Acolyte of Chayula",
    tier: "T0",
    popularity: 8.2,
    players: 11710,
    damageType: "混沌 / 物理轉混沌",
    defenseLayer: "黑暗護盾 + 能量護盾瞬吸",
    budget: "中",
    ratings: { clearSpeed: 88, bossing: 94, survivability: 93 },
    summary: "以專屬「黑暗（Darkness）」護盾機制與混沌火焰疊層聞名，具備極強的瞬間吸盾能力，在 T15+ 詞綴極端危險的異界地圖中生存力數一數二。",
    mainSkill: {
      name: "風暴鐘 / 混沌連擊（Tempest Flurry + Bell）",
      gemColor: "dex",
      supports: [
        { name: "附加混沌傷害（Added Chaos Damage）", color: "int", adopt: 90 },
        { name: "快速攻擊 II（Rapid Attacks II）", color: "dex", adopt: 85 },
        { name: "凋零之觸（Withering Touch）", color: "int", adopt: 82 },
        { name: "暴擊傷害（Critical Damage）", color: "int", adopt: 74 },
        { name: "處決（Execute）", color: "str", adopt: 60 }
      ]
    },
    secondarySkills: [
      { name: "風暴之鐘（Tempest Bell）", role: "對王高頻共振爆發", color: "dex" },
      { name: "絕望詛咒（Despair）", role: "降低敵人混沌抗性", color: "int" },
      { name: "暴擊時施放（Cast on Critical）", role: "自動觸發混沌法術", color: "spirit" }
    ],
    ascendancyOrder: [
      { step: 1, name: "擁抱黑暗（Embrace the Darkness）", desc: "以黑暗護盾吸收傷害，提供額外防禦池" },
      { step: 2, name: "裂隙現實（Reality Rending）", desc: "擊中有機率獲得大量額外混沌傷害" },
      { step: 3, name: "醒夢行者（Waking Dream）", desc: "拾取查尤拉火焰獲得增傷與立即回復護盾" },
      { step: 4, name: "靈魂吸取（Instant Mana/ES Leech）", desc: "魔力偷取同時立即回復能量護盾，續戰無敵" }
    ],
    keystones: [
      { name: "異靈之體（Chaos Inoculation）", adopt: 74, note: "配合查尤拉瞬吸護盾，幾乎免疫所有非秒殺傷害" },
      { name: "狂熱誓言（Zealot's Oath）", adopt: 36, note: "進一步強化護盾再生速度" }
    ],
    gear: [
      { slot: "武器", name: "高攻速高暴擊細杖（稀有）", rarity: "rare", adopt: 92, affixes: ["高基礎物理傷害與攻速", "基礎暴擊率 +3.5% 以上", "近戰技能等級 +4"] },
      { slot: "胸甲", name: "純能量護盾或閃盾胸甲（稀有）", rarity: "rare", adopt: 90, affixes: ["能量護盾 750+ 或 閃避 1200/護盾 450", "雙元素抗性"] },
      { slot: "頭盔", name: "高護盾頭冠（稀有）", rarity: "rare", adopt: 85, affixes: ["最大能量護盾 400+", "智慧與全抗性"] },
      { slot: "手套", name: "偷取與攻速手套（稀有）", rarity: "rare", adopt: 87, affixes: ["物理攻擊偷取魔力（觸發瞬吸核心）", "攻擊速度與基礎暴擊"] },
      { slot: "腰帶", name: "智巧（Ingenuity）", rarity: "unique", adopt: 58, affixes: ["放大戒指的魔力偷取、智慧與點傷"] },
      { slot: "項鍊", name: "群星之兆（Astramentis）", rarity: "unique", adopt: 49, affixes: ["大幅補足智慧與敏捷需求，提升護盾上限"] }
    ],
    pros: [
      "瞬吸能量護盾搭配異靈之體，站樁硬吃頭目連招的容錯率極高",
      "混沌傷害極少遇到免疫怪物，異界地圖詞綴挑圖壓力極小"
    ],
    cons: [
      "核心武器細杖與高護盾裝備在熱門期價格偏高",
      "需要習慣撿取查尤拉火焰維持最高增傷覆蓋率"
    ]
  },
  {
    id: "martial-artist-whirling-assault",
    rank: 5,
    name: "迴旋襲擊墜落雷霆武聖",
    enName: "Whirling Assault & Falling Thunder Monk",
    baseClass: "僧侶",
    ascendancy: "武術家",
    ascendancyEn: "Martial Artist",
    tier: "T0",
    popularity: 7.9,
    players: 11280,
    damageType: "閃電 / 物理連招",
    defenseLayer: "雙高閃避 + 能量護盾",
    budget: "中",
    ratings: { clearSpeed: 96, bossing: 89, survivability: 87 },
    summary: "T0 近戰機動天花板！「迴旋襲擊」高速突進聚怪並產出暴擊球，接續「墜落雷霆」一擊清屏，結合武術家的雙防禦加成，刷圖爽感拉滿。",
    mainSkill: {
      name: "迴旋襲擊（Whirling Assault）",
      gemColor: "dex",
      supports: [
        { name: "快速攻擊 II（Rapid Attacks II）", color: "dex", adopt: 91 },
        { name: "充能打擊（Charge Infusion）", color: "int", adopt: 86 },
        { name: "閃電協調（Lightning Attunement）", color: "int", adopt: 81 },
        { name: "範圍擴大（Magnified Effect）", color: "int", adopt: 75 },
        { name: "近戰物理傷害（Melee Physical Damage）", color: "str", adopt: 68 }
      ]
    },
    secondarySkills: [
      { name: "墜落雷霆（Falling Thunder）", role: "消耗暴擊球全屏核爆", color: "dex" },
      { name: "冰霜之捷（Herald of Ice）", role: "連鎖清場", color: "spirit" },
      { name: "閃電之捷（Herald of Thunder）", role: "雙捷共振", color: "spirit" }
    ],
    ascendancyOrder: [
      { step: 1, name: "連招節奏（Combo Flow）", desc: "連續命中快速累積連招數與攻速" },
      { step: 2, name: "氣勁護體（Chi Barrier）", desc: "閃避值按比例轉化額外能量護盾" },
      { step: 3, name: "雷霆掌勁（Thunder Palm）", desc: "消耗暴擊球時附帶額外閃電穿透" },
      { step: 4, name: "無影步（Shadowless Step）", desc: "攻擊時獲得更高移速與相位移動" }
    ],
    keystones: [
      { name: "靈巧步伐（Acrobatics）", adopt: 64, note: "配合武術家高閃避與護盾達成極高有效血量" },
      { name: "異靈之體（Chaos Inoculation）", adopt: 41, note: "高配版本轉純護盾防禦" }
    ],
    gear: [
      { slot: "武器", name: "高元素點傷細杖（稀有）", rarity: "rare", adopt: 94, affixes: ["高物理與閃電點傷", "攻擊速度 +22%", "基礎暴擊率"] },
      { slot: "胸甲", name: "高閃避能量護盾裝（稀有）", rarity: "rare", adopt: 92, affixes: ["閃避 1300+ / 能量護盾 450+", "精魂 +40 以上"] },
      { slot: "手套", name: "攻速基礎暴擊手套（稀有）", rarity: "rare", adopt: 89, affixes: ["攻擊速度", "基礎暴擊率", "附加冰/電點傷"] },
      { slot: "項鍊", name: "群星之兆 / 全技能項鍊", rarity: "unique", adopt: 51, affixes: ["補齊高階細杖屬性需求", "或選擇 +2 近戰技能 + 精魂"] },
      { slot: "腰帶", name: "獵首（Headhunter）", rarity: "unique", adopt: 57, affixes: ["與迴旋襲擊高速清圖完美契合"] },
      { slot: "鞋子", name: "35% 移速閃避護盾鞋", rarity: "rare", adopt: 96, affixes: ["最高移動速度", "高閃避/護盾與抗性"] }
    ],
    pros: [
      "近戰中數一數二的清圖速度，連招流暢且視覺特效極具打擊感",
      "雙防禦（閃避+護盾）天然契合 1.0 終局防禦主流"
    ],
    cons: [
      "需要維持暴擊球與連招節奏，對操作專注度有一定要求",
      "對單體無小怪的長戰頭目需要特別配置產球手段"
    ]
  },
  {
    id: "assassin-bloodied-blade",
    rank: 6,
    name: "血腥之刃雙持匕首暴擊",
    enName: "Bloodied Blade Dual Dagger Crit",
    baseClass: "暗影刺客",
    ascendancy: "刺客",
    ascendancyEn: "Assassin",
    tier: "T1",
    popularity: 7.8,
    players: 11140,
    damageType: "物理 / 暴擊爆發",
    defenseLayer: "高閃避 + 暗影帷幕 + 高速位移",
    budget: "高",
    ratings: { clearSpeed: 91, bossing: 96, survivability: 76 },
    summary: "1.0 唯一自帶大量基礎暴擊率補償的昇華之一！雙持匕首配合「血腥之刃」與暴擊時施放，單體秒王上限極高，適合追求極致數字的老手。",
    mainSkill: {
      name: "血腥之刃（Bloodied Blade）",
      gemColor: "dex",
      supports: [
        { name: "暴擊傷害（Critical Damage）", color: "int", adopt: 94 },
        { name: "快速攻擊 II（Rapid Attacks II）", color: "dex", adopt: 89 },
        { name: "殘暴 II（Brutality II）", color: "str", adopt: 78 },
        { name: "無情（Ruthless）", color: "str", adopt: 71 },
        { name: "致命伏擊（Ambush）", color: "dex", adopt: 66 }
      ]
    },
    secondarySkills: [
      { name: "暴擊時施放（Cast on Critical）", role: "高頻觸發斬擊與印記", color: "spirit" },
      { name: "狙擊者印記（Sniper's Mark）", role: "放大暴擊倍數", color: "dex" },
      { name: "暗影帷幕（Shroud）", role: "核心減傷保命", color: "spirit" }
    ],
    ascendancyOrder: [
      { step: 1, name: "致命打擊（Deadly Infusion）", desc: "每顆暴擊球直接提供珍貴的基礎暴擊率（1.0 神技）" },
      { step: 2, name: "伏擊與刺殺（Ambush & Assassinate）", desc: "對滿血與低血敵人獲得大量暴擊傷害與撲殺" },
      { step: 3, name: "霧行者（Mistwalker）", desc: "暴擊時獲得靈巧，大幅提升閃避與移速" },
      { step: 4, name: "伺機而動（Opportunistic）", desc: "周圍僅有一名稀有/傳奇頭目時獲得更多傷害與減傷" }
    ],
    keystones: [
      { name: "靈巧步伐（Acrobatics）", adopt: 71, note: "刺客防禦核心，依賴閃避躲過致死傷害" },
      { name: "異靈之體（Chaos Inoculation）", adopt: 34, note: "極致高造價版本轉純 ES" }
    ],
    gear: [
      { slot: "武器", name: "雙持高基礎暴擊匕首（稀有）", rarity: "rare", adopt: 98, affixes: ["高物理點傷 + 攻速", "局部暴擊率 +4% 以上", "暴擊傷害加成"] },
      { slot: "手套", name: "高暴傷攻速手套（稀有）", rarity: "rare", adopt: 91, affixes: ["基礎暴擊率", "攻擊速度 +15%", "物理點傷"] },
      { slot: "胸甲", name: "高閃避高精魂皮甲（稀有）", rarity: "rare", adopt: 86, affixes: ["閃避 1600+", "精魂 +50（支撐 CoC）", "最大生命與抗性"] },
      { slot: "腰帶", name: "獵首 / 智巧", rarity: "unique", adopt: 63, affixes: ["大幅強化攻速與暴擊收益"] },
      { slot: "項鍊", name: "命運之抗爭（Defiance of Destiny）", rarity: "unique", adopt: 47, affixes: ["彌補刺客天生較脆的短板"] },
      { slot: "珠寶", name: "華麗裝飾（The Adorned）", rarity: "unique", adopt: 39, affixes: ["放大已汙染魔法珠寶的暴擊傷害與最大生命"] }
    ],
    pros: [
      "昇華自帶基礎暴擊率，完美克服 1.0 天賦樹暴擊率削弱",
      "單體爆發傷害名列全遊戲前茅，終局頭目戰秒殺能力極強"
    ],
    cons: [
      "身板偏脆，失誤吃招容易暴斃，對玩家走位要求高",
      "雙持頂級匕首與暴擊配件造價昂貴，不建議零預算直接起手"
    ]
  },
  {
    id: "gemling-attribute-stacker",
    rank: 7,
    name: "全屬性堆疊古靈軍團",
    enName: "Attribute-Stacking Gemling Legionnaire",
    baseClass: "傭兵",
    ascendancy: "古靈軍團",
    ascendancyEn: "Gemling Legionnaire",
    tier: "T0",
    popularity: 6.8,
    players: 9710,
    damageType: "全元素 / 物理混合",
    defenseLayer: "超高血量 + 高護甲 + 全最大抗性",
    budget: "高",
    ratings: { clearSpeed: 93, bossing: 97, survivability: 95 },
    summary: "公認的終局六邊形戰士！透過古靈軍團獨有的「雙倍屬性收益」與額外技能品質/等級加成，堆疊力敏智同時轉化出誇張的血量、攻速與範圍傷害。",
    mainSkill: {
      name: "電流碎片 / 冰霜齊射（Galvanic Shards）",
      gemColor: "dex",
      supports: [
        { name: "元素武裝（Elemental Armament）", color: "str", adopt: 90 },
        { name: "多重投射物（Scattershot）", color: "dex", adopt: 84 },
        { name: "快速攻擊 II（Rapid Attacks II）", color: "dex", adopt: 82 },
        { name: "閃電穿透（Lightning Penetration）", color: "int", adopt: 77 },
        { name: "寶石品質增幅（Lineage: Perfection）", color: "int", adopt: 61 }
      ]
    },
    secondarySkills: [
      { name: "風暴爆裂矢（Stormblast Bolts）", role: "對王主輸出", color: "dex" },
      { name: "灰燼之捷（Herald of Ash）", role: "清圖連鎖爆發", color: "spirit" },
      { name: "冰霜之捷（Herald of Ice）", role: "雙捷清圖", color: "spirit" }
    ],
    ascendancyOrder: [
      { step: 1, name: "強化效能（Enhanced Effectiveness）", desc: "力量/敏捷/智慧提供的基礎血量、命中、魔力收益翻倍" },
      { step: 2, name: "寶石鑲嵌（Gem Studded）", desc: "所有技能寶石獲得額外品質加成與等級" },
      { step: 3, name: "適應能力（Adaptive Capability）", desc: "允許以最高單一屬性滿足所有寶石屬性需求" },
      { step: 4, name: "複合抗性（Integrated Efficiency）", desc: "依據裝備寶石顏色提供高額最大元素抗性" }
    ],
    keystones: [
      { name: "心靈昇華（Mind Over Matter）", adopt: 46, note: "搭配高智慧帶來的海量魔力池作為第二血條" },
      { name: "堅定決心（Resolute Technique）", adopt: 28, note: "前期過渡用，後期轉暴擊" }
    ],
    gear: [
      { slot: "武器", name: "囚神杵（Pillar of the Caged God）或高階十字弓", rarity: "unique", adopt: 67, affixes: ["依力量/敏捷/智慧線性放大武器傷害、攻速與範圍"] },
      { slot: "項鍊", name: "群星之兆（Astramentis）", rarity: "unique", adopt: 84, affixes: ["+100 以上全屬性，古靈屬性流絕對核心"] },
      { slot: "腰帶", name: "智巧（Ingenuity）", rarity: "unique", adopt: 76, affixes: ["放大雙戒指的全屬性與元素點傷"] },
      { slot: "手套", name: "智慧與敏捷點傷手套（稀有/傳奇）", rarity: "unique", adopt: 73, affixes: ["每 10 點智慧附加閃電傷害", "每 25 點敏捷提升攻速"] },
      { slot: "胸甲", name: "高屬性複合胸甲（稀有）", rarity: "rare", adopt: 88, affixes: ["力量 +50 / 敏捷 +50 / 智慧 +50", "高最大生命與精魂"] },
      { slot: "戒指", name: "雙全屬性突破戒（稀有）", rarity: "rare", adopt: 95, affixes: ["全屬性 +25、雙單屬性 +45", "全元素抗性"] }
    ],
    pros: [
      "傷害與坦度同步隨屬性成長，成型後幾乎沒有短板，通吃一切終局內容",
      "可玩性極高，能自由搭配十字弓或細杖武器體系"
    ],
    cons: [
      "畢業核心（群星之兆 + 高 Roll 智巧）屬於全服最貴的追夢級裝備",
      "前期未湊齊屬性轉傷配件時傷害偏平庸"
    ]
  },
  {
    id: "infernalist-raging-spirits",
    rank: 8,
    name: "憤怒狂靈幽魂召喚獄火師",
    enName: "Raging Spirits & Spectres Infernalist",
    baseClass: "女巫",
    ascendancy: "獄火師",
    ascendancyEn: "Infernalist",
    tier: "T1",
    popularity: 6.3,
    players: 9000,
    damageType: "火焰 / 召喚物混合",
    defenseLayer: "地獄犬分傷 + 高能量護盾 + 格擋",
    budget: "低",
    ratings: { clearSpeed: 84, bossing: 90, survivability: 94 },
    summary: "最安逸的「走位看戲」流派！召喚忠誠地獄犬分擔 20% 傷害，搭配「憤怒狂靈」與終局強力幽魂（如 Velgoth），雙手解放輕鬆攻略高階地圖。",
    mainSkill: {
      name: "憤怒狂靈（Raging Spirits）",
      gemColor: "int",
      supports: [
        { name: "召喚物傷害（Minion Damage）", color: "int", adopt: 94 },
        { name: "火焰注入（Fire Infusion）", color: "str", adopt: 88 },
        { name: "多重打擊（Martial Tempo）", color: "dex", adopt: 85 },
        { name: "地獄軍團（Infernal Legion）", color: "int", adopt: 76 },
        { name: "元素集中（Elemental Focus）", color: "int", adopt: 69 }
      ]
    },
    secondarySkills: [
      { name: "召喚幽魂（Bind Spectre - Velgoth）", role: "主力常駐輸出大軍", color: "spirit" },
      { name: "火牆（Flame Wall）", role: "快速觸發狂靈並附加火傷", color: "int" },
      { name: "召喚物死亡時施放（Cast on Minion Death）", role: "30 精魂低成本自動轟炸", color: "spirit" }
    ],
    ascendancyOrder: [
      { step: 1, name: "忠誠地獄犬（Loyal Hellhound）", desc: "召喚地獄犬吸收 20% 所受擊中傷害並點燃敵人" },
      { step: 2, name: "煉獄之火（Altered Flesh）", desc: "將部分物理與冰閃傷害轉為火焰傷害承受，大幅減壓" },
      { step: 3, name: "貝達特的意志（Beidat's Will）", desc: "保留部分最大生命轉化為高額精魂上限，多招大量召喚物" },
      { step: 4, name: "貝達特之手（Beidat's Hand）", desc: "保留最大生命換取巨額最大能量護盾" }
    ],
    keystones: [
      { name: "靈能神盾（Necromantic Aegis）", adopt: 41, note: "將盾牌屬性分享給召喚物，追求極限傷害用" },
      { name: "狂熱誓言（Zealot's Oath）", adopt: 53, note: "強化高護盾獄火師的持續回復能力" }
    ],
    gear: [
      { slot: "武器", name: "召喚物等級 +4 權杖（稀有）", rarity: "rare", adopt: 96, affixes: ["所有召喚物技能等級 +4~+5", "精魂增加 +55% 以上", "友軍傷害與攻速光環"] },
      { slot: "副手", name: "馬胡索特爾的陰謀 / 高格擋盾", rarity: "unique", adopt: 54, affixes: ["堆滿格擋率與最高能量護盾"] },
      { slot: "胸甲", name: "烈焰之袍（Cloak of Flame）或高精魂護盾甲", rarity: "unique", adopt: 66, affixes: ["將 40% 物理傷害轉為火焰傷害", "搭配獄火師昇華達成極致物理減傷"] },
      { slot: "頭盔", name: "召喚物等級 +2 頭冠（稀有）", rarity: "rare", adopt: 91, affixes: ["所有召喚物技能等級 +2", "最大能量護盾與抗性"] },
      { slot: "項鍊", name: "召喚物等級 +3 精魂項鍊（稀有）", rarity: "rare", adopt: 89, affixes: ["所有召喚物技能 +2~+3", "精魂 +45 以上"] },
      { slot: "珠寶", name: "召喚物傷害與精魂保留珠寶", rarity: "rare", adopt: 85, affixes: ["召喚物造成額外傷害與攻速", "最大能量護盾百分比"] }
    ],
    pros: [
      "操作門檻最低，召喚物自動索敵並幫忙擋彈幕，極度適合新手與休閒玩家",
      "物理轉火搭配地獄犬分傷，生存能力在法系中名列前茅"
    ],
    cons: [
      "清圖節奏受限於召喚物 AI 與移動速度，不如頂級弓手與武術家快",
      "1.0 版本對部分召喚物基礎傷害進行了微調，極限秒王需要 +5 權杖支撐"
    ]
  },
  {
    id: "deadeye-lightning-arrow",
    rank: 9,
    name: "閃電箭矢順風銳眼",
    enName: "Lightning Arrow Tailwind Deadeye",
    baseClass: "遊俠",
    ascendancy: "銳眼",
    ascendancyEn: "Deadeye",
    tier: "T1",
    popularity: 5.4,
    players: 7710,
    damageType: "閃電 / 元素弓",
    defenseLayer: "極致移速 + 高閃避 + 遠程先手清場",
    budget: "中",
    ratings: { clearSpeed: 98, bossing: 85, survivability: 78 },
    summary: "經典不敗的刷圖之王！「順風」賦予全遊戲最快的行動與移動速度，搭配「閃電箭矢」與避雷針連招，專為高效刷通貨與異界速通而生。",
    mainSkill: {
      name: "閃電箭矢（Lightning Arrow）",
      gemColor: "dex",
      supports: [
        { name: "閃電協調（Lightning Attunement）", color: "int", adopt: 92 },
        { name: "連鎖（Chain）", color: "dex", adopt: 84 },
        { name: "快速攻擊 II（Rapid Attacks II）", color: "dex", adopt: 88 },
        { name: "元素武裝（Elemental Armament）", color: "str", adopt: 81 },
        { name: "遠射（Longshot）", color: "dex", adopt: 72 }
      ]
    },
    secondarySkills: [
      { name: "引雷針（Lightning Rod）", role: "對王高頻感電引爆", color: "dex" },
      { name: "冰霜之捷（Herald of Ice）", role: "清屏連鎖爆炸", color: "spirit" },
      { name: "狂風舞者（Wind Dancer）", role: "閃避疊層保命", color: "spirit" }
    ],
    ascendancyOrder: [
      { step: 1, name: "順風凝聚（Gathering Winds）", desc: "使用技能疊加順風，最高提供巨額行動速度與閃避" },
      { step: 2, name: "無盡彈藥（Endless Munitions）", desc: "技能額外發射投射物，刷圖覆蓋面積翻倍" },
      { step: 3, name: "風之守護（Wind Ward）", desc: "依順風層數獲得高額承受傷害減免" },
      { step: 4, name: "銳利印記（Called Shots）", desc: "大幅強化印記效果，提升對單體頭目爆發" }
    ],
    keystones: [
      { name: "靈巧步伐（Acrobatics）", adopt: 76, note: "銳眼核心防禦，配合順風高閃避避開致命技" }
    ],
    gear: [
      { slot: "武器", name: "雙弦高元素點傷長弓 / 裂風（Windripper）", rarity: "rare", adopt: 94, affixes: ["高物理與閃電點傷", "額外發射 1~2 支箭矢", "攻速與基礎暴擊率"] },
      { slot: "副手", name: "高階點傷箭袋（稀有）", rarity: "rare", adopt: 98, affixes: ["弓類攻擊傷害 +40%", "投射物技能等級 +2", "攻擊速度與元素點傷"] },
      { slot: "胸甲", name: "純高閃避獵衣（稀有）", rarity: "rare", adopt: 90, affixes: ["閃避值 2000+", "最大生命與雙抗性", "精魂 +35"] },
      { slot: "腰帶", name: "獵首（Headhunter）", rarity: "unique", adopt: 68, affixes: ["速刷異界的靈魂裝備，讓移速與清圖效率突破天際"] },
      { slot: "手套", name: "雙點傷攻速手套（稀有）", rarity: "rare", adopt: 92, affixes: ["附加冰/電點傷", "攻擊速度 +14%", "暴擊率"] },
      { slot: "鞋子", name: "35% 移速高閃避靴（稀有）", rarity: "rare", adopt: 97, affixes: ["最高移速詞綴", "最大生命與抗性"] }
    ],
    pros: [
      "全遊戲數一數二的清圖與刷圖效率，刷通貨首選流派",
      "順風手感極佳，邊走邊射極度暢快"
    ],
    cons: [
      "偏重閃避與先手擊殺，一旦閃避失敗容錯率較低",
      "頂級雙弦弓與 +2 箭袋在開季中期競爭激烈"
    ]
  },
  {
    id: "varashta-tri-element-sorceress",
    rank: 10,
    name: "三系精靈輪轉瓦拉什塔",
    enName: "Tri-Elemental Djinn Disciple of Varashta",
    baseClass: "女術者",
    ascendancy: "瓦拉什塔門徒",
    ascendancyEn: "Disciple of Varashta",
    tier: "T0",
    popularity: 5.1,
    players: 7290,
    damageType: "冰 / 火 / 雷三元素",
    defenseLayer: "超高能量護盾 + 心靈昇華",
    budget: "中",
    ratings: { clearSpeed: 91, bossing: 93, survivability: 84 },
    summary: "1.0 法系天花板！透過瓦拉什塔門徒專屬的冰火雷三系精靈指令連攜，完美觸發元素曝曬與高頻「元素異常時施放」，兼具華麗視覺與極高終局傷害。",
    mainSkill: {
      name: "精靈指令：元素風暴（Djinn Command）",
      gemColor: "int",
      supports: [
        { name: "受控破壞（Controlled Destruction）", color: "int", adopt: 90 },
        { name: "秘能節奏（Arcane Tempo）", color: "int", adopt: 87 },
        { name: "元素集中（Elemental Focus）", color: "int", adopt: 79 },
        { name: "範圍擴大（Magnified Effect）", color: "int", adopt: 75 },
        { name: "精準施法（Considered Casting）", color: "int", adopt: 68 }
      ]
    },
    secondarySkills: [
      { name: "元素異常時施放（Cast on Elemental Ailment）", role: "自動連發彗星與雷暴", color: "spirit" },
      { name: "大法師（Archmage）", role: "依魔力上限附加巨額雷傷", color: "spirit" },
      { name: "元素要害（Elemental Weakness）", role: "大幅降低三元素抗性", color: "int" }
    ],
    ascendancyOrder: [
      { step: 1, name: "三靈契約（Tri-Djinn Pact）", desc: "依序施放冰火雷法術可輪流強化下一系精靈傷害" },
      { step: 2, name: "元素共鳴（Elemental Resonance）", desc: "異常狀態持續時間與效果大幅提升" },
      { step: 3, name: "秘能護罩（Arcane Aegis）", desc: "施放精靈指令後立即啟動能量護盾充能" },
      { step: 4, name: "瓦拉什塔之怒（Wrath of Varashta）", desc: "三系精靈同時協同發動大範圍元素終結技" }
    ],
    keystones: [
      { name: "心靈昇華（Mind Over Matter）", adopt: 69, note: "配合大法師高魔力流派提供極高有效血量" },
      { name: "異靈之體（Chaos Inoculation）", adopt: 58, note: "徹底免疫混沌傷害，專注堆高護盾與魔力" }
    ],
    gear: [
      { slot: "武器", name: "全法術等級 +4 魔杖（稀有）", rarity: "rare", adopt: 95, affixes: ["所有法術技能等級 +4~+5", "施法速度 +25%", "法術傷害與最大魔力"] },
      { slot: "副手", name: "高護盾法器（Focus）", rarity: "rare", adopt: 91, affixes: ["所有法術技能等級 +2", "最大能量護盾 350+", "施法速度"] },
      { slot: "胸甲", name: "時光裂片（Temporalis）或純 ES 法袍", rarity: "unique", adopt: 52, affixes: ["大幅縮短精靈指令與瞬移冷卻時間"] },
      { slot: "項鍊", name: "法術等級 +3 高魔力項鍊", rarity: "rare", adopt: 88, affixes: ["所有法術技能 +3", "精魂 +45", "魔力回復率"] },
      { slot: "戒指", name: "雙高魔力施速戒（稀有）", rarity: "rare", adopt: 93, affixes: ["最大魔力 +150 以上", "施法速度與全抗性"] },
      { slot: "珠寶", name: "信仰稜鏡（Prism of Belief）", rarity: "unique", adopt: 48, affixes: ["核心法術等級 +2~+3"] }
    ],
    pros: [
      "法系中清圖與打王最為均衡的流派，元素爆發極具爽感",
      "不依賴單一元素，遇到高抗性地圖詞綴依然遊刃有餘"
    ],
    cons: [
      "本體偏脆，未轉異靈之體前需謹慎控制魔力池避免空魔暴斃",
      "需要熟悉三系法術循環節奏以維持最高增傷"
    ]
  },
  {
    id: "titan-heavy-slam",
    rank: 11,
    name: "碎地重擊高甲泰坦",
    enName: "Earthshatter / Stampede Slam Titan",
    baseClass: "戰士",
    ascendancy: "泰坦",
    ascendancyEn: "Titan",
    tier: "T0",
    popularity: 4.6,
    players: 6570,
    damageType: "純物理 / 火焰餘震",
    defenseLayer: "超高護甲 + 滿格擋 + 暈眩控場",
    budget: "低",
    ratings: { clearSpeed: 82, bossing: 94, survivability: 97 },
    summary: "硬派近戰玩家的終極浪漫！泰坦憑藉「小型天賦效果放大 50%」與恐怖的暈眩倍率，能將高難度終局頭目直接敲暈後一鎚帶走，坦度冠絕全服。",
    mainSkill: {
      name: "完美打擊 / 碎地重擊（Sunder / Hammer of the Gods）",
      gemColor: "str",
      supports: [
        { name: "重擊（Heft）", color: "str", adopt: 92 },
        { name: "餘震（Aftershock）", color: "str", adopt: 89 },
        { name: "殘暴 II（Brutality II）", color: "str", adopt: 86 },
        { name: "破甲（Armour Explosion）", color: "str", adopt: 81 },
        { name: "致命拳擊（Fist of War）", color: "str", adopt: 78 }
      ]
    },
    secondarySkills: [
      { name: "眾神之錘（Hammer of the Gods）", role: "頭目暈眩後的核彈斬殺技", color: "str" },
      { name: "煉獄戰吼（Infernal Cry）", role: "強化下次重擊並引爆屍體", color: "str" },
      { name: "灰燼之捷（Herald of Ash）", role: "清怪補傷", color: "spirit" }
    ],
    ascendancyOrder: [
      { step: 1, name: "破碎衝擊（Crushing Impacts）", desc: "所有擊中皆為重度暈眩，輕鬆打斷頭目動作" },
      { step: 2, name: "驚人力量（Surprising Strength）", desc: "對重度暈眩的敵人造成 40% 更多傷害" },
      { step: 3, name: "巨神血脈（Hulking Form）", desc: "所有小型被動天賦效果提升 50%，全屬性與護甲暴漲" },
      { step: 4, name: "大地之子（Earthbreaker）", desc: "重擊技能額外觸發範圍餘震" }
    ],
    keystones: [
      { name: "巨人之血（Giant's Blood）", adopt: 82, note: "單手舉雙手大錘配高格擋塔盾，泰坦標配" },
      { name: "堅定決心（Resolute Technique）", adopt: 79, note: "不走暴擊，純堆高額物理基傷與暈眩倍數" }
    ],
    gear: [
      { slot: "武器", name: "高物理大傷雙手錘（稀有）", rarity: "rare", adopt: 98, affixes: ["高物理傷害 +180%", "近戰技能等級 +5~+7", "降低屬性需求（配巨人之血）"] },
      { slot: "副手", name: "高格擋生命塔盾（稀有）", rarity: "rare", adopt: 89, affixes: ["格擋率 +40% 以上", "高護甲與最大生命", "全元素抗性"] },
      { slot: "胸甲", name: "純高護甲板甲（稀有）", rarity: "rare", adopt: 94, affixes: ["護甲值 2400+", "最大生命 +160", "物理傷害減免"] },
      { slot: "項鍊", name: "命運之抗爭（Defiance of Destiny）", rarity: "unique", adopt: 64, affixes: ["搭配高護甲與滿格擋達成幾乎不死之身"] },
      { slot: "手套", name: "物理點傷近戰等級手套", rarity: "rare", adopt: 90, affixes: ["近戰技能等級 +2", "最大生命與力量"] },
      { slot: "腰帶", name: "高生命三抗重革腰帶", rarity: "rare", adopt: 83, affixes: ["力量 +50", "最大生命 +140", "高護甲與抗性"] }
    ],
    pros: [
      "全服最頂尖的生存坦度，面對高傷頭目幾乎不會被一擊秒殺",
      "不吃暴擊裝備，拓荒與中期造價極度親民"
    ],
    cons: [
      "攻擊前搖較長，清圖速度與機動性明顯慢於弓手與武術家",
      "巨人之血對力量要求極高，裝備需優先找力量與降低屬性需求"
    ]
  },
  {
    id: "spirit-walker-lightning-spear",
    rank: 12,
    name: "閃電矛野獸光環魂靈行者",
    enName: "Lightning Spear & Beast Aura Spirit Walker",
    baseClass: "女獵人",
    ascendancy: "魂靈行者",
    ascendancyEn: "Spirit Walker",
    tier: "T0",
    popularity: 4.2,
    players: 6000,
    damageType: "閃電 / 物理長矛",
    defenseLayer: "極高移速 + 閃避 + 首領野獸常駐光環",
    budget: "中",
    ratings: { clearSpeed: 97, bossing: 88, survivability: 84 },
    summary: "兼具近戰突進與遠程投擲的雙修機動王者！魂靈行者可馴服地圖中的稀有首領野獸，將其強力詞綴轉化為永久常駐光環，搭配閃電矛連鎖全屏清怪。",
    mainSkill: {
      name: "閃電矛（Lightning Spear）",
      gemColor: "dex",
      supports: [
        { name: "閃電協調（Lightning Attunement）", color: "int", adopt: 93 },
        { name: "分裂投射（Fork）", color: "dex", adopt: 86 },
        { name: "快速攻擊 II（Rapid Attacks II）", color: "dex", adopt: 84 },
        { name: "暴擊傷害（Critical Damage）", color: "int", adopt: 75 },
        { name: "感電增幅（Overcharge）", color: "int", adopt: 71 }
      ]
    },
    secondarySkills: [
      { name: "旋風撕裂（Whirlwind Slash）", role: "近戰位移與聚怪", color: "dex" },
      { name: "馴服首領野獸（Tame Alpha Beast）", role: "永久竊取首領強力光環", color: "spirit" },
      { name: "冰霜之捷（Herald of Ice）", role: "配合閃電矛碎冰清場", color: "spirit" }
    ],
    ascendancyOrder: [
      { step: 1, name: "靈獸契約（Spirit Bond）", desc: "馴服稀有野獸並將其光環永久共享給角色" },
      { step: 2, name: "疾風長矛（Gale Spear）", desc: "投擲長矛時額外獲得攻速與投射物速度" },
      { step: 3, name: "野性迅捷（Feral Swiftness）", desc: "大幅提升移動速度與閃避翻滾距離" },
      { step: 4, name: "靈魂共振（Soul Resonance）", desc: "每多 50 點精魂上限額外提升元素傷害" }
    ],
    keystones: [
      { name: "靈巧步伐（Acrobatics）", adopt: 67, note: "配合高閃避與極快移速拉開安全距離" }
    ],
    gear: [
      { slot: "武器", name: "高 DPS 基礎暴擊長矛（稀有）", rarity: "rare", adopt: 96, affixes: ["高物理與閃電點傷", "攻擊速度 +20%", "高基礎暴擊率"] },
      { slot: "副手", name: "輕盾 / 招架圓盾（稀有）", rarity: "rare", adopt: 82, affixes: ["高閃避與招架反擊加成", "精魂與元素抗性"] },
      { slot: "胸甲", name: "高精魂閃避皮甲（稀有）", rarity: "rare", adopt: 91, affixes: ["精魂 +55 以上（維持多野獸光環）", "高閃避與最大生命"] },
      { slot: "項鍊", name: "精魂 +50 投射物項鍊（稀有）", rarity: "rare", adopt: 89, affixes: ["精魂 +50", "所有投射物技能 +2", "移動速度或暴傷"] },
      { slot: "腰帶", name: "獵首 / 智巧", rarity: "unique", adopt: 59, affixes: ["進一步擴大速刷與戒指點傷優勢"] },
      { slot: "鞋子", name: "35% 移速閃避靴（稀有）", rarity: "rare", adopt: 96, affixes: ["最高移動速度", "抗性與閃避值"] }
    ],
    pros: [
      "近遠雙修手感極為靈活，清圖移速與連鎖範圍名列前茅",
      "馴服極品詞綴野獸（如加速、無敵光環、額外元素傷）能帶來巨大戰力紅利"
    ],
    cons: [
      "高度依賴精魂上限裝備，配裝時需精打細算精魂保留量",
      "尋找理想詞綴的稀有野獸需要花費一點刷圖時間"
    ]
  },
  {
    id: "pathfinder-poison-conc",
    rank: 13,
    name: "劇毒箭雨混沌追獵者",
    enName: "Poisonburst Arrow & Gas Arrow Pathfinder",
    baseClass: "遊俠",
    ascendancy: "追獵者",
    ascendancyEn: "Pathfinder",
    tier: "T0",
    popularity: 3.8,
    players: 5430,
    damageType: "混沌 / 中毒持續傷害",
    defenseLayer: "內建衝刺機動 + 高閃避 + 藥劑永續回復",
    budget: "低",
    ratings: { clearSpeed: 93, bossing: 89, survivability: 88 },
    summary: "擁有全遊戲最順手的內建衝刺與藥劑無限充能！透過「毒氣箭矢」與追獵者專屬中毒擴散，無須昂貴暴擊裝備即可在 T15+ 地圖輕鬆邊跑邊毒殺全場。",
    mainSkill: {
      name: "毒氣箭矢 / 劇毒爆裂箭（Gas Arrow / Poisonburst）",
      gemColor: "dex",
      supports: [
        { name: "致命毒素（Deadly Poison）", color: "dex", adopt: 94 },
        { name: "腐蝕擴散（Corrosion）", color: "dex", adopt: 89 },
        { name: "多重投射物（Scattershot）", color: "dex", adopt: 85 },
        { name: "凋零之觸（Withering Touch）", color: "int", adopt: 81 },
        { name: "混沌灌注（Chaos Infusion）", color: "int", adopt: 76 }
      ]
    },
    secondarySkills: [
      { name: "藤蔓箭矢（Vine Arrow）", role: "減速與持續混沌增傷", color: "dex" },
      { name: "絕望詛咒（Despair）", role: "大幅降低怪物混沌抗性", color: "int" },
      { name: "瘟疫使者（Plague Bearer）", role: "儲存毒素爆發清圖", color: "spirit" }
    ],
    ascendancyOrder: [
      { step: 1, name: "傳染性毒素（Contagious Contamination）", desc: "敵人死亡時將最高層數的中毒擴散給周圍怪物" },
      { step: 2, name: "劇毒疊層（Overwhelming Toxicity）", desc: "允許在目標身上同時疊加雙倍中毒層數" },
      { step: 3, name: "疾行步伐（Running Assault）", desc: "使用技能時大幅降低移動速度懲罰，邊跑邊射極致絲滑" },
      { step: 4, name: "不竭藥劑（Enduring Elixirs）", desc: "生命藥劑效果在滿血時不會中斷，極大強化續戰力" }
    ],
    keystones: [
      { name: "靈巧步伐（Acrobatics）", adopt: 73, note: "搭配高閃避與持續回血藥劑提供極佳容錯率" }
    ],
    gear: [
      { slot: "武器", name: "高物理/混沌點傷弓（稀有）", rarity: "rare", adopt: 95, affixes: ["高物理點傷（轉化中毒基傷）", "投射物技能等級 +4", "攻擊速度"] },
      { slot: "副手", name: "投射物等級混沌箭袋（稀有）", rarity: "rare", adopt: 93, affixes: ["投射物技能等級 +2", "弓類傷害與攻速", "附加物理點傷"] },
      { slot: "胸甲", name: "純高閃避獵衣（稀有）", rarity: "rare", adopt: 90, affixes: ["閃避值 1800+", "最大生命與混沌抗性", "精魂 +30"] },
      { slot: "項鍊", name: "投射物等級 +2 藥劑項鍊", rarity: "rare", adopt: 84, affixes: ["所有投射物技能 +2", "藥劑充能獲取率", "最大生命"] },
      { slot: "腰帶", name: "高生命藥劑增益腰帶 / 智巧", rarity: "rare", adopt: 79, affixes: ["藥劑恢復量提升", "雙元素抗性與最大生命"] },
      { slot: "鞋子", name: "35% 移速閃避鞋（稀有）", rarity: "rare", adopt: 96, affixes: ["移動速度 30%~35%", "高閃避與抗性"] }
    ],
    pros: [
      "完全不依賴 1.0 昂貴的暴擊裝備，拓荒與低預算期表現極為亮眼",
      "中毒擴散搭配低移速懲罰，刷圖體感流暢且安全"
    ],
    cons: [
      "持續傷害需要短暫疊層出傷，無法像暴擊流派一樣一擊秒殺頭目",
      "後期追求極限單體秒傷需要高點傷物理弓與滿品質凋零輔助"
    ]
  },
  {
    id: "oracle-entangle-totem",
    rank: 14,
    name: "糾纏根須衝擊波圖騰先知",
    enName: "Entangle & Shockwave Totems Oracle",
    baseClass: "德魯伊",
    ascendancy: "天啟先知",
    ascendancyEn: "Oracle",
    tier: "T0",
    popularity: 2.7,
    players: 3860,
    damageType: "物理 / 自然法術圖騰",
    defenseLayer: "圖騰嘲諷吸怪 + 高生命護甲 + 緩速控場",
    budget: "低",
    ratings: { clearSpeed: 86, bossing: 91, survivability: 93 },
    summary: "零預算開荒神選！結合德魯伊「糾纏根須」的全場定身緩速與「衝擊波圖騰」自動範圍轟炸，圖騰幫你坦怪輸出，天啟先知的預言增益更讓傷害穩步起飛。",
    mainSkill: {
      name: "衝擊波圖騰（Shockwave Totem）",
      gemColor: "str",
      supports: [
        { name: "殘暴 II（Brutality II）", color: "str", adopt: 91 },
        { name: "範圍擴大（Magnified Effect）", color: "int", adopt: 86 },
        { name: "過度充能圖騰（Overabundance）", color: "str", adopt: 84 },
        { name: "快速攻擊 II（Rapid Attacks II）", color: "dex", adopt: 79 },
        { name: "破甲震盪（Armour Break）", color: "str", adopt: 72 }
      ]
    },
    secondarySkills: [
      { name: "糾纏根須（Entangle）", role: "大範圍定身緩速與持續物理傷", color: "int" },
      { name: "先祖戰士圖騰（Ancestral Warrior Totem）", role: "對王補強爆發輸出", color: "str" },
      { name: "自然祝福光環（Nature's Boon）", role: "精魂常駐回血與減傷", color: "spirit" }
    ],
    ascendancyOrder: [
      { step: 1, name: "自然低語（Whisper of the Wilds）", desc: "圖騰與自然法術獲得額外上限與施放速度" },
      { step: 2, name: "命運預視（Foresight）", desc: "週期性預判敵人攻擊，賦予高額減傷與必中增益" },
      { step: 3, name: "根脈共鳴（Root Resonance）", desc: "被糾纏根須影響的敵人承受更多物理與法術傷害" },
      { step: 4, name: "先知天啟（Oracle's Awakening）", desc: "圖騰繼承角色部分魔力回復與生命再生，極難被摧毀" }
    ],
    keystones: [
      { name: "先祖魂約（Ancestral Bond）", adopt: 84, note: "額外增加可召喚圖騰上限，圖騰流核心基石" },
      { name: "心靈昇華（Mind Over Matter）", adopt: 48, note: "配合高魔力池吸收高階頭目傷害" }
    ],
    gear: [
      { slot: "武器", name: "物理/近戰技能 +5 雙手杖或單手錘（稀有）", rarity: "rare", adopt: 94, affixes: ["所有物理或近戰技能等級 +5", "圖騰放置速度", "高魔力回復（應對 1.0 圖騰魔耗）"] },
      { slot: "盾牌", name: "高格擋護甲盾（稀有）", rarity: "rare", adopt: 82, affixes: ["格擋率 +35% 以上", "最大生命與護甲", "全元素抗性"] },
      { slot: "胸甲", name: "護甲能量護盾複合甲（稀有）", rarity: "rare", adopt: 88, affixes: ["高護甲 + 能量護盾", "最大生命 +140", "精魂 +35"] },
      { slot: "項鍊", name: "物理/近戰技能 +3 魔回項鍊", rarity: "rare", adopt: 90, affixes: ["所有近戰/物理技能 +2~+3", "魔力回復率 +40% 以上"] },
      { slot: "戒指", name: "雙高魔力回復與抗性戒（稀有）", rarity: "rare", adopt: 92, affixes: ["魔力回復率", "最大生命與雙抗性"] },
      { slot: "鞋子", name: "30%+ 移速生命護甲鞋", rarity: "rare", adopt: 95, affixes: ["移動速度", "最大生命與雙抗"] }
    ],
    pros: [
      "開荒對裝備幾乎零需求，靠技能等級與圖騰即可一路推到高階紅圖",
      "糾纏根須控場配圖騰嘲諷，讓走位與打王壓力大幅下降"
    ],
    cons: [
      "1.0 版本增加圖騰魔力消耗，配裝必須重視魔力回復率與魔力池",
      "需要插圖騰等它出手，清圖爆發感不如直接攻擊型職業"
    ]
  },
  {
    id: "duelist-cyclone-bleed",
    rank: 15,
    name: "純旋風斬破甲雙手劍",
    enName: "Pure Cyclone Armour-Break Duelist",
    baseClass: "決鬥者",
    ascendancy: "兵器大師",
    ascendancyEn: "Master at Arms",
    tier: "T0",
    popularity: 4.9,
    players: 7000,
    damageType: "純物理 / 破甲斬擊",
    defenseLayer: "移動中持續吸血 + 高護甲",
    budget: "低",
    ratings: { clearSpeed: 94, bossing: 88, survivability: 87 },
    summary: "最純粹的「右鍵一路轉到底」旋風斬拓荒流派！利用兵器大師攻速與武器範圍加成，全程邊移動邊轉圈破甲吸血，手感極度絲滑。",
    mainSkill: {
      name: "旋風斬（Cyclone）",
      gemColor: "dex",
      supports: [
        { name: "殘暴 II（Brutality II）", color: "str", adopt: 91 },
        { name: "快速攻擊 II（Rapid Attacks II）", color: "dex", adopt: 88 },
        { name: "範圍擴大（Magnified Effect）", color: "int", adopt: 85 },
        { name: "破甲（Armour Break）", color: "str", adopt: 79 },
        { name: "生命偷取（Life Leech）", color: "str", adopt: 72 }
      ]
    },
    secondarySkills: [
      { name: "鮮血狂怒（Blood Rage）", role: "擊殺補攻速與狂怒球", color: "dex" },
      { name: "灰燼之捷（Herald of Ash）", role: "物理溢傷連鎖清怪", color: "spirit" },
      { name: "暗影帷幕（Shroud）", role: "防禦核心", color: "spirit" }
    ],
    ascendancyOrder: [
      { step: 1, name: "武器專精（Weapon Mastery）", desc: "提升雙手劍攻擊速度與旋風斬半徑" },
      { step: 2, name: "鋼鐵之勢（Iron Momentum）", desc: "持續引導旋風斬不斷疊加更多物理傷害" },
      { step: 3, name: "無瑕格架（Flawless Parry）", desc: "大幅強化近戰容錯與反擊傷害" },
      { step: 4, name: "百兵宗師（Grandmaster）", desc: "副手武器切換提供額外對王爆發" }
    ],
    keystones: [
      { name: "堅定決心（Resolute Technique）", adopt: 76, note: "不需煩惱命中與暴擊，開荒最穩" },
      { name: "巨人之血（Giant's Blood）", adopt: 51, note: "後期單手舉雙手劍配盾提升坦度" }
    ],
    gear: [
      { slot: "武器", name: "高物理攻速雙手劍（稀有）", rarity: "rare", adopt: 96, affixes: ["物理傷害 +160% 以上", "攻擊速度 +22%", "近戰技能等級 +4"] },
      { slot: "胸甲", name: "高護甲生命板甲（稀有）", rarity: "rare", adopt: 90, affixes: ["護甲 2000+", "最大生命 +140", "精魂 +35"] },
      { slot: "手套", name: "攻速吸血護手（稀有）", rarity: "rare", adopt: 88, affixes: ["攻擊速度 +14%", "物理偷取生命", "最大生命"] },
      { slot: "腰帶", name: "獵首 / 重革腰帶", rarity: "unique", adopt: 49, affixes: ["刷圖首選獵首，前期用高血三抗腰帶"] },
      { slot: "項鍊", name: "近戰等級 +2 物理項鍊", rarity: "rare", adopt: 83, affixes: ["所有近戰技能 +2", "最大生命與力量"] },
      { slot: "鞋子", name: "35% 移速護甲靴（稀有）", rarity: "rare", adopt: 95, affixes: ["移動速度 30%~35%（直接影響旋風移動速度）", "雙抗性"] }
    ],
    pros: [
      "單鍵移動輸出，刷圖過程幾乎不用停頓，手部負擔極低",
      "拓荒零門檻，換一把高物傷雙手劍就能輕鬆推上紅圖"
    ],
    cons: [
      "對高機動愛瞬移的頭目需要貼身追擊",
      "引導期間移動速度受懲罰，鞋子必須優先追求 35% 移速"
    ]
  },
  {
    id: "duelist-paladin-counter",
    rank: 16,
    name: "十字弓遠近雙修騎士",
    enName: "Crossbow & Parry Knight Duelist",
    baseClass: "決鬥者",
    ascendancy: "斷罪驍騎",
    ascendancyEn: "Knight",
    tier: "T1",
    popularity: 3.6,
    players: 5140,
    damageType: "物理 / 元素彈藥",
    defenseLayer: "高護甲 + 格擋減傷 + 決鬥者高機動",
    budget: "中",
    ratings: { clearSpeed: 91, bossing: 90, survivability: 90 },
    summary: "1.0 黑馬流派！結合決鬥者騎士昇華的超高防禦減傷與十字弓爆發彈藥，在遠距離安全火力壓制，近距離也能靠騎士防禦機制穩穩站樁。",
    mainSkill: {
      name: "穿甲矢 / 爆裂彈藥（Armour Piercing / Explosive Bolts）",
      gemColor: "dex",
      supports: [
        { name: "殘暴 II（Brutality II）", color: "str", adopt: 86 },
        { name: "快速裝填（Rapid Reload）", color: "dex", adopt: 89 },
        { name: "多重投射物（Scattershot）", color: "dex", adopt: 81 },
        { name: "元素武裝（Elemental Armament）", color: "str", adopt: 76 },
        { name: "精準射擊（Concentrated Effect）", color: "int", adopt: 68 }
      ]
    },
    secondarySkills: [
      { name: "高爆榴彈（Explosive Grenade）", role: "破甲後對王大範圍轟炸", color: "str" },
      { name: "灰燼之捷（Herald of Ash）", role: "強化群體清怪爆發", color: "spirit" },
      { name: "暗影帷幕（Shroud）", role: "額外防禦保障", color: "spirit" }
    ],
    ascendancyOrder: [
      { step: 1, name: "騎士誓言（Knight's Vow）", desc: "大幅提高護甲與元素減傷覆蓋率" },
      { step: 2, name: "破陣先鋒（Vanguard Assault）", desc: "移動後下次攻擊獲得高額更多傷害" },
      { step: 3, name: "鋼鐵壁壘（Iron Bulwark）", desc: "受到重擊時觸發短暫高額減傷護盾" },
      { step: 4, name: "榮耀裁決（Glorious Verdict）", desc: "對稀有與傳奇敵人附加額外物理穿甲與撲殺" }
    ],
    keystones: [
      { name: "鐵之反射（Iron Reflexes）", adopt: 62, note: "將敏捷閃避全數轉為高額護甲" }
    ],
    gear: [
      { slot: "武器", name: "高物理點傷雙膛十字弓（稀有）", rarity: "rare", adopt: 95, affixes: ["高物理點傷與攻速", "投射物技能等級 +5", "裝填速度"] },
      { slot: "胸甲", name: "護甲閃避複合胸甲（稀有）", rarity: "rare", adopt: 91, affixes: ["高雙防總和 2200+", "最大生命與精魂"] },
      { slot: "手套", name: "點傷攻速護手（稀有）", rarity: "rare", adopt: 89, affixes: ["攻擊速度", "物理/火焰點傷", "命中值"] },
      { slot: "腰帶", name: "智巧（Ingenuity）", rarity: "unique", adopt: 54, affixes: ["放大雙戒指物理點傷與抗性"] },
      { slot: "項鍊", name: "投射物等級 +2 生命項鍊", rarity: "rare", adopt: 84, affixes: ["所有投射物技能 +2", "精魂與最大生命"] },
      { slot: "鞋子", name: "35% 移速高護甲靴", rarity: "rare", adopt: 94, affixes: ["移動速度", "最大生命與三抗"] }
    ],
    pros: [
      "比一般遠程職業硬非常多，同時保有十字弓的高清圖速度",
      "劇情開荒與異界過渡極度順暢，容錯率高"
    ],
    cons: [
      "終局極限秒王傷害略低於專精輸出的戰術家與古靈軍團",
      "需要同時兼顧力量與敏捷裝備需求"
    ]
  },
  {
    id: "witch-lich-chaos-dot",
    rank: 17,
    name: "靈魂吸取瘟疫混沌巫妖",
    enName: "Essence Drain & Contagion Chaos Lich",
    baseClass: "女巫",
    ascendancy: "巫妖",
    ascendancyEn: "Lich",
    tier: "T0",
    popularity: 4.5,
    players: 6430,
    damageType: "混沌持續傷害（Chaos DoT）",
    defenseLayer: "永恆生命鎖血 + 超高能量護盾",
    budget: "低",
    ratings: { clearSpeed: 92, bossing: 87, survivability: 94 },
    summary: "1.0 公認最強零預算印鈔機！「瘟疫」搭配「靈魂吸取」一鍵連鎖傳染整張地圖，巫妖專屬「永恆生命」更讓護盾未破前血量絕對鎖死不掉。",
    mainSkill: {
      name: "靈魂吸取（Essence Drain）",
      gemColor: "int",
      supports: [
        { name: "受控破壞（Controlled Destruction）", color: "int", adopt: 93 },
        { name: "迅捷折磨（Swift Affliction）", color: "dex", adopt: 90 },
        { name: "混沌灌注（Chaos Infusion）", color: "int", adopt: 86 },
        { name: "連鎖（Chain）", color: "dex", adopt: 78 },
        { name: "凋零增幅（Withered Potency）", color: "int", adopt: 73 }
      ]
    },
    secondarySkills: [
      { name: "瘟疫（Contagion）", role: "死亡傳染全屏清怪核心", color: "int" },
      { name: "黑暗雕像圖騰（Dark Effigy）", role: "對王自動疊滿凋零增傷", color: "int" },
      { name: "絕望光環（Blasphemy + Despair）", role: "精魂常駐降混沌抗", color: "spirit" }
    ],
    ascendancyOrder: [
      { step: 1, name: "永恆生命（Eternal Life）", desc: "擁有能量護盾時生命值無法變動，免疫流血與穿透耗血" },
      { step: 2, name: "裂魂炸裂（Rupture the Soul）", desc: "被詛咒敵人死亡時有機率引發混沌血爆清屏" },
      { step: 3, name: "無魂之軀（Soulless Form）", desc: "依最大生命獲得高額基礎魔力回復，徹底免缺魔" },
      { step: 4, name: "邪惡威能（Unholy Might）", desc: "賦予額外混沌傷害並強化持續傷害倍率" }
    ],
    keystones: [
      { name: "異靈之體（Chaos Inoculation）", adopt: 44, note: "部分高 ES 配置改走純護盾路線" },
      { name: "狂熱誓言（Zealot's Oath）", adopt: 58, note: "強化能量護盾自動再生效率" }
    ],
    gear: [
      { slot: "武器", name: "混沌法術等級 +4 魔杖（稀有）", rarity: "rare", adopt: 96, affixes: ["所有混沌法術技能 +4~+5", "法術傷害 +90% 以上", "施法速度"] },
      { slot: "副手", name: "法術等級 +2 高護盾法器", rarity: "rare", adopt: 93, affixes: ["所有法術技能 +2", "能量護盾 350+", "混沌傷害"] },
      { slot: "胸甲", name: "純高能量護盾法袍（稀有）", rarity: "rare", adopt: 94, affixes: ["能量護盾 800+", "精魂 +40", "全元素抗性"] },
      { slot: "項鍊", name: "法術等級 +3 護盾項鍊", rarity: "rare", adopt: 90, affixes: ["所有法術技能 +2~+3", "最大能量護盾百分比"] },
      { slot: "頭盔", name: "純高 ES 頭冠（稀有）", rarity: "rare", adopt: 91, affixes: ["最大能量護盾 420+", "智慧與雙抗"] },
      { slot: "鞋子", name: "35% 移速高護盾鞋", rarity: "rare", adopt: 95, affixes: ["移動速度", "高能量護盾與抗性"] }
    ],
    pros: [
      "零裝備門檻即可爽刷 T15 地圖，混沌持續傷害不挑地圖詞綴",
      "永恆生命搭配高能量護盾與黑暗雕像，生存體驗極其舒適"
    ],
    cons: [
      "屬於持續傷害流派，打終局超級頭目需要較長輸出時間",
      "施放瘟疫 + 靈魂吸取屬於雙鍵連招，需要習慣節奏"
    ]
  },
  {
    id: "witch-bloodmage-crit",
    rank: 18,
    name: "鮮血暴擊電球血法師",
    enName: "Crit Spark & Blood Remnants Blood Mage",
    baseClass: "女巫",
    ascendancy: "血法師",
    ascendancyEn: "Blood Mage",
    tier: "T1",
    popularity: 2.9,
    players: 4140,
    damageType: "閃電 / 物理暴擊法術",
    defenseLayer: "雙倍溢出生命池 + 法術吸血",
    budget: "高",
    ratings: { clearSpeed: 90, bossing: 93, survivability: 89 },
    summary: "少數能將法術基礎暴擊率直接拉到 15% 的 1.0 暴擊黑科技！透過血法師溢出血球把生命上限撐到雙倍，搭配高頻暴擊法術吸血硬剛終局頭目。",
    mainSkill: {
      name: "電球 / 骨牢爆發（Spark / Bonestorm）",
      gemColor: "int",
      supports: [
        { name: "暴擊傷害（Critical Damage）", color: "int", adopt: 94 },
        { name: "秘能節奏（Arcane Tempo）", color: "int", adopt: 88 },
        { name: "穿透（Pierce）", color: "dex", adopt: 84 },
        { name: "閃電協調（Lightning Attunement）", color: "int", adopt: 79 },
        { name: "快速投射（Acceleration）", color: "dex", adopt: 74 }
      ]
    },
    secondarySkills: [
      { name: "暴擊時施放（Cast on Critical）", role: "高頻觸發冰霜彗星秒王", color: "spirit" },
      { name: "大法師（Archmage）", role: "大幅拉高法術點傷上限", color: "spirit" },
      { name: "導電詛咒（Conductivity）", role: "降低頭目閃電抗性", color: "int" }
    ],
    ascendancyOrder: [
      { step: 1, name: "生命虹吸（Sanguimancy）", desc: "暴擊掉落血球，拾取可將生命溢出至 200% 上限" },
      { step: 2, name: "鮮血法術吸血（Vitality Siphon）", desc: "所有法術傷害獲得 10% 生命偷取，瞬間滿血" },
      { step: 3, name: "血色穿刺（Sunder the Flesh）", desc: "所有法術基礎暴擊率固定為 15%，完美破除 1.0 暴擊削弱" },
      { step: 4, name: "鮮血倒刺（Gore Spike）", desc: "每 40 點最大生命提供額外暴擊傷害加成" }
    ],
    keystones: [
      { name: "心靈昇華（Mind Over Matter）", adopt: 48, note: "高魔力與雙倍血量雙重防禦" }
    ],
    gear: [
      { slot: "武器", name: "全閃電法術 +4 暴傷魔杖", rarity: "rare", adopt: 95, affixes: ["所有閃電法術 +4~+5", "法術暴擊傷害加成", "施法速度"] },
      { slot: "副手", name: "高生命暴傷法器（Focus）", rarity: "rare", adopt: 90, affixes: ["所有法術技能 +2", "法術暴擊率與最大生命"] },
      { slot: "胸甲", name: "超高生命護盾胸甲（稀有）", rarity: "rare", adopt: 91, affixes: ["最大生命 +180 以上", "高能量護盾轉化生命", "精魂 +45"] },
      { slot: "項鍊", name: "法術 +3 暴傷項鍊", rarity: "rare", adopt: 87, affixes: ["所有法術技能 +3", "最大生命與暴擊傷害"] },
      { slot: "腰帶", name: "智巧（Ingenuity）", rarity: "unique", adopt: 62, affixes: ["放大雙戒指最大生命、魔力與施速"] },
      { slot: "珠寶", name: "高暴傷與生命上限珠寶", rarity: "rare", adopt: 89, affixes: ["法術暴擊傷害", "最大生命與施法速度"] }
    ],
    pros: [
      "昇華直接給 15% 法術基礎暴擊，輕鬆達成近滿暴擊率",
      "雙倍溢出生命 + 10% 法術吸血，成型後幾乎打不死"
    ],
    cons: [
      "前兩次昇華過渡期技能耗血壓力較大，建議 65 級後再轉型",
      "頂級高生命暴傷裝備造價偏高"
    ]
  },
  {
    id: "sorceress-stormweaver-spark",
    rank: 19,
    name: "冰霜新星風暴編織者",
    enName: "Ice Nova & Archmage Stormweaver",
    baseClass: "女術者",
    ascendancy: "風暴編織者",
    ascendancyEn: "Stormweaver",
    tier: "T1",
    popularity: 3.4,
    players: 4860,
    damageType: "冰霜 / 閃電大法師",
    defenseLayer: "超高魔力池 + 心靈昇華 + 全屏凍結",
    budget: "中",
    ratings: { clearSpeed: 92, bossing: 89, survivability: 86 },
    summary: "經典大法師魔力流！透過風暴編織者的「雙重感電」與「全傷害皆可冰緩」，搭配冰霜新星與大法師魔力點傷，全螢幕連鎖爆冰清圖極為暢快。",
    mainSkill: {
      name: "冰霜新星 / 霜彈連攜（Ice Nova + Frostbolt）",
      gemColor: "int",
      supports: [
        { name: "秘能節奏（Arcane Tempo）", color: "int", adopt: 92 },
        { name: "範圍擴大（Magnified Effect）", color: "int", adopt: 89 },
        { name: "冰霜協調（Cold Attunement）", color: "int", adopt: 85 },
        { name: "受控破壞（Controlled Destruction）", color: "int", adopt: 81 },
        { name: "施法迴響（Spell Echo）", color: "int", adopt: 76 }
      ]
    },
    secondarySkills: [
      { name: "大法師（Archmage）", role: "依最大魔力附加巨額雷傷", color: "spirit" },
      { name: "元素異常時施放（Cast on Elemental Ailment）", role: "凍結自動觸發彗星", color: "spirit" },
      { name: "寒霜爆（Frost Bomb）", role: "施加高額冰霜曝曬", color: "int" }
    ],
    ascendancyOrder: [
      { step: 1, name: "恆常風暴（Constant Gale）", desc: "永久常駐秘能波動，大幅強化施法速度與魔力回復" },
      { step: 2, name: "風暴之力（Force of Will）", desc: "每 15 點最大魔力強化秘能波動效果" },
      { step: 3, name: "雙重感電（Strike Twice）", desc: "允許對頭目施加兩層感電，傷害倍增" },
      { step: 4, name: "寒冰塑形（Shaper of Winter）", desc: "所有傷害皆可冰緩敵人，大幅提升控場安全" }
    ],
    keystones: [
      { name: "心靈昇華（Mind Over Matter）", adopt: 84, note: "5000+ 魔力直接當作超大防禦血條" },
      { name: "異能魔力（Eldritch Battery）", adopt: 63, note: "將裝備能量護盾全部轉為最大魔力，拉滿大法師傷害" }
    ],
    gear: [
      { slot: "武器", name: "高魔力全法術 +4 魔杖（稀有）", rarity: "rare", adopt: 96, affixes: ["所有冰霜/全法術 +4", "最大魔力 +150", "施法速度"] },
      { slot: "副手", name: "高護盾魔力法器（Focus）", rarity: "rare", adopt: 92, affixes: ["最大能量護盾 380+（轉魔力）", "所有法術 +2"] },
      { slot: "胸甲", name: "純高護盾高魔力法袍", rarity: "rare", adopt: 90, affixes: ["能量護盾 750+", "最大魔力 +140", "精魂 +40"] },
      { slot: "項鍊", name: "全法術 +3 魔力項鍊", rarity: "rare", adopt: 88, affixes: ["所有法術技能 +3", "最大魔力與魔力回復率"] },
      { slot: "戒指", name: "雙高魔力施速戒（稀有）", rarity: "rare", adopt: 94, affixes: ["最大魔力 +160", "魔力回復率 +40%"] },
      { slot: "腰帶", name: "智巧（Ingenuity）", rarity: "unique", adopt: 67, affixes: ["放大雙戒指的巨額魔力與魔回"] }
    ],
    pros: [
      "魔力同時提供輸出（大法師）與坦度（心靈昇華），成長方向單純明確",
      "全螢幕冰緩與凍結控場，刷圖體驗非常安穩"
    ],
    cons: [
      "1.0 版本大法師魔耗略高，必須隨時注意魔力回復率",
      "極限高魔力裝備與智巧腰帶價格偏中上"
    ]
  },
  {
    id: "sorceress-chronomancer-comet",
    rank: 20,
    name: "時間停滯冰霜彗星時空法師",
    enName: "Time Freeze & Comet Chronomancer",
    baseClass: "女術者",
    ascendancy: "時空法師",
    ascendancyEn: "Chronomancer",
    tier: "T1",
    popularity: 2.4,
    players: 3430,
    damageType: "冰霜核爆法術",
    defenseLayer: "時間回溯瞬滿血魔 + 頭目時間凍結",
    budget: "中",
    ratings: { clearSpeed: 86, bossing: 94, survivability: 91 },
    summary: "最狂的控場核彈流！時空法師專屬「時間凍結」能把終局頭目原地定格數秒，趁機連砸多發「冰霜彗星」與冷卻重置直接秒殺，失誤還能按時間回溯滿血重生。",
    mainSkill: {
      name: "冰霜彗星（Comet）",
      gemColor: "int",
      supports: [
        { name: "冰霜協調（Cold Attunement）", color: "int", adopt: 93 },
        { name: "受控破壞（Controlled Destruction）", color: "int", adopt: 89 },
        { name: "施法迴響（Spell Echo）", color: "int", adopt: 84 },
        { name: "精準施法（Considered Casting）", color: "int", adopt: 80 },
        { name: "冰霜穿透（Cold Penetration）", color: "int", adopt: 75 }
      ]
    },
    secondarySkills: [
      { name: "時間凍結（Time Freeze）", role: "昇華神技：定格全場頭目", color: "int" },
      { name: "冰霜新星（Ice Nova）", role: "日常快速清怪", color: "int" },
      { name: "元素異常時施放（Cast on Elemental Ailment）", role: "自動補發彗星", color: "spirit" }
    ],
    ascendancyOrder: [
      { step: 1, name: "時間痕跡（Footprints in the Sand）", desc: "啟動時間回溯，立刻回到 4 秒前滿血滿魔狀態" },
      { step: 2, name: "時間凍結（Time Freeze）", desc: "釋放時間靜止波，強制凍結範圍內所有敵人含頭目" },
      { step: 3, name: "冷卻重置（Now and Again）", desc: "技能有機率不消耗冷卻時間，連續狂砸核爆技" },
      { step: 4, name: "時光裂縫（Apex of the Moment）", desc: "周圍敵人常駐大幅緩速，走位極度從容" }
    ],
    keystones: [
      { name: "心靈昇華（Mind Over Matter）", adopt: 64, note: "搭配時間回溯成為最強防猝死組合" },
      { name: "異靈之體（Chaos Inoculation）", adopt: 51, note: "後期純護盾配置" }
    ],
    gear: [
      { slot: "武器", name: "冰霜法術 +4 施速魔杖", rarity: "rare", adopt: 95, affixes: ["所有冰霜法術 +4~+5", "施法速度 +24%", "法術傷害"] },
      { slot: "胸甲", name: "時光裂片（Temporalis）或純 ES 袍", rarity: "unique", adopt: 58, affixes: ["大幅壓低時間凍結與瞬移冷卻，與時空法師天作之合"] },
      { slot: "副手", name: "法術 +2 高護盾法器", rarity: "rare", adopt: 91, affixes: ["所有法術 +2", "最大能量護盾 350+"] },
      { slot: "項鍊", name: "冷卻回復 +3 法術項鍊", rarity: "rare", adopt: 86, affixes: ["所有法術 +2~+3", "技能冷卻回復速度"] },
      { slot: "手套", name: "高護盾施速手套", rarity: "rare", adopt: 84, affixes: ["施法速度", "最大能量護盾與抗性"] },
      { slot: "鞋子", name: "35% 移速護盾靴", rarity: "rare", adopt: 94, affixes: ["移動速度", "抗性與護盾"] }
    ],
    pros: [
      "頭目戰體驗全遊戲最爽，時間凍結期間可以無壓力灌滿傷害",
      "時間回溯提供極高容錯率，吃到大招一鍵滿血滿魔"
    ],
    cons: [
      "冰霜彗星本身詠唱時間較長，需堆疊一定施法速度手感才會順",
      "日常刷圖速度略慢於瓦拉什塔與風暴編織者"
    ]
  },
  {
    id: "warrior-warbringer-totem",
    rank: 21,
    name: "先祖戰士圖騰破甲戰爭使者",
    enName: "Ancestral Warrior Totem & Warcry Warbringer",
    baseClass: "戰士",
    ascendancy: "戰爭使者",
    ascendancyEn: "Warbringer",
    tier: "T0",
    popularity: 3.5,
    players: 5000,
    damageType: "物理 / 負護甲破防",
    defenseLayer: "全方向 75% 滿格擋 + 圖騰吸怪",
    budget: "低",
    ratings: { clearSpeed: 86, bossing: 92, survivability: 96 },
    summary: "超硬核懶人開荒神流派！戰爭使者能將敵人護甲擊破至負數，搭配「先祖戰士圖騰」自動狂砸地震與「海龜護符」無條件格擋所有頭目大招，硬到不可思議。",
    mainSkill: {
      name: "先祖戰士圖騰（Ancestral Warrior Totem）",
      gemColor: "str",
      supports: [
        { name: "殘暴 II（Brutality II）", color: "str", adopt: 93 },
        { name: "過度充能（Overabundance）", color: "str", adopt: 88 },
        { name: "快速攻擊 II（Rapid Attacks II）", color: "dex", adopt: 84 },
        { name: "破甲（Armour Break）", color: "str", adopt: 82 },
        { name: "範圍擴大（Magnified Effect）", color: "int", adopt: 75 }
      ]
    },
    secondarySkills: [
      { name: "震地戰吼（Seismic Cry）", role: "無冷卻戰吼引爆屍體清圖", color: "str" },
      { name: "衝擊波圖騰（Shockwave Totem）", role: "副圖騰雙重轟炸", color: "str" },
      { name: "灰燼之捷（Herald of Ash）", role: "強化清怪速度", color: "spirit" }
    ],
    ascendancyOrder: [
      { step: 1, name: "鍛鐵破甲（Anvil's Weight）", desc: "擊中直接破壞敵人護甲，配合圖騰極速破防" },
      { step: 2, name: "內爆衝擊（Imploding Impacts）", desc: "允許將敵人護甲降至負值，物理傷害倍增" },
      { step: 3, name: "海龜護符（Turtle Charm）", desc: "可格擋來自所有方向的擊中（包含頭目範圍大招）" },
      { step: 4, name: "先祖呼喚（Answered Call）", desc: "召喚圖騰時額外喚出先祖之靈協同作戰" }
    ],
    keystones: [
      { name: "先祖魂約（Ancestral Bond）", adopt: 86, note: "增加圖騰上限，雙倍火力" },
      { name: "巨人之血（Giant's Blood）", adopt: 74, note: "單手拿 +7 近戰等級雙手錘配高格擋塔盾" }
    ],
    gear: [
      { slot: "武器", name: "近戰技能 +7 雙手錘（稀有）", rarity: "rare", adopt: 97, affixes: ["所有近戰技能等級 +6~+7（圖騰只看技能等級）", "降低屬性需求"] },
      { slot: "副手", name: "高格擋率塔盾（稀有）", rarity: "rare", adopt: 95, affixes: ["格擋率 +45% 以上（配合海龜護符撐滿 75%）", "最大生命與護甲"] },
      { slot: "胸甲", name: "高護甲生命板甲（稀有）", rarity: "rare", adopt: 92, affixes: ["護甲 2200+", "最大生命 +160", "全抗性"] },
      { slot: "項鍊", name: "近戰等級 +3 魔回項鍊", rarity: "rare", adopt: 91, affixes: ["所有近戰技能 +3", "魔力回復與最大生命"] },
      { slot: "手套", name: "近戰等級 +2 生命護手", rarity: "rare", adopt: 89, affixes: ["所有近戰技能 +2", "力量與雙抗"] },
      { slot: "鞋子", name: "30%+ 移速護甲靴", rarity: "rare", adopt: 93, affixes: ["移動速度", "最大生命與抗性"] }
    ],
    pros: [
      "圖騰輸出只吃武器「+近戰技能等級」，不需昂貴高物理 DPS 武器，造價極省",
      "海龜護符滿格擋 + 高護甲，堪稱專家模式（HC）最安心坦克"
    ],
    cons: [
      "插圖騰與等圖騰出招有短暫延遲，節奏偏沉穩",
      "高階圖騰魔耗高，需留意魔力回復或血魔法配置"
    ]
  },
  {
    id: "warrior-kitava-molten",
    rank: 22,
    name: "鍛造火甲熔岩打擊工匠",
    enName: "Forged Armour & Molten Strike Smith of Kitava",
    baseClass: "戰士",
    ascendancy: "奇塔弗工匠",
    ascendancyEn: "Smith of Kitava",
    tier: "T1",
    popularity: 2.8,
    players: 4000,
    damageType: "火焰 / 近戰投射物",
    defenseLayer: "90% 全元素抗性 + 專屬鍛造胸甲",
    budget: "低",
    ratings: { clearSpeed: 88, bossing: 90, survivability: 96 },
    summary: "新手與拓荒最省心昇華！奇塔弗工匠可直接穿普通白色胸甲並透過昇華天賦免費「鍛造」出 90% 全元素抗性、超高生命回復與火焰轉傷，開荒完全不用煩惱抗性裝。",
    mainSkill: {
      name: "熔岩爆破 / 烈焰重擊（Molten Blast / Volcanic Fissure）",
      gemColor: "str",
      supports: [
        { name: "火焰注入（Fire Infusion）", color: "str", adopt: 92 },
        { name: "元素武裝（Elemental Armament）", color: "str", adopt: 87 },
        { name: "快速攻擊 II（Rapid Attacks II）", color: "dex", adopt: 84 },
        { name: "火焰穿透（Fire Penetration）", color: "str", adopt: 80 },
        { name: "多重投射物（Scattershot）", color: "dex", adopt: 74 }
      ]
    },
    secondarySkills: [
      { name: "煉獄戰吼（Infernal Cry）", role: "強化火焰爆發與清怪", color: "str" },
      { name: "灰燼之捷（Herald of Ash）", role: "火焰連鎖爆炸", color: "spirit" },
      { name: "鍛造之刃（Manifest Weapon）", role: "昇華召喚武器協同作戰", color: "str" }
    ],
    ascendancyOrder: [
      { step: 1, name: "鐵砧鍛造（Smith's Masterwork）", desc: "穿戴普通白板胸甲即可自選多條頂級傳奇級防禦詞綴" },
      { step: 2, name: "熔爐淬鍊（Coal Stoker）", desc: "火焰抗性同時套用至冰霜與閃電抗性，輕鬆滿三抗" },
      { step: 3, name: "火神護體（Forged in Flame）", desc: "最大火焰抗性上限同步套用至冰閃抗，輕鬆 90% 全抗" },
      { step: 4, name: "奇塔弗之怒（Kitava's Might）", desc: "攻擊附帶額外火焰爆發與點燃穿透" }
    ],
    keystones: [
      { name: "堅定決心（Resolute Technique）", adopt: 72, note: "穩定命中，專注撐高火焰基傷" },
      { name: "火之化身（Avatar of Fire）", adopt: 58, note: "將大量物理傷害轉為純火焰傷害吃滿火焰穿透" }
    ],
    gear: [
      { slot: "胸甲", name: "高底材白板重型板甲（普通）", rarity: "rare", adopt: 98, affixes: ["工匠專屬：穿白板甲免費享昇華鍛造的頂級全抗與回血詞綴"] },
      { slot: "武器", name: "高物理火焰單手/雙手錘", rarity: "rare", adopt: 94, affixes: ["高物理與火焰點傷", "攻擊速度 +20%", "近戰技能等級 +4"] },
      { slot: "副手", name: "高火抗格擋盾（稀有）", rarity: "rare", adopt: 88, affixes: ["最大火焰抗性 +3%", "格擋率與最大生命"] },
      { slot: "項鍊", name: "火焰/近戰等級 +2 項鍊", rarity: "rare", adopt: 85, affixes: ["所有近戰技能 +2", "最大火焰抗性與生命"] },
      { slot: "手套", name: "攻速火傷護手（稀有）", rarity: "rare", adopt: 87, affixes: ["攻擊速度", "附加火焰攻擊傷害", "最大生命"] },
      { slot: "腰帶", name: "高血高火抗重革腰帶", rarity: "rare", adopt: 90, affixes: ["火焰抗性 +45%（等於全三抗 +45%）", "最大生命 +150"] }
    ],
    pros: [
      "只要堆火抗就自動滿三抗與 90% 最大全抗，配裝難度全遊戲最低",
      "白板胸甲即可畢業，省下大量購買頂級胸甲的通貨"
    ],
    cons: [
      "後期極限傷害天花板略低於極致輸出型近戰昇華",
      "偏向火傷體系，遇高火抗頭目需靠詛咒與穿透處理"
    ]
  },
  {
    id: "huntress-amazon-spear",
    rank: 23,
    name: "極致暴擊閃電矛亞馬遜",
    enName: "Overcap Accuracy Crit Lightning Spear Amazon",
    baseClass: "女獵人",
    ascendancy: "亞馬遜",
    ascendancyEn: "Amazon",
    tier: "T0",
    popularity: 4.1,
    players: 5860,
    damageType: "閃電 / 超額命中轉暴擊",
    defenseLayer: "高閃避 + 能量護盾 + 藥劑瞬吸",
    budget: "中",
    ratings: { clearSpeed: 98, bossing: 93, survivability: 82 },
    summary: "1.0 暴擊系統改版的最大贏家！亞馬遜能把「超額命中率」直接轉化成巨額基礎暴擊率，配合「閃電矛」全螢幕分裂清怪與狂暴球核爆，刷圖與秒王雙冠級表現。",
    mainSkill: {
      name: "閃電矛（Lightning Spear）",
      gemColor: "dex",
      supports: [
        { name: "電壓（Volt）", color: "int", adopt: 94 },
        { name: "閃電協調（Lightning Attunement）", color: "int", adopt: 91 },
        { name: "暴擊傷害（Critical Damage）", color: "int", adopt: 88 },
        { name: "精準打擊（Precision）", color: "dex", adopt: 83 },
        { name: "元素武裝（Elemental Armament）", color: "str", adopt: 79 }
      ]
    },
    secondarySkills: [
      { name: "風暴長矛（Storm Lance）", role: "對王高頻觸發感電與暴擊爆發", color: "dex" },
      { name: "冰霜之捷（Herald of Ice）", role: "滿暴擊穩定碎冰全屏連鎖", color: "spirit" },
      { name: "戰鬥狂熱（Combat Frenzy）", role: "自動產出狂暴球強化閃電矛", color: "spirit" }
    ],
    ascendancyOrder: [
      { step: 1, name: "暴擊打擊（Critical Strike）", desc: "超過 100% 的超額命中率直接轉化為基礎暴擊率（1.0 神技）" },
      { step: 2, name: "貫穿弱點（Penetrate）", desc: "武器命中值按比例附加額外物理點傷" },
      { step: 3, name: "元素灌注（Elemental Infusion）", desc: "消耗狂暴球時讓投射物附帶巨額額外閃電爆炸" },
      { step: 4, name: "神秘收割（Mystic Harvest）", desc: "元素攻擊傷害也能觸發生命偷取，大幅提升續戰" }
    ],
    keystones: [
      { name: "靈巧步伐（Acrobatics）", adopt: 64, note: "配合高閃避拉開遠程優勢" }
    ],
    gear: [
      { slot: "武器", name: "高命中高攻速長矛（稀有）", rarity: "rare", adopt: 97, affixes: ["高命中值 +500 以上（同步轉暴擊與點傷）", "高閃電點傷", "攻擊速度"] },
      { slot: "副手", name: "神聖圓盾 / 精魂法器", rarity: "rare", adopt: 89, affixes: ["高能量護盾或閃避", "命中值與暴擊傷害"] },
      { slot: "胸甲", name: "閃避能量護盾複合衣", rarity: "rare", adopt: 91, affixes: ["閃避 1200+ / 護盾 450+", "精魂 +40"] },
      { slot: "手套", name: "高命中點傷攻速手套", rarity: "rare", adopt: 93, affixes: ["命中值 +400", "攻擊速度 +14%", "附加冰/電點傷"] },
      { slot: "戒指", name: "雙高命中點傷戒（稀有）", rarity: "rare", adopt: 95, affixes: ["高命中值與元素攻擊點傷", "抗性"] },
      { slot: "腰帶", name: "獵首 / 智巧", rarity: "unique", adopt: 61, affixes: ["獵首刷圖極限提速，智巧放大雙命中戒指"] }
    ],
    pros: [
      "堆便宜的「命中詞綴」就能輕鬆達成近 100% 暴擊率，完美繞過 1.0 暴擊裝備天價門檻",
      "一發強化閃電矛直接清空整畫面怪物，刷圖體驗極度爽快"
    ],
    cons: [
      "需要維持狂暴球循環以發揮最高元素灌注爆發",
      "偏重輸出與閃避，失誤硬吃頭目大招較容易危險"
    ]
  },
  {
    id: "druid-shaman-bear",
    rank: 24,
    name: "熊靈變身地震踐踏薩滿",
    enName: "Werebear Shapeshift & Rampage Shaman Druid",
    baseClass: "德魯伊",
    ascendancy: "薩滿",
    ascendancyEn: "Shaman",
    tier: "T0",
    popularity: 3.1,
    players: 4430,
    damageType: "物理 / 怒氣地震猛擊",
    defenseLayer: "熊形態超高血量護甲 + 怒氣減傷",
    budget: "低",
    ratings: { clearSpeed: 89, bossing: 92, survivability: 95 },
    summary: "1.0 大幅加強的人氣變身流派！化身為巨熊形態一路橫衝直撞「狂暴踐踏」清怪，滿怒氣後接續「地震猛擊」瞬間砸碎頭目血條，又坦又暴力。",
    mainSkill: {
      name: "狂暴踐踏 / 熊掌猛擊（Rampage / Maul）",
      gemColor: "str",
      supports: [
        { name: "殘暴 II（Brutality II）", color: "str", adopt: 92 },
        { name: "怒氣湧動（Rage）", color: "str", adopt: 90 },
        { name: "餘震（Aftershock）", color: "str", adopt: 86 },
        { name: "範圍擴大（Magnified Effect）", color: "int", adopt: 81 },
        { name: "快速攻擊 II（Rapid Attacks II）", color: "dex", adopt: 77 }
      ]
    },
    secondarySkills: [
      { name: "大地裂震（Furious Slam）", role: "消耗滿怒氣打出全屏地裂爆發", color: "str" },
      { name: "咆哮震懾（Ferocious Roar）", role: "瞬間補滿怒氣並增傷", color: "str" },
      { name: "灰燼之捷（Herald of Ash）", role: "強化群怪清理速度", color: "spirit" }
    ],
    ascendancyOrder: [
      { step: 1, name: "野性呼喚（Feral Fury）", desc: "變身熊形態獲得巨額怒氣上限與額外護甲" },
      { step: 2, name: "大地之怒（Earth's Wrath）", desc: "消耗怒氣施放猛擊時必定觸發額外範圍餘震" },
      { step: 3, name: "自然狂潮（Primal Surge）", desc: "熊形態移動速度與暈眩抗性大幅提升" },
      { step: 4, name: "薩滿圖騰共鳴（Totemic Harmony）", desc: "怒氣全滿時賦予高額元素減傷與生命再生" }
    ],
    keystones: [
      { name: "堅定決心（Resolute Technique）", adopt: 78, note: "穩定必中，開荒一路橫推" },
      { name: "烈士意志（Unwavering Stance）", adopt: 49, note: "確保狂暴衝撞過程完全不被暈眩打斷" }
    ],
    gear: [
      { slot: "武器", name: "高物理大傷雙手杖 / 雙手錘", rarity: "rare", adopt: 96, affixes: ["高物理傷害 +170%", "近戰技能等級 +5", "攻擊速度"] },
      { slot: "胸甲", name: "高護甲生命板甲（稀有）", rarity: "rare", adopt: 93, affixes: ["護甲 2200+", "最大生命 +160", "精魂 +35"] },
      { slot: "手套", name: "物理點傷攻速護手", rarity: "rare", adopt: 90, affixes: ["攻擊速度", "物理點傷", "近戰技能等級 +2"] },
      { slot: "項鍊", name: "近戰等級 +2 生命項鍊", rarity: "rare", adopt: 87, affixes: ["所有近戰技能 +2~+3", "最大生命與力量"] },
      { slot: "腰帶", name: "高血三抗重革腰帶", rarity: "rare", adopt: 89, affixes: ["力量 +50", "最大生命 +150", "全抗性"] },
      { slot: "鞋子", name: "35% 移速生命護甲靴", rarity: "rare", adopt: 95, affixes: ["移動速度", "最大生命與雙抗"] }
    ],
    pros: [
      "1.0 數值大幅強化，熊形態坦度與打擊感雙雙拉滿，劇情與紅圖一路輾壓",
      "幾乎零昂貴綁定傳奇，極適合新手作為第一隻開荒角色"
    ],
    cons: [
      "變身形態無法使用部分常規法術，需習慣野獸技能循環",
      "純近戰體系對極端遠程拉打頭目需要抓好踐踏切入時機"
    ]
  }
];


/**
 * 各流派真實 YouTube 1.0 實戰展示與攻略影片對應表
 */
export const BUILD_VIDEOS = {
  "master-at-arms-charged-slash": {
    id: "zvOYo12D5XE",
    url: "https://www.youtube.com/watch?v=zvOYo12D5XE",
    title: "[PoE 2] HUGE T15 Update! - Duelist Master at Arms Build",
    channel: "ronarray"
  },
  "infiltrator-freezing-trap": {
    id: "5f_bnXEENf4",
    url: "https://www.youtube.com/watch?v=5f_bnXEENf4",
    title: "The TRAPPER SHADOW Build Archetype - PoE2 Showcase",
    channel: "ZiggyD Gaming & Path of Exile"
  },
  "tactician-stormblast-crossbow": {
    id: "XnZjc1ovLTw",
    url: "https://www.youtube.com/watch?v=XnZjc1ovLTw",
    title: "Mercenary Crossbow Build Diary - Mapping Ver Completed! | PoE 2 1.0",
    channel: "Bigdaddy"
  },
  "chayula-chaos-monk": {
    id: "SPv5GkfT8Oc",
    url: "https://www.youtube.com/watch?v=SPv5GkfT8Oc",
    title: "Chaos Null Trap Chayula - League Starter Build [Path of Exile 2]",
    channel: "jungroan"
  },
  "martial-artist-whirling-assault": {
    id: "s5znmQKtKqc",
    url: "https://www.youtube.com/watch?v=s5znmQKtKqc",
    title: "The Most Satisfying Endgame Build! Whirling Assault Martial Artist Guide",
    channel: "Peuget2"
  },
  "assassin-bloodied-blade": {
    id: "w_Ol0nMVnzo",
    url: "https://www.youtube.com/watch?v=w_Ol0nMVnzo",
    title: "Daggers Assassin Deletes Bosses | PoE 2 1.0 Build Showcase",
    channel: "Hexxat Gaming"
  },
  "gemling-attribute-stacker": {
    id: "tE62kufdsd0",
    url: "https://www.youtube.com/watch?v=tE62kufdsd0",
    title: "[PoE2 1.0] Gemling Legionnaire 1-Button Endgame Showcase/Overview",
    channel: "Squishy"
  },
  "infernalist-raging-spirits": {
    id: "PVd_YhSrLJA",
    url: "https://www.youtube.com/watch?v=PVd_YhSrLJA",
    title: "PoE 2 1.0 Infernalist Minion Bomber — Endgame Showcase & Update",
    channel: "FIDISTI"
  },
  "deadeye-lightning-arrow": {
    id: "1cR2FsiVDEM",
    url: "https://www.youtube.com/watch?v=1cR2FsiVDEM",
    title: "THE MOST OP LIGHTNING ARROW DEADEYE BUILD | POE 2 Showcase",
    channel: "KaidGames2"
  },
  "varashta-tri-element-sorceress": {
    id: "dNimxIrfgbE",
    url: "https://www.youtube.com/watch?v=dNimxIrfgbE",
    title: "Double Djinn Blaster Build - Disciple of Varashta Starter - POE 2 Guide",
    channel: "P4wnyhof"
  },
  "titan-heavy-slam": {
    id: "ZlvCJHDg2OU",
    url: "https://www.youtube.com/watch?v=ZlvCJHDg2OU",
    title: "Hammer of the Gods Spam Titan Build Showcase | POE 2",
    channel: "MisoxShiru"
  },
  "spirit-walker-lightning-spear": {
    id: "0wyEtmJkjkg",
    url: "https://www.youtube.com/watch?v=0wyEtmJkjkg",
    title: "Path of Exile 2 Spirit Walker Build - Lightning Spear Huntress",
    channel: "Fextralife"
  },
  "pathfinder-poison-conc": {
    id: "Gd6s9dgvGW8",
    url: "https://www.youtube.com/watch?v=Gd6s9dgvGW8",
    title: "Poison Pathfinder League Start Guide - PoE 2 1.0",
    channel: "Path of Evening"
  },
  "oracle-entangle-totem": {
    id: "EZ46yGnARew",
    url: "https://www.youtube.com/watch?v=EZ46yGnARew",
    title: "Path of Exile 2 Plant Daddy Oracle Druid Build Guide",
    channel: "Raxxanterax"
  },
  "duelist-cyclone-bleed": {
    id: "LL9x5SGiI28",
    url: "https://www.youtube.com/watch?v=LL9x5SGiI28",
    title: "[PoE 2] My 1.0 STARTER! - Cyclone Master at Arms Duelist Build",
    channel: "ronarray"
  },
  "duelist-paladin-counter": {
    id: "O_5p8JY0WKo",
    url: "https://www.youtube.com/watch?v=O_5p8JY0WKo",
    title: "S-TIER CROSSBOW Duelist Build! League Starter Guide | PoE 2 1.0",
    channel: "Mordarim"
  },
  "witch-lich-chaos-dot": {
    id: "vnK49-TUHUg",
    url: "https://www.youtube.com/watch?v=vnK49-TUHUg",
    title: "THE MOST OP ESSENCE DRAIN WITCH BUILD | PoE 2 Chaos Lich",
    channel: "KaidGames2"
  },
  "witch-bloodmage-crit": {
    id: "Strdx6gmyiQ",
    url: "https://www.youtube.com/watch?v=Strdx6gmyiQ",
    title: "Spark Blood Mage Build Showcase | Path of Exile 2",
    channel: "DrummerBoy"
  },
  "sorceress-stormweaver-spark": {
    id: "i2igEmSzvVM",
    url: "https://www.youtube.com/watch?v=i2igEmSzvVM",
    title: "POE 2 Stormweaver Ice Nova Build 1.0 Update | Sorceress Guide",
    channel: "Byankuu & Rynze"
  },
  "sorceress-chronomancer-comet": {
    id: "evKWTr7Ky9o",
    url: "https://www.youtube.com/watch?v=evKWTr7Ky9o",
    title: "[POE 1.0] Comfy League Start - Ice Nova & Comet Chronomancer",
    channel: "Phalanx"
  },
  "warrior-warbringer-totem": {
    id: "hRsCzcJoxtA",
    url: "https://www.youtube.com/watch?v=hRsCzcJoxtA",
    title: "Ancestral Warrior Totem Warbringer 1.0 Leaguestarter | PoE 2",
    channel: "Elegacy9"
  },
  "warrior-kitava-molten": {
    id: "99xFJ3PUo2c",
    url: "https://www.youtube.com/watch?v=99xFJ3PUo2c",
    title: "Smith of Kitava Warrior Build Guide — Makes Campaign Easy | PoE 2",
    channel: "Lenek"
  },
  "huntress-amazon-spear": {
    id: "tvTnTHMBb9E",
    url: "https://www.youtube.com/watch?v=tvTnTHMBb9E",
    title: "Lightning Spear Amazon - League Start Guide - POE2 1.0",
    channel: "Crouching_Tuna"
  },
  "druid-shaman-bear": {
    id: "DFf4ffwOILY",
    url: "https://www.youtube.com/watch?v=DFf4ffwOILY",
    title: "[PoE 2] 1.0 BUFFED! - BEAR Druid Starter Build + Shaman Leveling",
    channel: "ronarray"
  }
};


/**
 * Path of Exile 2 官方最新消息與版本差異 Release Notes（v1.0.0 vs 0.4/0.5 搶先體驗）
 */
export const OFFICIAL_NEWS = [
  {
    id: "news-100-launch",
    date: "2026/12/11",
    tag: "重大更新 v1.0.0",
    title: "《瓦爾克拉斯征服者》1.0 正式免費上線：第 5、6 章完結、決鬥者／暗影刺客與死亡回顧登場",
    summary: "正式結束搶先體驗並轉為免費遊玩（PC / macOS / PS5 / Xbox）。完整收錄 6 章主線、全新軍團攻城賽季、75 點異界天賦樹與 60+ 件全新傳奇裝備。",
    url: "https://www.pathofexile.com/forum/view-thread/4023062",
    urlLabel: "前往官方 1.0.0 完整更新日誌 ↗"
  },
  {
    id: "news-100-hotfix",
    date: "2026/12/12",
    tag: "熱修公告 1.0.0b",
    title: "1.0 上線首波熱修：調整「暗影帷幕」精魂互動機制、修復攻城卡點並優化劇情經驗曲線",
    summary: "針對 1.0 開季初期精魂「暗影帷幕（Shroud）」超高採用率與特定觸發互動進行數值微調，並平滑化第 5、6 章升級經驗曲線。",
    url: "https://www.pathofexile.com/news",
    urlLabel: "前往官方新聞公告頁 ↗"
  },
  {
    id: "news-conquerors-league",
    date: "2026/12/14",
    tag: "賽季情報",
    title: "《瓦爾克拉斯征服者》陣營攻城攻略：招募瓦里克部隊奪取城堡換取全域稀有度加成",
    summary: "選擇效忠埃佐麥特、卡魯或馬拉克斯陣營，於戰場網格佈署軍隊攻克敵方堡壘並挑戰遠古血主，解鎖高階賽季限定獎勵。",
    url: "https://pathofexile2.com/",
    urlLabel: "前往 POE2 官方網站 ↗"
  }
];

export const RELEASE_NOTES_DIFF = [
  {
    category: "劇情與世界架構",
    badge: "主線完結",
    before: "0.4 / 0.5 搶先體驗：僅開放前數章並以過渡章節（Interludes）銜接終局。",
    after: "1.0 正式版：新增第 5、6 章完整完結劇情（重返奧瑞亞斯）、徹底移除過渡章節，新增 24 張區域、18 位頭目與 120+ 新基底裝備。"
  },
  {
    category: "職業、武器與昇華",
    badge: "新職業登場",
    before: "0.4 / 0.5 搶先體驗：缺少決鬥者與暗影刺客兩大基礎職業。",
    after: "1.0 正式版：正式開放「決鬥者（劍類／兵器大師／斷罪驍騎）」與「暗影刺客（匕首／陷阱／滲透者／刺客）」，並全面重製平衡多數既有昇華。"
  },
  {
    category: "天賦樹與暴擊系統（影響配裝最深）",
    badge: "重大平衡改動",
    before: "0.4 / 0.5 搶先體驗：可透過天賦樹與珠寶大量堆疊「增加暴擊率」。",
    after: "1.0 正式版：天賦樹全面移除大量基礎/增加暴擊率節點且珠寶不再骰出暴擊率；暴擊流改由武器基底與手套/飾品詞綴支撐（舊角色贈送免費天賦重置）。"
  },
  {
    category: "寶石、傳奇與異常狀態",
    badge: "系統重製",
    before: "0.4 / 0.5 搶先體驗：法術圖騰無額外魔耗、存在舊版流血輔助與較少終局追夢裝。",
    after: "1.0 正式版：新增 60+ 全新傳奇（時光裂片、信仰稜鏡等）與 13 顆「血脈輔助寶石」（全角色同名限裝 1 顆）；移除舊流血輔助、法術圖騰新增魔力消耗、全面重製中毒/流血/點燃。"
  },
  {
    category: "終局異界與系統便利性（QoL）",
    badge: "體驗升級",
    before: "0.4 / 0.5 搶先體驗：缺少死亡原因查詢、護符欄位較少、僅付費搶先體驗。",
    after: "1.0 正式版：新增「死亡回顧（Death Recap）」詳細列出致死傷害來源、護符插槽擴增至 6 格、重製 75 點異界天賦樹、新增原生 macOS 客戶端並全面轉為免費遊玩。"
  }
];

/**
 * 新手拓荒精選：熱門流派 × 優先武器與前期必點技能搭配
 */
export const STARTER_WEAPON_PICKS = [
  {
    id: "pick-duelist-greatsword",
    buildId: "master-at-arms-charged-slash",
    badge: "近戰開荒首選 • 天梯最熱門",
    badgeTone: "ember",
    baseClass: "決鬥者",
    ascendancy: "兵器大師",
    buildTitle: "蓄力斬旋風雙手劍",
    weaponType: "雙手劍",
    weaponFocus: "優先挑高物理點傷、百分比物理傷害與攻擊速度",
    earlySteps: [
      "開局先點「順劈斬」清怪，中期換「雙手旋風斬」過渡",
      "解鎖後主點「蓄力斬」，搭配躍擊機動走位"
    ],
    coreSupports: [
      { name: "殘暴 II", color: "str" },
      { name: "快速攻擊 II", color: "dex" },
      { name: "近戰物理傷害", color: "str" },
      { name: "範圍擴大", color: "int" }
    ],
    reason: "手感紮實、清圖與打王兼備，「武器專精」昇華提供最直接的武器增傷。"
  },
  {
    id: "pick-mercenary-crossbow",
    buildId: "tactician-stormblast-crossbow",
    badge: "遠程射擊爽刷 • 清圖極快",
    badgeTone: "gold",
    baseClass: "傭兵",
    ascendancy: "戰術家",
    buildTitle: "風暴爆裂矢支援火力十字弓",
    weaponType: "十字弓",
    weaponFocus: "優先挑物理／閃電點傷、裝填速度與元素傷害",
    earlySteps: [
      "開局先用「穿甲矢 ＋ 高爆榴彈」順暢推過第一章",
      "解鎖後改「電流碎片」清小怪＋「風暴爆裂矢」引爆打王"
    ],
    coreSupports: [
      { name: "閃電協調", color: "int" },
      { name: "元素武裝", color: "str" },
      { name: "快速裝填", color: "dex" },
      { name: "感電增幅", color: "int" }
    ],
    reason: "走位射擊流暢度高，靠感電與爆裂連鎖從劇情一路平推至異界。"
  },
  {
    id: "pick-shadow-trap",
    buildId: "infiltrator-freezing-trap",
    badge: "零裝備門檻 • 最省錢最安全",
    badgeTone: "frost",
    baseClass: "暗影刺客",
    ascendancy: "滲透者",
    buildTitle: "冰凍與震盪雙陷阱",
    weaponType: "法杖 / 匕首 ＋ 聚能器（或盾牌）",
    weaponFocus: "不吃武器白字攻擊，優先挑「＋冰冷／法術技能等級」",
    earlySteps: [
      "第一章先點「飛鏢陷阱」過渡，免貼臉輸出",
      "第二章起主點「冰凍陷阱」控場，搭配「震盪陷阱」爆發打王"
    ],
    coreSupports: [
      { name: "冰霜協調", color: "int" },
      { name: "多重陷阱", color: "dex" },
      { name: "受控破壞", color: "int" },
      { name: "急凍", color: "dex" }
    ],
    reason: "只吃寶石等級不吃裝備，丟完陷阱即可專心閃招，新手最不易卡關。"
  },
  {
    id: "pick-witch-sceptre",
    buildId: "infernalist-raging-spirits",
    badge: "最安逸省心 • 生存壓力最低",
    badgeTone: "flame",
    baseClass: "女巫",
    ascendancy: "獄火師",
    buildTitle: "憤怒狂靈幽魂召喚",
    weaponType: "權杖 ＋ 盾牌 / 聚能器",
    weaponFocus: "務必挑「增加精魂上限」與「召喚物技能等級 ＋1／＋2」",
    earlySteps: [
      "第一章先點「骷髏縱火者」＋「火牆」建立前排火力",
      "精魂技能開啟「憤怒狂靈」，施放火牆即可自動召喚狂靈圍毆"
    ],
    coreSupports: [
      { name: "召喚物傷害", color: "int" },
      { name: "火焰注入", color: "str" },
      { name: "多重打擊", color: "dex" },
      { name: "地獄軍團", color: "int" }
    ],
    reason: "不用盯著頭目貼身輸出，從第一章一路安逸推到終局異界地圖。"
  },
  {
    id: "pick-monk-quarterstaff",
    buildId: "martial-artist-whirling-assault",
    badge: "高速連招打擊感 • 敲鐘爆發",
    badgeTone: "storm",
    baseClass: "僧侶",
    ascendancy: "武術家",
    buildTitle: "迴旋襲擊墜落雷霆武聖",
    weaponType: "長細杖（Quarterstaff）",
    weaponFocus: "優先挑高物理／閃電點傷、攻速與基礎暴擊率",
    earlySteps: [
      "開局點「風暴連擊」＋「墜落雷霆」，盡早取得「風暴鐘」敲鐘打王",
      "解鎖「迴旋襲擊」後轉為高速位移連招清圖"
    ],
    coreSupports: [
      { name: "快速攻擊 II", color: "dex" },
      { name: "充能打擊", color: "int" },
      { name: "閃電協調", color: "int" },
      { name: "範圍擴大", color: "int" }
    ],
    reason: "連招節奏爽快、風暴鐘單體爆發極高，適合喜歡高機動近戰的玩家。"
  }
];

export const STARTER_QUICK_GUIDE = [
  {
    label: "第一次玩 / 不想卡關",
    picks: [
      { text: "暗影刺客・冰凍陷阱", buildId: "infiltrator-freezing-trap" },
      { text: "女巫・權杖召喚", buildId: "infernalist-raging-spirits" }
    ]
  },
  {
    label: "喜歡爽快射擊清圖",
    picks: [
      { text: "傭兵・十字弓風暴爆裂矢", buildId: "tactician-stormblast-crossbow" }
    ]
  },
  {
    label: "喜歡近戰大劍砍怪",
    picks: [
      { text: "決鬥者・雙手劍蓄力斬", buildId: "master-at-arms-charged-slash" }
    ]
  },
  {
    label: "喜歡高速武打連招",
    picks: [
      { text: "僧侶・長細杖迴旋襲擊", buildId: "martial-artist-whirling-assault" }
    ]
  }
];
