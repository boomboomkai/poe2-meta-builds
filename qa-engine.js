/**
 * Path of Exile 2 瓦爾克拉斯即時遊戲問答引擎
 * 支援：
 * 1. 零金鑰即時離線專家引擎（即時檢索 24 套流派、技能點法、裝備詞綴、傳奇、基石與 1.0 遊戲機制百科）
 * 2. 選配進階 AI 模式（由使用者於本機瀏覽器自行輸入 Gemini API Key，僅存於 localStorage，絕不寫死）
 */
import {
  CLASSES_META,
  BUILDS_DATA,
  POPULAR_UNIQUES,
  POPULAR_KEYSTONES,
  SPIRIT_STATS,
  BUILD_VIDEOS
} from "./data.js";
import { buildSkillRecommendation } from "./skill-guide.js";

const STORAGE_KEY_API = "poe2_user_gemini_key";

/** 快捷提問清單 */
export const QUICK_QUESTIONS = [
  "新手零預算拓荒推薦哪套流派？",
  "決鬥者蓄力斬怎麼連寶石跟開孔？",
  "POE2 精魂（Spirit）怎麼取得跟撐高？",
  "T15 異界地圖一直暴斃怎麼提升生存？",
  "1.0 版本暴擊率改動後怎麼配裝？",
  "巨人之血有什麼效果？適合誰？",
  "獵首與智巧腰帶哪個比較強？",
  "女巫哪個流派最推薦？"
];

