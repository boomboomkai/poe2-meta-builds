/**
 * POE2 瓦爾克拉斯流派統計中心 - 主程式邏輯（職業專區 → 選擇流派流程）
 */
import {
  CLASSES_META,
  ASCENDANCY_STATS,
  WEAPON_STATS,
  SPIRIT_STATS,
  POPULAR_UNIQUES,
  POPULAR_KEYSTONES,
  BUILDS_DATA,
  BUILD_VIDEOS,
  OFFICIAL_NEWS,
  RELEASE_NOTES_DIFF,
  STARTER_WEAPON_PICKS,
  STARTER_QUICK_GUIDE
} from "./data.js";
import { mountPassiveTreeViewer } from "./tree-viewer.js";
import { createPassiveTreePlanner, getPlannerCodeFromUrl } from "./tree-planner.js";
import {
  CLASS_ART_MAP,
  getBuildIconKey,
  guessIconKeyByText,
  renderOfficialSkillIcon,
  renderClassPortrait
} from "./official-icons.js";
import { buildSkillRecommendation } from "./skill-guide.js";
import {
  QUICK_QUESTIONS,
  askGameAdvisor,
  getSavedApiKey,
  saveApiKey
} from "./qa-engine.js";

let activeTreeCleanup = null;
let plannerController = null;

/** 移除純英文括號備註（保留中文括號說明），讓技能與天賦分支以純中文呈現 */
function zhOnly(text = "") {
  return text.replace(/（[A-Za-z0-9\s':+\-/.&]+）/g, "").replace(/\([A-Za-z0-9\s':+\-/.&]+\)/g, "").trim();
}

// ==================== 應用程式狀態 ====================
const state = {
  activeView: "rankings",
  stage: "hub",            // "hub" = 職業專區大廳 | "builds" = 該職業（或全職業）流派清單
  selectedClass: null,     // null 或基礎職業名稱（例如 "暗影刺客"），"ALL" 代表全職業綜合排行
  selectedAscendancy: "all",
  search: "",
  tier: "all",
  budget: "all",
  sortBy: "popularity",
  compareIds: []
};

// ==================== DOM 元素參考 ====================
const navTabs = document.querySelectorAll(".nav-tab");
const viewSections = document.querySelectorAll(".view-section");

const classHubStage = document.getElementById("classHubStage");
const classHubGrid = document.getElementById("classHubGrid");
const viewAllBuildsBtn = document.getElementById("viewAllBuildsBtn");
const jumpStarterWeaponBtn = document.getElementById("jumpStarterWeaponBtn");
const starterWeaponGrid = document.getElementById("starterWeaponGrid");
const starterQuickGuide = document.getElementById("starterQuickGuide");
const gallowsHotspots = document.getElementById("gallowsHotspots");
const gallowsQuickBar = document.getElementById("gallowsQuickBar");
const gallowsBranchPanel = document.getElementById("gallowsBranchPanel");

/** POE2 絞刑台 6 位流亡者精準熱區與延伸職業對照表（依高清圖真實站位由左至右） */
const GALLOWS_CHARACTERS = [
  {
    id: "sorceress",
    label: "女術者",
    sub: "元素起點",
    attrDesc: "元素與自然法系 • 冰火雷精靈 / 先知圖騰",
    leftPct: 20.6,
    widthPct: 9.4,
    primaryClass: "女術者",
    extendedClasses: ["女術者", "德魯伊"]
  },
  {
    id: "warrior",
    label: "戰士",
    sub: "力量起點",
    attrDesc: "力量系 • 重擊 / 先祖圖騰 / 熊靈變身",
    leftPct: 30.8,
    widthPct: 10.2,
    primaryClass: "戰士",
    extendedClasses: ["戰士", "德魯伊"]
  },
  {
    id: "ranger",
    label: "遊俠",
    sub: "敏捷起點",
    attrDesc: "純敏捷 • 元素弓 / 劇毒 / 閃電長矛",
    leftPct: 41.4,
    widthPct: 8.8,
    primaryClass: "遊俠",
    extendedClasses: ["遊俠", "女獵人"]
  },
  {
    id: "witch",
    label: "女巫",
    sub: "智慧起點",
    attrDesc: "純智慧 • 獄火召喚 / 混沌巫妖 / 鮮血法師",
    leftPct: 51.4,
    widthPct: 8.8,
    primaryClass: "女巫",
    extendedClasses: ["女巫", "女術者"]
  },
  {
    id: "mercenary",
    label: "傭兵",
    sub: "力敏起點",
    attrDesc: "力量 / 敏捷 • 十字弓 / 雙手劍決鬥者",
    leftPct: 61.0,
    widthPct: 9.4,
    primaryClass: "傭兵",
    extendedClasses: ["傭兵", "決鬥者"]
  },
  {
    id: "monk",
    label: "僧侶",
    sub: "敏智起點",
    attrDesc: "敏捷 / 智慧 • 細杖連招 / 陷阱暗影刺客",
    leftPct: 70.8,
    widthPct: 9.2,
    primaryClass: "僧侶",
    extendedClasses: ["僧侶", "暗影刺客"]
  }
];

let activeGallowsId = null;

const classBuildsStage = document.getElementById("classBuildsStage");
const backToHubBtn = document.getElementById("backToHubBtn");
const zoneQuickSwitch = document.getElementById("zoneQuickSwitch");
const selectedClassBanner = document.getElementById("selectedClassBanner");
const ascendancyPillsWrap = document.getElementById("ascendancyPillsWrap");

const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const tierFilter = document.getElementById("tierFilter");
const budgetFilter = document.getElementById("budgetFilter");
const sortSelect = document.getElementById("sortSelect");
const resultsCount = document.getElementById("resultsCount");
const buildsListContainer = document.getElementById("buildsListContainer");

const compareCountText = document.getElementById("compareCountText");
const openCompareBtn = document.getElementById("openCompareBtn");
const clearCompareBtn = document.getElementById("clearCompareBtn");

const buildModal = document.getElementById("buildModal");
const modalContent = document.getElementById("modalContent");
const closeModalBtn = document.getElementById("closeModalBtn");

const compareModal = document.getElementById("compareModal");
const compareModalContent = document.getElementById("compareModalContent");
const closeCompareModalBtn = document.getElementById("closeCompareModalBtn");

const releaseNotesModal = document.getElementById("releaseNotesModal");
const releaseNotesModalContent = document.getElementById("releaseNotesModalContent");
const closeReleaseModalBtn = document.getElementById("closeReleaseModalBtn");
const newsActiveTag = document.getElementById("newsActiveTag");
const newsActiveDate = document.getElementById("newsActiveDate");
const newsHeadlineBtn = document.getElementById("newsHeadlineBtn");
const newsPrevBtn = document.getElementById("newsPrevBtn");
const newsNextBtn = document.getElementById("newsNextBtn");
const newsPageNum = document.getElementById("newsPageNum");
const openNewsBtn = document.getElementById("openNewsBtn");
const openReleaseBtn = document.getElementById("openReleaseBtn");

const qaQuickList = document.getElementById("qaQuickList");
const qaMessages = document.getElementById("qaMessages");
const qaForm = document.getElementById("qaForm");
const qaInput = document.getElementById("qaInput");
const qaSubmitBtn = document.getElementById("qaSubmitBtn");
const qaModeBadge = document.getElementById("qaModeBadge");
const qaToggleKeyBtn = document.getElementById("qaToggleKeyBtn");
const qaKeyPanel = document.getElementById("qaKeyPanel");
const qaApiKeyInput = document.getElementById("qaApiKeyInput");
const qaSaveKeyBtn = document.getElementById("qaSaveKeyBtn");
const qaClearKeyBtn = document.getElementById("qaClearKeyBtn");
const qaClearBtn = document.getElementById("qaClearBtn");
const floatingQaBtn = document.getElementById("floatingQaBtn");

// ==================== 初始化 ====================
function init() {
  bindEvents();
  initOfficialNewsStrip();
  renderGallowsStage();
  renderClassHub();
  renderStarterWeaponGuide();
  renderAnalytics();
  renderUniquesAndKeystones();
  initQaPanel();
  initTreePlanner();
  initBackToTopButton();
  updateCompareBar();
  syncStageVisibility();
  checkInitialPlannerHash();
}

