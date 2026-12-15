/**
 * Path of Exile 2 全 24 套流派「技能點法推薦」模組
 * 提供：分階段拓荒→轉型→終局技能配置、實戰連招循環、工匠石開孔順序與寶石升級優先級
 */

// 針對不同流派的客製化拓荒過渡技能與實戰連招設定
const CUSTOM_SKILL_GUIDES = {
  "master-at-arms-charged-slash": {
    levelingSkill: "順劈斬 → 雙手旋風斬過渡，優先點出雙手劍傷害與生命偷取",
    rotation: ["旋風斬進場聚怪並疊加鋼鐵之勢", "常駐暗影帷幕與冰霜之捷", "精英怪與頭目直接滿蓄「蓄力斬」一刀收割"],
    gemPriority: "蓄力斬（最優先 20 級＋5 孔）＞ 旋風斬 ＞ 冰霜之捷 ＞ 暗影帷幕",
    spiritTip: "優先保留 暗影帷幕（防禦核心）→ 精魂達 90+ 後補上 冰霜之捷 提升刷圖手感。"
  },
  "infiltrator-freezing-trap": {
    levelingSkill: "飛鏢陷阱 → 冰凍陷阱（劇情第 2 章起即可成形），全程零裝備門檻",
    rotation: ["頭目開戰前預先在腳下鋪滿冰凍陷阱", "補丟震盪陷阱破甲與觸發弱點滲透", "利用煙幕撤離翻滾拉開距離並回復護盾"],
    gemPriority: "冰凍陷阱（最優先 20 級＋品質）＞ 震盪陷阱 ＞ 冰霜之捷 ＞ 暗影帷幕",
    spiritTip: "前期先開 冰霜之捷 加快清圖，進入高階地圖後務必補齊 暗影帷幕 強化生存。"
  },
  "tactician-stormblast-crossbow": {
    levelingSkill: "穿甲矢 + 高爆榴彈起手 → 解鎖電流碎片與風暴爆裂矢後一路平推",
    rotation: ["日常刷圖以「電流碎片」散射快速清怪", "遇精英與頭目開啟「支援火力」掩護", "切換「風暴爆裂矢」連續感電引爆秒殺"],
    gemPriority: "風暴爆裂矢（對王主核）＝ 電流碎片（清圖主核）＞ 支援火力 ＞ 閃電之捷",
    spiritTip: "優先開 閃電之捷 連鎖清場，精魂足夠再配置高階戰術旗幟或防禦光環。"
  },
  "chayula-chaos-monk": {
    levelingSkill: "冰霜打擊 / 風暴連擊過渡 → 取得第 2 昇華後正式轉純混沌細杖連招",
    rotation: ["以連擊快速疊層並放下「風暴之鐘」", "對頭目掛上「絕望詛咒」降低混沌抗性", "貼身猛敲風暴之鐘觸發高頻共振與瞬吸護盾"],
    gemPriority: "主力細杖連擊（最優先 5 孔）＞ 風暴之鐘 ＞ 絕望詛咒 ＞ 暴擊時施放",
    spiritTip: "精魂達 100 後必開「暴擊時施放」，並確保手套/戒指帶有魔力偷取以觸發瞬吸護盾。"
  },
  "martial-artist-whirling-assault": {
    levelingSkill: "風暴連擊 + 墜落雷霆起手 → 解鎖「迴旋襲擊」後轉為高速連招流",
    rotation: ["「迴旋襲擊」高速突進聚怪並產出暴擊球", "雙捷光環連鎖炸屏清小怪", "滿暴擊球後施放「墜落雷霆」全螢幕核爆收尾"],
    gemPriority: "迴旋襲擊（最優先 5 孔）＞ 墜落雷霆 ＞ 冰霜之捷 ＞ 閃電之捷",
    spiritTip: "雙捷（冰霜之捷＋閃電之捷）只需 60 精魂即可啟動，性價比極高。"
  },
  "assassin-bloodied-blade": {
    levelingSkill: "劇毒匕首 / 旋風刃拓荒 → 第 1 昇華拿到暴擊球基礎暴擊後轉「血腥之刃」",
    rotation: ["先手掛上「狙擊者印記」放大暴擊倍數", "以「血腥之刃」高速貼身爆發疊滿暴擊球", "高頻觸發「暴擊時施放」連段秒殺頭目"],
    gemPriority: "血腥之刃（最優先 20 級＋5 孔）＞ 暴擊時施放 ＞ 狙擊者印記 ＞ 暗影帷幕",
    spiritTip: "胸甲與項鍊務必找精魂詞綴撐滿 130+，同時維持「暴擊時施放」與「暗影帷幕」。"
  },
  "gemling-attribute-stacker": {
    levelingSkill: "常規十字弓彈藥拓荒 → 取得「群星之兆」或三屬性破 250 後轉屬性堆疊",
    rotation: ["「電流碎片」大範圍橫掃清圖", "雙捷光環（冰＋火）連鎖引爆怪群", "頭目戰切換「風暴爆裂矢」配合高攻速灌傷"],
    gemPriority: "電流碎片 / 主武器技能（品質務必拉滿 20%）＞ 風暴爆裂矢 ＞ 雙捷光環",
    spiritTip: "善用古靈軍團「寶石鑲嵌」額外品質，所有主力與輔助寶石都值得優先打滿品質。"
  },
  "infernalist-raging-spirits": {
    levelingSkill: "骷髏縱火者 + 火牆召喚狂靈，從第 1 章一路安逸推到異界",
    rotation: ["腳下與怪群施放「火牆」自動喚出大量憤怒狂靈", "常駐「地獄犬」分擔 20% 傷害並點燃敵人", "由終局幽魂大軍與死亡觸發自動轟炸頭目"],
    gemPriority: "召喚幽魂 ＝ 憤怒狂靈（最優先 5 孔）＞ 火牆 ＞ 召喚物死亡時施放",
    spiritTip: "點出「貝達特的意志」將血量轉為巨額精魂，優先拉高幽魂與骷髏召喚數量上限。"
  },
  "deadeye-lightning-arrow": {
    levelingSkill: "閃電箭矢 + 引雷針自 Lv.1 即可使用，全程不需轉型",
    rotation: ["行進間以「閃電箭矢」維持滿層順風並清屏", "對精英與頭目先射下多根「引雷針」", "持續以閃電箭矢觸發引雷針高頻連鎖雷爆"],
    gemPriority: "閃電箭矢（最優先 5 孔）＞ 引雷針 ＞ 冰霜之捷 ＞ 狂風舞者",
    spiritTip: "「狂風舞者」＋「冰霜之捷」僅需 60 精魂，提供極佳刷圖爆發與閃避保命。"
  },
  "varashta-tri-element-sorceress": {
    levelingSkill: "冰霜新星 / 火球術過渡 → 取得第 1 昇華「三靈契約」後啟動冰火雷輪轉",
    rotation: ["對頭目施放「元素要害」降三元素抗性", "依序施放冰 → 火 → 雷精靈指令吃滿輪轉增傷", "觸發「元素異常時施放」自動連發元素風暴"],
    gemPriority: "精靈指令（最優先 20 級＋5 孔）＞ 元素異常時施放 ＞ 大法師 ＞ 元素要害",
    spiritTip: "中後期精魂優先開「大法師」拉高法術點傷，魔力夠高後再補「元素異常時施放」。"
  },
  "titan-heavy-slam": {
    levelingSkill: "裂地之擊 + 滾動猛擊開荒 → 解鎖「碎地重擊」與「眾神之錘」後成型",
    rotation: ["先吼「煉獄戰吼」強化下次重擊並清屍", "用碎地重擊快速打滿頭目重度暈眩條", "頭目暈眩瞬間砸下「眾神之錘」吃滿 40% 暈眩增傷秒殺"],
    gemPriority: "眾神之錘（核爆斬殺）＝ 碎地重擊（主力）＞ 煉獄戰吼 ＞ 灰燼之捷",
    spiritTip: "泰坦精魂需求極低，開「灰燼之捷」補強清怪即可，裝備詞綴全力撐護甲與近戰等級。"
  },
  "spirit-walker-lightning-spear": {
    levelingSkill: "長矛突刺 + 閃電矛起手 → 解鎖「馴服首領野獸」後大幅起飛",
    rotation: ["「旋風撕裂」位移聚怪並拉開最佳投擲距離", "投擲「閃電矛」分裂連鎖清屏", "依靠常駐首領野獸光環提供移速、攻速與防禦增益"],
    gemPriority: "閃電矛（最優先 5 孔）＞ 馴服首領野獸 ＞ 冰霜之捷 ＞ 旋風撕裂",
    spiritTip: "胸甲與項鍊必找高額「+精魂」，精魂上限直接決定你能攜帶的強力野獸光環數量。"
  },
  "pathfinder-poison-conc": {
    levelingSkill: "劇毒爆裂箭起手 → 第 1 昇華拿到「傳染性毒素」後清圖瞬間質變",
    rotation: ["遠距施放「毒氣箭矢 / 劇毒爆裂箭」疊滿雙倍中毒層數", "頭目腳下補「藤蔓箭矢」減速與「絕望詛咒」降抗", "蓄滿「瘟疫使者」進怪群一鍵爆發清圖"],
    gemPriority: "毒氣箭矢 / 劇毒爆裂箭（最優先 5 孔）＞ 藤蔓箭矢 ＞ 絕望詛咒 ＞ 瘟疫使者",
    spiritTip: "不吃高精魂光環，多餘精魂可配置「狂風舞者」或防禦輔助，拓荒極省心。"
  },
  "oracle-entangle-totem": {
    levelingSkill: "糾纏根須 + 衝擊波圖騰自低等即可成型，完全不挑武器",
    rotation: ["先手「糾纏根須」大範圍定身減速並增傷", "插滿「衝擊波圖騰」自動範圍轟炸並坦怪", "頭目戰補插「先祖戰士圖騰」雙圖騰同步輸出"],
    gemPriority: "衝擊波圖騰（最優先 20 級＋5 孔）＞ 糾纏根須 ＞ 先祖戰士圖騰 ＞ 自然祝福",
    spiritTip: "1.0 圖騰魔耗較高，精魂優先配置回魔/防禦光環，裝備務必優先找魔力回復率。"
  },
  "duelist-cyclone-bleed": {
    levelingSkill: "順劈斬過渡 → 解鎖「旋風斬」後一路右鍵轉到底",
    rotation: ["開啟「鮮血狂怒」維持高攻速與狂怒球", "按住「旋風斬」邊走位邊破甲吸血清怪", "依靠「灰燼之捷」溢傷與「暗影帷幕」安全推進"],
    gemPriority: "旋風斬（最優先 20 級＋5 孔）＞ 鮮血狂怒 ＞ 灰燼之捷 ＞ 暗影帷幕",
    spiritTip: "優先開 灰燼之捷（清圖）＋ 暗影帷幕（防禦），鞋子務必找 35% 移速抵消引導減速。"
  },
  "duelist-paladin-counter": {
    levelingSkill: "穿甲矢 + 高爆榴彈自 1 級即可平推劇情",
    rotation: ["以「穿甲矢 / 爆裂彈藥」遠距離快速破甲清圖", "精英怪與頭目腳下連丟「高爆榴彈」爆發", "靠騎士高護甲壁壘穩健站樁對射"],
    gemPriority: "主力十字弓彈藥（最優先 5 孔）＞ 高爆榴彈 ＞ 灰燼之捷 ＞ 暗影帷幕",
    spiritTip: "精魂需求親民，開灰燼之捷與暗影帷幕即可兼顧清怪與生存。"
  },
  "witch-lich-chaos-dot": {
    levelingSkill: "瘟疫 + 靈魂吸取自第 1 章起即為最強零預算開荒組合",
    rotation: ["先對怪群施放「瘟疫」，再補一發「靈魂吸取」觸發全圖連鎖傳染", "頭目戰插下「黑暗雕像圖騰」自動疊滿凋零增傷", "常駐「絕望光環」降低周圍敵人混沌抗性"],
    gemPriority: "靈魂吸取（最優先 20 級＋5 孔）＞ 黑暗雕像圖騰 ＞ 瘟疫 ＞ 絕望光環",
    spiritTip: "先開「絕望光環」省去手動施放詛咒，並以高能量護盾配合永恆生命達成不死之身。"
  },
  "witch-bloodmage-crit": {
    levelingSkill: "前期先以瘟疫/召喚或冰霜法術過渡 → 65 級拿到 3 昇華後轉暴擊電球",
    rotation: ["掛上「導電詛咒」降低敵人閃電抗性", "連發「電球 / 骨牢」高頻暴擊並拾取血球撐滿雙倍血量", "透過「暴擊時施放」自動連發彗星秒殺頭目"],
    gemPriority: "電球 / 骨牢（最優先 5 孔）＞ 暴擊時施放 ＞ 大法師 ＞ 導電詛咒",
    spiritTip: "精魂優先保證「暴擊時施放（100 精魂）」，其次再視魔力池決定是否開啟大法師。"
  },
  "sorceress-stormweaver-spark": {
    levelingSkill: "霜彈 + 冰霜新星起手，劇情一路暢通無阻",
    rotation: ["先丟「寒霜爆」施加高額冰霜曝曬降抗", "施放霜彈並在其上連續引爆「冰霜新星」全屏凍結", "透過「大法師」與雙重感電疊出毀滅級爆發"],
    gemPriority: "冰霜新星（最優先 20 級＋5 孔）＞ 大法師 ＞ 元素異常時施放 ＞ 寒霜爆",
    spiritTip: "「大法師」為核心傷害來源務必優先開啟，並透過異能魔力將護盾轉化為巨額魔力。"
  },
  "sorceress-chronomancer-comet": {
    levelingSkill: "冰霜新星拓荒 → 取得「時間凍結」與「冰霜彗星」後轉核爆秒王流",
    rotation: ["日常刷圖以「冰霜新星」快速清場", "見頭目直接開「時間凍結」將其定格原地", "趁定格期間連砸多發「冰霜彗星」＋冷卻重置直接秒殺"],
    gemPriority: "冰霜彗星（最優先 20 級＋5 孔）＞ 冰霜新星 ＞ 元素異常時施放",
    spiritTip: "若不小心吃招，立即按「時間回溯」瞬回 4 秒前滿血滿魔，容錯率極高。"
  },
  "warrior-warbringer-totem": {
    levelingSkill: "衝擊波圖騰 + 震地戰吼開荒 → 解鎖「先祖戰士圖騰」後成型",
    rotation: ["進場插滿「先祖戰士圖騰」自動破甲至負值並吸怪", "搭配無冷卻「震地戰吼」引爆屍體高速清圖", "舉盾靠「海龜護符」75% 全方向格擋輕鬆走位"],
    gemPriority: "先祖戰士圖騰（最優先 20 級＋5 孔）＞ 震地戰吼 ＞ 衝擊波圖騰 ＞ 灰燼之捷",
    spiritTip: "圖騰傷害完全吃武器「+近戰技能等級」，開荒優先找 +5～+7 技能雙手錘遠勝高物傷。"
  },
  "warrior-kitava-molten": {
    levelingSkill: "烈焰重擊 / 熔岩爆破自低等即可流暢開荒",
    rotation: ["先吼「煉獄戰吼」點燃強化並賦予額外火傷", "連續施放「熔岩爆破 / 烈焰重擊」覆蓋火焰投射物", "靠工匠專屬 90% 全抗白板火甲正面硬扛輸出"],
    gemPriority: "熔岩爆破 / 烈焰重擊（最優先 5 孔）＞ 煉獄戰吼 ＞ 灰燼之捷 ＞ 鍛造之刃",
    spiritTip: "前期先開「灰燼之捷」加速清圖，防禦端交給昇華免費鍛造的 90% 全元素抗性即可。"
  },
  "huntress-amazon-spear": {
    levelingSkill: "閃電矛自 1 級即可一路用到終局，開荒速度全服頂尖",
    rotation: ["依靠「戰鬥狂熱」與冰霜之捷自動穩定產出狂暴球", "消耗狂暴球投擲強化「閃電矛」全螢幕分裂清怪", "對單體頭目切換「風暴長矛」滿暴擊高頻感電秒殺"],
    gemPriority: "閃電矛（最優先 5 孔）＞ 風暴長矛 ＞ 冰霜之捷 ＞ 戰鬥狂熱",
    spiritTip: "必開「戰鬥狂熱」＋「冰霜之捷」（60 精魂）維持狂暴球不斷鏈，傷害差距極大。"
  },
  "druid-shaman-bear": {
    levelingSkill: "熊形態猛擊自低等即高傷又硬，劇情幾乎零陣亡",
    rotation: ["開啟「咆哮震懾」瞬間拉滿怒氣與增傷", "以「狂暴踐踏」一路橫衝直撞碾壓小怪", "滿怒氣對頭目施放「大地裂震」觸發多重餘震秒殺"],
    gemPriority: "狂暴踐踏 / 熊掌猛擊（最優先 5 孔）＞ 大地裂震 ＞ 咆哮震懾 ＞ 灰燼之捷",
    spiritTip: "精魂優先開「灰燼之捷」強化群怪清理，剩餘裝備專注撐力量、生命與近戰技能等級。"
  }
};