/** 1.0 核心遊戲機制百科 */
const MECHANICS_KB = [
  {
    keywords: ["精魂", "spirit", "保留", "光環"],
    title: "POE2 精魂（Spirit）取得與提升指南",
    body: [
      "• **劇情必拿永久精魂（共 +100）**：劇情章節擊殺特定支線頭目（如第 1 章迷霧之王 +30、第 3 章沼澤女巫 +30、殘酷難度對應頭目 +40）可獲得基礎 100 點永久精魂。",
      "• **裝備來源**：胸甲與項鍊可洗出 `+30 ～ +60 精魂`；召喚與法系可搭配權杖（基礎自帶 100 精魂並可再洗出 +% 精魂上限）。",
      "• **昇華特化**：獄火師可透過「貝達特的意志」保留生命換取巨額精魂；魂靈行者與暴擊觸發流（CoC 需 100 精魂）建議至少撐到 130～160 精魂。",
      "• **熱門精魂配置**：暗影帷幕（32.4%）、冰霜之捷（26.1%）、暴擊時施放（21.8%）、灰燼之捷（17.4%）。"
    ]
  },
  {
    keywords: ["暴斃", "一直死", "生存", "防禦", "t15", "異界", "換界石", "抗性"],
    title: "T15+ 異界防暴斃與防禦配裝檢查清單",
    body: [
      "• **三元素抗性必滿 75%**，且進入 T10+ 紅圖後建議把**混沌抗性至少撐到 40%～75%**（或直接轉「異靈之體」免疫混沌傷）。",
      "• **1.0 版本務必建立「雙防禦層」**：單純堆血容易被連擊秒殺，主流標配為「高閃避 + 高能量護盾（配靈巧步伐）」、「高護甲 + 滿格擋（配塔盾/海龜護符）」或「心靈昇華高魔力池」。",
      "• **防猝死追夢裝備**：項鍊選用「命運之抗爭（Defiance of Destiny）」可在受擊前立即回血；物理轉火流可用「烈焰之袍（Cloak of Flame）」。",
      "• **精魂防禦核心**：近戰與閃避職業強烈建議常駐「暗影帷幕（Shroud）」或「狂風舞者（Wind Dancer）」。"
    ]
  },
  {
    keywords: ["工匠石", "開孔", "幾連", "輔助寶石", "寶石等級", "品質", "血脈"],
    title: "技能寶石開孔（工匠石）與血脈輔助機制",
    body: [
      "• **技能孔數獨立於裝備**：POE2 的輔助寶石直接插在主動技能寶石上，預設開啟 2 個輔助孔（3 連）。",
      "• **開孔通貨順序**：第 3 孔（4 連）使用**低階工匠石**；第 4 孔（5 連）使用**高階工匠石**；第 5 孔（6 連畢業）使用**完美工匠石**。",
      "• **1.0 血脈輔助寶石（Lineage Supports）**：終局地圖與頭目掉落的稀有傳奇級輔助石，全角色僅能裝備一顆同名血脈石，優先留給主力輸出技能第 5 孔。",
      "• **升級優先級**：法術/圖騰/召喚流派優先衝高「+技能等級」與 20 級主寶石；攻擊流派則武器點傷與主力 5 連並重。"
    ]
  },
  {
    keywords: ["暴擊", "crit", "1.0", "改動", "改版"],
    title: "POE2 1.0 版本暴擊率改動與應對建議",
    body: [
      "• **核心改動**：1.0 版本移除了天賦樹上大量基礎暴擊率，導致前期純靠天賦撐暴擊非常困難。",
      "• **裝備端解法**：暴擊流派必須優先在**武器基底（高局部基礎暴擊率）**與**手套/飾品**找基礎暴擊詞綴。",
      "• **自帶暴擊優勢的昇華**：女獵人「亞馬遜」（超額命中轉基礎暴擊）、暗影刺客「刺客」（暴擊球給基礎暴擊）、女巫「血法師」（法術固定 15% 基礎暴擊）。",
      "• **拓荒避坑**：預算不足時，強烈建議走「堅定決心（必中不暴擊）」、陷阱、圖騰或混沌持續傷害流派過渡。"
    ]
  },
  {
    keywords: ["昇華", "試煉", "升華", "迷宮", "絲克瑪", "混沌試煉"],
    title: "昇華試煉（1 → 4 昇華）攻略建議",
    body: [
      "• **第 1、2 次昇華**：劇情第 2 章絲克瑪試煉（榮譽系統，重視閃避翻滾與榮譽抗性聖物）與第 3 章混沌試煉（10 輪選詞綴挑戰）。",
      "• **第 3、4 次昇華**：進入終局異界取得高階巨靈之幣（3～4 層絲克瑪）或 10 輪完整混沌試煉完成。",
      "• **通關小技巧**：打絲克瑪試煉前務必把聖物盒放滿「榮譽抗性（撐到 75%）」與「最大榮譽」，難度會直接降一半！"
    ]
  },
  {
    keywords: ["拓荒", "新手", "零預算", "便宜", "起手", "開荒", "推薦"],
    title: "POE2 1.0 新手與零預算拓荒 Top 5 推薦",
    body: [
      "以下 5 套為天梯統計「造價低、零綁定傳奇、清圖與生存兼具」的最穩拓荒首選：",
      "1. **滲透者「冰凍與震盪雙陷阱」**（暗影刺客，T0）— 遠程預鋪陷阱凍結秒王，HC 也超安全。",
      "2. **戰術家「風暴爆裂矢十字弓」**（傭兵，T0）— 1 級強到終局，釘身控場讓怪物難以近身。",
      "3. **巫妖「靈魂吸取瘟疫混沌」**（女巫，T0）— 零預算印鈔機，永恆生命護盾鎖血不掉。",
      "4. **戰爭使者「先祖戰士圖騰」**（戰士，T0）— 只要買便宜的 +技能雙手錘配滿格擋盾就能爽刷。",
      "5. **天啟先知「糾纏根須衝擊波圖騰」**（德魯伊，T0）— 雙圖騰坦怪轟炸，開荒零壓力。"
    ],
    relatedIds: [
      "infiltrator-freezing-trap",
      "tactician-stormblast-crossbow",
      "witch-lich-chaos-dot",
      "warrior-warbringer-totem",
      "oracle-entangle-totem"
    ]
  },
  {
    keywords: ["刷圖", "最快", "清怪", "效率", "速刷"],
    title: "清怪效率 Top 4 速刷流派推薦",
    body: [
      "依據天梯清怪效率評分，以下流派為 T15+ 異界高速刷通貨首選：",
      "1. **銳眼「閃電箭矢順風」**（清怪 98/100）— 順風極致移速，全屏感電連鎖。",
      "2. **亞馬遜「極致暴擊閃電矛」**（清怪 98/100）— 強化閃電矛一發清屏。",
      "3. **魂靈行者「閃電矛野獸光環」**（清怪 97/100）— 竊取加速野獸光環，近遠雙修。",
      "4. **武術家「迴旋襲擊墜落雷霆」**（清怪 96/100）— 近戰最快機動連招。"
    ],
    relatedIds: [
      "deadeye-lightning-arrow",
      "huntress-amazon-spear",
      "spirit-walker-lightning-spear",
      "martial-artist-whirling-assault"
    ]
  },
  {
    keywords: ["打王", "秒王", "頭目", "boss", "單體"],
    title: "終局頭目（Boss）秒殺 Top 4 推薦",
    body: [
      "若以攻略終局巔峰頭目為主要目標，推薦以下高爆發流派：",
      "1. **古靈軍團「全屬性堆疊」**（打王 97/100，坦度 95%）— 終局六邊形天花板。",
      "2. **刺客「血腥之刃雙持匕首暴擊」**（打王 96/100）— 滿暴單體極限爆發。",
      "3. **滲透者「冰凍與震盪雙陷阱」**（打王 95/100）— 開場預鋪陷阱凍結直接帶走。",
      "4. **泰坦「碎地重擊高甲」**（打王 94/100，坦度 97%）— 敲暈頭目後眾神之錘核爆斬殺。"
    ],
    relatedIds: [
      "gemling-attribute-stacker",
      "assassin-bloodied-blade",
      "infiltrator-freezing-trap",
      "titan-heavy-slam"
    ]
  }
];