/** 綁定介面互動事件 */
function bindEvents() {
  // 主導覽頁籤切換
  navTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      switchView(tab.dataset.view);
    });
  });

  // 全職業綜合排行按鈕
  viewAllBuildsBtn.addEventListener("click", () => {
    enterClassZone("ALL");
  });

  // 快速捲動至「流派優先武器與前期技能搭配」區塊
  if (jumpStarterWeaponBtn) {
    jumpStarterWeaponBtn.addEventListener("click", () => {
      const target = document.getElementById("starterWeaponGuide");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  // 返回職業專區大廳
  backToHubBtn.addEventListener("click", () => {
    state.stage = "hub";
    state.selectedClass = null;
    state.selectedAscendancy = "all";
    resetSubFilters();
    syncStageVisibility();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // 搜尋與篩選
  searchInput.addEventListener("input", (e) => {
    state.search = e.target.value.trim();
    clearSearchBtn.hidden = !state.search;
    renderBuilds();
  });

  clearSearchBtn.addEventListener("click", () => {
    state.search = "";
    searchInput.value = "";
    clearSearchBtn.hidden = true;
    renderBuilds();
  });

  tierFilter.addEventListener("change", (e) => {
    state.tier = e.target.value;
    renderBuilds();
  });

  budgetFilter.addEventListener("change", (e) => {
    state.budget = e.target.value;
    renderBuilds();
  });

  sortSelect.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderBuilds();
  });

  // 比較功能按鈕
  openCompareBtn.addEventListener("click", openCompareModal);
  clearCompareBtn.addEventListener("click", () => {
    state.compareIds = [];
    updateCompareBar();
    if (state.stage === "builds") renderBuilds();
  });

  // Modal 關閉事件
  closeModalBtn.addEventListener("click", () => closeModal(buildModal));
  closeCompareModalBtn.addEventListener("click", () => closeModal(compareModal));
  if (closeReleaseModalBtn) {
    closeReleaseModalBtn.addEventListener("click", () => closeModal(releaseNotesModal));
  }

  [buildModal, compareModal, releaseNotesModal].filter(Boolean).forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModal(overlay);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!buildModal.hidden) closeModal(buildModal);
      if (!compareModal.hidden) closeModal(compareModal);
      if (releaseNotesModal && !releaseNotesModal.hidden) closeModal(releaseNotesModal);
    }
  });
}

function resetSubFilters() {
  state.search = "";
  state.tier = "all";
  state.budget = "all";
  state.sortBy = "popularity";
  searchInput.value = "";
  clearSearchBtn.hidden = true;
  tierFilter.value = "all";
  budgetFilter.value = "all";
  sortSelect.value = "popularity";
}

/** 切換主視圖 */
function switchView(viewName) {
  state.activeView = viewName;
  navTabs.forEach((t) => {
    const isActive = t.dataset.view === viewName;
    t.classList.toggle("active", isActive);
    t.setAttribute("aria-selected", String(isActive));
  });
  viewSections.forEach((sec) => {
    sec.classList.toggle("active", sec.id === `view-${viewName}`);
  });
  if (floatingQaBtn) {
    floatingQaBtn.hidden = viewName === "qa";
  }
  if (viewName === "planner" && plannerController) {
    plannerController.ensureReady().then(() => {
      plannerController.resize();
    });
  }
}

/** 同步職業專區大廳 vs 職業流派內頁的顯示狀態 */
function syncStageVisibility() {
  const isHub = state.stage === "hub";
  classHubStage.hidden = !isHub;
  classBuildsStage.hidden = isHub;
}

// ==================== 步驟一：絞刑台互動選角與延伸職業流派 ====================
function renderGallowsStage() {
  if (!gallowsHotspots || !gallowsQuickBar) return;

  gallowsHotspots.innerHTML = GALLOWS_CHARACTERS.map((ch) => {
    const isActive = activeGallowsId === ch.id;
    // 精準計算背景對齊百分比，確保任意螢幕寬度下角色浮出圖層與底圖像素級重合
    const bgSizeX = (10000 / ch.widthPct).toFixed(4);
    const bgPosX = ((ch.leftPct / (100 - ch.widthPct)) * 100).toFixed(4);
    return `
      <button
        type="button"
        class="gallows-hotspot ${isActive ? "active" : ""}"
        data-gallows-id="${ch.id}"
        style="left:${ch.leftPct}%; width:${ch.widthPct}%;"
        aria-label="選擇絞刑台角色：${ch.label}（延伸 ${ch.extendedClasses.join("、")}）"
      >
        <span class="hotspot-beam" aria-hidden="true"></span>
        <span
          class="hotspot-popout"
          aria-hidden="true"
          style="background-size:${bgSizeX}% 100%; background-position:${bgPosX}% 0%;"
        ></span>
        <span class="hotspot-tag">
          <strong>${ch.label}</strong>
          <small>${ch.extendedClasses.join(" / ")}</small>
        </span>
      </button>
    `;
  }).join("");

  // 若有已選中角色，幫整個舞台加上景深聚焦狀態
  const stageEl = document.getElementById("gallowsStage");
  if (stageEl) {
    stageEl.classList.toggle("has-active", Boolean(activeGallowsId));
  }

  gallowsQuickBar.innerHTML = GALLOWS_CHARACTERS.map((ch) => {
    const isActive = activeGallowsId === ch.id;
    return `
      <button
        type="button"
        class="gallows-quick-btn ${isActive ? "active" : ""}"
        data-gallows-id="${ch.id}"
      >
        ${renderClassPortrait(ch.primaryClass, 50)}
        <span class="gqb-name">${ch.label}</span>
        <small>${ch.extendedClasses.join("・")}</small>
      </button>
    `;
  }).join("");

  const handleSelect = (id) => {
    activeGallowsId = id;
    renderGallowsStage();
    renderGallowsBranch(id);
  };

  gallowsHotspots.querySelectorAll(".gallows-hotspot").forEach((btn) => {
    btn.addEventListener("click", () => handleSelect(btn.dataset.gallowsId));
  });

  gallowsQuickBar.querySelectorAll(".gallows-quick-btn").forEach((btn) => {
    btn.addEventListener("click", () => handleSelect(btn.dataset.gallowsId));
  });
}

