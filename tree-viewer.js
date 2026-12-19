/**
 * Path of Exile 2 官方遊戲內互動式天賦樹檢視器（Canvas 2D + GGG 官方精靈圖資產）
 * 載入 Grinding Gear Games 官方匯出的：
 * - 職業中央大插畫（background-<class>.webp）
 * - 天賦樹中央金屬圓盤（group-background.webp）
 * - 官方節點金屬雕花外框（frame.webp）
 * - 4,392 個真實天賦節點圖示（skills.webp / skills-disabled.webp）
 */

const CLASS_BG_KEY = {
  "決鬥者": "duelist",
  "暗影刺客": "shadow",
  "傭兵": "mercenary",
  "僧侶": "monk",
  "女巫": "witch",
  "遊俠": "ranger",
  "女術者": "sorceress",
  "戰士": "warrior",
  "女獵人": "huntress",
  "德魯伊": "druid"
};

/** 6 大職業起點對應中央金色星盤指針的旋轉弧度（以 12 點鐘女巫為 0） */
export const CLASS_RING_ANGLE = {
  "女巫": 0,
  "女術者": 0,
  "暗影刺客": Math.PI / 3,
  "僧侶": Math.PI / 3,
  "遊俠": (Math.PI * 2) / 3,
  "女獵人": (Math.PI * 2) / 3,
  "決鬥者": Math.PI,
  "傭兵": Math.PI,
  "戰士": -(Math.PI * 2) / 3,
  "德魯伊": -Math.PI / 3
};

/** 繪製單條官方連線（自動支援圓弧與直線） */
export function traceTreeEdge(ctx, edge, na, nb) {
  if (edge.length >= 8) {
    ctx.moveTo(na[0], na[1]);
    ctx.arc(edge[2], edge[3], edge[4], edge[5], edge[6], Boolean(edge[7]));
  } else {
    ctx.moveTo(na[0], na[1]);
    ctx.lineTo(nb[0], nb[1]);
  }
}

// 預先產生的深空微星塵（固定種子確保畫面穩定不閃爍）
const STAR_DUST = Array.from({ length: 90 }, (_, i) => ({
  u: ((i * 73 + 19) % 100) / 100,
  v: ((i * 41 + 37) % 100) / 100,
  r: 0.7 + (i % 3) * 0.45,
  a: 0.14 + (i % 5) * 0.055
}));

