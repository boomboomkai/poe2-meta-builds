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
  }
};