/** 渲染選定絞刑台角色後延伸出的職業專區與旗下流派 */
function renderGallowsBranch(charId) {
  const ch = GALLOWS_CHARACTERS.find((c) => c.id === charId);
  if (!ch || !gallowsBranchPanel) return;

  const branchCardsHtml = ch.extendedClasses
    .map((clsName) => {
      const clsMeta = CLASSES_META.find((c) => c.id === clsName);
      const stats = getClassStats(clsName);
      if (!clsMeta) return "";

      const buildsListHtml = stats.builds
        .map(
          (b) => `
            <button type="button" class="branch-build-item" data-open-build="${b.id}">
              <div class="branch-build-left">
                ${renderOfficialSkillIcon(getBuildIconKey(b.id), 32, "small")}
                <div>
                  <strong>${b.name}</strong>
                  <span>${b.ascendancy} • 主打：${zhOnly(b.mainSkill.name).split("/")[0].trim()}</span>
                </div>
              </div>
              <div class="branch-build-right">
                <span class="tier-badge tier-${b.tier}">${b.tier}</span>
                <span class="branch-stat-mini">清怪 ${b.ratings.clearSpeed} / 存活 ${b.ratings.survivability}%</span>
              </div>
            </button>
          `
        )
        .join("");

      return `
        <div class="branch-class-card" style="--class-accent:${clsMeta.color};">
          <div class="branch-class-head">
            <div class="class-identity">
              ${renderClassPortrait(clsMeta.id, 52)}
              <div>
                <h4>${clsMeta.id}專區（${clsMeta.en}）</h4>
                <span class="branch-class-sub">${clsMeta.attrLabel} • 市佔 ${stats.totalPct.toFixed(1)}% • 共 ${stats.builds.length} 套流派</span>
              </div>
            </div>
            <button type="button" class="btn-gold-sm branch-enter-btn" data-enter-class="${clsMeta.id}">
              進入${clsMeta.id}排行 →
            </button>
          </div>
          <p class="branch-class-desc">${clsMeta.tagline}</p>
          <div class="branch-builds-list">${buildsListHtml}</div>
        </div>
      `;
    })
    .join("");

  const totalBuildsCount = ch.extendedClasses.reduce((sum, name) => sum + getClassStats(name).builds.length, 0);

  gallowsBranchPanel.innerHTML = `
    <div class="branch-panel-head">
      <div>
        <div class="step-badge" style="margin-bottom:6px;">✦ 已選擇流亡者：${ch.label}（${ch.sub}）</div>
        <h3>${ch.label}延伸職業與熱門流派分支</h3>
        <p>${ch.attrDesc} — 共延伸出 <strong>${ch.extendedClasses.length}</strong> 大職業、<strong>${totalBuildsCount}</strong> 套 1.0 熱門流派（點擊流派直接看技能天賦，或點擊進入完整職業排行表）</p>
      </div>
      <button type="button" class="btn-ghost-sm" id="closeBranchBtn">收合分支 ✕</button>
    </div>
    <div class="branch-classes-grid">
      ${branchCardsHtml}
    </div>
  `;

  gallowsBranchPanel.hidden = false;

  gallowsBranchPanel.querySelector("#closeBranchBtn").addEventListener("click", () => {
    activeGallowsId = null;
    gallowsBranchPanel.hidden = true;
    renderGallowsStage();
  });

  gallowsBranchPanel.querySelectorAll(".branch-enter-btn").forEach((btn) => {
    btn.addEventListener("click", () => enterClassZone(btn.dataset.enterClass));
  });

  gallowsBranchPanel.querySelectorAll(".branch-build-item").forEach((btn) => {
    btn.addEventListener("click", () => openBuildModal(btn.dataset.openBuild));
  });

  gallowsBranchPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// ==================== 步驟一：職業專區大廳渲染 ====================
function getClassStats(classId) {
  const builds = BUILDS_DATA.filter((b) => b.baseClass === classId);
  const totalPct = builds.reduce((sum, b) => sum + b.popularity, 0);
  const totalPlayers = builds.reduce((sum, b) => sum + b.players, 0);
  const ascendancies = [...new Set(builds.map((b) => b.ascendancy))];
  return { builds, totalPct, totalPlayers, ascendancies };
}

function renderClassHub() {
  // 依該職業總市佔率由高到低排序呈現
  const enriched = CLASSES_META.map((cls) => ({
    ...cls,
    stats: getClassStats(cls.id)
  })).sort((a, b) => b.stats.totalPct - a.stats.totalPct);

  classHubGrid.innerHTML = enriched
    .map((cls) => {
      const attrDots = cls.attributes
        .map((a) => `<span class="gem-dot dot-${a}" style="margin-right:0;"></span>`)
        .join("");

      const ascTags = cls.stats.ascendancies
        .map((asc) => `<span class="asc-mini-tag">${asc}</span>`)
        .join("");

      const bgArt = CLASS_ART_MAP[cls.id] || "";
      return `
        <article
          class="class-hub-card"
          data-class-id="${cls.id}"
          style="--class-accent:${cls.color}; --class-bg:url('${bgArt}');"
          tabindex="0"
          role="button"
          aria-label="進入 ${cls.id} 職業專區"
        >
          <div class="class-card-art-bg" aria-hidden="true"></div>
          <div class="class-card-head">
            <div class="class-identity">
              ${renderClassPortrait(cls.id, 54)}
              <div>
                <h3>${cls.id}</h3>
                <span class="class-en-sub">${cls.en}</span>
              </div>
            </div>
            <div class="class-share-box">
              <span class="class-share-pct">${cls.stats.totalPct.toFixed(1)}%</span>
              <span class="class-share-sub">${cls.stats.totalPlayers.toLocaleString()} 人</span>
            </div>
          </div>

          <div class="class-attr-row">
            <span class="attr-pill">${attrDots} ${cls.attrLabel}</span>
          </div>

          <p class="class-tagline">${cls.tagline}</p>

          <div class="class-asc-tags">
            ${ascTags}
          </div>

          <div class="class-card-foot">
            <span class="class-build-count">收錄 <strong>${cls.stats.builds.length}</strong> 套熱門流派</span>
            <span class="class-enter-cta">進入專區 →</span>
          </div>
        </article>
      `;
    })
    .join("");

  classHubGrid.querySelectorAll(".class-hub-card").forEach((card) => {
    const handleEnter = () => enterClassZone(card.dataset.classId);
    card.addEventListener("click", handleEnter);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleEnter();
      }
    });
  });
}

// ==================== 步驟二：進入職業專區並選擇流派 ====================
function enterClassZone(classId, presetAscendancy = "all") {
  state.stage = "builds";
  state.selectedClass = classId;
  state.selectedAscendancy = presetAscendancy;
  resetSubFilters();

  renderQuickClassSwitch();
  renderClassBanner();
  renderAscendancyPills();
  renderBuilds();
  syncStageVisibility();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/** 頂部職業快速切換膠囊 */
function renderQuickClassSwitch() {
  const buttons = [
    `<button type="button" class="quick-class-btn quick-all-btn ${state.selectedClass === "ALL" ? "active" : ""}" data-qclass="ALL">
      <span class="qall-badge">✦</span>
      <span>全部職業</span>
    </button>`,
    ...CLASSES_META.map(
      (c) => `
        <button
          type="button"
          class="quick-class-btn ${state.selectedClass === c.id ? "active" : ""}"
          data-qclass="${c.id}"
        >
          ${renderClassPortrait(c.id, 34)}
          <span>${c.id}</span>
        </button>
      `
    )
  ];

  zoneQuickSwitch.innerHTML = buttons.join("");
  zoneQuickSwitch.querySelectorAll(".quick-class-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      enterClassZone(btn.dataset.qclass);
    });
  });
}

/** 職業專區介紹橫幅 */
function renderClassBanner() {
  if (state.selectedClass === "ALL") {
    selectedClassBanner.style.setProperty("--class-accent", "#c89b54");
    selectedClassBanner.innerHTML = `
      <div class="class-banner-left">
        ${renderOfficialSkillIcon("sword", 62, "keystone")}
        <div>
          <div class="step-badge" style="margin-bottom:6px;">STEP 2 • 挑選流派</div>
          <h2>全職業綜合流派排行榜</h2>
          <p>一次瀏覽瓦爾克拉斯全 10 大職業的 ${BUILDS_DATA.length} 套主流終局流派，支援多維度篩選與並排比較。</p>
        </div>
      </div>
      <div class="class-banner-stats">
        <div class="banner-stat">
          <span>收錄流派</span>
          <strong>${BUILDS_DATA.length} 套</strong>
        </div>
        <div class="banner-stat">
          <span>統計樣本</span>
          <strong>142,860</strong>
        </div>
      </div>
    `;
    return;
  }

  const cls = CLASSES_META.find((c) => c.id === state.selectedClass);
  if (!cls) return;
  const stats = getClassStats(cls.id);

  selectedClassBanner.style.setProperty("--class-accent", cls.color);
  selectedClassBanner.innerHTML = `
    <div class="class-banner-left">
      ${renderClassPortrait(cls.id, 66)}
      <div>
        <div class="step-badge" style="margin-bottom:6px;">STEP 2 • ${cls.id}專區 — 挑選昇華與流派</div>
        <h2>${cls.id}專區（${cls.en}）</h2>
        <p>${cls.tagline} 主屬性：<strong>${cls.attrLabel}</strong>。</p>
      </div>
    </div>
    <div class="class-banner-stats">
      <div class="banner-stat">
        <span>職業總市佔</span>
        <strong>${stats.totalPct.toFixed(1)}%</strong>
      </div>
      <div class="banner-stat">
        <span>天梯人數</span>
        <strong>${stats.totalPlayers.toLocaleString()}</strong>
      </div>
      <div class="banner-stat">
        <span>熱門流派</span>
        <strong>${stats.builds.length} 套</strong>
      </div>
    </div>
  `;
}

/** 該職業底下的昇華快速篩選膠囊 */
function renderAscendancyPills() {
  const pool =
    state.selectedClass === "ALL"
      ? BUILDS_DATA
      : BUILDS_DATA.filter((b) => b.baseClass === state.selectedClass);

  const ascendancies = [...new Set(pool.map((b) => b.ascendancy))];

  if (ascendancies.length <= 1 && state.selectedClass !== "ALL") {
    ascendancyPillsWrap.innerHTML = `
      <span class="asc-pills-label">目前昇華：</span>
      <span class="asc-pill-btn active">${ascendancies[0] || "全部"}（${pool.length} 套流派）</span>
    `;
    return;
  }

  const pillsHtml = [
    `<span class="asc-pills-label">篩選昇華：</span>`,
    `<button type="button" class="asc-pill-btn ${state.selectedAscendancy === "all" ? "active" : ""}" data-asc="all">全部昇華（${pool.length}）</button>`,
    ...ascendancies.map((asc) => {
      const cnt = pool.filter((b) => b.ascendancy === asc).length;
      return `
        <button
          type="button"
          class="asc-pill-btn ${state.selectedAscendancy === asc ? "active" : ""}"
          data-asc="${asc}"
        >
          ${asc}（${cnt}）
        </button>
      `;
    })
  ];

  ascendancyPillsWrap.innerHTML = pillsHtml.join("");
  ascendancyPillsWrap.querySelectorAll(".asc-pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedAscendancy = btn.dataset.asc;
      renderAscendancyPills();
      renderBuilds();
    });
  });
}