/** 繪製遊戲內深空星塵背景、官方中央單人原畫＋哥德鍛鐵大環＋606 群組石雕底盤 */
export function drawGameTreeBackdrop(ctx, w, h, offsetX, offsetY, scale, visMinX, visMaxX, visMinY, visMaxY, sprites, classBgImg, baseClass, groupDiscs) {
  // 1. 遊戲內深空星雲底色
  const bgGrad = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, Math.max(w, h) * 0.85);
  bgGrad.addColorStop(0, "#101726");
  bgGrad.addColorStop(0.55, "#080c15");
  bgGrad.addColorStop(1, "#030509");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // 微弱星塵光點（螢幕空間）
  for (let i = 0; i < STAR_DUST.length; i++) {
    const s = STAR_DUST[i];
    ctx.fillStyle = `rgba(224, 210, 178, ${s.a})`;
    ctx.fillRect(s.u * w, s.v * h, s.r, s.r);
  }

  ctx.save();
  ctx.translate(offsetX, offsetY);
  ctx.scale(scale, scale);

  // 2. 繪製 606 個天賦星群背後的石雕暗銅底盤（僅繪製視窗內可見者）
  if (groupDiscs && groupDiscs.length > 0 && scale >= 0.018) {
    for (let i = 0; i < groupDiscs.length; i++) {
      const [gx, gy, gr, tier] = groupDiscs[i];
      if (gx + gr < visMinX || gx - gr > visMaxX || gy + gr < visMinY || gy - gr > visMaxY) continue;

      const discGrad = ctx.createRadialGradient(gx, gy, gr * 0.12, gx, gy, gr);
      discGrad.addColorStop(0, tier === 2 ? "rgba(38, 32, 24, 0.42)" : "rgba(26, 30, 42, 0.34)");
      discGrad.addColorStop(0.75, "rgba(14, 18, 28, 0.24)");
      discGrad.addColorStop(1, "rgba(6, 9, 16, 0)");
      ctx.beginPath();
      ctx.arc(gx, gy, gr, 0, Math.PI * 2);
      ctx.fillStyle = discGrad;
      ctx.fill();

      // 雙層暗銅刻度細環
      ctx.beginPath();
      ctx.arc(gx, gy, gr * 0.86, 0, Math.PI * 2);
      ctx.strokeStyle = tier === 2 ? "rgba(182, 142, 78, 0.18)" : "rgba(130, 146, 176, 0.13)";
      ctx.lineWidth = Math.max(10, 1.0 / scale);
      ctx.stroke();

      if (tier === 2 && scale >= 0.035) {
        ctx.beginPath();
        ctx.arc(gx, gy, gr * 0.52, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(182, 142, 78, 0.12)";
        ctx.lineWidth = Math.max(8, 0.8 / scale);
        ctx.stroke();
      }
    }
  }

  // 3. 精準裁切單人職業中央原畫（取官方 3000x3000 左上象限 0..1500，不再四格拼貼）
  if (classBgImg) {
    const artSize = 2820;
    const sw = classBgImg.width >= 2000 ? Math.floor(classBgImg.width / 2) : classBgImg.width;
    const sh = classBgImg.height >= 2000 ? Math.floor(classBgImg.height / 2) : classBgImg.height;
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, artSize * 0.485, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = "#080b12";
    ctx.fillRect(-artSize / 2, -artSize / 2, artSize, artSize);
    ctx.globalAlpha = 0.94;
    ctx.drawImage(classBgImg, 0, 0, sw, sh, -artSize / 2, -artSize / 2, artSize, artSize);
    // 柔邊暗角融入星盤
    const vig = ctx.createRadialGradient(0, 0, artSize * 0.28, 0, 0, artSize * 0.49);
    vig.addColorStop(0, "rgba(0,0,0,0)");
    vig.addColorStop(1, "rgba(5,7,12,0.72)");
    ctx.fillStyle = vig;
    ctx.fillRect(-artSize / 2, -artSize / 2, artSize, artSize);
    ctx.restore();
  }

  // 4. 官方哥德鍛鐵 6 徽章大環（group-background.webp 右半邊 2000..4000）
  if (sprites.groupBgImg) {
    const ringSize = 3380;
    ctx.save();
    ctx.globalAlpha = 0.96;
    ctx.drawImage(sprites.groupBgImg, 2000, 0, 2000, 2000, -ringSize / 2, -ringSize / 2, ringSize, ringSize);
    ctx.restore();

    // 5. 依職業起點旋轉疊上金色星盤發光外環（group-background.webp 左半邊 0..2000）
    const angle = CLASS_RING_ANGLE[baseClass] ?? 0;
    ctx.save();
    ctx.rotate(angle);
    ctx.globalAlpha = 0.95;
    ctx.drawImage(sprites.groupBgImg, 0, 0, 2000, 2000, -ringSize / 2, -ringSize / 2, ringSize, ringSize);
    ctx.restore();
  }

  // 淡金色星盤輔助同心圓
  ctx.strokeStyle = "rgba(200, 155, 84, 0.055)";
  ctx.lineWidth = Math.max(12, 1.0 / scale);
  [4800, 8800, 13200, 17800].forEach((r) => {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  ctx.restore();
}

const NODE_ZH_MAP = {
  "Giant's Blood": "巨人之血",
  "Resolute Technique": "堅定決心",
  "Chaos Inoculation": "異靈之體",
  "Mind Over Matter": "心靈昇華",
  "Acrobatics": "靈巧步伐",
  "Iron Reflexes": "鐵之反射",
  "Zealot's Oath": "狂熱誓言",
  "Ancestral Bond": "先祖魂約",
  "Avatar of Fire": "火之化身",
  "Eldritch Battery": "異能魔力",
  "Blood Magic": "祭血術",
  "Necromantic Aegis": "靈能神盾",
  "Pain Attunement": "苦痛靈曲",
  "Unwavering Stance": "烈士意志",
  "MARAUDER": "戰士 / 野蠻人起點",
  "TEMPLAR": "德魯伊 / 聖堂起點",
  "WITCH": "女巫 / 女術者起點",
  "DUELIST": "決鬥者 / 傭兵起點",
  "SIX": "暗影刺客 / 僧侶起點",
  "RANGER": "遊俠 / 女獵人起點"
};

// 官方 frame.webp 外框裁切座標 [sx, sy, sw, sh]
const OFFICIAL_FRAMES = {
  0: { unalloc: [76, 495, 51, 51], alloc: [460, 415, 51, 51] },       // Small Passive
  1: { unalloc: [308, 415, 76, 76], alloc: [527, 0, 76, 76] },        // Notable
  2: { unalloc: [0, 0, 109, 111], alloc: [218, 0, 109, 111] },        // Keystone
  3: { unalloc: [527, 76, 76, 76], alloc: [527, 228, 76, 76] }        // Jewel Socket
};

const NODE_TYPE_INFO = {
  0: { label: "小型天賦", radius: 34, iconScale: 0.72, frameScale: 2.25, badgeClass: "ntype-small" },
  1: { label: "核心大點", radius: 56, iconScale: 0.78, frameScale: 2.28, badgeClass: "ntype-notable" },
  2: { label: "基石大點", radius: 82, iconScale: 0.78, frameScale: 2.32, badgeClass: "ntype-keystone" },
  3: { label: "珠寶插槽", radius: 50, iconScale: 0.72, frameScale: 2.22, badgeClass: "ntype-jewel" },
  4: { label: "職業起點", radius: 105, iconScale: 0.8, frameScale: 2.2, badgeClass: "ntype-start" }
};

/**
 * 依據流派與職業，回傳天賦樹「自選屬性節點 (+5)」的重點配點建議
 */
function getAttributeAdvice(build = {}) {
  const id = build.id || "";
  const baseClass = build.baseClass || "";

  // 特殊流派專屬建議
  if (id === "gemling-attribute-stacker") {
    return {
      order: [
        { label: "力量 34%", cls: "attr-str" },
        { label: "敏捷 33%", cls: "attr-dex" },
        { label: "智慧 33%", cls: "attr-int" }
      ],
      shortText: "力量 ≈ 敏捷 ≈ 智慧（三屬性均衡堆疊破 250+）",
      detail: "古靈軍團核心在於平均拉高三項屬性來吃滿增傷與寶石門檻，建議依當下最低的那一項優先補齊。"
    };
  }

  if (id === "infiltrator-freezing-trap") {
    return {
      order: [
        { label: "智慧 55%", cls: "attr-int" },
        { label: "敏捷 35%", cls: "attr-dex" },
        { label: "力量 10%", cls: "attr-str" }
      ],
      shortText: "智慧（主力）＞ 敏捷（綠輔助門檻）＞ 力量（後期撐血）",
      detail: "陷阱法術吃重智慧以滿足高等級冰冷／法術寶石與魔力上限；敏捷補到夠裝多重陷阱與急凍；門檻都夠後多餘過路點改點力量撐血。"
    };
  }

  // 依 10 大基礎職業預設建議
  const byClass = {
    "遊俠": {
      order: [
        { label: "敏捷 65%", cls: "attr-dex" },
        { label: "智慧 25%", cls: "attr-int" },
        { label: "力量 10%", cls: "attr-str" }
      ],
      shortText: "敏捷（主力＋命中）＞ 智慧（藍輔助/光環）＞ 力量（後期撐血）",
      detail: "主點敏捷滿足弓與綠色技能門檻並提升命中；次補智慧以裝上閃電協調、冰霜之捷等藍寶石；門檻達標後多餘點數改點力量撐最大生命。"
    },
    "女獵人": {
      order: [
        { label: "敏捷 65%", cls: "attr-dex" },
        { label: "智慧 25%", cls: "attr-int" },
        { label: "力量 10%", cls: "attr-str" }
      ],
      shortText: "敏捷（長矛＋命中）＞ 智慧（元素輔助）＞ 力量（後期撐血）",
      detail: "主點敏捷滿足長矛與閃電長矛門檻並撐命中；智慧補到夠裝元素輔助與精魂技能；後期防暴斃可將多餘過路點轉點力量（每 +5 給 +10 生命）。"
    },
    "決鬥者": {
      order: [
        { label: "力量 50%", cls: "attr-str" },
        { label: "敏捷 40%", cls: "attr-dex" },
        { label: "智慧 10%", cls: "attr-int" }
      ],
      shortText: "力量（武器＋撐血）＋ 敏捷（命中/攻速）＞ 智慧（補藍輔助）",
      detail: "劍類武器與近戰技能需力敏雙修：力量同時撐高生命與武器需求，敏捷補命中與綠輔助門檻，智慧僅補到夠裝範圍擴大等藍寶石。"
    },
    "傭兵": {
      order: [
        { label: "力量 45%", cls: "attr-str" },
        { label: "敏捷 40%", cls: "attr-dex" },
        { label: "智慧 15%", cls: "attr-int" }
      ],
      shortText: "力量 ＋ 敏捷（十字弓雙修）＞ 智慧（閃電/元素輔助）",
      detail: "十字弓與彈藥技能吃重力量與敏捷，優先補到武器與紅／綠寶石門檻；智慧補到夠裝閃電協調等藍輔助，多餘點數優先點力量撐血。"
    },
    "戰士": {
      order: [
        { label: "力量 85%", cls: "attr-str" },
        { label: "敏捷 10%", cls: "attr-dex" },
        { label: "智慧 5%", cls: "attr-int" }
      ],
      shortText: "力量（幾乎全點・撐血＋巨人之血門檻）＞ 敏捷/智慧（依寶石補）",
      detail: "戰士重武器與「巨人之血」需要極高力量，且每 +5 力量直接提供 +10 最大生命，絕大多數過路點無腦點力量即可。"
    },
    "暗影刺客": {
      order: [
        { label: "敏捷 55%", cls: "attr-dex" },
        { label: "智慧 35%", cls: "attr-int" },
        { label: "力量 10%", cls: "attr-str" }
      ],
      shortText: "敏捷（匕首＋命中）＋ 智慧（暴擊/陷阱輔助）＞ 力量（撐血）",
      detail: "敏智雙修為主，敏捷撐匕首與命中，智慧撐暴擊傷害與藍輔助門檻；門檻足夠後若覺得偏脆，可將多餘點數改點力量補生命。"
    },
    "僧侶": {
      order: [
        { label: "敏捷 50%", cls: "attr-dex" },
        { label: "智慧 40%", cls: "attr-int" },
        { label: "力量 10%", cls: "attr-str" }
      ],
      shortText: "敏捷 ＋ 智慧（細杖雙修）＞ 力量（少許紅輔助/撐血）",
      detail: "長細杖與武僧連招高度仰賴敏智雙修：敏捷補命中與攻速門檻，智慧補魔力、能量護盾與閃電／混沌輔助需求。"
    },
    "女巫": {
      order: [
        { label: "智慧 75%", cls: "attr-int" },
        { label: "力量 15%", cls: "attr-str" },
        { label: "敏捷 10%", cls: "attr-dex" }
      ],
      shortText: "智慧（權杖/法術＋魔力護盾）＞ 力量（紅輔助/撐血）＞ 敏捷",
      detail: "主點智慧以滿足權杖、召喚物與高階藍寶石需求並撐大魔力／護盾；副點力量滿足火焰注入等紅輔助與增加最大生命。"
    },
    "女術者": {
      order: [
        { label: "智慧 80%", cls: "attr-int" },
        { label: "力量 10%", cls: "attr-str" },
        { label: "敏捷 10%", cls: "attr-dex" }
      ],
      shortText: "智慧（主力・魔力與護盾）＞ 力量 / 敏捷（僅補輔助門檻）",
      detail: "元素法系與心靈昇華高度依賴智慧拉高魔力上限與能量護盾；力量與敏捷只需剛好點到夠裝紅／綠輔助寶石即可。"
    },
    "德魯伊": {
      order: [
        { label: "力量 50%", cls: "attr-str" },
        { label: "智慧 45%", cls: "attr-int" },
        { label: "敏捷 5%", cls: "attr-dex" }
      ],
      shortText: "力量（撐血/變身）＋ 智慧（自然法術/魔力）＞ 敏捷",
      detail: "德魯伊為力智雙修起點，力量提供生命與近戰／圖騰裝備門檻，智慧支撐自然法術與魔力池，依當前裝備與寶石缺口平衡分配。"
    }
  };

  return (
    byClass[baseClass] || {
      order: [
        { label: "主屬性 65%", cls: "attr-dex" },
        { label: "副屬性 25%", cls: "attr-int" },
        { label: "力量撐血 10%", cls: "attr-str" }
      ],
      shortText: "優先補足武器與主技能門檻，門檻足夠後補力量撐血",
      detail: "先滿足身上武器與紅／綠／藍寶石的屬性需求；門檻達標後，缺血點力量、缺命中點敏捷、缺魔點智慧。"
    }
  );
}

let cachedTreeData = null;
let treeLoadPromise = null;
const imageCache = new Map();

/** 載入並快取官方圖片 */
function loadImage(url) {
  if (imageCache.has(url)) return imageCache.get(url);
  const p = new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
  imageCache.set(url, p);
  return p;
}

/** 載入共用官方天賦樹精靈表 */
function loadSharedSprites() {
  return Promise.all([
    loadImage("./assets/tree/frame.webp"),
    loadImage("./assets/tree/skills.webp"),
    loadImage("./assets/tree/skills-disabled.webp"),
    loadImage("./assets/tree/group-background.webp")
  ]).then(([frameImg, skillsActiveImg, skillsInactiveImg, groupBgImg]) => ({
    frameImg,
    skillsActiveImg,
    skillsInactiveImg,
    groupBgImg
  }));
}

/** 延遲載入並快取官方精簡天賦樹資料 */
export async function loadTreeData() {
  if (cachedTreeData) return cachedTreeData;
  if (!treeLoadPromise) {
    treeLoadPromise = fetch("./tree-data.json?v=20261219b")
      .then((res) => {
        if (!res.ok) throw new Error(`無法載入天賦樹資料 (${res.status})`);
        return res.json();
      })
      .then((data) => {
        cachedTreeData = data;
        return data;
      });
  }
  return treeLoadPromise;
}

/**
 * 在指定容器內掛載官方遊戲內圖片版互動 POE2 天賦樹檢視器
 */
export async function mountPassiveTreeViewer(container, build) {
  container.innerHTML = `
    <div class="tree-loading">
      <div class="tree-spinner"></div>
      <span>正在載入 POE2 官方遊戲內天賦樹圖片與節點圖示...</span>
    </div>
  `;

  const bgKey = CLASS_BG_KEY[build.baseClass] || "duelist";

  let treeData, sprites, classBgImg;
  try {
    [treeData, sprites, classBgImg] = await Promise.all([
      loadTreeData(),
      loadSharedSprites(),
      loadImage(`./assets/tree/background-${bgKey}.webp`)
    ]);
  } catch (err) {
    container.innerHTML = `<div class="tree-error">載入天賦樹失敗：${err.message}</div>`;
    return () => {};
  }

  const allocatedArr = treeData.buildPaths[build.id] || [];
  const allocatedSet = new Set(allocatedArr);
  const iconRects = treeData.iconRects || [];

  let notableCount = 0;
  let keystoneCount = 0;
  allocatedArr.forEach((id) => {
    const n = treeData.nodes[id];
    if (!n) return;
    if (n[2] === 1) notableCount++;
    if (n[2] === 2) keystoneCount++;
  });

  const attrAdvice = getAttributeAdvice(build);

  container.innerHTML = `
    <div class="tree-viewer-shell" id="treeViewerShell">
      <div class="tree-toolbar">
        <div class="tree-toolbar-meta">
          <span class="tree-stat-pill">⭐ 建議配點 <strong>${allocatedArr.length}</strong> 點</span>
          <span class="tree-stat-pill">🔶 核心大點 <strong>${notableCount}</strong></span>
          ${keystoneCount > 0 ? `<span class="tree-stat-pill">✨ 基石 <strong>${keystoneCount}</strong></span>` : ""}
        </div>
        <div class="tree-toolbar-actions">
          <button type="button" class="tree-btn" data-act="zoom-in" title="放大">＋</button>
          <button type="button" class="tree-btn" data-act="zoom-out" title="縮小">－</button>
          <button type="button" class="tree-btn" data-act="fit-build" title="聚焦建議配點">⌖ 聚焦配點</button>
          <button type="button" class="tree-btn" data-act="fit-all" title="觀看完整天賦樹">🌐 全樹</button>
          <button type="button" class="tree-btn" data-act="fullscreen" title="切換全螢幕">⛶ 展開</button>
        </div>
      </div>

      <div class="tree-attr-banner">
        <span class="tree-attr-label">🧭 自選屬性 (+5) 建議：</span>
        <span class="tree-attr-pills">
          ${attrAdvice.order.map((a) => `<span class="tree-attr-pill ${a.cls}">${a.label}</span>`).join('<span class="tree-attr-sep">›</span>')}
        </span>
        <span class="tree-attr-tip">先補寶石/武器門檻，多餘點力量撐血</span>
      </div>

      <div class="tree-canvas-stage" id="treeCanvasStage">
        <canvas class="tree-canvas" id="treeCanvas"></canvas>

        <div class="tree-legend-overlay">
          <span><i class="lg-dot lg-alloc"></i>建議配點</span>
          <span><i class="lg-dot lg-ks"></i>基石</span>
          <span><i class="lg-dot lg-nt"></i>核心大點</span>
          <span><i class="lg-dot lg-jw"></i>珠寶槽</span>
        </div>

        <div class="tree-zoom-badge" id="treeZoomBadge">100%</div>

        <div class="tree-node-tooltip" id="treeNodeTooltip" hidden></div>
      </div>

      <div class="tree-footer-hint">
        💡 已載入 GGG 官方遊戲內天賦樹圖示、外框與職業中央原畫；支援滾輪/雙指縮放、拖曳平移，<strong>點擊任一節點</strong>查看名稱與屬性。
      </div>
    </div>
  `;

  const shell = container.querySelector("#treeViewerShell");
  const stage = container.querySelector("#treeCanvasStage");
  const canvas = container.querySelector("#treeCanvas");
  const ctx = canvas.getContext("2d");
  const tooltipEl = container.querySelector("#treeNodeTooltip");
  const zoomBadgeEl = container.querySelector("#treeZoomBadge");
  const fsBtn = container.querySelector('[data-act="fullscreen"]');

  const nodeIds = Object.keys(treeData.nodes);
  const edges = treeData.edges;

  let scale = 0.04;
  let offsetX = 0;
  let offsetY = 0;
  const MIN_SCALE = 0.012;
  const MAX_SCALE = 0.45;

  let selectedNodeId = null;
  let hoveredNodeId = null;
  let isFullscreen = false;
  let rafId = null;

  function resizeCanvas() {
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    scheduleRender();
  }

  function fitToNodes(ids, paddingRatio = 0.14) {
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    const targetIds = ids && ids.length > 0 ? ids : nodeIds;
    for (const id of targetIds) {
      const n = treeData.nodes[id];
      if (!n) continue;
      if (n[0] < minX) minX = n[0];
      if (n[0] > maxX) maxX = n[0];
      if (n[1] < minY) minY = n[1];
      if (n[1] > maxY) maxY = n[1];
    }

    const spanX = Math.max(1200, maxX - minX);
    const spanY = Math.max(1200, maxY - minY);
    const availW = rect.width * (1 - paddingRatio * 2);
    const availH = rect.height * (1 - paddingRatio * 2);

    scale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, Math.min(availW / spanX, availH / spanY)));
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    offsetX = rect.width / 2 - cx * scale;
    offsetY = rect.height / 2 - cy * scale;
    scheduleRender();
  }

  function screenToWorld(sx, sy) {
    return {
      wx: (sx - offsetX) / scale,
      wy: (sy - offsetY) / scale
    };
  }

  function zoomAt(factor, centerX, centerY) {
    const nextScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, scale * factor));
    const actualFactor = nextScale / scale;
    offsetX = centerX - (centerX - offsetX) * actualFactor;
    offsetY = centerY - (centerY - offsetY) * actualFactor;
    scale = nextScale;
    scheduleRender();
  }

  function hitTestNode(sx, sy, isTouch = false) {
    const { wx, wy } = screenToWorld(sx, sy);
    const extraScreenPx = isTouch ? 18 : 10;
    let bestId = null;
    let bestDist = Infinity;

    for (const id of nodeIds) {
      const n = treeData.nodes[id];
      const baseR = NODE_TYPE_INFO[n[2]].radius;
      const hitWorldR = Math.max(baseR * 1.35, extraScreenPx / scale);
      const d = Math.hypot(n[0] - wx, n[1] - wy);
      if (d <= hitWorldR && d < bestDist) {
        bestDist = d;
        bestId = id;
      }
    }
    return bestId;
  }

  function showNodeTooltip(id) {
    selectedNodeId = id;
    if (!id || !treeData.nodes[id]) {
      tooltipEl.hidden = true;
      scheduleRender();
      return;
    }

    const n = treeData.nodes[id];
    const typeInfo = NODE_TYPE_INFO[n[2]];
    const rawName = n[3] || "天賦節點";
    const zhName = NODE_ZH_MAP[rawName] || rawName;
    const isAlloc = allocatedSet.has(id);
    const stats = (n[4] || []).flatMap((s) => s.split("\n")).filter(Boolean);
    const isAttrNode =
      zhName.includes("自選屬性") ||
      rawName.toLowerCase().includes("attribute") ||
      stats.some((s) => s.includes("自選任意屬性") || s.includes("+5 to any Attribute"));

    const attrAdviceHtml = isAttrNode
      ? `
        <div class="tt-attr-advice">
          <div class="tt-attr-advice-title">💡 本流派自選 +5 屬性建議</div>
          <div class="tt-attr-pills">
            ${attrAdvice.order.map((a) => `<span class="tree-attr-pill ${a.cls}">${a.label}</span>`).join('<span class="tree-attr-sep">›</span>')}
          </div>
          <p class="tt-attr-desc">${attrAdvice.detail}</p>
          <div class="tt-attr-rule">口訣：寶石／裝備亮紅字先補該屬性；門檻夠後怕死補力量（+10 生命）、缺命中補敏捷、缺魔補智慧（隨時可找兜帽人單點改屬性）。</div>
        </div>
      `
      : "";

    tooltipEl.innerHTML = `
      <div class="tt-head">
        <div>
          <div class="tt-badges">
            <span class="tt-type ${typeInfo.badgeClass}">${typeInfo.label}</span>
            <span class="tt-status ${isAlloc ? "tt-alloc" : "tt-unalloc"}">${isAlloc ? "✓ 本流派建議配點" : "未配置節點"}</span>
          </div>
          <h4 class="tt-name">${zhName}</h4>
        </div>
        <button type="button" class="tt-close" aria-label="關閉提示">✕</button>
      </div>
      ${
        stats.length > 0
          ? `<ul class="tt-stats">${stats.map((s) => `<li>${s}</li>`).join("")}</ul>`
          : `<p class="tt-empty">此為天賦樹起始或結構連接節點。</p>`
      }
      ${attrAdviceHtml}
    `;

    tooltipEl.querySelector(".tt-close").addEventListener("click", (e) => {
      e.stopPropagation();
      showNodeTooltip(null);
    });

    tooltipEl.hidden = false;
    scheduleRender();
  }

  function scheduleRender() {
    if (rafId !== null) return;
    rafId = requestAnimationFrame(() => {
      rafId = null;
      render();
    });
  }

  /** 繪製單一節點的官方精靈圖示與金屬外框 */
  function drawOfficialNode(x, y, type, iconIdx, isAlloc, isDetailZoom) {
    const info = NODE_TYPE_INFO[type];
    const r = info.radius;

    // 職業起點節點（外圍 6 大起點徽章）
    if (type === 4) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = isAlloc ? "rgba(200, 155, 84, 0.35)" : "rgba(18, 22, 32, 0.85)";
      ctx.fill();
      ctx.strokeStyle = isAlloc ? "#ffebb0" : "rgba(200, 155, 84, 0.5)";
      ctx.lineWidth = Math.max(16, 2.2 / scale);
      ctx.stroke();
      return;
    }

    // 超遠景時，未點亮小型節點用快速圓點確保 60fps
    if (!isDetailZoom && !isAlloc && type === 0) {
      ctx.beginPath();
      ctx.arc(x, y, r * 0.85, 0, Math.PI * 2);
      ctx.fillStyle = "#1d2230";
      ctx.fill();
      ctx.strokeStyle = "#485269";
      ctx.lineWidth = Math.max(6, 0.9 / scale);
      ctx.stroke();
      return;
    }

    // 已點亮發光外暈
    if (isAlloc && (type === 2 || type === 1)) {
      ctx.beginPath();
      ctx.arc(x, y, r * 1.48, 0, Math.PI * 2);
      ctx.fillStyle = type === 2 ? "rgba(255, 195, 77, 0.28)" : "rgba(232, 184, 84, 0.2)";
      ctx.fill();
    }

    // 1. 畫節點底圓 + 官方技能圖示（圓形裁切）
    const spriteImg = isAlloc ? sprites.skillsActiveImg : sprites.skillsInactiveImg;
    if (spriteImg && iconIdx >= 0 && iconRects[iconIdx]) {
      const rect = iconRects[iconIdx];
      const sx = isAlloc ? rect[0] : rect[4];
      const sy = isAlloc ? rect[1] : rect[5];
      const sw = isAlloc ? rect[2] : rect[6];
      const sh = isAlloc ? rect[3] : rect[7];
      const iconSize = r * 2 * info.iconScale;

      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, iconSize * 0.52, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = "#0a0d14";
      ctx.fillRect(x - iconSize / 2, y - iconSize / 2, iconSize, iconSize);
      ctx.drawImage(spriteImg, sx, sy, sw, sh, x - iconSize / 2, y - iconSize / 2, iconSize, iconSize);
      ctx.restore();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, r * 0.78, 0, Math.PI * 2);
      ctx.fillStyle = isAlloc ? "#d49a45" : "#151a26";
      ctx.fill();
    }

    // 2. 疊上官方金屬雕花外框（frame.webp）
    const frameDef = OFFICIAL_FRAMES[type];
    if (sprites.frameImg && frameDef) {
      const fr = isAlloc ? frameDef.alloc : frameDef.unalloc;
      const fw = r * info.frameScale;
      const fh = fw * (fr[3] / fr[2]);
      ctx.drawImage(sprites.frameImg, fr[0], fr[1], fr[2], fr[3], x - fw / 2, y - fh / 2, fw, fh);
    }
  }

  function render() {
    const rect = stage.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    if (!w || !h) return;

    const pad = 420;
    const visMinX = (0 - offsetX) / scale - pad;
    const visMaxX = (w - offsetX) / scale + pad;
    const visMinY = (0 - offsetY) / scale - pad;
    const visMaxY = (h - offsetY) / scale + pad;

    // 1 & 2. 官方高還原星塵背景、606 群組石雕底盤、單人職業中央原畫與雙層哥德大環
    drawGameTreeBackdrop(
      ctx, w, h, offsetX, offsetY, scale,
      visMinX, visMaxX, visMinY, visMaxY,
      sprites, classBgImg, build.baseClass, treeData.groupDiscs
    );

    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.scale(scale, scale);

    // 3. 未點亮連線（雙層暗青銅立體軌道線 + 2,798 條圓弧）
    ctx.beginPath();
    for (let i = 0; i < edges.length; i++) {
      const edge = edges[i];
      const a = edge[0];
      const b = edge[1];
      if (allocatedSet.has(a) && allocatedSet.has(b)) continue;
      const na = treeData.nodes[a];
      const nb = treeData.nodes[b];
      if (
        (na[0] < visMinX && nb[0] < visMinX) ||
        (na[0] > visMaxX && nb[0] > visMaxX) ||
        (na[1] < visMinY && nb[1] < visMinY) ||
        (na[1] > visMaxY && nb[1] > visMaxY)
      ) {
        continue;
      }
      traceTreeEdge(ctx, edge, na, nb);
    }
    ctx.strokeStyle = "rgba(42, 48, 64, 0.85)";
    ctx.lineWidth = Math.max(26, 2.5 / scale);
    ctx.lineCap = "round";
    ctx.stroke();

    ctx.strokeStyle = "rgba(128, 140, 168, 0.44)";
    ctx.lineWidth = Math.max(12, 1.1 / scale);
    ctx.stroke();

    // 4. 建議配點金色發光圓弧連線（三層流金質感）
    ctx.beginPath();
    for (let i = 0; i < edges.length; i++) {
      const edge = edges[i];
      const a = edge[0];
      const b = edge[1];
      if (!(allocatedSet.has(a) && allocatedSet.has(b))) continue;
      const na = treeData.nodes[a];
      const nb = treeData.nodes[b];
      traceTreeEdge(ctx, edge, na, nb);
    }
    ctx.strokeStyle = "rgba(240, 172, 56, 0.32)";
    ctx.lineWidth = Math.max(70, 8.2 / scale);
    ctx.lineCap = "round";
    ctx.stroke();

    ctx.strokeStyle = "#e6ae4e";
    ctx.lineWidth = Math.max(32, 3.4 / scale);
    ctx.stroke();

    ctx.strokeStyle = "#fff1c2";
    ctx.lineWidth = Math.max(12, 1.25 / scale);
    ctx.stroke();

    // 5. 繪製可見節點（先畫未點亮，再畫已點亮確保金框不被蓋住）
    const isDetailZoom = scale >= 0.032;
    const showNotableLabels = scale >= 0.068;
    const allocatedLabels = [];
    const allocVisible = [];

    for (let i = 0; i < nodeIds.length; i++) {
      const id = nodeIds[i];
      const n = treeData.nodes[id];
      const x = n[0];
      const y = n[1];
      if (x < visMinX || x > visMaxX || y < visMinY || y > visMaxY) continue;

      if (allocatedSet.has(id)) {
        allocVisible.push(id);
        continue;
      }
      drawOfficialNode(x, y, n[2], n[5], false, isDetailZoom);
      if (id === selectedNodeId || id === hoveredNodeId) {
        const r = NODE_TYPE_INFO[n[2]].radius;
        ctx.beginPath();
        ctx.arc(x, y, r * 1.45, 0, Math.PI * 2);
        ctx.strokeStyle = id === selectedNodeId ? "#ffffff" : "rgba(255,255,255,0.65)";
        ctx.lineWidth = Math.max(14, 2.2 / scale);
        ctx.stroke();
      }
    }

    for (let i = 0; i < allocVisible.length; i++) {
      const id = allocVisible[i];
      const n = treeData.nodes[id];
      const x = n[0];
      const y = n[1];
      const type = n[2];
      drawOfficialNode(x, y, type, n[5], true, true);

      if (type === 2 || type === 4 || (type === 1 && showNotableLabels)) {
        allocatedLabels.push({ x, y, r: NODE_TYPE_INFO[type].radius, type, name: n[3] });
      }

      if (id === selectedNodeId || id === hoveredNodeId) {
        const r = NODE_TYPE_INFO[type].radius;
        ctx.beginPath();
        ctx.arc(x, y, r * 1.5, 0, Math.PI * 2);
        ctx.strokeStyle = id === selectedNodeId ? "#ffffff" : "rgba(255,255,255,0.7)";
        ctx.lineWidth = Math.max(16, 2.4 / scale);
        ctx.stroke();
      }
    }

    ctx.restore();

    // 6. 繪製核心節點螢幕字體標籤
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (const lbl of allocatedLabels) {
      const sx = lbl.x * scale + offsetX;
      const sy = lbl.y * scale + offsetY + lbl.r * scale + 6;
      if (sx < -60 || sx > w + 60 || sy < -30 || sy > h + 30) continue;

      const text = NODE_ZH_MAP[lbl.name] || lbl.name;
      const fontSize = lbl.type === 2 || lbl.type === 4 ? 12 : 11;
      ctx.font = `700 ${fontSize}px "Noto Sans TC", sans-serif`;
      const tw = ctx.measureText(text).width;

      ctx.fillStyle = "rgba(8, 10, 16, 0.86)";
      ctx.fillRect(sx - tw / 2 - 5, sy - 2, tw + 10, fontSize + 5);
      ctx.fillStyle = lbl.type === 2 ? "#ffd479" : "#f0e6d2";
      ctx.fillText(text, sx, sy);
    }

    zoomBadgeEl.textContent = `${Math.round((scale / 0.04) * 100)}%`;
  }

  // ==================== 滑鼠與手機觸控事件 ====================
  let isDragging = false;
  let dragMoved = false;
  let lastX = 0;
  let lastY = 0;

  canvas.addEventListener("mousedown", (e) => {
    isDragging = true;
    dragMoved = false;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.style.cursor = "grabbing";
  });

  const onWindowMouseMove = (e) => {
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;

    if (isDragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.hypot(dx, dy) > 3) dragMoved = true;
      offsetX += dx;
      offsetY += dy;
      lastX = e.clientX;
      lastY = e.clientY;
      scheduleRender();
    } else if (sx >= 0 && sy >= 0 && sx <= rect.width && sy <= rect.height) {
      const hit = hitTestNode(sx, sy, false);
      if (hit !== hoveredNodeId) {
        hoveredNodeId = hit;
        canvas.style.cursor = hit ? "pointer" : "grab";
        scheduleRender();
      }
    }
  };

  const onWindowMouseUp = () => {
    if (!isDragging) return;
    isDragging = false;
    canvas.style.cursor = hoveredNodeId ? "pointer" : "grab";
  };

  window.addEventListener("mousemove", onWindowMouseMove);
  window.addEventListener("mouseup", onWindowMouseUp);

  canvas.addEventListener("click", (e) => {
    if (dragMoved) return;
    const rect = canvas.getBoundingClientRect();
    const hit = hitTestNode(e.clientX - rect.left, e.clientY - rect.top, false);
    showNodeTooltip(hit);
  });

  canvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      zoomAt(e.deltaY < 0 ? 1.18 : 0.85, e.clientX - rect.left, e.clientY - rect.top);
    },
    { passive: false }
  );

  let touchMode = null;
  let touchStartX = 0;
  let touchStartY = 0;
  let pinchDist = 0;
  let touchMoved = false;

  canvas.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 1) {
        touchMode = "pan";
        touchMoved = false;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      } else if (e.touches.length === 2) {
        touchMode = "pinch";
        touchMoved = true;
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        pinchDist = Math.hypot(dx, dy);
      }
    },
    { passive: true }
  );

  canvas.addEventListener(
    "touchmove",
    (e) => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      if (touchMode === "pan" && e.touches.length === 1) {
        const dx = e.touches[0].clientX - touchStartX;
        const dy = e.touches[0].clientY - touchStartY;
        if (Math.hypot(dx, dy) > 4) touchMoved = true;
        offsetX += dx;
        offsetY += dy;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        scheduleRender();
      } else if (touchMode === "pinch" && e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const newDist = Math.hypot(dx, dy);
        if (pinchDist > 0) {
          const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2 - rect.left;
          const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2 - rect.top;
          zoomAt(newDist / pinchDist, midX, midY);
        }
        pinchDist = newDist;
      }
    },
    { passive: false }
  );

  canvas.addEventListener("touchend", (e) => {
    if (touchMode === "pan" && !touchMoved && e.changedTouches.length === 1) {
      const rect = canvas.getBoundingClientRect();
      const t = e.changedTouches[0];
      const hit = hitTestNode(t.clientX - rect.left, t.clientY - rect.top, true);
      showNodeTooltip(hit);
    }
    if (e.touches.length === 0) touchMode = null;
  });

  container.querySelectorAll(".tree-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const act = btn.dataset.act;
      const rect = stage.getBoundingClientRect();
      if (act === "zoom-in") zoomAt(1.32, rect.width / 2, rect.height / 2);
      if (act === "zoom-out") zoomAt(0.75, rect.width / 2, rect.height / 2);
      if (act === "fit-build") fitToNodes(allocatedArr, 0.15);
      if (act === "fit-all") fitToNodes(nodeIds, 0.06);
      if (act === "fullscreen") {
        isFullscreen = !isFullscreen;
        shell.classList.toggle("is-fullscreen", isFullscreen);
        fsBtn.textContent = isFullscreen ? "✕ 退出全螢幕" : "⛶ 展開";
        setTimeout(() => {
          resizeCanvas();
          fitToNodes(allocatedArr, 0.14);
        }, 40);
      }
    });
  });

  const onWindowResize = () => resizeCanvas();
  window.addEventListener("resize", onWindowResize);

  requestAnimationFrame(() => {
    resizeCanvas();
    fitToNodes(allocatedArr, 0.15);
  });

  return () => {
    window.removeEventListener("mousemove", onWindowMouseMove);
    window.removeEventListener("mouseup", onWindowMouseUp);
    window.removeEventListener("resize", onWindowResize);
    if (rafId !== null) cancelAnimationFrame(rafId);
  };
}