/** 清理英文括號 */
function cleanZh(text = "") {
  return text.replace(/（[A-Za-z0-9\s':+\-/.&]+）/g, "").replace(/\([A-Za-z0-9\s':+\-/.&]+\)/g, "").trim();
}

/**
 * 依據流派物件產出完整的「技能點法推薦」結構化資料
 */
export function buildSkillRecommendation(build) {
  const custom = CUSTOM_SKILL_GUIDES[build.id] || {};
  const mainName = cleanZh(build.mainSkill.name);
  const supports = build.mainSkill.supports.map((s) => cleanZh(s.name));
  const asc1 = build.ascendancyOrder[0] ? cleanZh(build.ascendancyOrder[0].name) : "第 1 昇華";
  const asc2 = build.ascendancyOrder[1] ? cleanZh(build.ascendancyOrder[1].name) : "第 2 昇華";
  const asc3 = build.ascendancyOrder[2] ? cleanZh(build.ascendancyOrder[2].name) : "第 3 昇華";
  const ksNames = build.keystones.map((k) => cleanZh(k.name)).join("、") || "核心輸出與防禦大點";

  return {
    stages: [
      {
        phase: "階段一 • 劇情拓荒",
        level: "Lv. 1 – 40",
        skillSetup: custom.levelingSkill || `以「${mainName}」或同武器基礎技能過渡`,
        links: supports.slice(0, 2).join(" ＋ "),
        passiveFocus: `從${build.baseClass}起點出發，優先拿最近的主武器/法術傷害與基礎抗性，先完成「${asc1}」。`
      },
      {
        phase: "階段二 • 異界轉型",
        level: "Lv. 41 – 75",
        skillSetup: `正式鎖定「${mainName}」，並開啟核心精魂光環`,
        links: supports.slice(0, 4).join(" ＋ "),
        passiveFocus: `完成「${asc2}」與「${asc3}」，天賦開始連向「${ksNames}」，補強「${build.defenseLayer}」。`
      },
      {
        phase: "階段三 • 終局畢業",
        level: "Lv. 76+（T15+）",
        skillSetup: `完整 5 連「${mainName}」＋ 高品質精魂/觸發副技能`,
        links: supports.join(" ＋ "),
        passiveFocus: `點滿第 4 昇華與 75–82 點終局核心大點，配合傳奇裝備與珠寶拉滿傷害上限。`
      }
    ],
    socketOrder: supports.map((name, idx) => ({
      slot: idx + 1,
      name,
      orb: idx < 2 ? "初始 3 連" : idx === 2 ? "低階工匠石（4 連）" : idx === 3 ? "高階工匠石（5 連）" : "完美工匠石（6 連畢業）"
    })),
    rotation: custom.rotation || [
      `開啟核心精魂與輔助增益技能`,
      `以「${mainName}」進行主力清圖與輸出`,
      `頭目戰善用副技能破防/控場後集中爆發`
    ],
    gemPriority: custom.gemPriority || `${mainName}（最優先 20 級與開孔）＞ 副輸出技能 ＞ 精魂光環`,
    spiritTip: custom.spiritTip || "優先確保防禦與清圖精魂光環常駐，再視裝備精魂上限補齊觸發技能。"
  };
}