// ==================== 流派卡片列表渲染 ====================
function getFilteredBuilds() {
  const kw = state.search.toLowerCase();
  const filtered = BUILDS_DATA.filter((b) => {
    if (state.selectedClass && state.selectedClass !== "ALL" && b.baseClass !== state.selectedClass) {
      return false;
    }
    if (state.selectedAscendancy !== "all" && b.ascendancy !== state.selectedAscendancy) {
      return false;
    }
    if (state.tier !== "all" && b.tier !== state.tier) return false;
    if (state.budget !== "all" && b.budget !== state.budget) return false;

    if (kw) {
      const searchable = [
        b.name,
        b.enName,
        b.baseClass,
        b.ascendancy,
        b.ascendancyEn,
        b.damageType,
        b.mainSkill.name,
        ...b.mainSkill.supports.map((s) => s.name),
        ...b.secondarySkills.map((s) => s.name),
        ...b.gear.map((g) => g.name),
        ...b.keystones.map((k) => k.name)
      ]
        .join(" ")
        .toLowerCase();
      if (!searchable.includes(kw)) return false;
    }
    return true;
  });

  filtered.sort((a, b) => {
    if (state.sortBy === "popularity") return b.popularity - a.popularity;
    if (state.sortBy === "clearSpeed") return b.ratings.clearSpeed - a.ratings.clearSpeed;
    if (state.sortBy === "bossing") return b.ratings.bossing - a.ratings.bossing;
    if (state.sortBy === "survivability") return b.ratings.survivability - a.ratings.survivability;
    return 0;
  });

  return filtered;
}

/** 依分數回傳視覺語意樣式 */
function getScoreTone(score) {
  if (score >= 90) return "high";
  if (score >= 82) return "mid";
  return "warn";
}

