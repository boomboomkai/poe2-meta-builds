/**
 * Path of Exile 2 互動天賦配點模擬器（Tree Planner + 匯出分享引擎）
 * - 載入 GGG 官方 4,893 節點與精靈圖
 * - 支援 10 大職業起點切換與 24 套熱門流派範本一鍵載入
 * - BFS 最短路徑自動連線加點 & 智慧連通性退點
 * - 自選屬性節點 (+5) 自由指定 力量 / 敏捷 / 智慧
 * - 復原 / 重做 / 關鍵字搜尋高亮 / 屬性總計摘要
 * - 一鍵分享網址（URL Hash）、配點代碼匯入匯出、文字清單匯出、PNG 圖片匯出
 */
import { loadTreeData, drawGameTreeBackdrop, traceTreeEdge } from "./tree-viewer.js?v=3.0.0";
import { BUILDS_DATA, CLASSES_META } from "./data.js?v=3.0.0";

const MAX_PASSIVE_POINTS = 123;

const PLANNER_CLASSES = [
  { name: "決鬥者", en: "Duelist", bgKey: "duelist", startKey: "Duelist", defaultAttr: "str" },
  { name: "暗影刺客", en: "Shadow", bgKey: "shadow", startKey: "Shadow", defaultAttr: "dex" },
  { name: "傭兵", en: "Mercenary", bgKey: "mercenary", startKey: "Mercenary", defaultAttr: "str" },
  { name: "僧侶", en: "Monk", bgKey: "monk", startKey: "Monk", defaultAttr: "dex" },
  { name: "女巫", en: "Witch", bgKey: "witch", startKey: "Witch", defaultAttr: "int" },
  { name: "遊俠", en: "Ranger", bgKey: "ranger", startKey: "Ranger", defaultAttr: "dex" },
  { name: "女術者", en: "Sorceress", bgKey: "sorceress", startKey: "Sorceress", defaultAttr: "int" },
  { name: "戰士", en: "Warrior", bgKey: "warrior", startKey: "Warrior", defaultAttr: "str" },
  { name: "女獵人", en: "Huntress", bgKey: "huntress", startKey: "Huntress", defaultAttr: "dex" },
  { name: "德魯伊", en: "Druid", bgKey: "druid", startKey: "Druid", defaultAttr: "str" }
];

const OFFICIAL_FRAMES = {
  0: { unalloc: [76, 495, 51, 51], alloc: [460, 415, 51, 51] },
  1: { unalloc: [308, 415, 76, 76], alloc: [527, 0, 76, 76] },
  2: { unalloc: [0, 0, 109, 111], alloc: [218, 0, 109, 111] },
  3: { unalloc: [527, 76, 76, 76], alloc: [527, 228, 76, 76] }
};

const NODE_TYPE_INFO = {
  0: { label: "小型天賦", radius: 34, iconScale: 0.72, frameScale: 2.25, badgeClass: "ntype-small" },
  1: { label: "核心大點", radius: 56, iconScale: 0.78, frameScale: 2.28, badgeClass: "ntype-notable" },
  2: { label: "基石大點", radius: 82, iconScale: 0.78, frameScale: 2.32, badgeClass: "ntype-keystone" },
  3: { label: "珠寶插槽", radius: 50, iconScale: 0.72, frameScale: 2.22, badgeClass: "ntype-jewel" },
  4: { label: "職業起點", radius: 105, iconScale: 0.8, frameScale: 2.2, badgeClass: "ntype-start" }
};

const ATTR_META = {
  str: { label: "力量", short: "力", color: "#ff7a70", cls: "attr-str" },
  dex: { label: "敏捷", short: "敏", color: "#6ee097", cls: "attr-dex" },
  int: { label: "智慧", short: "智", color: "#7cc0ff", cls: "attr-int" }
};

const imageCache = new Map();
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

/** 判斷是否為自選屬性節點 (+5) */
function isAttributeNode(node) {
  if (!node) return false;
  const name = node[3] || "";
  const stats = node[4] || [];
  return (
    name.includes("自選屬性") ||
    name.toLowerCase().includes("attribute") ||
    stats.some((s) => s.includes("自選任意屬性") || s.includes("+5 to any Attribute"))
  );
}

