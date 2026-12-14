/**
 * Path of Exile 2 官方遊戲內圖示精靈工具模組
 * 使用 GGG 官方匯出之 skills.webp (1176x1606)、frame.webp (603x571) 與各職業原畫
 */

const SKILLS_W = 1176;
const SKILLS_H = 1606;
const FRAME_W = 603;
const FRAME_H = 571;

// 官方職業原畫對應表
export const CLASS_ART_MAP = {
  "決鬥者": "./assets/tree/background-duelist.webp",
  "暗影刺客": "./assets/tree/background-shadow.webp",
  "傭兵": "./assets/tree/background-mercenary.webp",
  "僧侶": "./assets/tree/background-monk.webp",
  "女巫": "./assets/tree/background-witch.webp",
  "遊俠": "./assets/tree/background-ranger.webp",
  "女術者": "./assets/tree/background-sorceress.webp",
  "戰士": "./assets/tree/background-warrior.webp",
  "女獵人": "./assets/tree/background-huntress.webp",
  "德魯伊": "./assets/tree/background-druid.webp"
};

// 官方 frame.webp 金屬外框裁切座標 [x, y, w, h]
const FRAME_RECTS = {
  notable: [527, 0, 76, 76],
  keystone: [218, 0, 109, 111],
  small: [460, 415, 51, 51],
  jewel: [527, 228, 76, 76]
};

// 官方 skills.webp 精選技能與流派圖示座標 [x, y, w, h]
export const OFFICIAL_SKILL_ICONS = {
  // 流派主打技能對應
  sword: [1127, 1105, 49, 49],        // 蓄力斬 / 雙手劍
  twohand: [136, 0, 34, 34],          // 雙手武器 / 旋風斬
  trap: [646, 204, 34, 34],           // 冰凍 / 震盪陷阱
  cold: [748, 136, 34, 34],           // 冰霜 / 凍結
  crossbow: [510, 34, 34, 34],        // 十字弓 / 風暴爆裂矢
  lightning: [884, 68, 34, 34],       // 閃電 / 電流碎片
  chaos: [0, 204, 34, 34],            // 混沌 / 查尤拉
  quarterstaff: [680, 34, 34, 34],    // 細杖 / 迴旋襲擊
  dagger: [0, 170, 34, 34],           // 雙持匕首 / 血腥之刃
  crit: [34, 170, 34, 34],            // 暴擊 / 暴擊施放
  attribute: [102, 204, 34, 34],      // 全屬性堆疊
  minion: [1122, 170, 34, 34],        // 召喚物 / 憤怒狂靈
  fire: [544, 170, 34, 34],           // 火焰 / 灰燼
  bow: [1088, 0, 34, 34],             // 弓箭 / 閃電箭矢
  spell: [646, 68, 34, 34],           // 元素法術 / 精靈指令
  mace: [0, 1203, 49, 49],            // 雙手錘 / 泰坦
  slam: [102, 0, 34, 34],             // 碎地重擊
  spear: [0, 136, 34, 34],            // 長矛 / 閃電矛
  poison: [714, 102, 34, 34],         // 劇毒 / 毒氣箭矢
  totem: [578, 204, 34, 34],          // 圖騰 / 衝擊波圖騰
  evasion: [442, 102, 34, 34],        // 閃避 / 暗影帷幕
  shield: [374, 204, 34, 34],         // 盾牌 / 防禦
  herald: [735, 566, 49, 49],         // 捷光環（冰霜之捷/灰燼之捷）
  spirit: [490, 517, 49, 49],         // 精魂 / 野獸靈魂
  mana: [98, 1203, 49, 49],           // 魔力 / 心靈昇華
  armour: [306, 170, 34, 34],         // 護甲
  flask: [680, 170, 34, 34]           // 藥劑
};

/** 依據流派 ID 回傳對應的官方主打技能圖示 key */
export function getBuildIconKey(buildId) {
  const map = {
    "master-at-arms-charged-slash": "sword",
    "infiltrator-freezing-trap": "trap",
    "tactician-stormblast-crossbow": "crossbow",
    "chayula-chaos-monk": "chaos",
    "martial-artist-whirling-assault": "quarterstaff",
    "assassin-bloodied-blade": "dagger",
    "gemling-attribute-stacker": "attribute",
    "infernalist-raging-spirits": "minion",
    "deadeye-lightning-arrow": "bow",
    "varashta-tri-element-sorceress": "spell",
    "titan-heavy-slam": "mace",
    "spirit-walker-lightning-spear": "spear",
    "pathfinder-poison-conc": "poison",
    "oracle-entangle-totem": "totem",
    "duelist-cyclone-bleed": "twohand",
    "duelist-paladin-counter": "crossbow",
    "witch-lich-chaos-dot": "chaos",
    "witch-bloodmage-crit": "crit",
    "sorceress-stormweaver-spark": "cold",
    "sorceress-chronomancer-comet": "spell",
    "warrior-warbringer-totem": "totem",
    "warrior-kitava-molten": "fire",
    "huntress-amazon-spear": "spear",
    "druid-shaman-bear": "slam"
  };
  return map[buildId] || "sword";
}