function renderBuilds() {
  const builds = getFilteredBuilds();
  const scopeLabel = state.selectedClass === "ALL" ? "全職業" : `${state.selectedClass}專區`;
  resultsCount.textContent = `${scopeLabel}：顯示 ${builds.length} 個流派（點擊表頭數值可快速排序）`;

  if (builds.length === 0) {
    buildsListContainer.innerHTML = `
      <div class="empty-state">
        <h3>此專區內找不到符合條件的流派</h3>
        <p style="margin-top:8px;">請放寬梯隊、預算或搜尋關鍵字，或切換至其他職業專區瀏覽。</p>
      </div>
    `;
    return;
  }

  const maxPop = Math.max(...BUILDS_DATA.map((x) => x.popularity));

  const sortArrow = (key) => (state.sortBy === key ? " ▼" : "");

  buildsListContainer.innerHTML = `
    <table class="builds-table" aria-label="POE2 熱門流派條列式統計表">
      <thead>
        <tr>
          <th class="col-rank">排名 / 梯隊</th>
          <th class="col-build">流派名稱 / 昇華</th>
          <th class="col-skill">主打技能</th>
          <th class="col-metric sortable ${state.sortBy === "popularity" ? "sorted" : ""}" data-sort="popularity">使用率${sortArrow("popularity")}</th>
          <th class="col-metric sortable ${state.sortBy === "clearSpeed" ? "sorted" : ""}" data-sort="clearSpeed">清怪效率${sortArrow("clearSpeed")}</th>
          <th class="col-metric sortable ${state.sortBy === "bossing" ? "sorted" : ""}" data-sort="bossing">打王爆發${sortArrow("bossing")}</th>
          <th class="col-metric sortable ${state.sortBy === "survivability" ? "sorted" : ""}" data-sort="survivability">存活機率${sortArrow("survivability")}</th>
          <th class="col-budget">造價</th>
          <th class="col-actions">操作</th>
        </tr>
      </thead>
      <tbody>
        ${builds
          .map((b, idx) => {
            const isSelected = state.compareIds.includes(b.id);
            const mainSkillShort = b.mainSkill.name.split("（")[0];
            const spiritSkill = b.secondarySkills.find((s) => s.color === "spirit") || b.secondarySkills[0];
            const popBarPct = Math.min(100, (b.popularity / maxPop) * 100);
            const displayRank = state.selectedClass === "ALL" ? `#${b.rank}` : `#${idx + 1}`;

            return `
              <tr class="${isSelected ? "selected-compare" : ""}" data-id="${b.id}">
                <td class="col-rank" data-label="排名">
                  <div class="rank-cell">
                    <span class="rank-num">${displayRank}</span>
                    <span class="tier-badge tier-${b.tier}">${b.tier}</span>
                  </div>
                </td>

                <td class="col-build" data-label="流派">
                  <div class="build-name-main">${b.name}</div>
                  <div class="build-sub-meta">
                    <span class="class-tag">${b.baseClass} • ${b.ascendancy}</span>
                    <span class="dmg-tag">${b.damageType}</span>
                  </div>
                </td>

                <td class="col-skill" data-label="主打技能">
                  <div class="skill-official-row">
                    ${renderOfficialSkillIcon(getBuildIconKey(b.id), 40, "notable")}
                    <div>
                      <div class="skill-cell-main">
                        <span>${mainSkillShort}</span>
                      </div>
                      <div class="skill-cell-sub">搭配：${spiritSkill ? spiritSkill.name.split("（")[0] : "-"}</div>
                    </div>
                  </div>
                </td>

                <td class="col-metric col-pop" data-label="使用率">
                  <div class="metric-mobile-label">使用率</div>
                  <div class="metric-val-row">
                    <span class="metric-num gold-text">${b.popularity.toFixed(1)}%</span>
                    <span class="metric-sub">${b.players.toLocaleString()}人</span>
                  </div>
                  <div class="metric-bar"><div class="metric-bar-fill fill-pop" style="width:${popBarPct}%"></div></div>
                </td>

                <td class="col-metric col-clear" data-label="清怪效率">
                  <div class="metric-mobile-label">清怪效率</div>
                  <div class="metric-val-row">
                    <span class="metric-num ${getScoreTone(b.ratings.clearSpeed)}">${b.ratings.clearSpeed}</span>
                    <span class="metric-sub">/ 100</span>
                  </div>
                  <div class="metric-bar"><div class="metric-bar-fill fill-clear" style="width:${b.ratings.clearSpeed}%"></div></div>
                </td>

                <td class="col-metric col-boss" data-label="打王爆發">
                  <div class="metric-mobile-label">打王爆發</div>
                  <div class="metric-val-row">
                    <span class="metric-num ${getScoreTone(b.ratings.bossing)}">${b.ratings.bossing}</span>
                    <span class="metric-sub">/ 100</span>
                  </div>
                  <div class="metric-bar"><div class="metric-bar-fill fill-boss" style="width:${b.ratings.bossing}%"></div></div>
                </td>

                <td class="col-metric col-surv" data-label="存活機率">
                  <div class="metric-mobile-label">存活機率</div>
                  <div class="metric-val-row">
                    <span class="metric-num ${getScoreTone(b.ratings.survivability)}">${b.ratings.survivability}%</span>
                    <span class="metric-sub">生存力</span>
                  </div>
                  <div class="metric-bar"><div class="metric-bar-fill fill-surv" style="width:${b.ratings.survivability}%"></div></div>
                </td>

                <td class="col-budget" data-label="造價">
                  <span class="budget-badge budget-${b.budget}">造價：${b.budget}</span>
                </td>

                <td class="col-actions" data-label="操作">
                  <div class="row-actions">
                    ${
                      BUILD_VIDEOS[b.id]
                        ? `<a
                            href="${BUILD_VIDEOS[b.id].url}"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="yt-row-btn"
                            title="觀看 YouTube 實戰展示：${BUILD_VIDEOS[b.id].title}"
                          >▶ 影片</a>`
                        : ""
                    }
                    <button
                      type="button"
                      class="compare-checkbox-btn ${isSelected ? "active" : ""}"
                      data-compare-id="${b.id}"
                    >
                      ${isSelected ? "✓ 已選" : "+ 比較"}
                    </button>
                    <span class="detail-link">詳情 →</span>
                  </div>
                </td>
              </tr>
            `;
          })
          .join("")}
      </tbody>
    </table>
  `;

  // 表頭點擊排序
  buildsListContainer.querySelectorAll("th.sortable").forEach((th) => {
    th.addEventListener("click", () => {
      state.sortBy = th.dataset.sort;
      sortSelect.value = state.sortBy;
      renderBuilds();
    });
  });

  // 每一列點擊開啟詳情，或點擊比較/影片按鈕
  buildsListContainer.querySelectorAll("tbody tr").forEach((tr) => {
    tr.addEventListener("click", (e) => {
      if (e.target.closest(".yt-row-btn")) {
        e.stopPropagation();
        return;
      }
      const compareBtn = e.target.closest(".compare-checkbox-btn");
      if (compareBtn) {
        e.stopPropagation();
        toggleCompare(compareBtn.dataset.compareId);
        return;
      }
      openBuildModal(tr.dataset.id);
    });
  });
}

// ==================== 流派深度解析 Modal ====================
function openBuildModal(buildId) {
  const b = BUILDS_DATA.find((item) => item.id === buildId);
  if (!b) return;
  const video = BUILD_VIDEOS[b.id];
  const skillGuide = buildSkillRecommendation(b);

  modalContent.innerHTML = `
    <div class="modal-hero">
      <div class="modal-hero-top">
        <span class="rank-num">#${b.rank}</span>
        <span class="tier-badge tier-${b.tier}">${b.tier} 梯隊</span>
        <span class="class-tag">${b.baseClass} — ${b.ascendancy} (${b.ascendancyEn})</span>
        <span class="tag-gold">天梯市佔 ${b.popularity.toFixed(1)}%（約 ${b.players.toLocaleString()} 人）</span>
      </div>
      <h2 id="modalBuildTitle">${b.name}</h2>
      <p>${b.summary}</p>
      ${
        video
          ? `
          <a href="${video.url}" target="_blank" rel="noopener noreferrer" class="yt-showcase-banner">
            <div class="yt-thumb-wrap">
              <img src="https://i.ytimg.com/vi/${video.id}/hqdefault.jpg" alt="${video.title}" loading="lazy" />
              <span class="yt-play-badge">▶</span>
            </div>
            <div class="yt-banner-info">
              <span class="yt-banner-tag">YOUTUBE 實戰展示影片</span>
              <strong class="yt-banner-title">${video.title}</strong>
              <span class="yt-banner-channel">頻道：${video.channel} • 點擊前往 YouTube 觀看 ↗</span>
            </div>
          </a>
        `
          : ""
      }
    </div>

    <div class="modal-tabs" role="tablist">
      <button class="modal-tab-btn active" data-mtab="skills">❖ 技能點法推薦與連線</button>
      <button class="modal-tab-btn" data-mtab="passives">❖ 天賦與昇華點法</button>
      <button class="modal-tab-btn" data-mtab="gear">❖ 裝備與詞綴搭配</button>
      <button class="modal-tab-btn" data-mtab="review">❖ 優缺點與防禦機制</button>
    </div>

    <!-- 分頁 1：技能點法推薦與寶石連線 -->
    <div class="modal-tab-panel active" id="mtab-skills">
      <!-- 分階段技能點法推薦 -->
      <div class="skill-block">
        <div class="skill-block-title">
          <h4>❖ 分階段技能點法推薦（拓荒 → 轉型 → 終局）</h4>
          <span class="tag-gold">開孔與練等路線</span>
        </div>
        <div class="stage-guide-grid">
          ${skillGuide.stages
            .map(
              (st, idx) => `
              <div class="stage-guide-card">
                <div class="stage-head">
                  <span class="stage-num">0${idx + 1}</span>
                  <div>
                    <strong>${st.phase}</strong>
                    <span class="stage-lv">${st.level}</span>
                  </div>
                </div>
                <div class="stage-row"><span class="stage-label">技能配置：</span>${st.skillSetup}</div>
                <div class="stage-row"><span class="stage-label">推薦輔助：</span><span class="gold-text">${st.links}</span></div>
                <div class="stage-row"><span class="stage-label">天賦重點：</span>${st.passiveFocus}</div>
              </div>
            `
            )
            .join("")}
        </div>
      </div>

      <!-- 實戰技能施放循環與升級優先級 -->
      <div class="skill-block">
        <div class="skill-block-title">
          <h4>❖ 實戰技能連招循環 & 升級順序</h4>
        </div>
        <div class="rotation-steps">
          ${skillGuide.rotation
            .map(
              (step, idx) => `
              <div class="rotation-step">
                <span class="rot-badge">步驟 ${idx + 1}</span>
                <p>${step}</p>
              </div>
            `
            )
            .join("")}
        </div>
        <div class="priority-notes">
          <div><strong class="gold-text">寶石升級優先級：</strong>${skillGuide.gemPriority}</div>
          <div><strong class="gold-text">精魂保留建議：</strong>${skillGuide.spiritTip}</div>
        </div>
      </div>

      <!-- 核心主技能與工匠石開孔順序 -->
      <div class="skill-block">
        <div class="skill-block-title">
          <div class="skill-title-with-icon">
            ${renderOfficialSkillIcon(getBuildIconKey(b.id), 48, "keystone")}
            <h4>核心主技能：${zhOnly(b.mainSkill.name)}</h4>
          </div>
          <span class="tag-gold">工匠石開孔建議順序 & 採納率</span>
        </div>
        <div class="support-list">
          ${b.mainSkill.supports
            .map((s, idx) => {
              const ord = skillGuide.socketOrder[idx];
              return `
                <div class="support-item">
                  <div class="socket-order-tag">第 ${idx + 1} 孔 • ${ord ? ord.orb : ""}</div>
                  <div class="support-top">
                    <span class="support-name-wrap">
                      ${renderOfficialSkillIcon(guessIconKeyByText(s.name), 32, "small")}
                      <span>${zhOnly(s.name)}</span>
                    </span>
                    <strong class="gold-text">${s.adopt}%</strong>
                  </div>
                  <div class="rating-bar"><div class="rating-fill" style="width:${s.adopt}%"></div></div>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>

      <div class="skill-block">
        <div class="skill-block-title">
          <h4>精魂光環、觸發與副技能配置</h4>
        </div>
        <div class="support-list">
          ${b.secondarySkills
            .map(
              (sk) => `
              <div class="support-item">
                <div class="support-top">
                  <strong class="support-name-wrap">
                    ${renderOfficialSkillIcon(guessIconKeyByText(sk.name + " " + sk.role), 34, "notable")}
                    <span>${zhOnly(sk.name)}</span>
                  </strong>
                </div>
                <div style="font-size:0.8rem; color:var(--text-secondary); margin-top:4px;">${sk.role}</div>
              </div>
            `
            )
            .join("")}
        </div>
      </div>
    </div>

    <!-- 分頁 2：天賦與昇華 -->
    <div class="modal-tab-panel" id="mtab-passives">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
        <h4 style="color:var(--gold-light);">❖ 遊戲內建議天賦樹配點圖（官方 4,893 節點全中文顯示）</h4>
        <button type="button" class="btn-outline-gold btn-open-in-planner" id="openInPlannerBtn">✦ 在天賦模擬器中自訂與分享 →</button>
      </div>
      <div id="passiveTreeMount" class="passive-tree-mount"></div>

      <h4 style="margin-top:20px; margin-bottom:10px; color:var(--gold-light);">昇華試煉推薦點法順序（1 → 4）</h4>
      <div class="asc-order">
        ${b.ascendancyOrder
          .map(
            (a) => `
            <div class="asc-step">
              <div class="asc-step-num">第 ${a.step} 昇華</div>
              <strong>${zhOnly(a.name)}</strong>
              <span>${a.desc}</span>
            </div>
          `
          )
          .join("")}
      </div>

      <h4 style="margin-bottom:10px; color:var(--gold-light);">核心天賦大點採用率</h4>
      <div class="stat-card-list">
        ${b.keystones
          .map(
            (k) => `
            <div class="stat-item-card">
              <div class="stat-item-top">
                <span class="support-name-wrap">
                  ${renderOfficialSkillIcon(guessIconKeyByText(k.name), 38, "keystone")}
                  <span class="stat-item-name name-keystone">${zhOnly(k.name)}</span>
                </span>
                <strong class="gold-text">採用率 ${k.adopt}%</strong>
              </div>
              <p class="stat-item-desc">${k.note}</p>
              <div class="bar-track"><div class="bar-fill" style="width:${k.adopt}%; background:linear-gradient(90deg, #8a6a35, #e8c47d);"></div></div>
            </div>
          `
          )
          .join("")}
      </div>
    </div>

    <!-- 分頁 3：裝備與詞綴 -->
    <div class="modal-tab-panel" id="mtab-gear">
      <div class="gear-grid">
        ${b.gear
          .map(
            (g) => `
            <div class="gear-slot-card">
              <div class="gear-slot-head">
                <span class="slot-label">${g.slot}</span>
                <span class="gear-adopt">採納率 ${g.adopt}%</span>
              </div>
              <div class="gear-item-name rarity-${g.rarity}">${g.name}</div>
              <ul class="affix-list">
                ${g.affixes.map((af) => `<li>${af}</li>`).join("")}
              </ul>
            </div>
          `
          )
          .join("")}
      </div>
    </div>

    <!-- 分頁 4：優缺點與防禦 -->
    <div class="modal-tab-panel" id="mtab-review">
      <div class="skill-block" style="margin-bottom:16px;">
        <div style="display:flex; flex-wrap:wrap; gap:18px; font-size:0.9rem;">
          <div><span style="color:var(--text-muted);">主要傷害類型：</span><strong>${b.damageType}</strong></div>
          <div><span style="color:var(--text-muted);">核心防禦機制：</span><strong>${b.defenseLayer}</strong></div>
          <div><span style="color:var(--text-muted);">預算造價定位：</span><strong class="gold-text">${b.budget}</strong></div>
        </div>
      </div>

      <div class="pros-cons-grid">
        <div class="pros-box">
          <h4>✅ 流派優勢</h4>
          <ul>${b.pros.map((p) => `<li>${p}</li>`).join("")}</ul>
        </div>
        <div class="cons-box">
          <h4>⚠️ 注意事項與短板</h4>
          <ul>${b.cons.map((c) => `<li>${c}</li>`).join("")}</ul>
        </div>
      </div>
    </div>
  `;

  let treeMounted = false;
  const ensureTreeMounted = async () => {
    if (treeMounted) return;
    treeMounted = true;
    const mountEl = modalContent.querySelector("#passiveTreeMount");
    if (mountEl) {
      if (activeTreeCleanup) {
        activeTreeCleanup();
        activeTreeCleanup = null;
      }
      activeTreeCleanup = await mountPassiveTreeViewer(mountEl, b);
    }
  };

  const openInPlannerBtn = modalContent.querySelector("#openInPlannerBtn");
  if (openInPlannerBtn) {
    openInPlannerBtn.addEventListener("click", async () => {
      closeBuildModal();
      switchView("planner");
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (plannerController) {
        await plannerController.loadBuildTemplate(b.id);
      }
    });
  }

  const mTabs = modalContent.querySelectorAll(".modal-tab-btn");
  const mPanels = modalContent.querySelectorAll(".modal-tab-panel");
  mTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.mtab;
      mTabs.forEach((bEl) => bEl.classList.toggle("active", bEl === btn));
      mPanels.forEach((pEl) => pEl.classList.toggle("active", pEl.id === `mtab-${target}`));
      if (target === "passives") {
        ensureTreeMounted();
      }
    });
  });

  buildModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal(overlay) {
  if (overlay === buildModal && activeTreeCleanup) {
    activeTreeCleanup();
    activeTreeCleanup = null;
  }
  overlay.hidden = true;
  document.body.style.overflow = "";
}