/** UTF-8 安全 Base64URL 編碼 / 解碼 */
function toBase64Url(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(b64) {
  const padded = b64.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((b64.length + 3) % 4);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

/** 編碼模擬器狀態為精簡分享代碼 */
export function encodePlannerState({ className, title, allocatedIds, attrChoices, weaponSetMap, startNodeId }) {
  const classIdx = Math.max(0, PLANNER_CLASSES.findIndex((c) => c.name === className));
  // 排除起點節點後轉數字並排序做差值編碼，大幅縮短連結長度
  const nums = Array.from(allocatedIds)
    .filter((id) => id !== startNodeId)
    .map((id) => Number(id))
    .filter((n) => Number.isFinite(n))
    .sort((a, b) => a - b);

  const deltas = [];
  let prev = 0;
  for (const n of nums) {
    deltas.push(n - prev);
    prev = n;
  }

  // 只記錄與預設值不同或已配置的自選屬性節點
  const compactAttrs = {};
  for (const [nid, attr] of Object.entries(attrChoices || {})) {
    if (allocatedIds.has(nid) && (attr === "str" || attr === "dex" || attr === "int")) {
      compactAttrs[nid] = attr[0]; // s / d / i
    }
  }

  // 記錄武器組 I / II 專屬點數
  const w1 = [];
  const w2 = [];
  for (const [nid, ws] of Object.entries(weaponSetMap || {})) {
    if (!allocatedIds.has(nid)) continue;
    if (ws === 1) w1.push(nid);
    else if (ws === 2) w2.push(nid);
  }

  const payload = {
    v: 1,
    c: classIdx,
    t: (title || "").slice(0, 40),
    d: deltas.join(","),
    a: compactAttrs
  };
  if (w1.length > 0) payload.w1 = w1.join(",");
  if (w2.length > 0) payload.w2 = w2.join(",");

  return toBase64Url(JSON.stringify(payload));
}

/** 解碼分享代碼（支援純代碼、POE2TREE: 前綴或完整網址） */
export function decodePlannerCode(rawInput) {
  let code = (rawInput || "").trim();
  if (!code) throw new Error("請輸入分享代碼或分享網址");

  const hashMatch = code.match(/[#&?]planner=([A-Za-z0-9\-_]+)/);
  if (hashMatch) {
    code = hashMatch[1];
  } else if (code.toUpperCase().startsWith("POE2TREE:")) {
    code = code.slice("POE2TREE:".length).trim();
  }

  let parsed;
  try {
    parsed = JSON.parse(fromBase64Url(code));
  } catch {
    throw new Error("配點代碼格式無效或已損毀，請確認是否複製完整。");
  }

  if (!parsed || parsed.v !== 1 || typeof parsed.c !== "number") {
    throw new Error("不支援的配點代碼版本。");
  }

  const cls = PLANNER_CLASSES[parsed.c] || PLANNER_CLASSES[0];
  const nodeIds = [];
  if (typeof parsed.d === "string" && parsed.d.length > 0) {
    let acc = 0;
    for (const part of parsed.d.split(",")) {
      const delta = Number(part);
      if (Number.isFinite(delta)) {
        acc += delta;
        nodeIds.push(String(acc));
      }
    }
  }

  const attrChoices = {};
  if (parsed.a && typeof parsed.a === "object") {
    for (const [nid, short] of Object.entries(parsed.a)) {
      if (short === "s") attrChoices[nid] = "str";
      else if (short === "d") attrChoices[nid] = "dex";
      else if (short === "i") attrChoices[nid] = "int";
    }
  }

  const weaponSetMap = {};
  if (typeof parsed.w1 === "string" && parsed.w1) {
    parsed.w1.split(",").forEach((id) => {
      if (id) weaponSetMap[id] = 1;
    });
  }
  if (typeof parsed.w2 === "string" && parsed.w2) {
    parsed.w2.split(",").forEach((id) => {
      if (id) weaponSetMap[id] = 2;
    });
  }

  return {
    className: cls.name,
    title: typeof parsed.t === "string" ? parsed.t : "",
    nodeIds,
    attrChoices,
    weaponSetMap
  };
}

/** 檢查目前網址 Hash 是否帶有分享配點代碼 */
export function getPlannerCodeFromUrl() {
  const hash = window.location.hash || "";
  const m = hash.match(/planner=([A-Za-z0-9\-_]+)/);
  return m ? m[1] : null;
}

/**
 * 掛載完整互動天賦配點模擬器
 * 回傳 controller：{ loadBuildTemplate(buildId), importCode(raw), ensureReady() }
 */
export function createPassiveTreePlanner(container) {
  let treeData = null;
  let sprites = null;
  let adjacency = null; // Map<nodeId, string[]>
  let mounted = false;
  let initPromise = null;

  // 模擬器狀態
  let currentClass = PLANNER_CLASSES[0];
  let startNodeId = null;
  let allocatedSet = new Set();
  let attrChoices = {}; // nodeId -> "str" | "dex" | "int"
  let weaponSetMap = {}; // nodeId -> 1 (武器組 I 紅線) | 2 (武器組 II 綠線)
  let activeWeaponSet = 0; // 0 = 通用主樹(金) | 1 = 武器組 I(紅) | 2 = 武器組 II(綠)
  let customTitle = "我的自訂 POE2 天賦配點";
  let tapMode = "allocate"; // "allocate" = 點擊直接加/退點 | "inspect" = 先看說明
  let undoStack = [];
  let redoStack = [];
  let searchQuery = "";
  let searchMatches = new Set();

  // 畫布狀態
  let classBgImg = null;
  let scale = 0.05;
  let offsetX = 0;
  let offsetY = 0;
  const MIN_SCALE = 0.012;
  const MAX_SCALE = 0.45;
  let hoveredNodeId = null;
  let selectedNodeId = null;
  let hoverPreviewPath = []; // string[]
  let isFullscreen = false;
  let rafId = null;

  // DOM 參考
  let shellEl, stageEl, canvasEl, ctx, tooltipEl, hoverTipEl, zoomBadgeEl, fsBtn;
  let classSelectEl, templateSelectEl, titleInputEl, searchInputEl, searchCountEl;
  let summaryPointsEl, summaryNotablesEl, summaryKeystonesEl, summaryJewelsEl;
  let ws1CountEl, ws2CountEl, drawerEl;
  let attrStrEl, attrDexEl, attrIntEl, statsSummaryListEl, notableListEl;
  let undoBtnEl, redoBtnEl, toastEl, shareOutputEl, shareCodeBoxEl;

  function showToast(msg, isError = false) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.toggle("planner-toast-err", isError);
    toastEl.hidden = false;
    clearTimeout(toastEl._timer);
    toastEl._timer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  function buildAdjacencyGraph(edges) {
    const map = new Map();
    for (let i = 0; i < edges.length; i++) {
      const [a, b] = edges[i];
      if (!map.has(a)) map.set(a, []);
      if (!map.has(b)) map.set(b, []);
      map.get(a).push(b);
      map.get(b).push(a);
    }
    return map;
  }

  function pushUndoSnapshot() {
    undoStack.push({
      className: currentClass.name,
      allocated: Array.from(allocatedSet),
      attrs: { ...attrChoices },
      weaponSets: { ...weaponSetMap },
      title: customTitle
    });
    if (undoStack.length > 60) undoStack.shift();
    redoStack = [];
    updateHistoryButtons();
  }

  function updateHistoryButtons() {
    if (undoBtnEl) undoBtnEl.disabled = undoStack.length === 0;
    if (redoBtnEl) redoBtnEl.disabled = redoStack.length === 0;
  }

  /** BFS 尋找從目前已點亮集合出發，抵達 targetId 的最短路徑 */
  function findShortestPathTo(targetId) {
    if (!treeData || !adjacency || allocatedSet.has(targetId)) return [];
    const targetNode = treeData.nodes[targetId];
    if (!targetNode || targetNode[2] === 4) return []; // 不可點亮其他職業起點

    const visited = new Set(allocatedSet);
    const parent = new Map();
    const queue = [];

    for (const id of allocatedSet) {
      queue.push(id);
    }

    let head = 0;
    let found = false;
    while (head < queue.length) {
      const cur = queue[head++];
      const neighbors = adjacency.get(cur) || [];
      for (let i = 0; i < neighbors.length; i++) {
        const nxt = neighbors[i];
        if (visited.has(nxt)) continue;
        const nxtNode = treeData.nodes[nxt];
        // 禁止穿過其他職業的起點節點
        if (!nxtNode || (nxtNode[2] === 4 && nxt !== startNodeId)) continue;
        visited.add(nxt);
        parent.set(nxt, cur);
        if (nxt === targetId) {
          found = true;
          break;
        }
        queue.push(nxt);
      }
      if (found) break;
    }

    if (!found) return [];

    const path = [];
    let cur = targetId;
    while (cur && !allocatedSet.has(cur)) {
      path.push(cur);
      cur = parent.get(cur);
    }
    path.reverse();
    return path;
  }

  /** 取消配置節點，並自動移除與職業起點斷線的節點 */
  function deallocateNode(targetId) {
    if (targetId === startNodeId || !allocatedSet.has(targetId)) return 0;

    pushUndoSnapshot();
    const nextSet = new Set(allocatedSet);
    nextSet.delete(targetId);

    // 從 startNodeId 做 BFS 保留所有仍連通的已配置節點
    const reachable = new Set([startNodeId]);
    const queue = [startNodeId];
    let head = 0;
    while (head < queue.length) {
      const cur = queue[head++];
      const neighbors = adjacency.get(cur) || [];
      for (let i = 0; i < neighbors.length; i++) {
        const nxt = neighbors[i];
        if (nextSet.has(nxt) && !reachable.has(nxt)) {
          reachable.add(nxt);
          queue.push(nxt);
        }
      }
    }

    const removedCount = allocatedSet.size - reachable.size;
    allocatedSet = reachable;
    // 清理被退點的自選屬性與武器組紀錄
    for (const nid of Object.keys(attrChoices)) {
      if (!allocatedSet.has(nid)) delete attrChoices[nid];
    }
    for (const nid of Object.keys(weaponSetMap)) {
      if (!allocatedSet.has(nid)) delete weaponSetMap[nid];
    }
    return removedCount;
  }

  /** 點擊加點（含 BFS 最短路徑連線 + POE2 武器組 I/II 紅綠點數） */
  function allocateNode(targetId) {
    const path = findShortestPathTo(targetId);
    if (path.length === 0) return 0;

    if (activeWeaponSet === 1 || activeWeaponSet === 2) {
      const wsUsed = Object.values(weaponSetMap).filter((v) => v === activeWeaponSet).length;
      if (wsUsed + path.length > 24) {
        showToast(`武器組 ${activeWeaponSet === 1 ? "I" : "II"} 上限為 24 點，目前僅剩 ${24 - wsUsed} 點`, true);
        return 0;
      }
    }

    const currentPoints = Math.max(0, allocatedSet.size - 1);
    if (currentPoints + path.length > MAX_PASSIVE_POINTS) {
      showToast(`超過天賦點數上限（${MAX_PASSIVE_POINTS} 點），需要 ${path.length} 點，目前僅剩 ${MAX_PASSIVE_POINTS - currentPoints} 點`, true);
      return 0;
    }

    pushUndoSnapshot();
    for (const id of path) {
      allocatedSet.add(id);
      if (activeWeaponSet === 1 || activeWeaponSet === 2) {
        weaponSetMap[id] = activeWeaponSet;
      }
      if (isAttributeNode(treeData.nodes[id]) && !attrChoices[id]) {
        attrChoices[id] = currentClass.defaultAttr;
      }
    }
    return path.length;
  }

  /** 切換加/退點 */
  function toggleNodeAllocation(id) {
    if (!id || !treeData.nodes[id]) return;
    if (id === startNodeId) {
      showToast("此為目前職業起點，無法取消配置");
      return;
    }
    if (treeData.nodes[id][2] === 4) {
      showToast("這是其他職業的起點節點，請從上方選單切換職業");
      return;
    }

    if (allocatedSet.has(id)) {
      const removed = deallocateNode(id);
      if (removed > 1) {
        showToast(`已退回此節點與 ${removed - 1} 個斷線節點`);
      }
    } else {
      const added = allocateNode(id);
      if (added > 1) {
        showToast(`已自動連線配置 ${added} 點天賦`);
      }
    }

    hoverPreviewPath = [];
    updateSummaryUI();
    showNodeTooltip(id);
    scheduleRender();
  }

  /** 切換職業起點 */
  async function setClass(className, resetPoints = true) {
    const found = PLANNER_CLASSES.find((c) => c.name === className) || PLANNER_CLASSES[0];
    currentClass = found;
    startNodeId = treeData.classStarts[found.startKey] || "50986";
    if (classSelectEl) classSelectEl.value = found.name;

    if (resetPoints) {
      allocatedSet = new Set([startNodeId]);
      attrChoices = {};
      weaponSetMap = {};
      undoStack = [];
      redoStack = [];
      updateHistoryButtons();
    }

    classBgImg = await loadImage(`./assets/tree/background-${found.bgKey}.webp`);
    updateSummaryUI();
    fitToNodes(Array.from(allocatedSet), 0.22);
    scheduleRender();
  }

  /** 載入現有 24 套流派範本 */
  async function loadBuildTemplate(buildId) {
    await ensureReady();
    const build = BUILDS_DATA.find((b) => b.id === buildId);
    if (!build) return;

    pushUndoSnapshot();
    const cls = PLANNER_CLASSES.find((c) => c.name === build.baseClass) || PLANNER_CLASSES[0];
    currentClass = cls;
    startNodeId = treeData.classStarts[cls.startKey] || "50986";
    customTitle = `${build.baseClass}・${build.name}`;
    if (titleInputEl) titleInputEl.value = customTitle;
    if (classSelectEl) classSelectEl.value = cls.name;
    if (templateSelectEl) templateSelectEl.value = buildId;

    const rawPath = (treeData.buildPaths && treeData.buildPaths[buildId]) || [];
    allocatedSet = new Set([startNodeId, ...rawPath.filter((id) => treeData.nodes[id])]);
    attrChoices = {};
    weaponSetMap = {};
    for (const id of allocatedSet) {
      if (isAttributeNode(treeData.nodes[id])) {
        attrChoices[id] = cls.defaultAttr;
      }
    }

    classBgImg = await loadImage(`./assets/tree/background-${cls.bgKey}.webp`);
    selectedNodeId = null;
    if (tooltipEl) tooltipEl.hidden = true;
    updateSummaryUI();
    fitToNodes(Array.from(allocatedSet), 0.14);
    scheduleRender();
    showToast(`已匯入「${build.name}」範本（共 ${allocatedSet.size - 1} 點），可自由修改並分享`);
  }

  /** 還原分享代碼 */
  async function applyDecodedState(decoded, silent = false) {
    await ensureReady();
    const cls = PLANNER_CLASSES.find((c) => c.name === decoded.className) || PLANNER_CLASSES[0];
    currentClass = cls;
    startNodeId = treeData.classStarts[cls.startKey] || "50986";
    customTitle = decoded.title || `${cls.name}・分享天賦配點`;
    if (titleInputEl) titleInputEl.value = customTitle;
    if (classSelectEl) classSelectEl.value = cls.name;
    if (templateSelectEl) templateSelectEl.value = "";

    allocatedSet = new Set([startNodeId]);
    for (const id of decoded.nodeIds) {
      if (treeData.nodes[id]) allocatedSet.add(id);
    }

    attrChoices = {};
    weaponSetMap = { ...(decoded.weaponSetMap || {}) };
    for (const id of allocatedSet) {
      if (isAttributeNode(treeData.nodes[id])) {
        attrChoices[id] = decoded.attrChoices[id] || cls.defaultAttr;
      }
    }

    undoStack = [];
    redoStack = [];
    updateHistoryButtons();
    classBgImg = await loadImage(`./assets/tree/background-${cls.bgKey}.webp`);
    selectedNodeId = null;
    if (tooltipEl) tooltipEl.hidden = true;
    updateSummaryUI();
    fitToNodes(Array.from(allocatedSet), 0.15);
    scheduleRender();
    if (!silent) {
      showToast(`已成功載入「${customTitle}」（${allocatedSet.size - 1} 點）`);
    }
  }

  /** 統計目前配點數據與屬性彙整 */
  function computeSummary() {
    let notables = [];
    let keystones = [];
    let jewelCount = 0;
    let str = 0;
    let dex = 0;
    let int = 0;
    const statAgg = new Map();

    for (const id of allocatedSet) {
      if (id === startNodeId) continue;
      const n = treeData.nodes[id];
      if (!n) continue;

      if (n[2] === 1) notables.push({ id, name: n[3] || "核心大點" });
      else if (n[2] === 2) keystones.push({ id, name: n[3] || "基石大點" });
      else if (n[2] === 3) jewelCount++;

      if (isAttributeNode(n)) {
        const chosen = attrChoices[id] || currentClass.defaultAttr;
        if (chosen === "str") str += 5;
        else if (chosen === "dex") dex += 5;
        else if (chosen === "int") int += 5;
        continue;
      }

      const lines = (n[4] || []).flatMap((s) => s.split("\n")).filter(Boolean);
      for (const line of lines) {
        // 解析單純三屬性
        const mStr = line.match(/^\+(\d+)\s*力量/);
        const mDex = line.match(/^\+(\d+)\s*敏捷/);
        const mInt = line.match(/^\+(\d+)\s*智慧/);
        const mAll = line.match(/^\+(\d+)\s*全屬性/);
        if (mStr) str += Number(mStr[1]);
        if (mDex) dex += Number(mDex[1]);
        if (mInt) int += Number(mInt[1]);
        if (mAll) {
          const v = Number(mAll[1]);
          str += v;
          dex += v;
          int += v;
        }

        // 彙整數值型詞綴（將第一個數字抽離相加）
        const numMatch = line.match(/^([+-]?\d+(?:\.\d+)?)(%?)\s*(.+)$/);
        if (numMatch) {
          const val = Number(numMatch[1]);
          const pct = numMatch[2];
          const key = `${pct}|${numMatch[3].trim()}`;
          statAgg.set(key, (statAgg.get(key) || 0) + val);
        }
      }
    }

    const aggregatedStats = Array.from(statAgg.entries())
      .map(([k, val]) => {
        const [pct, desc] = k.split("|");
        const rounded = Math.round(val * 10) / 10;
        const sign = rounded > 0 ? "+" : "";
        return { text: `${sign}${rounded}${pct} ${desc}`, abs: Math.abs(rounded) };
      })
      .sort((a, b) => b.abs - a.abs);

    return {
      pointsUsed: Math.max(0, allocatedSet.size - 1),
      notables,
      keystones,
      jewelCount,
      str,
      dex,
      int,
      aggregatedStats
    };
  }

  function updateSummaryUI() {
    if (!treeData || !summaryPointsEl) return;
    const sum = computeSummary();

    summaryPointsEl.innerHTML = `<strong>${sum.pointsUsed}</strong> / ${MAX_PASSIVE_POINTS}`;
    if (summaryNotablesEl) summaryNotablesEl.textContent = String(sum.notables.length);
    if (summaryKeystonesEl) summaryKeystonesEl.textContent = String(sum.keystones.length);
    if (summaryJewelsEl) summaryJewelsEl.textContent = String(sum.jewelCount);
    const ws1Used = Object.values(weaponSetMap).filter((v) => v === 1).length;
    const ws2Used = Object.values(weaponSetMap).filter((v) => v === 2).length;
    if (ws1CountEl) ws1CountEl.textContent = `${ws1Used}/24`;
    if (ws2CountEl) ws2CountEl.textContent = `${ws2Used}/24`;
    attrStrEl.textContent = `+${sum.str}`;
    attrDexEl.textContent = `+${sum.dex}`;
    attrIntEl.textContent = `+${sum.int}`;

    // 已點亮基石 + 核心大點列表
    const specialHtml = [
      ...sum.keystones.map(
        (k) => `<button type="button" class="pl-node-chip pl-chip-ks" data-focus-node="${k.id}">✨ ${k.name}</button>`
      ),
      ...sum.notables.map(
        (n) => `<button type="button" class="pl-node-chip pl-chip-nt" data-focus-node="${n.id}">🔶 ${n.name}</button>`
      )
    ].join("");

    notableListEl.innerHTML =
      specialHtml || `<p class="pl-empty-hint">尚未配置基石或核心大點，直接點擊天賦樹上的節點即可自動連線加點！</p>`;

    notableListEl.querySelectorAll("[data-focus-node]").forEach((btn) => {
      btn.addEventListener("click", () => {
        focusNode(btn.dataset.focusNode);
      });
    });

    // 彙整詞綴前 24 條
    statsSummaryListEl.innerHTML =
      sum.aggregatedStats.length > 0
        ? sum.aggregatedStats
            .slice(0, 24)
            .map((s) => `<li>${s.text}</li>`)
            .join("")
        : `<li class="pl-empty-hint">配置節點後將自動加總所有屬性加成</li>`;
  }

  function focusNode(id) {
    const n = treeData.nodes[id];
    if (!n || !stageEl) return;
    const rect = stageEl.getBoundingClientRect();
    scale = Math.max(scale, 0.14);
    offsetX = rect.width / 2 - n[0] * scale;
    offsetY = rect.height / 2 - n[1] * scale;
    showNodeTooltip(id);
    scheduleRender();
  }

  function resizeCanvas() {
    if (!stageEl || !canvasEl) return;
    const rect = stageEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasEl.width = Math.max(1, Math.floor(rect.width * dpr));
    canvasEl.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    scheduleRender();
  }

  function fitToNodes(ids, paddingRatio = 0.16) {
    if (!stageEl || !treeData) return;
    const rect = stageEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const targetIds = ids && ids.length > 0 ? ids : Object.keys(treeData.nodes);
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const id of targetIds) {
      const n = treeData.nodes[id];
      if (!n) continue;
      if (n[0] < minX) minX = n[0];
      if (n[0] > maxX) maxX = n[0];
      if (n[1] < minY) minY = n[1];
      if (n[1] > maxY) maxY = n[1];
    }

    const spanX = Math.max(2400, maxX - minX);
    const spanY = Math.max(2400, maxY - minY);
    const availW = rect.width * (1 - paddingRatio * 2);
    const availH = rect.height * (1 - paddingRatio * 2);

    scale = Math.max(MIN_SCALE, Math.min(0.18, Math.min(availW / spanX, availH / spanY)));
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    offsetX = rect.width / 2 - cx * scale;
    offsetY = rect.height / 2 - cy * scale;
    scheduleRender();
  }

  function screenToWorld(sx, sy) {
    return { wx: (sx - offsetX) / scale, wy: (sy - offsetY) / scale };
  }

  function zoomAt(factor, cx, cy) {
    const nextScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, scale * factor));
    const ratio = nextScale / scale;
    offsetX = cx - (cx - offsetX) * ratio;
    offsetY = cy - (cy - offsetY) * ratio;
    scale = nextScale;
    scheduleRender();
  }

  function hitTestNode(sx, sy, isTouch = false) {
    const { wx, wy } = screenToWorld(sx, sy);
    const extraPx = isTouch ? 20 : 11;
    let bestId = null;
    let bestDist = Infinity;

    for (const id of Object.keys(treeData.nodes)) {
      const n = treeData.nodes[id];
      const baseR = NODE_TYPE_INFO[n[2]].radius;
      const hitR = Math.max(baseR * 1.38, extraPx / scale);
      const d = Math.hypot(n[0] - wx, n[1] - wy);
      if (d <= hitR && d < bestDist) {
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
    const name = n[3] || "天賦節點";
    const isAlloc = allocatedSet.has(id);
    const isStart = id === startNodeId;
    const isAttr = isAttributeNode(n);
    const chosenAttr = attrChoices[id] || currentClass.defaultAttr;
    const stats = (n[4] || []).flatMap((s) => s.split("\n")).filter(Boolean);

    const previewPath = !isAlloc && n[2] !== 4 ? findShortestPathTo(id) : [];

    const attrPickerHtml =
      isAttr && isAlloc
        ? `
          <div class="pl-attr-picker">
            <span class="pl-attr-picker-label">指定此節點 (+5) 屬性：</span>
            <div class="pl-attr-picker-btns">
              ${["str", "dex", "int"]
                .map(
                  (k) => `
                    <button type="button" class="pl-attr-btn ${ATTR_META[k].cls} ${chosenAttr === k ? "active" : ""}" data-set-attr="${k}">
                      +5 ${ATTR_META[k].label}
                    </button>
                  `
                )
                .join("")}
            </div>
          </div>
        `
        : "";

    const actionBtnHtml =
      n[2] === 4
        ? ""
        : isAlloc
        ? `<button type="button" class="pl-tt-act-btn pl-tt-remove" data-toggle-node="${id}">✕ 取消此節點配點</button>`
        : `<button type="button" class="pl-tt-act-btn pl-tt-add" data-toggle-node="${id}">＋ 配置至此節點${
            previewPath.length > 0 ? `（需 ${previewPath.length} 點）` : ""
          }</button>`;

    tooltipEl.innerHTML = `
      <div class="tt-head">
        <div>
          <div class="tt-badges">
            <span class="tt-type ${typeInfo.badgeClass}">${typeInfo.label}</span>
            <span class="tt-status ${isAlloc ? "tt-alloc" : "tt-unalloc"}">${
              isStart ? "★ 目前職業起點" : isAlloc ? "✓ 已配置" : "未配置"
            }</span>
          </div>
          <h4 class="tt-name">${name}</h4>
        </div>
        <button type="button" class="tt-close" aria-label="關閉提示">✕</button>
      </div>
      ${
        stats.length > 0
          ? `<ul class="tt-stats">${stats.map((s) => `<li>${s}</li>`).join("")}</ul>`
          : `<p class="tt-empty">此為天賦樹起點或連接節點。</p>`
      }
      ${attrPickerHtml}
      ${actionBtnHtml ? `<div class="pl-tt-actions">${actionBtnHtml}</div>` : ""}
    `;

    tooltipEl.querySelector(".tt-close").addEventListener("click", (e) => {
      e.stopPropagation();
      showNodeTooltip(null);
    });

    const toggleBtn = tooltipEl.querySelector("[data-toggle-node]");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleNodeAllocation(toggleBtn.dataset.toggleNode);
      });
    }

    tooltipEl.querySelectorAll("[data-set-attr]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        pushUndoSnapshot();
        attrChoices[id] = btn.dataset.setAttr;
        updateSummaryUI();
        showNodeTooltip(id);
        scheduleRender();
      });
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

  function drawOfficialNode(x, y, type, iconIdx, isAlloc, isDetailZoom, nodeId) {
    const info = NODE_TYPE_INFO[type];
    const r = info.radius;

    if (type === 4) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = isAlloc ? "rgba(218, 166, 86, 0.36)" : "rgba(18, 22, 32, 0.85)";
      ctx.fill();
      ctx.strokeStyle = isAlloc ? "#ffebb0" : "rgba(200, 155, 84, 0.45)";
      ctx.lineWidth = Math.max(16, 2.2 / scale);
      ctx.stroke();
      return;
    }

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

    if (isAlloc && (type === 2 || type === 1)) {
      ctx.beginPath();
      ctx.arc(x, y, r * 1.48, 0, Math.PI * 2);
      ctx.fillStyle = type === 2 ? "rgba(255, 195, 77, 0.3)" : "rgba(232, 184, 84, 0.22)";
      ctx.fill();
    }

    const spriteImg = isAlloc ? sprites.skillsActiveImg : sprites.skillsInactiveImg;
    if (spriteImg && iconIdx >= 0 && treeData.iconRects[iconIdx]) {
      const rect = treeData.iconRects[iconIdx];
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

    const frameDef = OFFICIAL_FRAMES[type];
    if (sprites.frameImg && frameDef) {
      const fr = isAlloc ? frameDef.alloc : frameDef.unalloc;
      const fw = r * info.frameScale;
      const fh = fw * (fr[3] / fr[2]);
      ctx.drawImage(sprites.frameImg, fr[0], fr[1], fr[2], fr[3], x - fw / 2, y - fh / 2, fw, fh);
    }

    // 若為已點亮的自選屬性節點，在近景標上 紅(力)/綠(敏)/藍(智) 小徽章
    if (isAlloc && isDetailZoom && attrChoices[nodeId] && isAttributeNode(treeData.nodes[nodeId])) {
      const am = ATTR_META[attrChoices[nodeId]];
      if (am) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(x + r * 0.72, y + r * 0.72, r * 0.42, 0, Math.PI * 2);
        ctx.fillStyle = "#0b101c";
        ctx.fill();
        ctx.strokeStyle = am.color;
        ctx.lineWidth = Math.max(8, 1.4 / scale);
        ctx.stroke();
        ctx.fillStyle = am.color;
        ctx.font = `700 ${Math.max(26, Math.round(r * 0.56))}px "Noto Serif TC", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(am.short, x + r * 0.72, y + r * 0.74);
        ctx.restore();
      }
    }
  }

  function render() {
    if (!stageEl || !treeData) return;
    const rect = stageEl.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    if (!w || !h) return;

    const pad = 420;
    const visMinX = (0 - offsetX) / scale - pad;
    const visMaxX = (w - offsetX) / scale + pad;
    const visMinY = (0 - offsetY) / scale - pad;
    const visMaxY = (h - offsetY) / scale + pad;

    // 1. 官方高還原深空星塵背景、606 群組石雕底盤、單人職業原畫與雙層哥德星盤大環
    drawGameTreeBackdrop(
      ctx, w, h, offsetX, offsetY, scale,
      visMinX, visMaxX, visMinY, visMaxY,
      sprites, classBgImg, currentClass.name, treeData.groupDiscs
    );

    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.scale(scale, scale);

    // 計算「下一步可點亮」鄰接節點集合
    const nextReachable = new Set();
    for (const aid of allocatedSet) {
      const nbList = adjacency.get(aid) || [];
      for (let i = 0; i < nbList.length; i++) {
        const nid = nbList[i];
        if (!allocatedSet.has(nid) && treeData.nodes[nid] && treeData.nodes[nid][2] !== 4) {
          nextReachable.add(nid);
        }
      }
    }

    // 2. 未點亮連線（雙層暗青銅立體軌道線 + 2,798 條圓弧）
    const edges = treeData.edges;
    ctx.beginPath();
    for (let i = 0; i < edges.length; i++) {
      const edge = edges[i];
      const a = edge[0], b = edge[1];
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

    // 3. 已點亮連線（依 通用金 / 武器組 I 紅 / 武器組 II 綠 三組分別繪製流光圓弧）
    const drawAllocatedGroup = (wsFilter, glowColor, mainColor, coreColor) => {
      ctx.beginPath();
      let hasAny = false;
      for (let i = 0; i < edges.length; i++) {
        const edge = edges[i];
        const a = edge[0], b = edge[1];
        if (!allocatedSet.has(a) || !allocatedSet.has(b)) continue;
        const ws = weaponSetMap[a] || weaponSetMap[b] || 0;
        if (ws !== wsFilter) continue;
        traceTreeEdge(ctx, edge, treeData.nodes[a], treeData.nodes[b]);
        hasAny = true;
      }
      if (!hasAny) return;
      ctx.lineCap = "round";
      ctx.strokeStyle = glowColor;
      ctx.lineWidth = Math.max(66, 7.6 / scale);
      ctx.stroke();
      ctx.strokeStyle = mainColor;
      ctx.lineWidth = Math.max(32, 3.3 / scale);
      ctx.stroke();
      ctx.strokeStyle = coreColor;
      ctx.lineWidth = Math.max(12, 1.25 / scale);
      ctx.stroke();
    };

    drawAllocatedGroup(0, "rgba(240, 172, 56, 0.32)", "#e6ae4e", "#fff1c2");
    drawAllocatedGroup(1, "rgba(235, 68, 68, 0.34)", "#e64e4e", "#ffd2d2");
    drawAllocatedGroup(2, "rgba(46, 204, 113, 0.34)", "#3cd07d", "#d2ffe6");

    // 4. 懸停最短路徑預覽線（青金色虛線，支援圓弧）
    if (hoverPreviewPath.length > 0) {
      const previewSet = new Set(hoverPreviewPath);
      ctx.save();
      ctx.beginPath();
      ctx.strokeStyle = "rgba(116, 224, 255, 0.92)";
      ctx.lineWidth = Math.max(28, 2.9 / scale);
      ctx.setLineDash([70, 45]);
      for (let i = 0; i < edges.length; i++) {
        const edge = edges[i];
        const a = edge[0], b = edge[1];
        const aIn = previewSet.has(a) || allocatedSet.has(a);
        const bIn = previewSet.has(b) || allocatedSet.has(b);
        if (aIn && bIn && (previewSet.has(a) || previewSet.has(b))) {
          traceTreeEdge(ctx, edge, treeData.nodes[a], treeData.nodes[b]);
        }
      }
      ctx.stroke();
      ctx.restore();
    }

    // 5. 繪製可見節點 + 「下一步可點亮」微光提示圈
    const isDetailZoom = scale >= 0.032;
    const nodeIds = Object.keys(treeData.nodes);
    for (let i = 0; i < nodeIds.length; i++) {
      const id = nodeIds[i];
      const n = treeData.nodes[id];
      const x = n[0], y = n[1], type = n[2];
      if (x < visMinX || x > visMaxX || y < visMinY || y > visMaxY) continue;

      if (nextReachable.has(id)) {
        const r = NODE_TYPE_INFO[type].radius;
        ctx.beginPath();
        ctx.arc(x, y, r * 1.48, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(246, 212, 134, 0.42)";
        ctx.lineWidth = Math.max(14, 1.8 / scale);
        ctx.stroke();
      }

      drawOfficialNode(x, y, type, n[5], allocatedSet.has(id), isDetailZoom, id);

      // 武器組 I/II 外圈色環
      if (allocatedSet.has(id) && weaponSetMap[id]) {
        const r = NODE_TYPE_INFO[type].radius;
        ctx.beginPath();
        ctx.arc(x, y, r * 1.24, 0, Math.PI * 2);
        ctx.strokeStyle = weaponSetMap[id] === 1 ? "#ff6b6b" : "#4de38f";
        ctx.lineWidth = Math.max(14, 2.0 / scale);
        ctx.stroke();
      }

      // 搜尋高亮光環
      if (searchMatches.has(id)) {
        const r = NODE_TYPE_INFO[type].radius;
        ctx.beginPath();
        ctx.arc(x, y, r * 1.9, 0, Math.PI * 2);
        ctx.strokeStyle = "#4fe3ff";
        ctx.lineWidth = Math.max(20, 2.5 / scale);
        ctx.stroke();
      }
    }

    // 5. 預覽路徑節點光環
    for (const pid of hoverPreviewPath) {
      const n = treeData.nodes[pid];
      if (!n) continue;
      const r = NODE_TYPE_INFO[n[2]].radius;
      ctx.beginPath();
      ctx.arc(n[0], n[1], r * 1.45, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(116, 224, 255, 0.92)";
      ctx.lineWidth = Math.max(16, 2.2 / scale);
      ctx.stroke();
    }

    // 6. 選中 / 懸停外圈
    const highlightIds = [hoveredNodeId, selectedNodeId].filter(Boolean);
    for (const hid of highlightIds) {
      const n = treeData.nodes[hid];
      if (!n) continue;
      const r = NODE_TYPE_INFO[n[2]].radius;
      ctx.beginPath();
      ctx.arc(n[0], n[1], r * 1.55, 0, Math.PI * 2);
      ctx.strokeStyle = hid === selectedNodeId ? "#ffffff" : "rgba(255, 222, 138, 0.9)";
      ctx.lineWidth = Math.max(18, 2.4 / scale);
      ctx.stroke();
    }

    // 7. 放大時顯示已點亮核心大點 / 基石中文標籤
    if (scale >= 0.055) {
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      const fontSize = Math.max(12, Math.min(15, 11 + scale * 22)) / scale;
      ctx.font = `700 ${fontSize}px "Noto Serif TC", sans-serif`;
      for (const id of allocatedSet) {
        const n = treeData.nodes[id];
        if (!n || (n[2] !== 1 && n[2] !== 2 && n[2] !== 4)) continue;
        const x = n[0], y = n[1];
        if (x < visMinX || x > visMaxX || y < visMinY || y > visMaxY) continue;
        const label = n[3] || "";
        const r = NODE_TYPE_INFO[n[2]].radius;
        const labelY = y + r * 1.25;
        const tw = ctx.measureText(label).width;
        const padX = 8 / scale;
        const padY = 3 / scale;
        ctx.fillStyle = "rgba(6, 9, 18, 0.84)";
        ctx.fillRect(x - tw / 2 - padX, labelY - padY, tw + padX * 2, fontSize + padY * 2);
        ctx.fillStyle = n[2] === 2 ? "#ffd97d" : "#f4e6c8";
        ctx.fillText(label, x, labelY);
      }
    }

    ctx.restore();

    if (zoomBadgeEl) {
      zoomBadgeEl.textContent = `${Math.round((scale / 0.045) * 100)}%`;
    }
  }

  /** 生成純文字攻略清單 */
  function buildTextExport() {
    const sum = computeSummary();
    const code = encodePlannerState({
      className: currentClass.name,
      title: customTitle,
      allocatedIds: allocatedSet,
      attrChoices,
      weaponSetMap,
      startNodeId
    });
    const shareUrl = `${window.location.origin}${window.location.pathname}#planner=${code}`;

    const lines = [
      `【POE2 流亡黯道 天賦模擬配點分享】`,
      `配點名稱：${customTitle || "未命名配點"}`,
      `基礎職業：${currentClass.name}（${currentClass.en}）`,
      `已用天賦點數：${sum.pointsUsed} / ${MAX_PASSIVE_POINTS}`,
      `三屬性合計：力量 +${sum.str} ｜ 敏捷 +${sum.dex} ｜ 智慧 +${sum.int}`,
      `珠寶插槽數：${sum.jewelCount}`,
      ``,
      `◆ 已點亮基石（${sum.keystones.length}）：`,
      sum.keystones.length > 0 ? sum.keystones.map((k) => `  - ${k.name}`).join("\n") : "  （無）",
      ``,
      `◆ 已點亮核心大點（${sum.notables.length}）：`,
      sum.notables.length > 0 ? sum.notables.map((n) => `  - ${n.name}`).join("\n") : "  （無）",
      ``,
      `◆ 互動檢視與編輯連結：`,
      shareUrl,
      ``,
      `◆ 匯入配點代碼：`,
      `POE2TREE:${code}`
    ];
    return lines.join("\n");
  }

  /** 匯出帶浮水印的高解析天賦樹 PNG */
  function exportTreePng() {
    if (!canvasEl) return;
    const sum = computeSummary();
    const outCanvas = document.createElement("canvas");
    outCanvas.width = canvasEl.width;
    outCanvas.height = canvasEl.height;
    const octx = outCanvas.getContext("2d");
    octx.drawImage(canvasEl, 0, 0);

    // 繪製左上資訊牌浮水印
    const pad = 20;
    const boxW = Math.min(outCanvas.width - pad * 2, 520);
    const boxH = 92;
    octx.fillStyle = "rgba(8, 12, 22, 0.88)";
    octx.fillRect(pad, pad, boxW, boxH);
    octx.strokeStyle = "#d9a959";
    octx.lineWidth = 2;
    octx.strokeRect(pad, pad, boxW, boxH);

    octx.fillStyle = "#f6d28b";
    octx.font = '700 22px "Noto Serif TC", serif';
    octx.fillText(`POE2 天賦配點｜${customTitle || currentClass.name}`, pad + 16, pad + 34);

    octx.fillStyle = "#dce6f5";
    octx.font = '600 16px "Noto Serif TC", sans-serif';
    octx.fillText(
      `職業：${currentClass.name}  •  已配 ${sum.pointsUsed} 點  •  力 +${sum.str} / 敏 +${sum.dex} / 智 +${sum.int}`,
      pad + 16,
      pad + 68
    );

    const a = document.createElement("a");
    a.download = `poe2-tree-${currentClass.en.toLowerCase()}-${sum.pointsUsed}pts.png`;
    a.href = outCanvas.toDataURL("image/png");
    a.click();
    showToast("已匯出天賦配點圖片（PNG）");
  }

  async function copyToClipboard(text, okMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(okMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(okMsg);
    }
  }

  function bindCanvasInteractions() {
    let isDragging = false;
    let dragMoved = false;
    let lastX = 0;
    let lastY = 0;

    canvasEl.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      isDragging = true;
      dragMoved = false;
      lastX = e.clientX;
      lastY = e.clientY;
    });

    window.addEventListener("mousemove", (e) => {
      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        if (Math.hypot(dx, dy) > 4) dragMoved = true;
        offsetX += dx;
        offsetY += dy;
        lastX = e.clientX;
        lastY = e.clientY;
        scheduleRender();
      }
    });

    window.addEventListener("mouseup", () => {
      isDragging = false;
    });

    canvasEl.addEventListener("mousemove", (e) => {
      if (isDragging) {
        if (hoverTipEl) hoverTipEl.hidden = true;
        return;
      }
      const rect = canvasEl.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      const hit = hitTestNode(sx, sy, false);
      if (hit !== hoveredNodeId) {
        hoveredNodeId = hit;
        canvasEl.style.cursor = hit ? "pointer" : "grab";
        hoverPreviewPath =
          hit && !allocatedSet.has(hit) && treeData.nodes[hit][2] !== 4 ? findShortestPathTo(hit) : [];
        updateHoverTip(hit, sx, sy, rect);
        scheduleRender();
      } else if (hit && hoverTipEl && !hoverTipEl.hidden) {
        positionHoverTip(sx, sy, rect);
      }
    });

    canvasEl.addEventListener("mouseleave", () => {
      hoveredNodeId = null;
      hoverPreviewPath = [];
      if (hoverTipEl) hoverTipEl.hidden = true;
      scheduleRender();
    });

    canvasEl.addEventListener("click", (e) => {
      if (dragMoved) return;
      const rect = canvasEl.getBoundingClientRect();
      const hit = hitTestNode(e.clientX - rect.left, e.clientY - rect.top, false);
      if (!hit) {
        showNodeTooltip(null);
        return;
      }
      if (tapMode === "allocate") {
        toggleNodeAllocation(hit);
      } else {
        showNodeTooltip(hit);
      }
    });

    canvasEl.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const rect = canvasEl.getBoundingClientRect();
        const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
        zoomAt(factor, e.clientX - rect.left, e.clientY - rect.top);
      },
      { passive: false }
    );

    // 觸控支援（單指拖曳 + 雙指縮放 + 點擊）
    let touchMode = null;
    let touchMoved = false;
    let tLastX = 0, tLastY = 0;
    let pinchDist = 0;

    canvasEl.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length === 1) {
          touchMode = "pan";
          touchMoved = false;
          tLastX = e.touches[0].clientX;
          tLastY = e.touches[0].clientY;
        } else if (e.touches.length === 2) {
          touchMode = "pinch";
          touchMoved = true;
          pinchDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
        }
      },
      { passive: true }
    );

    canvasEl.addEventListener(
      "touchmove",
      (e) => {
        if (touchMode === "pan" && e.touches.length === 1) {
          e.preventDefault();
          const dx = e.touches[0].clientX - tLastX;
          const dy = e.touches[0].clientY - tLastY;
          if (Math.hypot(dx, dy) > 6) touchMoved = true;
          offsetX += dx;
          offsetY += dy;
          tLastX = e.touches[0].clientX;
          tLastY = e.touches[0].clientY;
          scheduleRender();
        } else if (touchMode === "pinch" && e.touches.length === 2) {
          e.preventDefault();
          const newDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
          if (pinchDist > 0) {
            const rect = canvasEl.getBoundingClientRect();
            const mx = (e.touches[0].clientX + e.touches[1].clientX) / 2 - rect.left;
            const my = (e.touches[0].clientY + e.touches[1].clientY) / 2 - rect.top;
            zoomAt(newDist / pinchDist, mx, my);
          }
          pinchDist = newDist;
        }
      },
      { passive: false }
    );

    canvasEl.addEventListener("touchend", (e) => {
      if (touchMode === "pan" && !touchMoved && e.changedTouches.length === 1) {
        const rect = canvasEl.getBoundingClientRect();
        const hit = hitTestNode(
          e.changedTouches[0].clientX - rect.left,
          e.changedTouches[0].clientY - rect.top,
          true
        );
        if (!hit) {
          showNodeTooltip(null);
        } else if (tapMode === "allocate") {
          toggleNodeAllocation(hit);
        } else {
          showNodeTooltip(hit);
        }
      }
      if (e.touches.length === 0) touchMode = null;
    });

    const ro = new ResizeObserver(() => resizeCanvas());
    ro.observe(stageEl);
  }

  function positionHoverTip(sx, sy, rect) {
    if (!hoverTipEl) return;
    const tipW = 280;
    const tipH = hoverTipEl.offsetHeight || 130;
    let left = sx + 18;
    let top = sy - 16;
    if (left + tipW > rect.width - 12) left = sx - tipW - 18;
    if (left < 12) left = 12;
    if (top + tipH > rect.height - 12) top = rect.height - tipH - 12;
    if (top < 12) top = 12;
    hoverTipEl.style.left = `${left}px`;
    hoverTipEl.style.top = `${top}px`;
  }

  function updateHoverTip(id, sx, sy, rect) {
    if (!hoverTipEl) return;
    if (!id || !treeData.nodes[id]) {
      hoverTipEl.hidden = true;
      return;
    }
    const n = treeData.nodes[id];
    const typeInfo = NODE_TYPE_INFO[n[2]];
    const isAlloc = allocatedSet.has(id);
    const stats = (n[4] || []).flatMap((s) => s.split("\n")).filter(Boolean);
    const costHint =
      !isAlloc && hoverPreviewPath.length > 0
        ? `<div class="poe-ht-cost">點擊配置路徑（需 ${hoverPreviewPath.length} 點）</div>`
        : isAlloc && id !== startNodeId
        ? `<div class="poe-ht-cost is-alloc">✓ 已配置（點擊可退點）</div>`
        : "";

    hoverTipEl.innerHTML = `
      <div class="poe-ht-head poe-ht-t${n[2]}">
        <span class="poe-ht-type">${typeInfo.label}</span>
        <div class="poe-ht-name">${n[3] || "天賦節點"}</div>
      </div>
      <div class="poe-ht-body">
        ${
          stats.length > 0
            ? `<ul>${stats.map((s) => `<li>${s}</li>`).join("")}</ul>`
            : `<p>天賦樹起始或結構連接節點</p>`
        }
        ${costHint}
      </div>
    `;
    hoverTipEl.hidden = false;
    positionHoverTip(sx, sy, rect);
  }

  function renderShellHTML() {
    const classOptions = PLANNER_CLASSES.map(
      (c) => `<option value="${c.name}">${c.name}（${c.en}）</option>`
    ).join("");

    const buildOptions = BUILDS_DATA.map(
      (b) => `<option value="${b.id}">[${b.baseClass}] ${b.ascendancy} • ${b.name}</option>`
    ).join("");

    container.innerHTML = `
      <div class="poe-ingame-planner" id="plannerViewerShell">
        <div class="planner-toast" id="plannerToast" hidden></div>

        <!-- 滿版 POE2 遊戲內天賦樹星盤畫布 -->
        <div class="poe-ingame-stage" id="plannerCanvasStage">
          <canvas class="tree-canvas" id="plannerCanvas"></canvas>

          <!-- 1. 正上方中央：遊戲原版天賦點數盾牌 + 職業 / 範本 / 搜尋 HUD -->
          <div class="poe-hud-top">
            <div class="poe-hud-crest">
              <div class="poe-crest-pts">
                <span class="poe-crest-lbl">天賦點數</span>
                <span id="plSummaryPoints" class="poe-crest-val"><strong>0</strong> / ${MAX_PASSIVE_POINTS}</span>
              </div>
              <div class="poe-crest-sub">
                <span>🔶 <strong id="plSummaryNotables">0</strong></span>
                <span>✨ <strong id="plSummaryKeystones">0</strong></span>
                <span>💎 <strong id="plSummaryJewels">0</strong></span>
              </div>
            </div>

            <div class="poe-hud-selectors">
              <select id="plannerClassSelect" class="poe-hud-select" title="切換基礎職業起點">${classOptions}</select>
              <select id="plannerTemplateSelect" class="poe-hud-select poe-hud-select-tpl" title="匯入 24 套熱門流派範本">
                <option value="">✦ 匯入熱門流派範本...</option>
                ${buildOptions}
              </select>
              <div class="poe-hud-search">
                <span>🔍</span>
                <input type="text" id="plannerSearchInput" placeholder="搜尋節點或詞綴..." />
                <span id="plannerSearchCount" class="planner-search-count"></span>
              </div>
            </div>
          </div>

          <!-- 2. 右上角：POE2 武器專精組（金/紅/綠） + 統計 / 分享抽屜開關 -->
          <div class="poe-hud-topright">
            <div class="poe-ws-bar" role="group" aria-label="POE2 武器組專精">
              <button type="button" class="pl-mode-btn active" data-weapon-set="0" title="一般主天賦點數（金色線）">🌟 主樹</button>
              <button type="button" class="pl-mode-btn pl-ws-1" data-weapon-set="1" title="武器組 I（紅線）">⚔ I <em id="plWs1Count">0/24</em></button>
              <button type="button" class="pl-mode-btn pl-ws-2" data-weapon-set="2" title="武器組 II（綠線）">🛡 II <em id="plWs2Count">0/24</em></button>
            </div>
            <div class="poe-drawer-triggers">
              <button type="button" class="poe-hud-btn" data-open-drawer="stats">📊 屬性</button>
              <button type="button" class="poe-hud-btn poe-hud-btn-gold" data-open-drawer="share">🔗 匯出分享</button>
            </div>
          </div>

          <!-- 3. 左下角：遊戲內縮放、聚焦、復原、模式工具條 -->
          <div class="poe-hud-bottomleft">
            <button type="button" class="poe-hud-btn" id="plUndoBtn" title="復原" disabled>↶</button>
            <button type="button" class="poe-hud-btn" id="plRedoBtn" title="重做" disabled>↷</button>
            <button type="button" class="poe-hud-btn" data-pact="zoom-in" title="放大">＋</button>
            <button type="button" class="poe-hud-btn" data-pact="zoom-out" title="縮小">－</button>
            <button type="button" class="poe-hud-btn" data-pact="fit-build" title="聚焦已配置節點">⌖ 聚焦</button>
            <button type="button" class="poe-hud-btn" data-pact="fit-all" title="檢視全樹">🌐 全樹</button>
            <button type="button" class="poe-hud-btn" data-pact="reset" title="清空配點">⟲ 重置</button>
            <button type="button" class="poe-hud-btn" data-pact="fullscreen" title="切換全螢幕">⛶ 展開</button>
            <span class="poe-zoom-pill" id="plannerZoomBadge">100%</span>
            <div class="poe-tap-pill">
              <button type="button" class="pl-mode-btn active" data-tap-mode="allocate" title="點擊直接加退點">⚡ 直點</button>
              <button type="button" class="pl-mode-btn" data-tap-mode="inspect" title="先看說明再決定">🔍 檢視</button>
            </div>
          </div>

          <!-- 電腦游標懸停即時遊戲 Tooltip -->
          <div class="poe-hover-tooltip" id="plannerHoverTip" hidden></div>

          <!-- 點擊節點詳細與自選 +5 屬性設定卡 -->
          <div class="tree-node-tooltip poe-selected-tooltip" id="plannerNodeTooltip" hidden></div>

          <!-- 4. 右側滑出式遊戲暗金抽屜（屬性統計 & 匯出分享，預設收合保持滿版視野） -->
          <aside class="poe-drawer" id="plannerDrawer" hidden>
            <div class="poe-drawer-head">
              <div class="poe-drawer-tabs">
                <button type="button" class="poe-dtab active" data-dtab="stats">📊 屬性與大點</button>
                <button type="button" class="poe-dtab" data-dtab="share">🔗 匯出與分享</button>
              </div>
              <button type="button" class="poe-drawer-close" id="closePlannerDrawer" aria-label="收合面板">✕</button>
            </div>

            <!-- 抽屜分頁 1：屬性統計與已點大點 -->
            <div class="poe-dpanel active" id="poe-dpanel-stats">
              <div class="planner-panel-title">❖ 屬性點數統計</div>
              <div class="planner-attr-grid" style="margin-bottom:14px;">
                <div class="pl-attr-card attr-str"><span>力量 STR</span><strong id="plAttrStr">+0</strong></div>
                <div class="pl-attr-card attr-dex"><span>敏捷 DEX</span><strong id="plAttrDex">+0</strong></div>
                <div class="pl-attr-card attr-int"><span>智慧 INT</span><strong id="plAttrInt">+0</strong></div>
              </div>

              <div class="planner-panel-title">❖ 已點亮基石與核心大點（點擊定位）</div>
              <div id="plNotableList" class="pl-notable-list" style="margin-bottom:14px;"></div>

              <div class="planner-panel-title">❖ 累計詞綴加成摘要</div>
              <ul id="plStatsSummary" class="pl-stats-summary"></ul>
            </div>

            <!-- 抽屜分頁 2：匯出與一鍵分享 -->
            <div class="poe-dpanel" id="poe-dpanel-share">
              <label class="planner-field" style="margin-bottom:12px;">
                <span>配點名稱（匯出與分享標題）</span>
                <input type="text" id="plannerTitleInput" class="planner-input" maxlength="40" value="${customTitle}" placeholder="輸入你的流派名稱..." />
              </label>

              <div class="planner-panel-title">✦ 4 種方式匯出與分享</div>
              <div class="planner-share-actions">
                <button type="button" class="pl-share-btn" data-share="url">🔗 複製分享連結</button>
                <button type="button" class="pl-share-btn" data-share="code">📋 複製配點代碼</button>
                <button type="button" class="pl-share-btn" data-share="text">📄 複製文字攻略</button>
                <button type="button" class="pl-share-btn" data-share="png">🖼 下載配點圖片</button>
              </div>

              <div class="planner-import-box">
                <label class="planner-import-label" for="plannerCodeBox">分享網址 / 匯入配點代碼（貼上連結或 POE2TREE 代碼）</label>
                <div class="planner-import-row">
                  <input type="text" id="plannerCodeBox" class="planner-input" placeholder="貼上分享網址或 POE2TREE:... 代碼" />
                  <button type="button" class="btn-gold-sm" id="plannerImportBtn">匯入還原</button>
                </div>
                <div id="plannerShareOutput" class="planner-share-hint">點上方「複製分享連結」後，網址會自動同步，貼給朋友打開即可還原整棵天賦樹！</div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    `;

    shellEl = container.querySelector("#plannerViewerShell");
    stageEl = container.querySelector("#plannerCanvasStage");
    canvasEl = container.querySelector("#plannerCanvas");
    ctx = canvasEl.getContext("2d");
    tooltipEl = container.querySelector("#plannerNodeTooltip");
    hoverTipEl = container.querySelector("#plannerHoverTip");
    zoomBadgeEl = container.querySelector("#plannerZoomBadge");
    fsBtn = container.querySelector('[data-pact="fullscreen"]');
    drawerEl = container.querySelector("#plannerDrawer");

    classSelectEl = container.querySelector("#plannerClassSelect");
    templateSelectEl = container.querySelector("#plannerTemplateSelect");
    titleInputEl = container.querySelector("#plannerTitleInput");
    searchInputEl = container.querySelector("#plannerSearchInput");
    searchCountEl = container.querySelector("#plannerSearchCount");

    summaryPointsEl = container.querySelector("#plSummaryPoints");
    summaryNotablesEl = container.querySelector("#plSummaryNotables");
    summaryKeystonesEl = container.querySelector("#plSummaryKeystones");
    summaryJewelsEl = container.querySelector("#plSummaryJewels");
    ws1CountEl = container.querySelector("#plWs1Count");
    ws2CountEl = container.querySelector("#plWs2Count");
    attrStrEl = container.querySelector("#plAttrStr");
    attrDexEl = container.querySelector("#plAttrDex");
    attrIntEl = container.querySelector("#plAttrInt");
    notableListEl = container.querySelector("#plNotableList");
    statsSummaryListEl = container.querySelector("#plStatsSummary");

    undoBtnEl = container.querySelector("#plUndoBtn");
    redoBtnEl = container.querySelector("#plRedoBtn");
    toastEl = container.querySelector("#plannerToast");

    // 抽屜開關與分頁切換
    const openDrawerTab = (tabName) => {
      if (!drawerEl) return;
      drawerEl.hidden = false;
      drawerEl.querySelectorAll(".poe-dtab").forEach((b) => b.classList.toggle("active", b.dataset.dtab === tabName));
      drawerEl.querySelectorAll(".poe-dpanel").forEach((p) => p.classList.toggle("active", p.id === `poe-dpanel-${tabName}`));
    };
    container.querySelectorAll("[data-open-drawer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.openDrawer;
        const alreadyOpen = !drawerEl.hidden && drawerEl.querySelector(`.poe-dtab.active`)?.dataset.dtab === target;
        if (alreadyOpen) drawerEl.hidden = true;
        else openDrawerTab(target);
      });
    });
    container.querySelectorAll(".poe-dtab").forEach((btn) => {
      btn.addEventListener("click", () => openDrawerTab(btn.dataset.dtab));
    });
    container.querySelector("#closePlannerDrawer")?.addEventListener("click", () => {
      drawerEl.hidden = true;
    });
    shareCodeBoxEl = container.querySelector("#plannerCodeBox");
    shareOutputEl = container.querySelector("#plannerShareOutput");

    // 綁定控制列事件
    classSelectEl.addEventListener("change", () => {
      templateSelectEl.value = "";
      setClass(classSelectEl.value, true);
      showToast(`已切換職業起點為「${classSelectEl.value}」`);
    });

    templateSelectEl.addEventListener("change", () => {
      if (templateSelectEl.value) {
        loadBuildTemplate(templateSelectEl.value);
      }
    });

    titleInputEl.addEventListener("input", () => {
      customTitle = titleInputEl.value.trim();
    });

    // 搜尋節點高亮
    searchInputEl.addEventListener("input", () => {
      searchQuery = searchInputEl.value.trim().toLowerCase();
      searchMatches.clear();
      if (searchQuery.length >= 1) {
        for (const [id, n] of Object.entries(treeData.nodes)) {
          const name = (n[3] || "").toLowerCase();
          const stats = (n[4] || []).join(" ").toLowerCase();
          if (name.includes(searchQuery) || stats.includes(searchQuery)) {
            searchMatches.add(id);
          }
        }
        searchCountEl.textContent = `找到 ${searchMatches.size} 個`;
        if (searchMatches.size > 0 && searchMatches.size <= 35) {
          fitToNodes(Array.from(searchMatches), 0.22);
        }
      } else {
        searchCountEl.textContent = "";
      }
      scheduleRender();
    });

    // 武器組 I / II 雙色配點模式切換
    container.querySelectorAll("[data-weapon-set]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeWeaponSet = Number(btn.dataset.weaponSet) || 0;
        container.querySelectorAll("[data-weapon-set]").forEach((b) => b.classList.toggle("active", b === btn));
        const label = activeWeaponSet === 0 ? "通用主樹（金線）" : activeWeaponSet === 1 ? "武器組 I（紅線，上限 24 點）" : "武器組 II（綠線，上限 24 點）";
        showToast(`配點模式已切換：${label}`);
      });
    });

    // 點擊模式切換
    container.querySelectorAll("[data-tap-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        tapMode = btn.dataset.tapMode;
        container.querySelectorAll("[data-tap-mode]").forEach((b) => b.classList.toggle("active", b === btn));
        showToast(tapMode === "allocate" ? "已切換為：點擊直接自動連線加/退點" : "已切換為：先檢視節點說明，再由彈窗按鈕加/退點");
      });
    });

    // 復原 / 重做
    undoBtnEl.addEventListener("click", async () => {
      const snap = undoStack.pop();
      if (!snap) return;
      redoStack.push({
        className: currentClass.name,
        allocated: Array.from(allocatedSet),
        attrs: { ...attrChoices },
        title: customTitle
      });
      await restoreSnapshot(snap);
      updateHistoryButtons();
    });

    redoBtnEl.addEventListener("click", async () => {
      const snap = redoStack.pop();
      if (!snap) return;
      undoStack.push({
        className: currentClass.name,
        allocated: Array.from(allocatedSet),
        attrs: { ...attrChoices },
        title: customTitle
      });
      await restoreSnapshot(snap);
      updateHistoryButtons();
    });

    // 畫布工具按鈕
    container.querySelectorAll("[data-pact]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.pact;
        const rect = stageEl.getBoundingClientRect();
        if (act === "zoom-in") zoomAt(1.32, rect.width / 2, rect.height / 2);
        else if (act === "zoom-out") zoomAt(1 / 1.32, rect.width / 2, rect.height / 2);
        else if (act === "fit-build") fitToNodes(Array.from(allocatedSet), 0.16);
        else if (act === "fit-all") fitToNodes(null, 0.06);
        else if (act === "reset") {
          if (allocatedSet.size <= 1) return;
          pushUndoSnapshot();
          allocatedSet = new Set([startNodeId]);
          attrChoices = {};
          weaponSetMap = {};
          selectedNodeId = null;
          tooltipEl.hidden = true;
          updateSummaryUI();
          scheduleRender();
          showToast("已重置所有已配置的天賦點數");
        } else if (act === "fullscreen") {
          isFullscreen = !isFullscreen;
          shellEl.classList.toggle("is-fullscreen", isFullscreen);
          fsBtn.textContent = isFullscreen ? "✕ 退出" : "⛶ 展開";
          setTimeout(() => {
            resizeCanvas();
            fitToNodes(Array.from(allocatedSet), 0.14);
          }, 50);
        }
      });
    });

    // 分享與匯出按鈕
    container.querySelectorAll("[data-share]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.dataset.share;
        const code = encodePlannerState({
          className: currentClass.name,
          title: customTitle,
          allocatedIds: allocatedSet,
          attrChoices,
          weaponSetMap,
          startNodeId
        });
        const shareUrl = `${window.location.origin}${window.location.pathname}#planner=${code}`;

        if (type === "url") {
          window.history.replaceState(null, "", `#planner=${code}`);
          shareCodeBoxEl.value = shareUrl;
          shareOutputEl.textContent = "已更新網址並複製分享連結！直接貼給朋友打開即可還原此配點。";
          copyToClipboard(shareUrl, "🔗 已複製天賦分享連結！");
        } else if (type === "code") {
          const formatted = `POE2TREE:${code}`;
          shareCodeBoxEl.value = formatted;
          shareOutputEl.textContent = "已複製純文字配點代碼（可貼於 Discord / 巴哈 / LINE 群組）。";
          copyToClipboard(formatted, "📋 已複製 POE2TREE 配點代碼！");
        } else if (type === "text") {
          const txt = buildTextExport();
          copyToClipboard(txt, "📄 已複製完整文字攻略清單！");
          shareOutputEl.textContent = "已將職業、點數、三屬性、基石、核心大點與分享連結複製到剪貼簿。";
        } else if (type === "png") {
          exportTreePng();
        }
      });
    });

    // 匯入還原按鈕
    container.querySelector("#plannerImportBtn").addEventListener("click", () => {
      try {
        const decoded = decodePlannerCode(shareCodeBoxEl.value);
        applyDecodedState(decoded);
      } catch (err) {
        showToast(err.message || "匯入失敗，請檢查配點代碼", true);
      }
    });

    bindCanvasInteractions();
  }

  async function restoreSnapshot(snap) {
    const cls = PLANNER_CLASSES.find((c) => c.name === snap.className) || PLANNER_CLASSES[0];
    currentClass = cls;
    startNodeId = treeData.classStarts[cls.startKey] || "50986";
    allocatedSet = new Set(snap.allocated);
    attrChoices = { ...snap.attrs };
    weaponSetMap = { ...(snap.weaponSets || {}) };
    customTitle = snap.title;
    if (titleInputEl) titleInputEl.value = customTitle;
    if (classSelectEl) classSelectEl.value = cls.name;
    classBgImg = await loadImage(`./assets/tree/background-${cls.bgKey}.webp`);
    updateSummaryUI();
    scheduleRender();
  }

  async function ensureReady() {
    if (mounted) {
      resizeCanvas();
      return;
    }
    if (initPromise) return initPromise;

    container.innerHTML = `
      <div class="tree-loading">
        <div class="tree-spinner"></div>
        <span>正在載入 GGG 官方 4,893 節點天賦模擬器與精靈圖...</span>
      </div>
    `;

    initPromise = (async () => {
      const [td, sp] = await Promise.all([loadTreeData(), loadSharedSprites()]);
      treeData = td;
      sprites = sp;
      adjacency = buildAdjacencyGraph(treeData.edges);
      renderShellHTML();
      mounted = true;
      await setClass(currentClass.name, true);
      resizeCanvas();
      fitToNodes([startNodeId], 0.25);
    })();

    return initPromise;
  }

  return {
    ensureReady,
    loadBuildTemplate,
    async importCode(raw, silent = false) {
      const decoded = decodePlannerCode(raw);
      await applyDecodedState(decoded, silent);
    },
    resize() {
      if (mounted) {
        resizeCanvas();
        scheduleRender();
      }
    }
  };
}
