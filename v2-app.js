/**
 * POE 2 流派百科 V2 — 現代極簡雜誌風主程式
 * 完整共用 data.js / skill-guide.js / qa-engine.js / tree-viewer.js / tree-planner.js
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
import { CLASS_ART_MAP, getBuildIconKey, renderOfficialSkillIcon } from "./official-icons.js";
import { buildSkillRecommendation } from "./skill-guide.js";
import { QUICK_QUESTIONS, askGameAdvisor, getSavedApiKey, saveApiKey } from "./qa-engine.js";
import { mountPassiveTreeViewer, loadTreeData, drawGameTreeBackdrop, traceTreeEdge } from "./tree-viewer.js?v=20261219b";
import { createPassiveTreePlanner, getPlannerCodeFromUrl } from "./tree-planner.js?v=20261219b";

const GALLOWS_SPOTS = [
  { label: "女術者", left: 20.6, width: 9.4, cls: "女術者" },
  { label: "戰士", left: 30.8, width: 10.2, cls: "戰士" },
  { label: "遊俠", left: 41.4, width: 8.8, cls: "遊俠" },
  { label: "女巫", left: 51.4, width: 8.8, cls: "女巫" },
  { label: "傭兵", left: 61.0, width: 9.4, cls: "傭兵" },
  { label: "僧侶", left: 70.8, width: 9.4, cls: "僧侶" }
];

const state = {
  view: "home",
  classFilter: "ALL",
  search: "",
  tier: "all",
  budget: "all",
  sortBy: "popularity",
  compareIds: []
};

let plannerCtrl = null;
let activeTreeCleanup = null;
let updateBackdropClass = null;

function zhOnly(text = "") {
  return text.replace(/（[A-Za-z0-9\s':+\-/.&]+）/g, "").replace(/\([A-Za-z0-9\s':+\-/.&]+\)/g, "").trim();
}

function tierClass(tier = "") {
  if (tier === "S+") return "v2-tier-Splus";
  if (tier === "S") return "v2-tier-S";
  if (tier === "A+") return "v2-tier-Aplus";
  return "v2-tier-A";
}

function scoreColor(v) {
  if (v >= 92) return "#34d399";
  if (v >= 82) return "#fbbf24";
  return "#38bdf8";
}

function escapeHtml(str = "") {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function formatBold(str = "") {
  return escapeHtml(str).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

// ==================== 視圖切換 ====================
function switchView(viewName) {
  state.view = viewName;
  document.querySelectorAll(".v2-nav-btn, .v2-mob-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });
  document.querySelectorAll(".v2-view").forEach((sec) => {
    sec.classList.toggle("active", sec.id === `v2-view-${viewName}`);
  });

  if (viewName === "planner" && plannerCtrl) {
    plannerCtrl.ensureReady().then(() => plannerCtrl.resize());
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==================== 首頁渲染 ====================
function renderHome() {
  // 1. 右側官方快訊
  const newsEl = document.getElementById("v2HomeNewsList");
  newsEl.innerHTML = OFFICIAL_NEWS.map(
    (n) => `
      <div class="v2-news-mini-item" data-open-news="news">
        <div class="v2-news-mini-meta">
          <span class="v2-news-mini-tag">${n.tag}</span>
          <span>${n.date}</span>
        </div>
        <div class="v2-news-mini-title">${n.title}</div>
      </div>
    `
  ).join("");
  newsEl.querySelectorAll("[data-open-news]").forEach((el) => {
    el.addEventListener("click", () => openNewsModal("news"));
  });

  // 2. 絞刑台熱區
  const spotsEl = document.getElementById("v2GallowsHotspots");
  spotsEl.innerHTML = GALLOWS_SPOTS.map(
    (s) => `
      <button type="button" class="v2-gallows-spot" style="left:${s.left}%; width:${s.width}%;" data-cls="${s.cls}">
        <span>${s.label}</span>
      </button>
    `
  ).join("");
  spotsEl.querySelectorAll("[data-cls]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.classFilter = btn.dataset.cls;
      renderBuildsView();
      switchView("builds");
    });
  });

  // 3. 10 大職業卡片（CLASSES_META 職業名為 c.id，市佔與昇華由資料動態統計）
  const classGrid = document.getElementById("v2ClassGrid");
  classGrid.innerHTML = CLASSES_META.map((c) => {
    const clsName = c.id;
    const clsBuilds = BUILDS_DATA.filter((b) => b.baseClass === clsName);
    const ascStats = ASCENDANCY_STATS.filter((a) => a.baseClass === clsName);
    const totalPct =
      ascStats.reduce((sum, a) => sum + (a.pct || 0), 0) ||
      clsBuilds.reduce((sum, b) => sum + (b.popularity || 0), 0);
    const ascNames = Array.from(
      new Set([...ascStats.map((a) => a.name), ...clsBuilds.map((b) => b.ascendancy)])
    );
    return `
      <button type="button" class="v2-class-card" data-enter-class="${clsName}">
        <div class="v2-class-card-top">
          <img src="${CLASS_ART_MAP[clsName] || ""}" alt="${clsName}" class="v2-avatar" />
          <div>
            <div class="v2-class-name">${clsName}</div>
            <div class="v2-class-share">${totalPct.toFixed(1)}% 市佔</div>
          </div>
        </div>
        <div class="v2-class-ascs">
          ${ascNames.map((a) => `<span class="v2-chip">${a}</span>`).join("")}
        </div>
        <div class="v2-class-foot">
          <span>${clsBuilds.length} 套流派</span>
          <span>進入 →</span>
        </div>
      </button>
    `;
  }).join("");

  classGrid.querySelectorAll("[data-enter-class]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.classFilter = btn.dataset.enterClass;
      renderBuildsView();
      switchView("builds");
    });
  });

  // 4. 拓荒精選 5 大武器技能卡
  const starterGrid = document.getElementById("v2StarterGrid");
  starterGrid.innerHTML = STARTER_WEAPON_PICKS.map(
    (item) => `
      <article class="v2-starter-card">
        <span class="v2-badge-amber" style="align-self:flex-start;">${item.badge}</span>
        <div class="v2-starter-head">
          <img src="${CLASS_ART_MAP[item.baseClass] || ""}" alt="${item.baseClass}" class="v2-avatar" />
          <div>
            <div class="v2-starter-meta">${item.baseClass} → <strong>${item.ascendancy}</strong></div>
            <h3 class="v2-starter-title">${item.buildTitle}</h3>
          </div>
        </div>
        <div class="v2-weapon-pill">
          <strong>⚔ 優先武器：${item.weaponType}</strong>
          <span>${item.weaponFocus}</span>
        </div>
        <ol class="v2-step-list">
          ${item.earlySteps
            .map((st, i) => `<li><span class="v2-step-idx">${i + 1}</span><span>${st}</span></li>`)
            .join("")}
        </ol>
        <div class="v2-gem-row">
          ${item.coreSupports.map((s) => `<span class="v2-gem v2-gem-${s.color}">${s.name}</span>`).join("")}
        </div>
        <p class="v2-starter-reason">${item.reason}</p>
        <button type="button" class="v2-btn-secondary" data-open-build="${item.buildId}">
          查看完整三階段點法與天賦樹 →
        </button>
      </article>
    `
  ).join("");

  starterGrid.querySelectorAll("[data-open-build]").forEach((btn) => {
    btn.addEventListener("click", () => openBuildModal(btn.dataset.openBuild));
  });

  // 5. 快速挑選列
  const qpBar = document.getElementById("v2QuickPickBar");
  qpBar.innerHTML = STARTER_QUICK_GUIDE.map(
    (row) => `
      <div class="v2-qp-row">
        <span class="v2-qp-lbl">${row.label}：</span>
        ${row.picks
          .map((p) => `<button type="button" class="v2-btn-ghost-sm" data-open-build="${p.buildId}">${p.text} ↗</button>`)
          .join("")}
      </div>
    `
  ).join("");
  qpBar.querySelectorAll("[data-open-build]").forEach((btn) => {
    btn.addEventListener("click", () => openBuildModal(btn.dataset.openBuild));
  });
}

// ==================== 流派排行視圖 ====================
function renderClassFilterStrip() {
  const strip = document.getElementById("v2ClassFilterStrip");
  strip.innerHTML = [
    `<button type="button" class="v2-cls-pill ${state.classFilter === "ALL" ? "active" : ""}" data-cls="ALL">全部職業（${BUILDS_DATA.length}）</button>`,
    ...CLASSES_META.map((c) => {
      const clsName = c.id;
      return `
        <button type="button" class="v2-cls-pill ${state.classFilter === clsName ? "active" : ""}" data-cls="${clsName}">
          <img src="${CLASS_ART_MAP[clsName] || ""}" alt="" />
          <span>${clsName}</span>
        </button>
      `;
    })
  ].join("");

  strip.querySelectorAll("[data-cls]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.classFilter = btn.dataset.cls;
      renderBuildsView();
    });
  });
}

function getFilteredBuilds() {
  const q = state.search.trim().toLowerCase();
  const list = BUILDS_DATA.filter((b) => {
    if (state.classFilter !== "ALL" && b.baseClass !== state.classFilter) return false;
    if (state.tier !== "all" && b.tier !== state.tier) return false;
    if (state.budget !== "all" && b.budget !== state.budget) return false;
    if (q) {
      const hay = [
        b.name,
        b.baseClass,
        b.ascendancy,
        b.damageType,
        b.mainSkill.name,
        ...b.gear.map((g) => g.name)
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  list.sort((a, b) => {
    if (state.sortBy === "popularity") return b.popularity - a.popularity;
    return (b.ratings[state.sortBy] || 0) - (a.ratings[state.sortBy] || 0);
  });
  return list;
}

function renderBuildsView() {
  if (updateBackdropClass) updateBackdropClass(state.classFilter);
  renderClassFilterStrip();
  const list = getFilteredBuilds();
  const heading = document.getElementById("v2BuildsHeading");
  heading.textContent =
    state.classFilter === "ALL" ? "全職業熱門流派統計排行" : `${state.classFilter} 專區 — 全昇華流派排行`;
  document.getElementById("v2ResultCount").textContent = `共顯示 ${list.length} 套流派`;

  const container = document.getElementById("v2BuildsList");
  if (list.length === 0) {
    container.innerHTML = `<div class="v2-surface-card" style="text-align:center;color:var(--text-2);">查無符合條件的流派，請調整搜尋關鍵字或點擊「重置所有篩選」。</div>`;
    return;
  }

  const maxPop = Math.max(...BUILDS_DATA.map((b) => b.popularity), 1);

  container.innerHTML = list
    .map((b, idx) => {
      const isSel = state.compareIds.includes(b.id);
      const video = BUILD_VIDEOS[b.id];
      const mainSkill = b.mainSkill.name.split("（")[0];
      const sp = b.secondarySkills[0] ? b.secondarySkills[0].name.split("（")[0] : "-";
      const popPct = Math.min(100, (b.popularity / maxPop) * 100);

      return `
        <article class="v2-build-row ${isSel ? "selected" : ""}">
          <div class="v2-rank-box">
            <span class="v2-rank-num">#${state.classFilter === "ALL" ? b.rank : idx + 1}</span>
            <span class="v2-tier ${tierClass(b.tier)}">${b.tier}</span>
          </div>

          <div class="v2-build-info" data-open-build="${b.id}">
            <div class="v2-build-title">${b.name}</div>
            <div class="v2-build-tags">
              <span class="v2-chip">${b.baseClass} • ${b.ascendancy}</span>
              <span class="v2-chip">${b.damageType}</span>
              <span class="v2-chip">造價：${b.budget}</span>
            </div>
          </div>

          <div class="v2-skill-col">
            ${renderOfficialSkillIcon(getBuildIconKey(b.id), 38, "notable")}
            <div>
              <div class="v2-skill-name">${mainSkill}</div>
              <div class="v2-skill-sub">搭配：${sp}</div>
            </div>
          </div>

          <div class="v2-metrics-grid">
            <div class="v2-metric-cell">
              <span class="v2-metric-lbl">使用率</span>
              <span class="v2-metric-val" style="color:var(--amber-hi);">${b.popularity.toFixed(1)}%</span>
              <div class="v2-mini-bar"><div style="width:${popPct}%;background:#fbbf24;"></div></div>
            </div>
            <div class="v2-metric-cell">
              <span class="v2-metric-lbl">清怪效率</span>
              <span class="v2-metric-val">${b.ratings.clearSpeed}</span>
              <div class="v2-mini-bar"><div style="width:${b.ratings.clearSpeed}%;background:${scoreColor(b.ratings.clearSpeed)};"></div></div>
            </div>
            <div class="v2-metric-cell">
              <span class="v2-metric-lbl">打王爆發</span>
              <span class="v2-metric-val">${b.ratings.bossing}</span>
              <div class="v2-mini-bar"><div style="width:${b.ratings.bossing}%;background:${scoreColor(b.ratings.bossing)};"></div></div>
            </div>
            <div class="v2-metric-cell">
              <span class="v2-metric-lbl">存活機率</span>
              <span class="v2-metric-val">${b.ratings.survivability}</span>
              <div class="v2-mini-bar"><div style="width:${b.ratings.survivability}%;background:${scoreColor(b.ratings.survivability)};"></div></div>
            </div>
          </div>

          <div class="v2-row-actions">
            <button type="button" class="v2-btn-primary-sm" data-open-build="${b.id}">查看攻略詳情</button>
            <div class="v2-row-sub-acts">
              ${
                video
                  ? `<a href="${video.url}" target="_blank" rel="noopener noreferrer" class="v2-yt-link">▶ 影片</a>`
                  : ""
              }
              <button type="button" class="v2-btn-ghost-sm" style="flex:1;" data-toggle-cmp="${b.id}">
                ${isSel ? "✓ 已選" : "+ 比較"}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  container.querySelectorAll("[data-open-build]").forEach((el) => {
    el.addEventListener("click", () => openBuildModal(el.dataset.openBuild));
  });
  container.querySelectorAll("[data-toggle-cmp]").forEach((btn) => {
    btn.addEventListener("click", () => toggleCompare(btn.dataset.toggleCmp));
  });
}

// ==================== 並排比較 ====================
function toggleCompare(id) {
  const idx = state.compareIds.indexOf(id);
  if (idx >= 0) {
    state.compareIds.splice(idx, 1);
  } else {
    if (state.compareIds.length >= 2) state.compareIds.shift();
    state.compareIds.push(id);
  }
  updateCompareDock();
  renderBuildsView();
}

function updateCompareDock() {
  const dock = document.getElementById("v2CompareDock");
  const txt = document.getElementById("v2CompareText");
  const btn = document.getElementById("v2StartCompareBtn");
  dock.hidden = state.compareIds.length === 0;
  txt.textContent = `已選擇 ${state.compareIds.length} / 2 個流派進行比較`;
  btn.disabled = state.compareIds.length < 2;
}

function openCompareModal() {
  const [a, b] = state.compareIds.map((id) => BUILDS_DATA.find((x) => x.id === id));
  if (!a || !b) return;
  const body = document.getElementById("v2CompareModalBody");
  body.innerHTML = `
    <h2 style="margin:0 0 14px;">流派並排對比</h2>
    <div class="v2-diff-grid">
      ${[a, b]
        .map(
          (x) => `
            <div class="v2-surface-card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <h3 style="margin:0;">${x.name}</h3>
                <span class="v2-tier ${tierClass(x.tier)}">${x.tier}</span>
              </div>
              <p style="margin:0 0 10px;color:var(--text-2);font-size:0.84rem;">${x.baseClass} • ${x.ascendancy} • 造價：${x.budget}</p>
              <div class="v2-metrics-grid" style="grid-template-columns:repeat(2,1fr);margin-bottom:12px;">
                <div class="v2-metric-cell"><span class="v2-metric-lbl">使用率</span><span class="v2-metric-val">${x.popularity.toFixed(1)}%</span></div>
                <div class="v2-metric-cell"><span class="v2-metric-lbl">清怪效率</span><span class="v2-metric-val">${x.ratings.clearSpeed} / 100</span></div>
                <div class="v2-metric-cell"><span class="v2-metric-lbl">打王爆發</span><span class="v2-metric-val">${x.ratings.bossing} / 100</span></div>
                <div class="v2-metric-cell"><span class="v2-metric-lbl">存活機率</span><span class="v2-metric-val">${x.ratings.survivability} / 100</span></div>
              </div>
              <div style="font-size:0.84rem;color:var(--text-2);">
                <div><strong>主打技能：</strong>${zhOnly(x.mainSkill.name)}</div>
                <div style="margin-top:6px;"><strong>特色摘要：</strong>${x.summary}</div>
              </div>
            </div>
          `
        )
        .join("")}
    </div>
  `;
  document.getElementById("v2CompareModal").hidden = false;
  document.body.style.overflow = "hidden";
}

// ==================== 流派詳情 Modal ====================
function openBuildModal(buildId) {
  const b = BUILDS_DATA.find((x) => x.id === buildId);
  if (!b) return;
  const guide = buildSkillRecommendation(b);
  const video = BUILD_VIDEOS[b.id];

  const body = document.getElementById("v2BuildModalBody");
  body.innerHTML = `
    <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
      <img src="${CLASS_ART_MAP[b.baseClass] || ""}" alt="${b.baseClass}" class="v2-avatar" style="width:58px;height:58px;" />
      <div style="flex:1;min-width:200px;">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
          <span class="v2-tier ${tierClass(b.tier)}">${b.tier}</span>
          <span class="v2-chip">${b.baseClass} → ${b.ascendancy}</span>
          <span class="v2-chip">使用率 ${b.popularity.toFixed(1)}%</span>
          <span class="v2-chip">造價：${b.budget}</span>
        </div>
        <h2 style="margin:0;font-size:1.38rem;">${b.name}</h2>
      </div>
      ${
        video
          ? `<a href="${video.url}" target="_blank" rel="noopener noreferrer" class="v2-yt-link" style="flex:0 0 auto;padding:8px 14px;">▶ 觀看 YouTube 實戰展示 ↗</a>`
          : ""
      }
    </div>
    <p style="margin:12px 0 0;color:var(--text-2);font-size:0.9rem;">${b.summary}</p>

    <div class="v2-modal-tabs">
      <button type="button" class="v2-mtab-btn active" data-mtab="guide">技能點法推薦</button>
      <button type="button" class="v2-mtab-btn" data-mtab="tree">天賦樹與昇華</button>
      <button type="button" class="v2-mtab-btn" data-mtab="gear">裝備與詞綴</button>
    </div>

    <!-- 分頁 1：技能點法 -->
    <div class="v2-mtab-panel active" id="v2-mtab-guide">
      <h3 class="v2-card-title">三階段練等與轉型路線</h3>
      <div class="v2-stage-grid">
        ${guide.stages
          .map(
            (st) => `
              <div class="v2-stage-card">
                <span class="v2-badge-amber">${st.level}</span>
                <h4>${st.phase}</h4>
                <p style="margin:0 0 8px;">${st.skillSetup}</p>
                <div style="font-size:0.78rem;color:var(--text-2);"><strong>核心連線：</strong>${st.links}</div>
              </div>
            `
          )
          .join("")}
      </div>

      <h3 class="v2-card-title">主打技能與 5 輔助連線</h3>
      <div class="v2-surface-card" style="margin-bottom:14px;">
        <div style="font-weight:800;font-size:1rem;color:var(--amber-hi);margin-bottom:8px;">${zhOnly(b.mainSkill.name)}</div>
        <div class="v2-gem-row">
          ${b.mainSkill.supports
            .map((s) => `<span class="v2-gem v2-gem-${s.color}">${zhOnly(s.name)} (${s.adopt}%)</span>`)
            .join("")}
        </div>
      </div>

      <h3 class="v2-card-title">實戰連招順序</h3>
      <ol class="v2-step-list">
        ${guide.rotation
          .map((r, i) => `<li><span class="v2-step-idx">${i + 1}</span><span><strong>${r.title}：</strong>${r.detail}</span></li>`)
          .join("")}
      </ol>
    </div>

    <!-- 分頁 2：天賦樹與昇華 -->
    <div class="v2-mtab-panel" id="v2-mtab-tree">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <h3 class="v2-card-title" style="margin:0;">官方 4,893 節點互動天賦樹</h3>
        <button type="button" class="v2-btn-primary-sm" id="v2OpenInPlannerBtn">✦ 匯入天賦模擬器自訂與分享 →</button>
      </div>
      <div id="v2TreeMount"></div>

      <h3 class="v2-card-title" style="margin-top:18px;">昇華試煉點法順序（1 → 4）</h3>
      <div class="v2-gear-grid">
        ${b.ascendancyOrder
          .map(
            (a) => `
              <div class="v2-gear-card">
                <span class="v2-badge-amber">第 ${a.step} 昇華</span>
                <div style="font-weight:700;margin-top:6px;">${zhOnly(a.name)}</div>
                <p style="margin:4px 0 0;font-size:0.83rem;color:var(--text-2);">${a.desc}</p>
              </div>
            `
          )
          .join("")}
      </div>
    </div>

    <!-- 分頁 3：裝備與詞綴 -->
    <div class="v2-mtab-panel" id="v2-mtab-gear">
      <div class="v2-gear-grid">
        ${b.gear
          .map(
            (g) => `
              <div class="v2-gear-card">
                <div style="display:flex;justify-content:space-between;font-size:0.76rem;color:var(--text-3);margin-bottom:4px;">
                  <span>${g.slot}</span>
                  <span>採納率 ${g.adopt}%</span>
                </div>
                <div class="${g.rarity === "unique" ? "v2-rarity-unique" : "v2-rarity-rare"}">${g.name}</div>
                <ul>${g.affixes.map((af) => `<li>${af}</li>`).join("")}</ul>
              </div>
            `
          )
          .join("")}
      </div>
    </div>
  `;

  let treeMounted = false;
  const tabs = body.querySelectorAll(".v2-mtab-btn");
  const panels = body.querySelectorAll(".v2-mtab-panel");
  tabs.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = btn.dataset.mtab;
      tabs.forEach((t) => t.classList.toggle("active", t === btn));
      panels.forEach((p) => p.classList.toggle("active", p.id === `v2-mtab-${target}`));
      if (target === "tree" && !treeMounted) {
        treeMounted = true;
        if (activeTreeCleanup) {
          activeTreeCleanup();
          activeTreeCleanup = null;
        }
        activeTreeCleanup = await mountPassiveTreeViewer(body.querySelector("#v2TreeMount"), b);
      }
    });
  });

  body.querySelector("#v2OpenInPlannerBtn").addEventListener("click", async () => {
    closeBuildModal();
    switchView("planner");
    if (plannerCtrl) await plannerCtrl.loadBuildTemplate(b.id);
  });

  document.getElementById("v2BuildModal").hidden = false;
  document.body.style.overflow = "hidden";
}

function closeBuildModal() {
  document.getElementById("v2BuildModal").hidden = true;
  document.body.style.overflow = "";
  if (activeTreeCleanup) {
    activeTreeCleanup();
    activeTreeCleanup = null;
  }
}

// ==================== 官方消息與版本差異 Modal ====================
function openNewsModal(tab = "news") {
  const body = document.getElementById("v2NewsModalBody");
  body.innerHTML = `
    <h2 style="margin:0 0 4px;">官方最新消息 &amp; v1.0 版本差異</h2>
    <p style="margin:0;color:var(--text-2);font-size:0.86rem;">彙整 GGG 官方公告與 0.4/0.5 搶先體驗至 v1.0.0 正式版重點改動</p>

    <div class="v2-modal-tabs">
      <button type="button" class="v2-mtab-btn ${tab === "news" ? "active" : ""}" data-ntab="news">官方最新消息（${OFFICIAL_NEWS.length}）</button>
      <button type="button" class="v2-mtab-btn ${tab === "diff" ? "active" : ""}" data-ntab="diff">版本差異 Release Notes</button>
    </div>

    <div class="v2-mtab-panel ${tab === "news" ? "active" : ""}" id="v2-ntab-news">
      <div class="v2-item-grid">
        ${OFFICIAL_NEWS.map(
          (n) => `
            <article class="v2-item-card">
              <div class="v2-news-mini-meta"><span class="v2-news-mini-tag">${n.tag}</span><span>${n.date}</span></div>
              <h3 style="margin:4px 0 6px;font-size:1rem;">${n.title}</h3>
              <p class="v2-item-desc" style="margin-bottom:10px;">${n.summary}</p>
              <a href="${n.url}" target="_blank" rel="noopener noreferrer" class="v2-text-btn">${n.urlLabel}</a>
            </article>
          `
        ).join("")}
      </div>
    </div>

    <div class="v2-mtab-panel ${tab === "diff" ? "active" : ""}" id="v2-ntab-diff">
      <div class="v2-item-grid">
        ${RELEASE_NOTES_DIFF.map(
          (d) => `
            <article class="v2-item-card">
              <div class="v2-item-top">
                <strong style="font-size:0.96rem;">${d.category}</strong>
                <span class="v2-badge-amber">${d.badge}</span>
              </div>
              <div class="v2-diff-grid">
                <div class="v2-diff-col">
                  <div style="font-size:0.72rem;color:var(--text-3);font-weight:700;margin-bottom:3px;">先前版本（0.4 / 0.5 EA）</div>
                  <div>${d.before}</div>
                </div>
                <div class="v2-diff-col after">
                  <div style="font-size:0.72rem;color:var(--amber-hi);font-weight:700;margin-bottom:3px;">最新版本（v1.0.0 正式版）</div>
                  <div>${d.after}</div>
                </div>
              </div>
            </article>
          `
        ).join("")}
      </div>
    </div>
  `;

  const nTabs = body.querySelectorAll("[data-ntab]");
  const nPanels = body.querySelectorAll(".v2-mtab-panel");
  nTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      nTabs.forEach((t) => t.classList.toggle("active", t === btn));
      nPanels.forEach((p) => p.classList.toggle("active", p.id === `v2-ntab-${btn.dataset.ntab}`));
    });
  });

  document.getElementById("v2NewsModal").hidden = false;
  document.body.style.overflow = "hidden";
}

// ==================== 數據分析渲染 ====================
function renderAnalytics() {
  const maxAsc = Math.max(...ASCENDANCY_STATS.map((x) => x.pct || 0), 1);
  document.getElementById("v2AscChart").innerHTML = ASCENDANCY_STATS.slice(0, 10)
    .map(
      (a) => `
        <div class="v2-bar-row">
          <span>${a.name}</span>
          <div class="v2-bar-track"><div class="v2-bar-fill" style="width:${((a.pct || 0) / maxAsc) * 100}%"></div></div>
          <span class="v2-bar-pct">${(a.pct || 0).toFixed(1)}%</span>
        </div>
      `
    )
    .join("");

  const maxW = Math.max(...WEAPON_STATS.map((x) => x.pct || 0), 1);
  document.getElementById("v2WeaponChart").innerHTML = WEAPON_STATS.map(
    (w) => `
      <div class="v2-bar-row">
        <span>${zhOnly(w.name)}</span>
        <div class="v2-bar-track"><div class="v2-bar-fill" style="width:${((w.pct || 0) / maxW) * 100}%;background:linear-gradient(90deg,#0284c7,#38bdf8);"></div></div>
        <span class="v2-bar-pct" style="color:var(--sky);">${(w.pct || 0).toFixed(1)}%</span>
      </div>
    `
  ).join("");

  const maxSp = Math.max(...SPIRIT_STATS.map((x) => x.pct || 0), 1);
  document.getElementById("v2SpiritChart").innerHTML = SPIRIT_STATS.slice(0, 6)
    .map(
      (s) => `
        <div class="v2-bar-row">
          <span>${zhOnly(s.name)}</span>
          <div class="v2-bar-track"><div class="v2-bar-fill" style="width:${((s.pct || 0) / maxSp) * 100}%;background:linear-gradient(90deg,#059669,#34d399);"></div></div>
          <span class="v2-bar-pct" style="color:var(--emerald);">${(s.pct || 0).toFixed(1)}%</span>
        </div>
      `
    )
    .join("");

  document.getElementById("v2UniquesList").innerHTML = POPULAR_UNIQUES.map(
    (u) => `
      <div class="v2-item-card">
        <div class="v2-item-top">
          <span class="v2-item-name">${u.name}</span>
          <span class="v2-chip">${u.slot} • ${u.adopt.toFixed(1)}%</span>
        </div>
        <p class="v2-item-desc">${u.desc}</p>
      </div>
    `
  ).join("");

  document.getElementById("v2KeystonesList").innerHTML = POPULAR_KEYSTONES.map(
    (k) => `
      <div class="v2-item-card">
        <div class="v2-item-top">
          <span class="v2-item-name">${k.name}</span>
          <span class="v2-chip">${k.adopt.toFixed(1)}%</span>
        </div>
        <p class="v2-item-desc">${k.desc}</p>
      </div>
    `
  ).join("");
}

// ==================== 即時問答 ====================
function initQa() {
  const quickEl = document.getElementById("v2QaQuickList");
  const msgEl = document.getElementById("v2QaMessages");
  const inputEl = document.getElementById("v2QaInput");
  const badgeEl = document.getElementById("v2QaModeBadge");
  const keyBox = document.getElementById("v2QaKeyBox");
  const keyInput = document.getElementById("v2QaKeyInput");

  const syncMode = () => {
    badgeEl.textContent = getSavedApiKey() ? "Gemini AI 模式" : "專家庫模式";
  };

  const resetWelcome = () => {
    msgEl.innerHTML = `
      <div class="v2-msg v2-msg-bot">
        <div class="v2-msg-meta">瓦爾克拉斯顧問</div>
        <div>您好！可以直接詢問任何 POE2 流派配裝、武器挑選、自選屬性或 1.0 遊戲機制問題，或點擊左側熱門提問。</div>
      </div>
    `;
  };

  const submitQuestion = async (q) => {
    const userDiv = document.createElement("div");
    userDiv.className = "v2-msg v2-msg-user";
    userDiv.textContent = q;
    msgEl.appendChild(userDiv);

    const loadingDiv = document.createElement("div");
    loadingDiv.className = "v2-msg v2-msg-bot";
    loadingDiv.textContent = "正在檢索資料...";
    msgEl.appendChild(loadingDiv);
    msgEl.scrollTop = msgEl.scrollHeight;

    const res = await askGameAdvisor(q);
    const bodyHtml = res.answer
      .split("\n")
      .filter((l) => l.trim().length > 0)
      .map((l) => `<p style="margin:0 0 6px;">${formatBold(l)}</p>`)
      .join("");
    const linksHtml =
      res.relatedBuilds && res.relatedBuilds.length > 0
        ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">${res.relatedBuilds
            .map((b) => `<button type="button" class="v2-btn-ghost-sm" data-qa-build="${b.id}">查看「${b.name}」→</button>`)
            .join("")}</div>`
        : "";

    loadingDiv.innerHTML = `<div class="v2-msg-meta">${res.source === "gemini" ? "Gemini AI 顧問" : "內建專家庫"}</div>${bodyHtml}${linksHtml}`;
    loadingDiv.querySelectorAll("[data-qa-build]").forEach((btn) => {
      btn.addEventListener("click", () => openBuildModal(btn.dataset.qaBuild));
    });
    msgEl.scrollTop = msgEl.scrollHeight;
  };

  quickEl.innerHTML = QUICK_QUESTIONS.map(
    (q) => `<button type="button" class="v2-qa-qbtn" data-q="${escapeHtml(q)}">${escapeHtml(q)}</button>`
  ).join("");
  quickEl.querySelectorAll("[data-q]").forEach((btn) => {
    btn.addEventListener("click", () => submitQuestion(btn.dataset.q));
  });

  document.getElementById("v2QaForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const val = inputEl.value.trim();
    if (!val) return;
    inputEl.value = "";
    submitQuestion(val);
  });

  document.getElementById("v2QaClearBtn").addEventListener("click", resetWelcome);
  document.getElementById("v2QaKeyBtn").addEventListener("click", () => {
    keyBox.hidden = !keyBox.hidden;
    if (!keyBox.hidden) keyInput.value = getSavedApiKey();
  });
  document.getElementById("v2QaKeySave").addEventListener("click", () => {
    saveApiKey(keyInput.value);
    syncMode();
    keyBox.hidden = true;
  });
  document.getElementById("v2QaKeyRemove").addEventListener("click", () => {
    keyInput.value = "";
    saveApiKey("");
    syncMode();
  });

  syncMode();
  resetWelcome();
}

// ==================== 事件綁定與啟動 ====================
function bindEvents() {
  document.querySelectorAll(".v2-nav-btn, .v2-mob-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.getElementById("v2BrandHome").addEventListener("click", (e) => {
    e.preventDefault();
    switchView("home");
  });

  document.getElementById("v2OpenNewsBtn").addEventListener("click", () => openNewsModal("news"));
  document.getElementById("v2OpenDiffBtn").addEventListener("click", () => openNewsModal("diff"));

  document.getElementById("v2ToggleGallowsBtn").addEventListener("click", () => {
    const box = document.getElementById("v2GallowsCollapse");
    box.hidden = !box.hidden;
  });

  document.getElementById("v2ViewAllBuildsBtn").addEventListener("click", () => {
    state.classFilter = "ALL";
    renderBuildsView();
    switchView("builds");
  });

  document.getElementById("v2HeroSearchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.search = document.getElementById("v2HeroSearchInput").value.trim();
    document.getElementById("v2BuildSearch").value = state.search;
    state.classFilter = "ALL";
    renderBuildsView();
    switchView("builds");
  });

  document.getElementById("v2BuildSearch").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderBuildsView();
  });
  document.getElementById("v2TierFilter").addEventListener("change", (e) => {
    state.tier = e.target.value;
    renderBuildsView();
  });
  document.getElementById("v2BudgetFilter").addEventListener("change", (e) => {
    state.budget = e.target.value;
    renderBuildsView();
  });
  document.getElementById("v2SortSelect").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderBuildsView();
  });
  document.getElementById("v2ResetFiltersBtn").addEventListener("click", () => {
    state.classFilter = "ALL";
    state.search = "";
    state.tier = "all";
    state.budget = "all";
    state.sortBy = "popularity";
    document.getElementById("v2BuildSearch").value = "";
    document.getElementById("v2TierFilter").value = "all";
    document.getElementById("v2BudgetFilter").value = "all";
    document.getElementById("v2SortSelect").value = "popularity";
    renderBuildsView();
  });

  document.getElementById("v2StartCompareBtn").addEventListener("click", openCompareModal);
  document.getElementById("v2ClearCompareBtn").addEventListener("click", () => {
    state.compareIds = [];
    updateCompareDock();
    renderBuildsView();
  });

  // Modal 關閉
  document.getElementById("v2CloseBuildModal").addEventListener("click", closeBuildModal);
  document.getElementById("v2BuildModal").addEventListener("click", (e) => {
    if (e.target.id === "v2BuildModal") closeBuildModal();
  });
  document.getElementById("v2CloseCompareModal").addEventListener("click", () => {
    document.getElementById("v2CompareModal").hidden = true;
    document.body.style.overflow = "";
  });
  document.getElementById("v2CompareModal").addEventListener("click", (e) => {
    if (e.target.id === "v2CompareModal") {
      e.currentTarget.hidden = true;
      document.body.style.overflow = "";
    }
  });
  document.getElementById("v2CloseNewsModal").addEventListener("click", () => {
    document.getElementById("v2NewsModal").hidden = true;
    document.body.style.overflow = "";
  });
  document.getElementById("v2NewsModal").addEventListener("click", (e) => {
    if (e.target.id === "v2NewsModal") {
      e.currentTarget.hidden = true;
      document.body.style.overflow = "";
    }
  });
}

function init() {
  bindEvents();
  renderHome();
  renderBuildsView();
  renderAnalytics();
  initQa();
  initTreeBackdrop();

  const plannerRoot = document.getElementById("v2TreePlannerRoot");
  if (plannerRoot) {
    plannerCtrl = createPassiveTreePlanner(plannerRoot);
    const code = getPlannerCodeFromUrl();
    if (code) {
      switchView("planner");
      plannerCtrl.importCode(code).catch(() => {});
    }
    window.addEventListener("hashchange", () => {
      const c = getPlannerCodeFromUrl();
      if (c) {
        switchView("planner");
        plannerCtrl.importCode(c).catch(() => {});
      }
    });
  }
}

// ==================== 全頁固定：POE2 官方真實天賦樹星盤背景引擎 ====================
function initTreeBackdrop() {
  const canvas = document.getElementById("v2TreeBgCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const BG_KEY_MAP = {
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

  let td = null;
  let groupBgImg = null;
  let activeClass = "決鬥者";
  const imgCache = new Map();

  const loadImg = (url) => {
    if (imgCache.has(url)) return imgCache.get(url);
    const p = new Promise((resolve) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = url;
    });
    imgCache.set(url, p);
    return p;
  };

  const drawBg = async () => {
    if (!td) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.floor(w * dpr));
    canvas.height = Math.max(1, Math.floor(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const bgKey = BG_KEY_MAP[activeClass] || "duelist";
    const classImg = await loadImg(`./assets/tree/background-${bgKey}.webp`);

    // 讓中央官方哥德鍛鐵星盤與周圍圓弧星海在手機與電腦都清楚可見
    const isMobile = w <= 768;
    const scale = isMobile ? w / 5600 : Math.max(w, h) / 11500;
    const offsetX = w * 0.5;
    const offsetY = isMobile ? h * 0.36 : h * 0.44;
    const pad = 800;
    const visMinX = (0 - offsetX) / scale - pad;
    const visMaxX = (w - offsetX) / scale + pad;
    const visMinY = (0 - offsetY) / scale - pad;
    const visMaxY = (h - offsetY) / scale + pad;

    drawGameTreeBackdrop(
      ctx, w, h, offsetX, offsetY, scale,
      visMinX, visMaxX, visMinY, visMaxY,
      { groupBgImg }, classImg, activeClass, td.groupDiscs
    );

    // 找出該職業最熱門流派的真實天賦路徑，作為背景暗金流光點綴
    const topBuild = BUILDS_DATA.find((b) => b.baseClass === activeClass) || BUILDS_DATA[0];
    const litSet = new Set((topBuild && td.buildPaths && td.buildPaths[topBuild.id]) || []);

    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.scale(scale, scale);

    // 繪製真實官方圓弧星線網（調高亮度讓星海輪廓清晰可見）
    ctx.beginPath();
    for (let i = 0; i < td.edges.length; i++) {
      const e = td.edges[i];
      const na = td.nodes[e[0]];
      const nb = td.nodes[e[1]];
      if (!na || !nb) continue;
      if (
        (na[0] < visMinX && nb[0] < visMinX) ||
        (na[0] > visMaxX && nb[0] > visMaxX) ||
        (na[1] < visMinY && nb[1] < visMinY) ||
        (na[1] > visMaxY && nb[1] > visMaxY)
      ) {
        continue;
      }
      traceTreeEdge(ctx, e, na, nb);
    }
    ctx.strokeStyle = "rgba(176, 198, 236, 0.42)";
    ctx.lineWidth = Math.max(18, 1.35 / scale);
    ctx.stroke();

    // 繪製該職業代表流派的流金色星軌（外暈 + 金芯）
    if (litSet.size > 0) {
      ctx.beginPath();
      for (let i = 0; i < td.edges.length; i++) {
        const e = td.edges[i];
        if (!litSet.has(e[0]) || !litSet.has(e[1])) continue;
        const na = td.nodes[e[0]];
        const nb = td.nodes[e[1]];
        if (!na || !nb) continue;
        traceTreeEdge(ctx, e, na, nb);
      }
      ctx.lineCap = "round";
      ctx.strokeStyle = "rgba(245, 184, 68, 0.34)";
      ctx.lineWidth = Math.max(72, 6.2 / scale);
      ctx.stroke();
      ctx.strokeStyle = "rgba(252, 212, 118, 0.82)";
      ctx.lineWidth = Math.max(30, 2.6 / scale);
      ctx.stroke();
    }

    // 繪製可見天賦節點星點（基石與大點帶明顯金光）
    for (const [id, n] of Object.entries(td.nodes)) {
      const x = n[0], y = n[1], t = n[2];
      if (x < visMinX || x > visMaxX || y < visMinY || y > visMaxY) continue;
      const isLit = litSet.has(id);
      const r = t === 2 ? 84 : t === 1 ? 58 : t === 3 ? 48 : 28;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = isLit
        ? "rgba(255, 222, 134, 0.9)"
        : t >= 1
        ? "rgba(214, 174, 102, 0.54)"
        : "rgba(156, 178, 216, 0.42)";
      ctx.fill();
    }

    ctx.restore();
  };

  updateBackdropClass = (clsName) => {
    const next = clsName && clsName !== "ALL" && BG_KEY_MAP[clsName] ? clsName : "決鬥者";
    if (next !== activeClass) {
      activeClass = next;
      drawBg();
    }
  };

  Promise.all([loadTreeData(), loadImg("./assets/tree/group-background.webp")])
    .then(([treeData, gImg]) => {
      td = treeData;
      groupBgImg = gImg;
      drawBg();
    })
    .catch((err) => {
      console.error("Failed to load passive tree backdrop:", err);
    });

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(drawBg, 140);
  });
}

init();