// ==================== 流派並排比較功能 ====================
function toggleCompare(buildId) {
  const idx = state.compareIds.indexOf(buildId);
  if (idx > -1) {
    state.compareIds.splice(idx, 1);
  } else {
    if (state.compareIds.length >= 2) {
      state.compareIds.shift();
    }
    state.compareIds.push(buildId);
  }
  updateCompareBar();
  if (state.stage === "builds") renderBuilds();
}

function updateCompareBar() {
  const count = state.compareIds.length;
  compareCountText.textContent = `流派比較：已選 ${count} / 2`;
  openCompareBtn.disabled = count < 2;
  clearCompareBtn.hidden = count === 0;
}

function openCompareModal() {
  if (state.compareIds.length < 2) return;
  const [a, b] = state.compareIds.map((id) => BUILDS_DATA.find((x) => x.id === id));
  if (!a || !b) return;

  compareModalContent.innerHTML = `
    <div class="modal-hero">
      <h2 id="compareModalTitle">⚔️ 流派並排對比分析</h2>
      <p>快速比較兩個流派在天梯人氣、四維能力、核心技能與關鍵裝備上的差異。</p>
    </div>
    <div class="compare-table-wrap">
    <table class="compare-table">
      <thead>
        <tr>
          <th>比較維度</th>
          <th>${a.name} <span class="tier-badge tier-${a.tier}" style="margin-left:6px;">${a.tier}</span></th>
          <th>${b.name} <span class="tier-badge tier-${b.tier}" style="margin-left:6px;">${b.tier}</span></th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th>職業 / 昇華</th>
          <td>${a.baseClass} — ${a.ascendancy}</td>
          <td>${b.baseClass} — ${b.ascendancy}</td>
        </tr>
        <tr>
          <th>天梯使用率</th>
          <td><strong class="gold-text">${a.popularity.toFixed(1)}%</strong>（${a.players.toLocaleString()} 人）</td>
          <td><strong class="gold-text">${b.popularity.toFixed(1)}%</strong>（${b.players.toLocaleString()} 人）</td>
        </tr>
        <tr>
          <th>裝備造價預算</th>
          <td>${a.budget}</td>
          <td>${b.budget}</td>
        </tr>
        <tr>
          <th>清圖 / 打王 / 坦度</th>
          <td>清圖 <strong>${a.ratings.clearSpeed}</strong> • 打王 <strong>${a.ratings.bossing}</strong> • 坦度 <strong>${a.ratings.survivability}</strong></td>
          <td>清圖 <strong>${b.ratings.clearSpeed}</strong> • 打王 <strong>${b.ratings.bossing}</strong> • 坦度 <strong>${b.ratings.survivability}</strong></td>
        </tr>
        <tr>
          <th>傷害與防禦體系</th>
          <td>${a.damageType}<br/><span style="color:var(--text-secondary);">${a.defenseLayer}</span></td>
          <td>${b.damageType}<br/><span style="color:var(--text-secondary);">${b.defenseLayer}</span></td>
        </tr>
        <tr>
          <th>核心主動技能</th>
          <td><strong>${a.mainSkill.name}</strong><br/><span style="color:var(--text-secondary);">${a.mainSkill.supports.map((s) => s.name.split("（")[0]).join("、")}</span></td>
          <td><strong>${b.mainSkill.name}</strong><br/><span style="color:var(--text-secondary);">${b.mainSkill.supports.map((s) => s.name.split("（")[0]).join("、")}</span></td>
        </tr>
        <tr>
          <th>代表性核心裝備</th>
          <td>${a.gear.slice(0, 3).map((g) => `<div>• ${g.slot}：${g.name}</div>`).join("")}</td>
          <td>${b.gear.slice(0, 3).map((g) => `<div>• ${g.slot}：${g.name}</div>`).join("")}</td>
        </tr>
      </tbody>
    </table>
    </div>
  `;

  compareModal.hidden = false;
  document.body.style.overflow = "hidden";
}

// ==================== 視圖二：昇華、武器與精魂圖表 ====================
function renderAnalytics() {
  const ascContainer = document.getElementById("ascendancyChart");
  const maxAsc = Math.max(...ASCENDANCY_STATS.map((x) => x.pct));
  ascContainer.innerHTML = ASCENDANCY_STATS.map((item) => {
    const widthPct = (item.pct / maxAsc) * 100;
    return `
      <div class="bar-row clickable" data-base-class="${item.baseClass}" data-asc="${item.name}" title="點擊進入 ${item.baseClass} 專區查看 ${item.name} 流派">
        <div class="bar-label">
          <strong>${item.name}</strong>
          <span>${item.baseClass} • ${item.en}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${widthPct}%; background:${item.color};"></div>
        </div>
        <div class="bar-val">${item.pct.toFixed(1)}%</div>
      </div>
    `;
  }).join("");

  // 點擊昇華條直接進入對應的職業專區並選中該昇華
  ascContainer.querySelectorAll(".bar-row.clickable").forEach((row) => {
    row.addEventListener("click", () => {
      switchView("rankings");
      enterClassZone(row.dataset.baseClass, row.dataset.asc);
    });
  });

  // 武器配置 SVG 環形圖
  const weaponContainer = document.getElementById("weaponDonutContainer");
  const radius = 72;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  const circles = WEAPON_STATS.map((w) => {
    const segLen = (w.pct / 100) * circumference;
    const svg = `
      <circle
        cx="95" cy="95" r="${radius}"
        fill="transparent"
        stroke="${w.color}"
        stroke-width="24"
        stroke-dasharray="${segLen} ${circumference - segLen}"
        stroke-dashoffset="${-offset}"
      />
    `;
    offset += segLen;
    return svg;
  }).join("");

  const legend = WEAPON_STATS.map(
    (w) => `
      <div class="legend-item">
        <div class="legend-left">
          <span class="legend-dot" style="background:${w.color};"></span>
          <span>${w.name}</span>
        </div>
        <strong class="gold-text">${w.pct.toFixed(1)}%</strong>
      </div>
    `
  ).join("");

  weaponContainer.innerHTML = `
    <svg class="donut-svg" viewBox="0 0 190 190" aria-label="武器市佔環形圖">
      <g transform="rotate(-90 95 95)">${circles}</g>
      <text x="95" y="90" text-anchor="middle" fill="#ece9e1" font-size="14" font-weight="700">1.0 武器</text>
      <text x="95" y="109" text-anchor="middle" fill="#a8a49c" font-size="11">配置佔比</text>
    </svg>
    <div class="donut-legend">${legend}</div>
  `;

  // 精魂技能排行
  const spiritContainer = document.getElementById("spiritChart");
  const maxSpirit = Math.max(...SPIRIT_STATS.map((x) => x.pct));
  spiritContainer.innerHTML = SPIRIT_STATS.map((item) => {
    const widthPct = (item.pct / maxSpirit) * 100;
    return `
      <div class="bar-row">
        <div class="bar-label">
          <strong>${item.name.split("（")[0]}</strong>
          <span>${item.tag}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${widthPct}%; background:linear-gradient(90deg, #7c4dff, #d4a6ff);"></div>
        </div>
        <div class="bar-val">${item.pct.toFixed(1)}%</div>
      </div>
    `;
  }).join("");
}