/** 依據技能、輔助或天賦名稱自動推斷最適合的官方遊戲內圖示 key */
export function guessIconKeyByText(text = "") {
  const t = text.toLowerCase();
  if (t.includes("陷阱") || t.includes("trap")) return "trap";
  if (t.includes("捷") || t.includes("herald")) return "herald";
  if (t.includes("暴擊") || t.includes("crit")) return "crit";
  if (t.includes("冰") || t.includes("凍") || t.includes("cold") || t.includes("freeze")) return "cold";
  if (t.includes("閃電") || t.includes("雷") || t.includes("感電") || t.includes("lightning")) return "lightning";
  if (t.includes("火") || t.includes("點燃") || t.includes("燃") || t.includes("fire")) return "fire";
  if (t.includes("毒") || t.includes("poison") || t.includes("腐蝕")) return "poison";
  if (t.includes("混沌") || t.includes("凋零") || t.includes("絕望") || t.includes("chaos")) return "chaos";
  if (t.includes("召喚") || t.includes("幽魂") || t.includes("狂靈") || t.includes("minion")) return "minion";
  if (t.includes("圖騰") || t.includes("totem") || t.includes("魂約")) return "totem";
  if (t.includes("弓") || t.includes("箭") || t.includes("投射") || t.includes("bow")) return "bow";
  if (t.includes("十字弓") || t.includes("裝填") || t.includes("crossbow")) return "crossbow";
  if (t.includes("矛") || t.includes("spear")) return "spear";
  if (t.includes("細杖") || t.includes("鐘") || t.includes("迴旋")) return "quarterstaff";
  if (t.includes("匕首") || t.includes("刃") || t.includes("伏擊")) return "dagger";
  if (t.includes("錘") || t.includes("重擊") || t.includes("暈") || t.includes("餘震") || t.includes("巨人")) return "mace";
  if (t.includes("斬") || t.includes("旋風") || t.includes("殘暴") || t.includes("近戰")) return "sword";
  if (t.includes("法術") || t.includes("施法") || t.includes("秘能") || t.includes("元素")) return "spell";
  if (t.includes("魔力") || t.includes("心靈") || t.includes("法師")) return "mana";
  if (t.includes("帷幕") || t.includes("閃避") || t.includes("步伐") || t.includes("舞者")) return "evasion";
  if (t.includes("盾") || t.includes("格擋") || t.includes("神盾") || t.includes("誓言")) return "shield";
  if (t.includes("護甲") || t.includes("反射") || t.includes("破甲")) return "armour";
  if (t.includes("野獸") || t.includes("精魂") || t.includes("spirit")) return "spirit";
  if (t.includes("藥") || t.includes("flask")) return "flask";
  if (t.includes("屬性") || t.includes("群星")) return "attribute";
  return "sword";
}

/**
 * 產生官方遊戲內技能圖示 + 金屬雕花外框 HTML
 * @param {string} iconKey - OFFICIAL_SKILL_ICONS 鍵名
 * @param {number} sizePx - 外框尺寸（像素）
 * @param {"notable"|"keystone"|"small"|"jewel"} frameType - 外框類型
 */
export function renderOfficialSkillIcon(iconKey, sizePx = 42, frameType = "notable") {
  const rect = OFFICIAL_SKILL_ICONS[iconKey] || OFFICIAL_SKILL_ICONS.sword;
  const fRect = FRAME_RECTS[frameType] || FRAME_RECTS.notable;

  // 內層圖示約佔外框 68%
  const innerSize = Math.round(sizePx * 0.68);
  const scaleX = innerSize / rect[2];
  const scaleY = innerSize / rect[3];
  const bgW = Math.round(SKILLS_W * scaleX);
  const bgH = Math.round(SKILLS_H * scaleY);
  const bgPosX = -Math.round(rect[0] * scaleX);
  const bgPosY = -Math.round(rect[1] * scaleY);

  // 外層官方金屬外框
  const fScaleX = sizePx / fRect[2];
  const fScaleY = sizePx / fRect[3];
  const fBgW = Math.round(FRAME_W * fScaleX);
  const fBgH = Math.round(FRAME_H * fScaleY);
  const fPosX = -Math.round(fRect[0] * fScaleX);
  const fPosY = -Math.round(fRect[1] * fScaleY);

  return `
    <span class="poe-sprite-icon" style="width:${sizePx}px;height:${sizePx}px;">
      <span
        class="poe-sprite-inner"
        style="width:${innerSize}px;height:${innerSize}px;background-size:${bgW}px ${bgH}px;background-position:${bgPosX}px ${bgPosY}px;"
      ></span>
      <span
        class="poe-sprite-frame"
        style="background-size:${fBgW}px ${fBgH}px;background-position:${fPosX}px ${fPosY}px;"
      ></span>
    </span>
  `;
}

/**
 * 產生官方職業原畫圓形金屬徽章 HTML
 */
export function renderClassPortrait(className, sizePx = 54) {
  const src = CLASS_ART_MAP[className] || CLASS_ART_MAP["決鬥者"];
  return `
    <span class="poe-class-portrait" style="width:${sizePx}px;height:${sizePx}px;">
      <img src="${src}" alt="${className}" loading="lazy" />
      <span class="poe-portrait-ring"></span>
    </span>
  `;
}