function cleanZh(text = "") {
  return text.replace(/（[A-Za-z0-9\s':+\-/.&]+）/g, "").replace(/\([A-Za-z0-9\s':+\-/.&]+\)/g, "").trim();
}

/** 讀取/儲存使用者自填的 Gemini API Key（僅限本機瀏覽器） */
export function getSavedApiKey() {
  try {
    return localStorage.getItem(STORAGE_KEY_API) || "";
  } catch {
    return "";
  }
}

export function saveApiKey(key) {
  try {
    const trimmed = (key || "").trim();
    if (trimmed) {
      localStorage.setItem(STORAGE_KEY_API, trimmed);
    } else {
      localStorage.removeItem(STORAGE_KEY_API);
    }
  } catch {
    // 忽略隱私模式存取錯誤
  }
}

/**
 * 離線即時專家檢索回答引擎（零延遲、無需 API Key）
 */
function answerOffline(question) {
  const q = question.trim().toLowerCase();

  // 1. 優先比對是否詢問特定流派（流派名、昇華名、主打技能）
  const matchedBuilds = [];
  for (const b of BUILDS_DATA) {
    let score = 0;
    const checks = [
      [b.name, 10],
      [b.ascendancy, 8],
      [b.ascendancyEn, 7],
      [cleanZh(b.mainSkill.name), 8],
      [b.baseClass, 4]
    ];
    for (const [term, weight] of checks) {
      if (term && q.includes(term.toLowerCase())) score += weight;
    }
    // 也檢查短關鍵字如「蓄力斬」「旋風斬」「閃電矛」「電球」「熊」
    const shortSkill = cleanZh(b.mainSkill.name).split("/")[0].trim();
    if (shortSkill.length >= 2 && q.includes(shortSkill.toLowerCase())) score += 7;
    if (score > 0) matchedBuilds.push({ score, build: b });
  }
  matchedBuilds.sort((a, b) => b.score - a.score);

  // 若精準命中單一流派（分數 >= 8），直接給出該流派的技能點法、裝備與天賦重點！
  if (matchedBuilds.length > 0 && matchedBuilds[0].score >= 8) {
    const b = matchedBuilds[0].build;
    const guide = buildSkillRecommendation(b);
    const wantsGear = /裝|武器|詞綴|腰帶|項鍊|頭|胸|手|鞋/.test(q);
    const wantsPassive = /天賦|昇華|大點|基石/.test(q);

    const lines = [
      `為您查詢 **${b.baseClass}・${b.ascendancy}「${b.name}」**（${b.tier} 梯隊，市佔 ${b.popularity}%，造價：${b.budget}）：`
    ];

    if (wantsGear) {
      lines.push("• **核心裝備與必備詞綴**：");
      b.gear.slice(0, 4).forEach((g) => {
        lines.push(`  - **${g.slot}**：${g.name}（${g.affixes.slice(0, 2).join("、")}）`);
      });
    } else if (wantsPassive) {
      lines.push("• **昇華試煉點法順序**：" + b.ascendancyOrder.map((a) => `${a.step}. ${cleanZh(a.name)}`).join(" → "));
      lines.push("• **核心天賦基石**：" + (b.keystones.map((k) => `${cleanZh(k.name)}（${k.adopt}%）`).join("、") || "優先拿武器與防禦核心大點"));
    } else {
      lines.push(`• **主打技能與 5 連開孔順序**：**${cleanZh(b.mainSkill.name)}** ＋ ${b.mainSkill.supports.map((s) => cleanZh(s.name)).join(" → ")}`);
      lines.push(`• **實戰連招**：${guide.rotation.join(" → ")}`);
      lines.push(`• **精魂建議**：${guide.spiritTip}`);
      lines.push(`• **核心防禦層**：${b.defenseLayer}（清怪 ${b.ratings.clearSpeed} / 打王 ${b.ratings.bossing} / 存活 ${b.ratings.survivability}%）`);
    }

    const vid = BUILD_VIDEOS[b.id];
    if (vid) {
      lines.push(`• **實戰展示影片**：可點下方卡片開啟完整天賦樹、裝備搭配與 YouTube 展示影片。`);
    }

    return {
      source: "站內天梯資料庫即時檢索",
      title: `${b.name}（${b.baseClass}・${b.ascendancy}）配置解析`,
      lines,
      relatedIds: [b.id]
    };
  }

  // 2. 比對熱門傳奇裝備
  const matchedUniques = POPULAR_UNIQUES.filter((u) => {
    const zh = cleanZh(u.name).toLowerCase();
    return q.includes(zh) || q.includes(u.name.toLowerCase());
  });
  if (matchedUniques.length > 0) {
    const lines = matchedUniques.map(
      (u) => `• **${u.name}**（部位：${u.slot}，天梯採納率 ${u.adopt}%）：${u.desc}`
    );
    const rel = BUILDS_DATA.filter((b) =>
      b.gear.some((g) => matchedUniques.some((u) => g.name.includes(cleanZh(u.name))))
    )
      .slice(0, 4)
      .map((b) => b.id);
    if (rel.length > 0) {
      lines.push("• 以下為站內常搭配此傳奇的熱門流派，點擊即可查看完整配裝：");
    }
    return {
      source: "傳奇裝備資料庫",
      title: "熱門傳奇裝備解析",
      lines,
      relatedIds: rel
    };
  }

  // 3. 比對關鍵天賦基石
  const matchedKs = POPULAR_KEYSTONES.filter((k) => {
    const zh = cleanZh(k.name).toLowerCase();
    return q.includes(zh) || q.includes(k.name.toLowerCase());
  });
  if (matchedKs.length > 0) {
    const lines = matchedKs.map(
      (k) => `• **${k.name}**（${k.slot}，全服採用率 ${k.adopt}%）：${k.desc}`
    );
    const rel = BUILDS_DATA.filter((b) =>
      b.keystones.some((bk) => matchedKs.some((k) => bk.name.includes(cleanZh(k.name))))
    )
      .slice(0, 4)
      .map((b) => b.id);
    return {
      source: "天賦基石資料庫",
      title: "關鍵天賦基石效果解析",
      lines,
      relatedIds: rel
    };
  }

  // 4. 比對是否詢問某個「基礎職業」有哪些推薦流派
  const matchedClass = CLASSES_META.find(
    (c) => q.includes(c.id.toLowerCase()) || q.includes(c.en.toLowerCase())
  );
  if (matchedClass) {
    const clsBuilds = BUILDS_DATA.filter((b) => b.baseClass === matchedClass.id);
    const lines = [
      `**${matchedClass.id}（${matchedClass.en}）**主屬性為「${matchedClass.attrLabel}」— ${matchedClass.tagline}`,
      `目前站內共收錄 **${clsBuilds.length} 套** 1.0 熱門流派：`
    ];
    clsBuilds.forEach((b, i) => {
      lines.push(
        `${i + 1}. **${b.ascendancy}「${b.name}」**（${b.tier}，造價${b.budget}）— 主打「${cleanZh(b.mainSkill.name)}」，清怪 ${b.ratings.clearSpeed} / 打王 ${b.ratings.bossing} / 存活 ${b.ratings.survivability}%`
      );
    });
    return {
      source: "職業專區統計庫",
      title: `${matchedClass.id}全流派推薦總覽`,
      lines,
      relatedIds: clsBuilds.map((b) => b.id)
    };
  }

  // 5. 比對 1.0 核心遊戲機制百科
  for (const item of MECHANICS_KB) {
    if (item.keywords.some((kw) => q.includes(kw))) {
      return {
        source: "POE2 1.0 機制百科",
        title: item.title,
        lines: item.body,
        relatedIds: item.relatedIds || []
      };
    }
  }

  // 6. 模糊檢索精魂技能
  const matchedSpirit = SPIRIT_STATS.find((s) => q.includes(cleanZh(s.name).toLowerCase()));
  if (matchedSpirit) {
    return {
      source: "精魂統計庫",
      title: `${cleanZh(matchedSpirit.name)} 統計說明`,
      lines: [
        `• **${matchedSpirit.name}** 目前天梯使用率高達 **${matchedSpirit.pct}%**，定位為「${matchedSpirit.tag}」。`,
        "• 建議優先透過劇情支線取得基礎 100 精魂，並於胸甲或項鍊補齊精魂上限。"
      ],
      relatedIds: []
    };
  }

  // 7. 預設智慧引導回覆
  return {
    source: "瓦爾克拉斯遊戲顧問",
    title: "找不到完全對應的條目，但您可以這樣問我：",
    lines: [
      "• **問職業或流派**：例如「決鬥者蓄力斬怎麼點？」「女巫推薦哪套？」「泰坦裝備怎麼配？」",
      "• **問遊戲機制**：例如「精魂怎麼撐？」「T15 一直死怎麼辦？」「工匠石開孔順序」「1.0 暴擊率改動」",
      "• **問傳奇或天賦**：例如「獵首適合誰？」「智巧腰帶」「巨人之血」「異靈之體」",
      "• 若想進行更自由的開放式 AI 深度問答，也可點擊右上角 **「⚙ AI 模式」** 填入您自己的 Gemini API Key（僅存於本機瀏覽器）。"
    ],
    relatedIds: ["master-at-arms-charged-slash", "infiltrator-freezing-trap", "tactician-stormblast-crossbow"]
  };
}