// ==================== 視圖三：熱門傳奇與天賦大點 ====================
function renderUniquesAndKeystones() {
  const uniquesEl = document.getElementById("uniquesList");
  uniquesEl.innerHTML = POPULAR_UNIQUES.map(
    (u) => `
      <div class="stat-item-card">
        <div class="stat-item-top">
          <span class="support-name-wrap">
            ${renderOfficialSkillIcon(guessIconKeyByText(u.name + " " + u.slot), 36, "jewel")}
            <span class="stat-item-name name-unique">${u.name}</span>
          </span>
          <span class="stat-item-slot">${u.slot}</span>
        </div>
        <p class="stat-item-desc">${u.desc}</p>
        <div class="stat-item-bar-row">
          <span>天梯裝備採納率</span>
          <div class="bar-track">
            <div class="bar-fill" style="width:${u.adopt * 3}%; background:linear-gradient(90deg, #a64d16, #f0954d);"></div>
          </div>
          <strong class="gold-text">${u.adopt.toFixed(1)}%</strong>
        </div>
      </div>
    `
  ).join("");

  const keystonesEl = document.getElementById("keystonesList");
  keystonesEl.innerHTML = POPULAR_KEYSTONES.map(
    (k) => `
      <div class="stat-item-card">
        <div class="stat-item-top">
          <span class="support-name-wrap">
            ${renderOfficialSkillIcon(guessIconKeyByText(k.name), 38, "keystone")}
            <span class="stat-item-name name-keystone">${k.name}</span>
          </span>
          <span class="stat-item-slot">${k.slot}</span>
        </div>
        <p class="stat-item-desc">${k.desc}</p>
        <div class="stat-item-bar-row">
          <span>天梯天賦採用率</span>
          <div class="bar-track">
            <div class="bar-fill" style="width:${k.adopt * 3}%; background:linear-gradient(90deg, #8a6a35, #e8c47d);"></div>
          </div>
          <strong class="gold-text">${k.adopt.toFixed(1)}%</strong>
        </div>
      </div>
    `
  ).join("");
}

// ==================== 視圖四：遊戲問答顧問 ====================
function escapeHtml(str = "") {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** 安全地將 **粗體** 轉為 <strong> */
function formatInlineBold(str = "") {
  return escapeHtml(str).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

function updateQaModeUI() {
  const hasKey = Boolean(getSavedApiKey());
  qaModeBadge.textContent = hasKey ? "✦ Gemini AI 連線模式" : "內建即時專家模式";
  qaModeBadge.classList.toggle("qa-mode-ai", hasKey);
}

function appendQaWelcome() {
  qaMessages.innerHTML = `
    <div class="qa-msg qa-msg-bot">
      <div class="qa-msg-meta">❖ 瓦爾克拉斯遊戲顧問 • 隨時待命</div>
      <div class="qa-msg-body">
        <p>流亡者您好！我是 POE2 v1.0 專屬遊戲顧問。您可以直接詢問我：</p>
        <ul>
          <li><strong>任何職業與流派配裝</strong>（例：「決鬥者蓄力斬怎麼連寶石？」「女巫哪套最便宜？」）</li>
          <li><strong>遊戲核心機制與拓荒疑問</strong>（例：「精魂怎麼撐？」「T15 一直死怎麼辦？」「工匠石開孔順序」）</li>
          <li><strong>傳奇裝備與天賦基石效果</strong>（例：「巨人之血」「異靈之體」「獵首」「智巧」）</li>
        </ul>
      </div>
    </div>
  `;
}

async function handleQaSubmit(questionText) {
  const q = (questionText || "").trim();
  if (!q) return;

  // 顯示使用者問題氣泡
  const userEl = document.createElement("div");
  userEl.className = "qa-msg qa-msg-user";
  userEl.innerHTML = `
    <div class="qa-msg-meta">流亡者提問</div>
    <div class="qa-msg-body">${escapeHtml(q)}</div>
  `;
  qaMessages.appendChild(userEl);

  // 顯示思考中提示
  const loadingEl = document.createElement("div");
  loadingEl.className = "qa-msg qa-msg-bot";
  loadingEl.innerHTML = `<div class="qa-msg-body qa-typing">❖ 正在檢索瓦爾克拉斯典籍...</div>`;
  qaMessages.appendChild(loadingEl);
  qaMessages.scrollTop = qaMessages.scrollHeight;

  qaSubmitBtn.disabled = true;
  try {
    const reply = await askGameAdvisor(q);
    loadingEl.remove();

    const relatedButtons = (reply.relatedIds || [])
      .map((id) => BUILDS_DATA.find((b) => b.id === id))
      .filter(Boolean)
      .map(
        (b) => `
          <button type="button" class="qa-build-jump" data-jump-build="${b.id}">
            ${renderOfficialSkillIcon(getBuildIconKey(b.id), 24, "small")}
            <span>${b.ascendancy}・${b.name}</span>
            <span class="qa-jump-arrow">查看詳情 →</span>
          </button>
        `
      )
      .join("");

    const botEl = document.createElement("div");
    botEl.className = "qa-msg qa-msg-bot";
    botEl.innerHTML = `
      <div class="qa-msg-meta">❖ ${escapeHtml(reply.source)}</div>
      <div class="qa-msg-body">
        ${reply.title ? `<h4 class="qa-reply-title">${escapeHtml(reply.title)}</h4>` : ""}
        <div class="qa-reply-lines">
          ${reply.lines.map((line) => `<p>${formatInlineBold(line)}</p>`).join("")}
        </div>
        ${relatedButtons ? `<div class="qa-related-builds">${relatedButtons}</div>` : ""}
      </div>
    `;

    botEl.querySelectorAll(".qa-build-jump").forEach((btn) => {
      btn.addEventListener("click", () => {
        openBuildModal(btn.dataset.jumpBuild);
      });
    });

    qaMessages.appendChild(botEl);
    qaMessages.scrollTop = qaMessages.scrollHeight;
  } finally {
    qaSubmitBtn.disabled = false;
  }
}

function initQaPanel() {
  // 渲染快捷提問按鈕
  qaQuickList.innerHTML = QUICK_QUESTIONS.map(
    (q) => `<button type="button" class="qa-quick-btn" data-q="${escapeHtml(q)}">✦ ${escapeHtml(q)}</button>`
  ).join("");

  qaQuickList.querySelectorAll(".qa-quick-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      handleQaSubmit(btn.dataset.q);
    });
  });

  qaForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = qaInput.value.trim();
    if (!val) return;
    qaInput.value = "";
    handleQaSubmit(val);
  });

  qaClearBtn.addEventListener("click", appendQaWelcome);

  qaToggleKeyBtn.addEventListener("click", () => {
    qaKeyPanel.hidden = !qaKeyPanel.hidden;
    if (!qaKeyPanel.hidden) {
      qaApiKeyInput.value = getSavedApiKey();
      qaApiKeyInput.focus();
    }
  });

  qaSaveKeyBtn.addEventListener("click", () => {
    saveApiKey(qaApiKeyInput.value);
    updateQaModeUI();
    qaKeyPanel.hidden = true;
  });

  qaClearKeyBtn.addEventListener("click", () => {
    qaApiKeyInput.value = "";
    saveApiKey("");
    updateQaModeUI();
  });

  floatingQaBtn.addEventListener("click", () => {
    switchView("qa");
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => qaInput.focus(), 180);
  });

  updateQaModeUI();
  appendQaWelcome();
}

// ==================== 官方最新消息條與版本差異 Release Notes ====================
let currentNewsIdx = 0;

function renderNewsStripItem() {
  if (!OFFICIAL_NEWS.length || !newsHeadlineBtn) return;
  const item = OFFICIAL_NEWS[currentNewsIdx];
  newsActiveTag.textContent = item.tag;
  newsActiveDate.textContent = item.date;
  newsHeadlineBtn.textContent = item.title;
  newsPageNum.textContent = `${currentNewsIdx + 1}/${OFFICIAL_NEWS.length}`;
}

function initOfficialNewsStrip() {
  if (!newsHeadlineBtn) return;
  renderNewsStripItem();

  newsPrevBtn.addEventListener("click", () => {
    currentNewsIdx = (currentNewsIdx - 1 + OFFICIAL_NEWS.length) % OFFICIAL_NEWS.length;
    renderNewsStripItem();
  });

  newsNextBtn.addEventListener("click", () => {
    currentNewsIdx = (currentNewsIdx + 1) % OFFICIAL_NEWS.length;
    renderNewsStripItem();
  });

  newsHeadlineBtn.addEventListener("click", () => openReleaseNotesModal("news"));
  openNewsBtn.addEventListener("click", () => openReleaseNotesModal("news"));
  openReleaseBtn.addEventListener("click", () => openReleaseNotesModal("diff"));
}

function openReleaseNotesModal(initialTab = "news") {
  if (!releaseNotesModal || !releaseNotesModalContent) return;

  releaseNotesModalContent.innerHTML = `
    <div class="modal-hero">
      <div class="modal-hero-top">
        <span class="step-badge" style="margin-bottom:0;">OFFICIAL ANNOUNCEMENTS • v1.0.0</span>
        <span class="tag-gold">2026/12/11 正式版上線</span>
      </div>
      <h2 id="releaseModalTitle">官方最新消息與版本差異 Release Notes</h2>
      <p>同步彙整 Grinding Gear Games 官方論壇 v1.0.0《瓦爾克拉斯征服者》最新公告與 0.4/0.5 → 1.0 重大版本差異對照。</p>
    </div>

    <div class="modal-tabs" role="tablist">
      <button type="button" class="modal-tab-btn ${initialTab === "news" ? "active" : ""}" data-rtab="news">❖ 官方最新消息（${OFFICIAL_NEWS.length}）</button>
      <button type="button" class="modal-tab-btn ${initialTab === "diff" ? "active" : ""}" data-rtab="diff">❖ 版本差異 Release Notes（v1.0 vs 0.5）</button>
    </div>

    <!-- 分頁 1：官方最新消息 -->
    <div class="modal-tab-panel ${initialTab === "news" ? "active" : ""}" id="rtab-news">
      <div class="official-news-list">
        ${OFFICIAL_NEWS.map(
          (n) => `
            <article class="official-news-card">
              <div class="official-news-meta">
                <span class="news-pill-tag">${n.tag}</span>
                <span class="news-date">${n.date}</span>
              </div>
              <h4>${n.title}</h4>
              <p>${n.summary}</p>
              <a href="${n.url}" target="_blank" rel="noopener noreferrer" class="btn-outline-gold news-ext-link">
                ${n.urlLabel}
              </a>
            </article>
          `
        ).join("")}
      </div>
    </div>

    <!-- 分頁 2：版本差異 Release Notes -->
    <div class="modal-tab-panel ${initialTab === "diff" ? "active" : ""}" id="rtab-diff">
      <div class="release-diff-list">
        ${RELEASE_NOTES_DIFF.map(
          (d) => `
            <article class="release-diff-card">
              <div class="diff-card-head">
                <h4>${d.category}</h4>
                <span class="tag-gold">${d.badge}</span>
              </div>
              <div class="diff-compare-grid">
                <div class="diff-col diff-before">
                  <span class="diff-col-label">先前版本（0.4 / 0.5 EA）</span>
                  <p>${d.before}</p>
                </div>
                <div class="diff-col diff-after">
                  <span class="diff-col-label">最新版本（v1.0.0 正式版）</span>
                  <p>${d.after}</p>
                </div>
              </div>
            </article>
          `
        ).join("")}
      </div>
      <div class="release-official-foot">
        <a href="https://www.pathofexile.com/forum/view-thread/4023062" target="_blank" rel="noopener noreferrer" class="btn-outline-gold">
          ✦ 前往官方論壇檢視完整 Content Update 1.0.0 Patch Notes ↗
        </a>
      </div>
    </div>
  `;

  const rTabs = releaseNotesModalContent.querySelectorAll(".modal-tab-btn");
  const rPanels = releaseNotesModalContent.querySelectorAll(".modal-tab-panel");
  rTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.rtab;
      rTabs.forEach((b) => b.classList.toggle("active", b === btn));
      rPanels.forEach((p) => p.classList.toggle("active", p.id === `rtab-${target}`));
    });
  });

  releaseNotesModal.hidden = false;
  document.body.style.overflow = "hidden";
}

// ==================== 新手拓荒精選：流派 × 優先武器與前期必點技能 ====================
function renderStarterWeaponGuide() {
  if (!starterWeaponGrid || !starterQuickGuide) return;

  starterWeaponGrid.innerHTML = STARTER_WEAPON_PICKS.map((item) => {
    const clsMeta = CLASSES_META.find((c) => c.name === item.baseClass);
    const clsColor = clsMeta ? clsMeta.color : "#e8be74";
    const portraitHtml = renderClassPortrait(item.baseClass, 54);
    const stepsHtml = item.earlySteps
      .map(
        (step, idx) => `
          <li>
            <span class="sw-step-num">${idx + 1}</span>
            <span>${step}</span>
          </li>
        `
      )
      .join("");
    const supportsHtml = item.coreSupports
      .map(
        (sup) =>
          `<span class="sw-gem-pill sw-gem-${sup.color}">${sup.name}</span>`
      )
      .join("");

    return `
      <article class="starter-weapon-card tone-${item.badgeTone}" data-build-id="${item.buildId}">
        <div class="sw-card-top">
          <span class="sw-badge">${item.badge}</span>
        </div>

        <div class="sw-card-head">
          <div class="sw-portrait-wrap" style="--cls-accent:${clsColor};">
            ${portraitHtml}
          </div>
          <div class="sw-head-meta">
            <div class="sw-class-line">${item.baseClass} → <strong>${item.ascendancy}</strong></div>
            <h3 class="sw-build-title">${item.buildTitle}</h3>
          </div>
        </div>

        <div class="sw-weapon-box">
          <div class="sw-weapon-label">⚔ 優先武器</div>
          <div class="sw-weapon-name">${item.weaponType}</div>
          <div class="sw-weapon-focus">${item.weaponFocus}</div>
        </div>

        <div class="sw-block">
          <div class="sw-block-title">❖ 前期先點技能（Lv. 1 – 40）</div>
          <ol class="sw-step-list">${stepsHtml}</ol>
        </div>

        <div class="sw-block">
          <div class="sw-block-title">❖ 核心輔助寶石先連</div>
          <div class="sw-gem-row">${supportsHtml}</div>
        </div>

        <p class="sw-reason">${item.reason}</p>

        <div class="sw-card-foot">
          <button type="button" class="btn-outline-gold sw-detail-btn" data-open-build="${item.buildId}">
            查看完整三階段點法與天賦樹 →
          </button>
        </div>
      </article>
    `;
  }).join("");

  // 卡片內「查看完整三階段點法」點擊事件
  starterWeaponGrid.querySelectorAll("[data-open-build]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openBuildModal(btn.dataset.openBuild);
    });
  });

  // 渲染底部「快速挑選指南」
  starterQuickGuide.innerHTML = `
    <div class="sqg-head">
      <span class="sqg-title">✦ 一分鐘快速挑選指南</span>
      <span class="sqg-sub">點選流派標籤直接檢視完整裝備與技能點法</span>
    </div>
    <div class="sqg-list">
      ${STARTER_QUICK_GUIDE.map(
        (row) => `
          <div class="sqg-row">
            <span class="sqg-label">${row.label}</span>
            <div class="sqg-picks">
              ${row.picks
                .map(
                  (p) =>
                    `<button type="button" class="sqg-pick-btn" data-open-build="${p.buildId}">${p.text} ↗</button>`
                )
                .join("")}
            </div>
          </div>
        `
      ).join("")}
    </div>
  `;

  starterQuickGuide.querySelectorAll("[data-open-build]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openBuildModal(btn.dataset.openBuild);
    });
  });
}

// ==================== 天賦模擬器初始化與網址 Hash 還原 ====================
function initTreePlanner() {
  const root = document.getElementById("treePlannerRoot");
  if (!root) return;
  plannerController = createPassiveTreePlanner(root);

  window.addEventListener("hashchange", () => {
    const code = getPlannerCodeFromUrl();
    if (code && plannerController) {
      switchView("planner");
      plannerController.importCode(code).catch(() => {});
    }
  });
}

function checkInitialPlannerHash() {
  const code = getPlannerCodeFromUrl();
  if (code && plannerController) {
    switchView("planner");
    plannerController.importCode(code).catch(() => {});
  }
}

// ==================== 回到頂部浮動按鈕 ====================
function initBackToTopButton() {
  const btn = document.getElementById("backToTopBtn");
  if (!btn) return;
  const toggleVisibility = () => {
    btn.hidden = window.scrollY < 420;
  };
  window.addEventListener("scroll", toggleVisibility, { passive: true });
  toggleVisibility();
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// 啟動應用程式
init();