/**
 * 進階模式：使用使用者自填的 Gemini API Key 即時回答（附帶站內流派統計摘要作為背景知識）
 */
async function answerWithGemini(question, apiKey) {
  const buildContext = BUILDS_DATA.map(
    (b) => `${b.baseClass}/${b.ascendancy}「${b.name}」(${b.tier},市佔${b.popularity}%,造價${b.budget},主技:${cleanZh(b.mainSkill.name)},清怪${b.ratings.clearSpeed}/打王${b.ratings.bossing}/存活${b.ratings.survivability}%)`
  ).join("；");

  const systemPrompt = `你是《流亡黯道 2》（Path of Exile 2 v1.0 瓦爾克拉斯征服者）資深繁體中文遊戲顧問。請用簡潔、條列式、專業的繁體中文回答玩家問題，並優先參考以下天梯熱門流派數據：${buildContext}。回答控制在 250 字以內，重點清晰。`;

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: `${systemPrompt}\n\n玩家問題：${question}` }] }]
    })
  });

  if (!res.ok) {
    throw new Error(`Gemini API 回應錯誤 (${res.status})，請確認金鑰是否有效，已自動切回內建顧問模式。`);
  }

  const json = await res.json();
  const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("未取得 AI 回覆內容");

  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  // 自動抓出回答中有提到的站內流派 ID 作為快捷卡片
  const relatedIds = BUILDS_DATA.filter((b) => text.includes(b.name) || text.includes(b.ascendancy))
    .slice(0, 3)
    .map((b) => b.id);

  return {
    source: "Gemini AI 即時連線顧問",
    title: "AI 遊戲顧問回覆",
    lines,
    relatedIds
  };
}

/** 統一問答入口 */
export async function askGameAdvisor(question) {
  const apiKey = getSavedApiKey();
  if (apiKey) {
    try {
      return await answerWithGemini(question, apiKey);
    } catch (err) {
      const fallback = answerOffline(question);
      fallback.lines = [`⚠️ ${err.message}`, ...fallback.lines];
      return fallback;
    }
  }
  return answerOffline(question);
}
